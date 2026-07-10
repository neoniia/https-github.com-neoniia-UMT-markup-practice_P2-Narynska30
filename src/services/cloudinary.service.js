import fs from 'node:fs/promises';
import { v2 as cloudinary } from 'cloudinary';
import logger from '../logger.js';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const removeLocalFile = async filePath => {
  try {
    await fs.unlink(filePath);
  } catch (error) {
    logger.warn({ err: error, filePath }, 'Failed to remove temporary file');
  }
};

export const uploadAnnouncementImage = async filePath => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'announcements',
      resource_type: 'image',
    });

    logger.info({ imageUrl: result.secure_url }, 'Photo uploaded to Cloudinary');

    return result.secure_url;
  } finally {
    await removeLocalFile(filePath);
  }
};
