import { defineConfig } from '@playwright/test';
import { getEnvConfig } from './src/config/envManager';

const envConfig = getEnvConfig();

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 2,
  reporter: [
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],
  use: {
    baseURL: envConfig.baseURL,
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  },
});