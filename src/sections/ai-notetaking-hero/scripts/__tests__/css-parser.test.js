import { describe, it, expect, vi } from "vitest";
import fs from "fs";
import path from "path";
import os from "os";

import * as cssParser from "../lib/css-parser.cjs";

const { extractCssDetails } = cssParser;

describe("css-parser", () => {
  it("extracts custom css vars and keyframes", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "css-"));
    const cssPath = path.join(tmpDir, "index.css");

    const css = `:root { --radius: 0.75rem; }
.dark { --radius: 0.5rem; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@theme inline { --radius-md: 16px; @keyframes fade { from { opacity: 0; } to { opacity: 1; } } }
`;
    fs.writeFileSync(cssPath, css);

    const { cssVars, css: cssOut } = await extractCssDetails(cssPath);
    expect(cssVars.light["--radius"]).toBe("0.75rem");
    expect(cssVars.dark["--radius"]).toBe("0.5rem");
    expect(cssOut["@keyframes spin"]).toBeDefined();
    expect(cssOut["@keyframes fade"]).toBeDefined();
  });
});
