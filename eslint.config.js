import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";
import prettier from "eslint-config-prettier";
import globals from "globals";

export default [
  { ignores: ["dist/**", "node_modules/**", ".yarn/**"] },
  js.configs.recommended,
  ...pluginVue.configs["flat/essential"],
  prettier,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser }
    },
    rules: {
      "vue/multi-word-component-names": "off"
    }
  },
  {
    // Templates are Pug, which eslint-plugin-vue cannot parse, so bindings
    // used only in the template look unused to ESLint.
    files: ["**/*.vue"],
    rules: { "no-unused-vars": "off" }
  },
  {
    files: ["*.config.js"],
    languageOptions: { globals: { ...globals.node } }
  }
];
