const path = require("path");
const { generateRegistry } = require("./lib/registry-builder.cjs");

// Define paths
const componentsDir = path.resolve(__dirname, "../src/components/ui");
const demoFilePath = path.resolve(__dirname, "../src/demo.tsx");
const registryPath = path.resolve(__dirname, "../registry.json");
const packageJsonPath = path.resolve(__dirname, "../package.json");
const indexPath = path.resolve(__dirname, "../src/index.css");

// Run the main function
async function main() {
  try {
    await generateRegistry({
      componentsDir,
      demoFilePath,
      registryPath,
      packageJsonPath,
      indexPath,
    });
    console.log("Registry generation completed successfully.");
    process.exitCode = 0;
  } catch (err) {
    console.error("Error generating registry:", err);
    process.exit(1);
  }
}

main();
