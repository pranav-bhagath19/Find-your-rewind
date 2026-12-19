import { describe, it, expect, vi, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import os from "os";

// Avoid network during tests
vi.mock("../lib/package-utils.cjs", () => ({
  getLatestPackageVersion: async (name) => ({ packageName: name }),
  checkMissingDependencies: () => {},
}));

import * as registryBuilder from "../lib/registry-builder.cjs";
const { generateRegistry } = registryBuilder;

describe("registry-builder", () => {
  it("generates registry with components, demo and css", async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "proj-"));
    const srcDir = path.join(tmp, "src");
    const uiDir = path.join(srcDir, "components", "ui");
    fs.mkdirSync(uiDir, { recursive: true });

    const componentPath = path.join(uiDir, "button.tsx");
    const componentCode = `import React from "react";
import * as RadixLabel from "@radix-ui/react-label";
export function Button() { return <RadixLabel.Root />; }
`;
    fs.writeFileSync(componentPath, componentCode);

    const demoPath = path.join(srcDir, "demo.tsx");
    fs.writeFileSync(demoPath, "export const Demo = () => null;");

    const cssPath = path.join(srcDir, "index.css");
    fs.writeFileSync(cssPath, ":root { --radius: 0.8rem; }");

    const pkgJsonPath = path.join(tmp, "package.json");
    fs.writeFileSync(
      pkgJsonPath,
      JSON.stringify({ dependencies: { react: "*" } })
    );

    const registryPath = path.join(tmp, "registry.json");

    await generateRegistry({
      componentsDir: uiDir,
      demoFilePath: demoPath,
      registryPath,
      packageJsonPath: pkgJsonPath,
      indexPath: cssPath,
    });

    const registry = JSON.parse(fs.readFileSync(registryPath, "utf-8"));

    expect(registry.items.length).toBe(2);
    const compItem = registry.items.find((i) => i.name === "button");
    expect(compItem).toBeDefined();
    expect(compItem.files[0].path).toBe("src/components/ui/button.tsx");
    const demoItem = registry.items.find((i) => i.name === "demo");
    expect(demoItem).toBeDefined();
    expect(registry.items.every((i) => i.cssVars && i.cssVars.light)).toBe(
      true
    );
  });
});
