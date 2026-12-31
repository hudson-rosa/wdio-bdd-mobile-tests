import 'dotenv/config';

export const shared = {
  runner: 'local' as const,
  // Order matters: activation must run first.
  specs: [[
    '../tests/features/activation.feature',
    '../tests/features/login.feature',
    '../tests/features/push-approval.feature',
  ]],
  maxInstances: 1,
  framework: 'cucumber',
  reporters: ['spec'],
  services: ['appium'] as ['appium'],
  waitforTimeout: 15000,
  cucumberOpts: {
    require: ['./tests/steps/**/*.ts'],
    timeout: 120000,
  },
};
