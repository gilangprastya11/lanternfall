// Catches misspelt names, missing imports and leftovers. Run: npx eslint src
const browser =
  'window document navigator localStorage performance console requestAnimationFrame setTimeout clearTimeout setInterval URL Blob Worker Audio AudioBuffer OfflineAudioContext IntersectionObserver'.split(
    ' ',
  );
module.exports = [
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: Object.fromEntries([...browser, 'postMessage', 'self', 'onmessage'].map(n => [n, 'writable'])),
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': ['warn', { args: 'none' }],
      'no-dupe-keys': 'error',
      'no-const-assign': 'error',
    },
  },
];
