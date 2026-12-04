import { defineConfig, devices, type ReporterDescription } from '@playwright/test';
import path from 'node:path';
import { getPlaywrightRunDirectory } from './playwright-run-reporter';

const runDirectoryEnvironmentVariable = 'PLAYWRIGHTZERO_RUN_DIRECTORY';
const existingRunDirectory = process.env[runDirectoryEnvironmentVariable];
const isWorkerProcess = process.env.TEST_WORKER_INDEX !== undefined;
const runDirectory = isWorkerProcess && existingRunDirectory
  ? path.resolve(existingRunDirectory)
  : getPlaywrightRunDirectory(path.dirname(__filename));
process.env[runDirectoryEnvironmentVariable] = runDirectory;
const reporters: ReporterDescription[] = process.argv.includes('--list')
  ? [['list']]
  : [
    ['list'],
    ['./playwright-run-reporter.ts', { runDirectory }],
    ['html', { outputFolder: path.join(runDirectory, 'html'), open: 'never' }],
    ['json', { outputFile: path.join(runDirectory, 'report.json') }],
  ];
const pomTestMatch = [
  '**/*pomTests.spec.ts',
  '**/*datepickertests.spec.ts',
  '**/*modalAndOverlays.spec.ts',
  '**/*dashboardtests.spec.ts',
  '**/*navigationtests.spec.ts',
  '**/*smartTableTests.spec.ts',
  '**/*tooltips.spec.ts',
  '**/*dialog.spec.ts',
];

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  testMatch: pomTestMatch,
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters. */
  reporter: reporters,
  /* Keep screenshots, traces, and other test artifacts with this run's reports. */
  outputDir: path.join(runDirectory, 'test-results'),
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
     baseURL: 'https://playground.bondaracademy.com/', 
  },

  /* Configure projects for major browsers 
  npx playwright test --project="POM Tests - Chrome"*/
  projects: [
    {
      name: "POM Tests - chrome",
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: "POM Tests - Firefox",
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: "POM Tests - WebKit",
      use: { ...devices['Desktop Safari'] },
    },
    /*
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
