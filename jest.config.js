module.exports = {
  globals: {
    BASE_URL: 'http://localhost:3000',
    TEST_USER: {
      email: `${Date.now()}@g.com`,
      password: '666888'
    }
  },
  testEnvironment: "node",
  coveragePathIgnorePatterns: ["/node_modules/"],
};
