module.exports = [
  require("@eslint/js").configs.recommended,
  { languageOptions: { globals: require("globals").browser } },
];
