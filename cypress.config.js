const { defineConfig } = require("cypress");

module.exports = defineConfig({
   viewportWidth: 1920,
    viewportHeight: 1080,
  e2e: {
    baseUrl: "https://playground.bondaracademy.com/pages/iot-dashboard",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
