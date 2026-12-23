module.exports = {
  preset: 'react-native',

  setupFiles: ['./jest.setup.js'],

  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native|@react-navigation|react-native-vector-icons|react-native-drawer-layout|react-native-reanimated|react-native-worklets)/)',
  ],
};