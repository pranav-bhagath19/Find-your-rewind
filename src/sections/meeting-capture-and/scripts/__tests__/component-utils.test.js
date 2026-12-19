/// <reference types="vitest" />
import { describe, it, expect, vi } from "vitest";
import fs from "fs";
import path from "path";
import os from "os";

// Mock network call inside package-utils to avoid external requests
vi.mock("../lib/package-utils.cjs", () => ({
  getLatestPackageVersion: async (name) => ({ packageName: name }),
}));

import * as componentUtils from "../lib/component-utils.cjs";

const { getExternalDependencies, getComponentFiles } = componentUtils;

// @ts-nocheck

describe("component-utils", () => {
  it("extracts external dependencies correctly", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "comp-util-"));
    const filePath = path.join(tmpDir, "sample.tsx");

    const code = `import React from "react";
import { Label } from "@/components/ui/label";
import * as RadixLabel from "@radix-ui/react-label";
import cx from "class-variance-authority";
import lodashSet from "lodash/set";
export default function Sample() { return <RadixLabel.Root />; }
`;

    fs.writeFileSync(filePath, code);

    const deps = await getExternalDependencies(filePath);
    expect(deps).toEqual(
      expect.arrayContaining([
        "@radix-ui/react-label",
        "class-variance-authority",
        "lodash",
      ])
    );
    expect(deps).not.toEqual(expect.arrayContaining(["@/components/ui/label"]));
  });

  it("lists component files and skips index files", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "comp-files-"));
    const compDir = path.join(tmpDir, "components");
    fs.mkdirSync(compDir);

    fs.writeFileSync(
      path.join(compDir, "button.tsx"),
      "export const Button = () => null;"
    );
    fs.writeFileSync(
      path.join(compDir, "label.tsx"),
      "export const Label = () => null;"
    );
    fs.writeFileSync(path.join(compDir, "index.ts"), "");

    const files = getComponentFiles(compDir);
    expect(files.sort()).toEqual(["button.tsx", "label.tsx"].sort());
  });
});
