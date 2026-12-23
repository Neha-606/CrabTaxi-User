
module.exports = {
  root: true,
  extends: '@react-native',
  env: {
    jest: true,
  },
  overrides: [
    {
      files: ['jest.setup.js', '__tests__/**/*'],
      env: {
        jest: true,
      },
    },
  ],
};
