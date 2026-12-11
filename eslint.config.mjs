// eslint-config.mjs
import tseslint from "eslint"
import tseslintNext from "eslint-config-next"
import eslintPluginReact from "eslint-plugin-react"

const eslintConfig = 
  ...tseslintNext,
  plugins: {
    react: eslintPluginReact,
  },
  rules: {
    "react/jsx-keywords": ["error", {"ensureJSXAttribute": true, "forbidInJSX": false}],
    "react/jsx-no-target-blank": ["warn", { "forbid": ["_blank"] }],
    "react-hooks/exhaustive-deps": ["warn", { "allowUnused": true }],
  },
  languageOptions: {
    ecmaVersion: 2024,
    sourceType: "module",
  },

export default eslintConfig;
