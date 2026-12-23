const globals = require('globals');

module.exports = [
    { ignores: ['dist/', 'build/'] },
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: globals.node
        },
        rules: {
            'no-const-assign': 'error',
            'no-this-before-super': 'error',
            'no-undef': 'error',
            'no-unreachable': 'error',
            'no-unused-vars': ['warn', { caughtErrors: 'none' }],
            'constructor-super': 'error',
            'valid-typeof': 'error',
            'semi': ['error', 'always']
        }
    }
];
