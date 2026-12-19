const fs = require("fs");
const postcss = require("postcss");

// Extracted from the original registry.json before any script modifications
const defaultCssVars = {
  theme: {
    "--radius-sm": "calc(var(--radius) - 4px)",
    "--radius-md": "calc(var(--radius) - 2px)",
    "--radius-lg": "var(--radius)",
    "--radius-xl": "calc(var(--radius) + 4px)",
    "--color-background": "var(--background)",
    "--color-foreground": "var(--foreground)",
    "--color-card": "var(--card)",
    "--color-card-foreground": "var(--card-foreground)",
    "--color-popover": "var(--popover)",
    "--color-popover-foreground": "var(--popover-foreground)",
    "--color-primary": "var(--primary)",
    "--color-primary-foreground": "var(--primary-foreground)",
    "--color-secondary": "var(--secondary)",
    "--color-secondary-foreground": "var(--secondary-foreground)",
    "--color-muted": "var(--muted)",
    "--color-muted-foreground": "var(--muted-foreground)",
    "--color-accent": "var(--accent)",
    "--color-accent-foreground": "var(--accent-foreground)",
    "--color-destructive": "var(--destructive)",
    "--color-border": "var(--border)",
    "--color-input": "var(--input)",
    "--color-ring": "var(--ring)",
    "--color-chart-1": "var(--chart-1)",
    "--color-chart-2": "var(--chart-2)",
    "--color-chart-3": "var(--chart-3)",
    "--color-chart-4": "var(--chart-4)",
    "--color-chart-5": "var(--chart-5)",
    "--color-sidebar": "var(--sidebar)",
    "--color-sidebar-foreground": "var(--sidebar-foreground)",
    "--color-sidebar-primary": "var(--sidebar-primary)",
    "--color-sidebar-primary-foreground": "var(--sidebar-primary-foreground)",
    "--color-sidebar-accent": "var(--sidebar-accent)",
    "--color-sidebar-accent-foreground": "var(--sidebar-accent-foreground)",
    "--color-sidebar-border": "var(--sidebar-border)",
    "--color-sidebar-ring": "var(--sidebar-ring)",
  },
  light: {
    "--radius": "0.625rem",
    "--background": "oklch(1 0 0)",
    "--foreground": "oklch(0.145 0 0)",
    "--card": "oklch(1 0 0)",
    "--card-foreground": "oklch(0.145 0 0)",
    "--popover": "oklch(1 0 0)",
    "--popover-foreground": "oklch(0.145 0 0)",
    "--primary": "oklch(0.205 0 0)",
    "--primary-foreground": "oklch(0.985 0 0)",
    "--secondary": "oklch(0.97 0 0)",
    "--secondary-foreground": "oklch(0.205 0 0)",
    "--muted": "oklch(0.97 0 0)",
    "--muted-foreground": "oklch(0.556 0 0)",
    "--accent": "oklch(0.97 0 0)",
    "--accent-foreground": "oklch(0.205 0 0)",
    "--destructive": "oklch(0.577 0.245 27.325)",
    "--border": "oklch(0.922 0 0)",
    "--input": "oklch(0.922 0 0)",
    "--ring": "oklch(0.708 0 0)",
    "--chart-1": "oklch(0.646 0.222 41.116)",
    "--chart-2": "oklch(0.6 0.118 184.704)",
    "--chart-3": "oklch(0.398 0.07 227.392)",
    "--chart-4": "oklch(0.828 0.189 84.429)",
    "--chart-5": "oklch(0.769 0.188 70.08)",
    "--sidebar": "oklch(0.985 0 0)",
    "--sidebar-foreground": "oklch(0.145 0 0)",
    "--sidebar-primary": "oklch(0.205 0 0)",
    "--sidebar-primary-foreground": "oklch(0.985 0 0)",
    "--sidebar-accent": "oklch(0.97 0 0)",
    "--sidebar-accent-foreground": "oklch(0.205 0 0)",
    "--sidebar-border": "oklch(0.922 0 0)",
    "--sidebar-ring": "oklch(0.708 0 0)",
  },
  dark: {
    "--background": "oklch(0.145 0 0)",
    "--foreground": "oklch(0.985 0 0)",
    "--card": "oklch(0.205 0 0)",
    "--card-foreground": "oklch(0.985 0 0)",
    "--popover": "oklch(0.205 0 0)",
    "--popover-foreground": "oklch(0.985 0 0)",
    "--primary": "oklch(0.922 0 0)",
    "--primary-foreground": "oklch(0.205 0 0)",
    "--secondary": "oklch(0.269 0 0)",
    "--secondary-foreground": "oklch(0.985 0 0)",
    "--muted": "oklch(0.269 0 0)",
    "--muted-foreground": "oklch(0.708 0 0)",
    "--accent": "oklch(0.269 0 0)",
    "--accent-foreground": "oklch(0.985 0 0)",
    "--destructive": "oklch(0.704 0.191 22.216)",
    "--border": "oklch(1 0 0 / 10%)",
    "--input": "oklch(1 0 0 / 15%)",
    "--ring": "oklch(0.556 0 0)",
    "--chart-1": "oklch(0.488 0.243 264.376)",
    "--chart-2": "oklch(0.696 0.17 162.48)",
    "--chart-3": "oklch(0.769 0.188 70.08)",
    "--chart-4": "oklch(0.627 0.265 303.9)",
    "--chart-5": "oklch(0.645 0.246 16.439)",
    "--sidebar": "oklch(0.205 0 0)",
    "--sidebar-foreground": "oklch(0.985 0 0)",
    "--sidebar-primary": "oklch(0.488 0.243 264.376)",
    "--sidebar-primary-foreground": "oklch(0.985 0 0)",
    "--sidebar-accent": "oklch(0.269 0 0)",
    "--sidebar-accent-foreground": "oklch(0.985 0 0)",
    "--sidebar-border": "oklch(1 0 0 / 10%)",
    "--sidebar-ring": "oklch(0.556 0 0)",
  },
};

/**
 * Extracts CSS variables and keyframes from a CSS file.
 * @param {string} cssFilePath - Absolute path to the CSS file.
 * @returns {Promise<{cssVars: object, css: object}>}
 */
async function extractCssDetails(cssFilePath) {
  const cssContent = fs.readFileSync(cssFilePath, "utf-8");
  const root = postcss.parse(cssContent);

  const tempCssVars = {
    theme: {},
    light: {},
    dark: {},
  };
  const css = {}; // For keyframes and other direct CSS rules

  root.walkAtRules((atRule) => {
    if (atRule.name === "theme" && atRule.params === "inline") {
      atRule.walkDecls((decl) => {
        if (decl.prop.startsWith("--")) {
          // Variable declaration
          tempCssVars.theme[decl.prop] = decl.value;
        }
      });
      // Keep keyframes separate as per original logic, they are not cssVars
      atRule.walkAtRules((nestedAtRule) => {
        if (nestedAtRule.name === "keyframes") {
          const keyframeName = nestedAtRule.params;
          css[`@keyframes ${keyframeName}`] = {};
          nestedAtRule.walkRules((rule) => {
            css[`@keyframes ${keyframeName}`][rule.selector] = {};
            rule.walkDecls((decl) => {
              css[`@keyframes ${keyframeName}`][rule.selector][decl.prop] =
                decl.value;
            });
          });
        }
      });
    } else if (atRule.name === "keyframes") {
      // Top-level keyframes
      const keyframeName = atRule.params;
      css[`@keyframes ${keyframeName}`] = {};
      atRule.walkRules((rule) => {
        css[`@keyframes ${keyframeName}`][rule.selector] = {};
        rule.walkDecls((decl) => {
          css[`@keyframes ${keyframeName}`][rule.selector][decl.prop] =
            decl.value;
        });
      });
    }
  });

  root.walkRules((rule) => {
    if (rule.selector === ":root") {
      rule.walkDecls((decl) => {
        if (decl.prop.startsWith("--")) {
          tempCssVars.light[decl.prop] = decl.value;
        }
      });
    } else if (rule.selector === ".dark") {
      rule.walkDecls((decl) => {
        if (decl.prop.startsWith("--")) {
          tempCssVars.dark[decl.prop] = decl.value;
        }
      });
    }
  });

  const finalCssVars = {};

  // Process theme vars
  const outputThemeVars = {};
  const currentThemeVars = tempCssVars.theme;
  const defaultThemeSubVars = defaultCssVars.theme || {};
  for (const prop in currentThemeVars) {
    if (
      !defaultThemeSubVars.hasOwnProperty(prop) ||
      currentThemeVars[prop] !== defaultThemeSubVars[prop]
    ) {
      outputThemeVars[prop] = currentThemeVars[prop];
    }
  }
  if (Object.keys(outputThemeVars).length > 0) {
    finalCssVars.theme = outputThemeVars;
  }

  // Process light vars
  const outputLightVars = {};
  const currentLightVars = tempCssVars.light;
  const defaultLightSubVars = defaultCssVars.light || {};
  for (const prop in currentLightVars) {
    if (
      !defaultLightSubVars.hasOwnProperty(prop) ||
      currentLightVars[prop] !== defaultLightSubVars[prop]
    ) {
      outputLightVars[prop] = currentLightVars[prop];
    }
  }
  if (Object.keys(outputLightVars).length > 0) {
    finalCssVars.light = outputLightVars;
  }

  // Process dark vars
  const outputDarkVars = {};
  const currentDarkVars = tempCssVars.dark;
  const defaultDarkSubVars = defaultCssVars.dark || {};
  for (const prop in currentDarkVars) {
    if (
      !defaultDarkSubVars.hasOwnProperty(prop) ||
      currentDarkVars[prop] !== defaultDarkSubVars[prop]
    ) {
      outputDarkVars[prop] = currentDarkVars[prop];
    }
  }
  if (Object.keys(outputDarkVars).length > 0) {
    finalCssVars.dark = outputDarkVars;
  }

  return { cssVars: finalCssVars, css };
}

module.exports = {
  extractCssDetails,
};
