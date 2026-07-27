import type { OxfmtConfig } from "oxfmt";

export const config: OxfmtConfig = {
  arrowParens: "always",
  bracketSameLine: false,
  bracketSpacing: true,
  embeddedLanguageFormatting: "auto",
  endOfLine: "lf",
  htmlWhitespaceSensitivity: "css",
  insertFinalNewline: true,
  jsdoc: false,
  jsxSingleQuote: false,
  objectWrap: "preserve",
  printWidth: 120,
  proseWrap: "preserve",
  quoteProps: "as-needed",
  semi: true,
  singleAttributePerLine: false,
  singleQuote: false,
  sortImports: false,
  sortTailwindcss: false,
  tabWidth: 2,
  trailingComma: "all",
  useTabs: false,
  vueIndentScriptAndStyle: true,
  ignorePatterns: ["**/node_modules", "**/dist"],
  overrides: [],

  svelte: {
    allowShorthand: true,
    indentScriptAndStyle: true,
    sortOrder: "options-scripts-markup-styles",
  },

  sortPackageJson: {
    sortScripts: true,
  },
};
