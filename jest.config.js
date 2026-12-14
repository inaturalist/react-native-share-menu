module.exports = {
  projects: [
    {
      displayName: 'library',
      preset: '@react-native/jest-preset',
      modulePathIgnorePatterns: [
        '<rootDir>/example/node_modules',
        '<rootDir>/lib/',
      ],
      testPathIgnorePatterns: ['/node_modules/', '<rootDir>/example/'],
    },
    '<rootDir>/example',
  ],
};
