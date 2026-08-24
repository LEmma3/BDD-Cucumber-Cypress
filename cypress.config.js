const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const addCucumberPreprocessorPlugin = require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild").createEsbuildPlugin;

module.exports = defineConfig({
  //allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://practicesoftwaretesting.com/', 
    specPattern: "**/*.feature",
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 6000,
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config); 
                    on(
                      "file:preprocessor",  
                      createBundler({         
                        plugins: [createEsbuildPlugin(config)],      
                      })
                    );     
      return config;
    },
  },
});

