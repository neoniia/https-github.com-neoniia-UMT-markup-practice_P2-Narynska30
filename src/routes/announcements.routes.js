import { Router } from 'express';
import {
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncementById,
  getAnnouncements,
  updateAnnouncement,
} from '../controllers/announcements.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { upload } from '../middleware/upload.middleware.js';
import { validateBody } from '../middleware/validateBody.middleware.js';
import ctrlWrapper from '../utils/ctrlWrapper.js';
import {
  createAnnouncementSchema,
  updateAnnouncementSchema,
} from '../validators/announcement.validator.js';

const announcementsRouter = Router();

/**
 * @swagger
 * /announcements:
 *   get:
 *     summary: Get announcements list
 *     tags: [Announcements]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of announcements per page
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [sale, rent, service, other]
 *         description: Filter by category
 *     responses:
 *       200:
 *         description: Announcements list
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AnnouncementsListResponse'
 */
announcementsRouter.get('/', ctrlWrapper(getAnnouncements));

/**
 * @swagger
 * /announcements/{id}:
 *   get:
 *     summary: Get announcement by id
 *     tags: [Announcements]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Announcement details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Announcement'
 *       404:
 *         description: Announcement not found
 */
announcementsRouter.get('/:id', ctrlWrapper(getAnnouncementById));

/**
 * @swagger
 * /announcements:
 *   post:
 *     summary: Create announcement with optional photo
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/CreateAnnouncementMultipartRequest'
 *     responses:
 *       201:
 *         description: Announcement created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Announcement'
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
announcementsRouter.post(
  '/',
  authenticate,
  upload.single('photo'),
  validateBody(createAnnouncementSchema),
  ctrlWrapper(createAnnouncement)
);

/**
 * @swagger
 * /announcements/{id}:
 *   patch:
 *     summary: Update announcement with optional photo
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/UpdateAnnouncementMultipartRequest'
 *     responses:
 *       200:
 *         description: Announcement updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Announcement'
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Announcement not found
 */
announcementsRouter.patch(
  '/:id',
  authenticate,
  upload.single('photo'),
  validateBody(updateAnnouncementSchema, { allowOnlyFile: true }),
  ctrlWrapper(updateAnnouncement)
);

/**
 * @swagger
 * /announcements/{id}:
 *   delete:
 *     summary: Delete announcement
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       204:
 *         description: Announcement deleted
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Announcement not found
 */
announcementsRouter.delete('/:id', authenticate, ctrlWrapper(deleteAnnouncement));

export default announcementsRouter;
