// These suites mock transport and persistence and must never contact live services.
process.env.NODE_ENV = 'test';
const base = require('./jest.config.js');
module.exports = {
  ...base,
  testMatch: [
    '<rootDir>/__tests__/salesInquiryPipeline.test.ts',
    '<rootDir>/__tests__/partnerPipeline.test.tsx',
    '<rootDir>/__tests__/signal-subscription-email.test.ts',
    '<rootDir>/__tests__/outbound-email.test.ts',
  ],
  globals: {
    'ts-jest': { tsconfig: { jsx: 'react-jsx', module: 'CommonJS', moduleResolution: 'Node' } },
  },
};
