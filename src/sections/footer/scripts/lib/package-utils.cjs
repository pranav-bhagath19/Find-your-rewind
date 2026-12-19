const https = require("https");
const fs = require("fs");
const path = require("path");

/**
 * Validates and resolves package name by checking npm registry
 */
async function getLatestPackageVersion(packageName) {
  return new Promise((resolve, reject) => {
    if (
      !packageName ||
      packageName.startsWith(".") ||
      packageName.startsWith("/")
    ) {
      return resolve(null);
    }

    let potentialPackageName = packageName;
    const checkPackage = (name) => {
      const req = https.get(
        `https://registry.npmjs.org/${name}`,
        { timeout: 5000 },
        (res) => {
          if (res.statusCode === 200) {
            res.resume();
            resolve({ packageName: name });
          } else if (res.statusCode === 404) {
            res.resume();
            const lastSlashIndex = potentialPackageName.lastIndexOf("/");
            if (lastSlashIndex !== -1) {
              potentialPackageName = potentialPackageName.substring(
                0,
                lastSlashIndex
              );
              checkPackage(potentialPackageName);
            } else {
              resolve(null);
            }
          } else {
            res.resume();
            resolve(null);
          }
        }
      );

      req.on("error", () => resolve(null));
      req.on("timeout", () => {
        req.destroy();
        resolve(null);
      });
      req.end();
    };

    checkPackage(potentialPackageName);
  });
}

/**
 * Checks if dependencies exist in package.json and warns about missing ones
 */
function checkMissingDependencies(packageJsonPath, dependencies) {
  if (!fs.existsSync(packageJsonPath)) {
    return;
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
  const existingDeps = new Set([
    ...Object.keys(packageJson.dependencies || {}),
    ...Object.keys(packageJson.devDependencies || {}),
  ]);

  // Extract package name, removing version specifier if present
  const getPackageName = (dep) => {
    const atIndex = dep.lastIndexOf("@");
    // Ensure '@' is not the first character (scoped packages like @radix-ui/react-accordion)
    // and that there is something after '@'
    if (atIndex > 0 && atIndex < dep.length - 1) {
      // check if character after @ is a digit or valid semver start
      const versionChar = dep[atIndex + 1];
      if (
        /\d/.test(versionChar) ||
        ["^", "~", ">", "<", "="].includes(versionChar)
      ) {
        return dep.substring(0, atIndex);
      }
    }
    return dep;
  };

  const missingDeps = [...dependencies].filter((dep) => {
    const packageName = getPackageName(dep);
    return !existingDeps.has(packageName);
  });

  if (missingDeps.length > 0) {
    console.warn(`
Warning: The following dependencies found in components might be missing from package.json:`);
    // Warn using the original dependency string (which might include the version)
    missingDeps.forEach((dep) => console.warn(`- ${dep}`));
    // Suggest adding the packages (without versions, as add command handles latest)
    const missingPackageNames = missingDeps.map(getPackageName);
    console.warn(
      `Consider running 'pnpm add ${missingPackageNames.join(" ")}'`
    );
  }
}

module.exports = {
  getLatestPackageVersion,
  checkMissingDependencies,
};
