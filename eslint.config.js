import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'public/**/*', 'node_modules/**/*', 'app.js', 'server.js', 'firebase-client.js']
  },
  firebaseRulesPlugin.configs['flat/recommended']
];
