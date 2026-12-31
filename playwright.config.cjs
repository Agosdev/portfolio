const { defineConfig } = require("@playwright/test");
const live = process.env.CHECK_LIVE === "1";
const baseURL = live
  ? "https://agosdev.github.io/portfolio/"
  : "http://127.0.0.1:4457/portfolio/";
module.exports = defineConfig({
  testDir: "e2e",
  workers: 1,
  webServer: live
    ? undefined
    : {
        command:
          "python3 -m http.server 4457 --bind 127.0.0.1 --directory .build",
        url: baseURL,
        stderr: "ignore",
      },
  use: {
    baseURL,
    channel: process.platform === "darwin" ? "chrome" : undefined,
  },
});
