const fs = require("fs");
const path = require("path");
const {
  getExternalDependencies,
  getComponentFiles,
} = require("./component-utils.cjs");
const { checkMissingDependencies } = require("./package-utils.cjs");
const { extractCssDetails } = require("./css-parser.cjs");

/**
 * Generates component registry item
 */
function createRegistryItem(
  componentName,
  filePath,
  dependencies,
  excludedDependencies
) {
  // Filter out excluded dependencies before adding to the registry item
  const filteredDependencies = dependencies.filter(
    (dep) => !excludedDependencies.has(dep)
  );

  return {
    name: componentName,
    type: "registry:component",
    title: componentName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    description: `A ${componentName} component.`,
    dependencies: filteredDependencies,
    files: [
      {
        path: `src/components/ui/${path.basename(filePath)}`,
        type: "registry:component",
      },
    ],
  };
}

/**
 * Main function to generate the registry
 */
async function generateRegistry(options) {
  const {
    componentsDir,
    demoFilePath,
    registryPath,
    packageJsonPath,
    indexPath,
  } = options;
  const registryItems = [];
  let allDependencies = new Set();

  // Load external registry dependencies once so that we can attach them to each item
  const { urls: registryDependenciesList, names: excludedComponentNames } =
    load21stRegistryData(registryPath);

  // Define dependencies to always exclude from component's dependency list
  const excludedDependencies = new Set(["react", "react-dom"]);

  // Process UI Components
  const componentFiles = getComponentFiles(componentsDir);

  for (const file of componentFiles) {
    const filePath = path.join(componentsDir, file);
    const componentName = path.basename(file, path.extname(file));

    if (excludedComponentNames.has(componentName)) {
      continue;
    }

    const dependencies = await getExternalDependencies(filePath);

    dependencies.forEach((dep) => allDependencies.add(dep));

    const registryItem = createRegistryItem(
      componentName,
      filePath,
      dependencies,
      excludedDependencies
    );
    registryItem.registryDependencies = registryDependenciesList;
    registryItems.push(registryItem);
  }

  // Process Demo File
  if (demoFilePath && fs.existsSync(demoFilePath)) {
    const demoName = path.basename(demoFilePath, path.extname(demoFilePath)); // e.g., 'demo'
    const demoDependencies = await getExternalDependencies(demoFilePath);

    demoDependencies.forEach((dep) => allDependencies.add(dep));

    const filteredDemoDependencies = demoDependencies.filter(
      (dep) => !excludedDependencies.has(dep)
    );

    // Create registry item for the demo
    const demoRegistryItem = {
      name: demoName,
      // Using 'registry:block' as type allows multiple files if needed later
      type: "registry:block",
      title: "Demo",
      description: "Component demo preview.",
      dependencies: filteredDemoDependencies,
      registryDependencies: registryDependenciesList,
      files: [
        {
          // Path relative to project root for registry consumption
          path: path.relative(path.dirname(registryPath), demoFilePath),
          type: "registry:component", // Type for the file itself within the block
        },
      ],
    };
    registryItems.push(demoRegistryItem);
    console.log(`Processed demo file: ${path.basename(demoFilePath)}`);
  } else if (demoFilePath) {
    console.warn(`Demo file not found: ${demoFilePath}`);
  }

  let cssRegistry = {};
  if (indexPath && fs.existsSync(indexPath)) {
    const { cssVars, css } = await extractCssDetails(indexPath);
    if (Object.keys(cssVars).length > 0) {
      cssRegistry.cssVars = cssVars;
    }
    if (Object.keys(css).length > 0) {
      cssRegistry.css = css;
    }
    console.log(`Processed CSS file: ${path.basename(indexPath)}`);
  } else if (indexPath) {
    console.warn(`CSS file not found: ${indexPath}`);
  }

  // Add cssVars and css to each item in registryItems
  if (cssRegistry.cssVars) {
    registryItems.forEach((item) => {
      // Deep copy to avoid shared references
      item.cssVars = JSON.parse(JSON.stringify(cssRegistry.cssVars));
    });
  }
  if (cssRegistry.css) {
    registryItems.forEach((item) => {
      // Deep copy to avoid shared references
      item.css = JSON.parse(JSON.stringify(cssRegistry.css));
    });
  }

  const registryContent = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "21s-registry",
    homepage: "https://21s.dev",
    ...cssRegistry,
    items: registryItems,
  };

  fs.writeFileSync(registryPath, JSON.stringify(registryContent, null, 2));
  console.log(`Registry generated successfully at ${registryPath}`);

  // Check for missing dependencies in package.json (includes demo deps now)
  checkMissingDependencies(packageJsonPath, allDependencies);
}

// Attempt to load additional registry dependencies from 21st-registry.json (if present)
function load21stRegistryData(registryPath) {
  const registryDir = path.dirname(registryPath);
  const localRegistryPath = path.resolve(registryDir, "21st-registry.json");

  /** @type {Set<string>} */
  const names = new Set();
  const result = { urls: /** @type {string[]} */ ([]), names };

  if (!fs.existsSync(localRegistryPath)) return result;

  const parseNameFromUrl = (url) => {
    if (!url || typeof url !== "string") return null;
    const segments = url.split("/");
    return segments[segments.length - 1] || null;
  };

  try {
    const raw = JSON.parse(fs.readFileSync(localRegistryPath, "utf-8"));
    const entries = Array.isArray(raw) ? raw : raw.items ?? [];

    for (const entry of entries) {
      const topUrl = entry?.sourceUrl;
      if (topUrl) {
        result.urls.push(topUrl);
        const nameFromUrl = parseNameFromUrl(topUrl);
        if (nameFromUrl) result.names.add(nameFromUrl);
      }

      if (entry?.name) {
        result.names.add(entry.name);
      }

      const nestedDeps =
        entry?.registryItem?.registryDependencies ||
        entry?.registryDependencies ||
        [];
      for (const depUrl of nestedDeps) {
        if (typeof depUrl !== "string") continue;
        const name = parseNameFromUrl(depUrl);
        if (name) result.names.add(name);
      }
    }

    // Deduplicate URLs
    result.urls = [...new Set(result.urls.filter(Boolean))];
  } catch (_err) {
    return { urls: [], names: new Set() };
  }

  return result;
}

module.exports = {
  generateRegistry,
};
