export const validateBody = (schema, options = {}) => {
  return (req, res, next) => {
    const hasBodyFields = Object.keys(req.body || {}).length > 0;

    if (options.allowOnlyFile && req.file && !hasBodyFields) {
      return next();
    }

    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });

    if (error) {
      return res.status(400).json({
        message: 'Validation error',
        details: error.details.map(detail => detail.message),
      });
    }

    req.body = value;
    next();
  };
};
