import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Express Enterprise Template API',
      version: '0.1.0',
      description: 'API documentation for the template'
    },
    servers: [{ url: 'http://localhost:3000', description: 'Local server' }]
  },
  apis: ['./src/routes/*.js', './src/models/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
