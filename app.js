import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import logger from './src/logger.js';
import swaggerSpec from './src/swagger.js';
import authRouter from './src/routes/auth.routes.js';
import announcementsRouter from './src/routes/announcements.routes.js';
import { errorMiddleware } from './src/middleware/error.middleware.js';
import { notFoundMiddleware } from './src/middleware/notFound.middleware.js';

const app = express();

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(helmet());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      const error = new Error('Not allowed by CORS');
      error.status = 403;
      return callback(error);
    },
  })
);

app.use(
  pinoHttp({
    logger,
  })
);

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'DZ5 API is running',
    docs: '/api-docs',
  });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/auth', authRouter);
app.use('/announcements', announcementsRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
