import dotenv from 'dotenv';
dotenv.config();

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ...devices['Desktop Chrome']
  },
  projects: [
    {
      name: 'saucedemo',
      testMatch: '**/saucedemo/**/*.spec.ts',
      use: { baseURL: process.env.SAUCE_BASE_URL || 'https://www.saucedemo.com' }
    },
    {
      name: 'rahulshetty',
      testMatch: '**/rahulshetty/**/*.spec.ts',
      use: { baseURL: process.env.RAHUL_BASE_URL || 'https://rahulshettyacademy.com/client' }
    }
  ]
});
