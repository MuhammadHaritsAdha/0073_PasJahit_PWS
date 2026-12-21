const swaggerUi = require('swagger-ui-express');
const openapiDocument = require('./openapi.json');

const CSS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui.min.css';
const JS_URLS = [
  'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-bundle.js',
  'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-standalone-preset.js'
];

const swaggerUiOptions = {
  customCssUrl: CSS_URL,
  customJs: JS_URLS,
  customSiteTitle: 'PasJahit REST API Docs'
};

module.exports = { swaggerUi, openapiDocument, swaggerUiOptions };