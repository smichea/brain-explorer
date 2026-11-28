import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  use: {
    baseURL: 'http://127.0.0.1:8736',
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
      args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader']
    }
  },
  webServer: {
    command: 'python3 -m http.server 8736 --bind 127.0.0.1 --directory dist',
    url: 'http://127.0.0.1:8736',
    reuseExistingServer: false
  }
});
