import { defineConfig } from "cypress";
import codeCoverageTask from '@cypress/code-coverage/task.js';
export default defineConfig({
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
    },
    setupNodeEvents(on, config) {
      codeCoverageTask(on, config);
      return config;
    },
    specPattern: 'cypress/component/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/component.js',
  },

  e2e: {
    // Optional: leave E2E config empty or setup later
    baseUrl: 'http://localhost:5173',
  },
});