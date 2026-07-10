import logger from '../logger.js';

export const errorMiddleware = (error, req, res, next) => {
  logger.error({ err: error, path: req.path }, 'Unhandled error');

  const status = error.status || 500;
  const message = error.status ? error.message : 'Internal server error';

  res.status(status).json({ message });
};
