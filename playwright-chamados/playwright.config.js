const { defineConfig } = require('@playwright/test');

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;

module.exports = defineConfig({
  testDir: './tests',
  use: {
    browserName: 'chromium',
    launchOptions: executablePath ? { executablePath } : {}
  }
});
