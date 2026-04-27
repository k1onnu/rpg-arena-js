module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],  
  collectCoverageFrom: [
    'src/**/*.js',                     
    '!src/index.js'
  ],
  coverageThreshold: {
    global: {
      lines: 70,
      statements: 70,
      functions: 70,
      branches: 60
    }
  }
};