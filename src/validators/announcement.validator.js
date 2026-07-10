import Joi from 'joi';

export const createAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(120).required(),
  description: Joi.string().min(5).max(2000).required(),
  price: Joi.number().integer().min(0).required(),
  category: Joi.string().valid('sale', 'rent', 'service', 'other').required(),
  contactInfo: Joi.string().min(3).max(150).required(),
});

export const updateAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(120),
  description: Joi.string().min(5).max(2000),
  price: Joi.number().integer().min(0),
  category: Joi.string().valid('sale', 'rent', 'service', 'other'),
  contactInfo: Joi.string().min(3).max(150),
})
  .min(1)
  .messages({
    'object.min': 'At least one field must be provided',
  });
