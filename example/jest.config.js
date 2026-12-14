module.exports = {
  preset: '@react-native/jest-preset',
  moduleNameMapper: {
    // The example resolves the library from the repo root, like Metro does
    '^react-native-share-menu$': '<rootDir>/../src/index',
  },
};
