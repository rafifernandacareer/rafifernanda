import tseslint from 'eslint/";
import next from 'eslint/";
import pluginReact from 'eslint/";
import pluginReactHooks from 'eslint/";

/** @type {import('eslint').Linter.Config} */
const config = [
  { languageOptions: { sourceType: 'module' } },
  ...tseslint.configs.recommended,
  ...next.configs.recommended,
  ...pluginReact.configs.recommended,
  pluginReactHooks.configs.recommended,
  { rules: { 'react-hooks/exhaustive-deps': 'warn' } }
];

export default config;
