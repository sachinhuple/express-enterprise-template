import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger.js';
import authRoutes from './routes/auth.js';
import traceMiddleware from './middleware/trace.js';
import pinoHttp from 'pino-http';
import logger from './utils/logger.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());

// correlation id / trace middleware
app.use(traceMiddleware);

// attach pino http logger (adds req.log)
app.use(pinoHttp({ logger }));

// serve swagger UI
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

// routes
app.use('/api/v1/auth', authRoutes);

// health
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info({ port: PORT }, 'Server started');
});
