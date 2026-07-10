import prisma from '../../prisma/client.js';
import logger from '../logger.js';
import { uploadAnnouncementImage } from '../services/cloudinary.service.js';

const parseId = value => Number.parseInt(value, 10);

export const getAnnouncements = async (req, res) => {
  const page = Math.max(parseId(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseId(req.query.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;
  const category = req.query.category;

  const where = category ? { category } : {};

  const [items, totalItems] = await Promise.all([
    prisma.announcement.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    }),
    prisma.announcement.count({ where }),
  ]);

  res.json({
    items,
    page,
    limit,
    totalItems,
    totalPages: Math.ceil(totalItems / limit),
  });
};

export const getAnnouncementById = async (req, res) => {
  const id = parseId(req.params.id);

  const announcement = await prisma.announcement.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  if (!announcement) {
    return res.status(404).json({ message: 'Announcement not found' });
  }

  res.json(announcement);
};

export const createAnnouncement = async (req, res) => {
  let imageUrl;

  if (req.file) {
    imageUrl = await uploadAnnouncementImage(req.file.path);
    logger.info({ userId: req.user.id, imageUrl }, 'Photo uploaded for announcement creation');
  }

  const announcement = await prisma.announcement.create({
    data: {
      ...req.body,
      price: Number(req.body.price),
      imageUrl,
      userId: req.user.id,
    },
  });

  logger.info(
    { announcementId: announcement.id, userId: req.user.id },
    'Announcement created'
  );

  res.status(201).json(announcement);
};

export const updateAnnouncement = async (req, res) => {
  const id = parseId(req.params.id);

  const existingAnnouncement = await prisma.announcement.findUnique({
    where: { id },
  });

  if (!existingAnnouncement) {
    return res.status(404).json({ message: 'Announcement not found' });
  }

  if (existingAnnouncement.userId !== req.user.id) {
    return res.status(403).json({ message: 'You can update only your own announcements' });
  }

  let imageUrl;

  if (req.file) {
    imageUrl = await uploadAnnouncementImage(req.file.path);
    logger.info({ announcementId: id, imageUrl }, 'Photo uploaded for announcement update');
  }

  const data = {
    ...req.body,
  };

  if (data.price !== undefined) {
    data.price = Number(data.price);
  }

  if (imageUrl) {
    data.imageUrl = imageUrl;
  }

  const announcement = await prisma.announcement.update({
    where: { id },
    data,
  });

  res.json(announcement);
};

export const deleteAnnouncement = async (req, res) => {
  const id = parseId(req.params.id);

  const existingAnnouncement = await prisma.announcement.findUnique({
    where: { id },
  });

  if (!existingAnnouncement) {
    return res.status(404).json({ message: 'Announcement not found' });
  }

  if (existingAnnouncement.userId !== req.user.id) {
    return res.status(403).json({ message: 'You can delete only your own announcements' });
  }

  await prisma.announcement.delete({ where: { id } });

  res.status(204).send();
};
