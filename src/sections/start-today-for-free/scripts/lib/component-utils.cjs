const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const fs = require("fs");
const { getLatestPackageVersion } = require("./package-utils.cjs");

/**
 * Extracts external dependencies from a component file
 */
async function getExternalDependencies(filePath) {
  const dependencies = new Set();
  const code = fs.readFileSync(filePath, "utf-8");

  try {
    const ast = parser.parse(code, {
      sourceType: "module",
      plugins: ["jsx", "typescript"],
    });

    const importSources = [];
    traverse(ast, {
      ImportDeclaration({ node }) {
        const source = node.source.value;
        if (
          !source.startsWith(".") &&
          !source.startsWith("/") &&
          !source.startsWith("@/")
        ) {
          importSources.push(source);
        }
      },
    });

    // First pass - basic package determination for compatibility
    for (const source of importSources) {
      let packageName = source;
      const parts = source.split("/");
      if (source.startsWith("@") && parts.length > 1) {
        packageName = `${parts[0]}/${parts[1]}`;
      } else if (!source.startsWith("@") && parts.length > 0) {
        packageName = parts[0];
      }
      dependencies.add(packageName);
    }

    // Second pass - validate with npm registry (with a reasonable timeout)
    const validationPromises = importSources.map((source) =>
      Promise.race([
        getLatestPackageVersion(source),
        new Promise((resolve) => setTimeout(() => resolve(null), 10000)),
      ])
    );

    const results = await Promise.all(validationPromises);

    for (const result of results) {
      if (result) {
        dependencies.add(result.packageName);
      }
    }
  } catch (error) {
    console.error(`Error parsing ${filePath}:`, error);
  }

  return Array.from(dependencies);
}

/**
 * Gets component files from the components directory
 */
function getComponentFiles(componentsDir) {
  if (!fs.existsSync(componentsDir)) {
    console.warn(`Components directory not found: ${componentsDir}`);
    return [];
  }

  return fs
    .readdirSync(componentsDir)
    .filter(
      (file) =>
        (file.endsWith(".tsx") || file.endsWith(".jsx")) &&
        file !== "index.ts" &&
        file !== "index.js"
    );
}

module.exports = {
  getExternalDependencies,
  getComponentFiles,
};
