import prisma from '../../prisma/client.js';

export const getAnnouncements = async (req, res) => {
  const { search, sort = 'newest', page = 1 } = req.query;
  const perPage = 10;
  const pageNum = Number(page);
  const skip = (pageNum - 1) * perPage;

  const where = {};
  if (search && search.trim() !== '') {
    where.title = {
      contains: search.trim()
    };
  }

  const orderBy = {
    createdAt: sort === 'oldest' ? 'asc' : 'desc'
  };

  const [announcements, total] = await Promise.all([
    prisma.announcement.findMany({ where, orderBy, skip, take: perPage }),
    prisma.announcement.count({ where })
  ]);

  const totalPages = Math.ceil(total / perPage);

  res.json({
    data: announcements,
    pagination: {
      total,
      page: pageNum,
      totalPages,
      perPage
    }
  });
};

export const getAnnouncementById = async (req, res) => {
  const id = Number(req.params.id);
  const announcement = await prisma.announcement.findUniqueOrThrow({
    where: { id }
  });
  res.json(announcement);
};

export const createAnnouncement = async (req, res) => {
  const { title, description, price, category, contactInfo } = req.body;
  const newAnnouncement = await prisma.announcement.create({
    data: {
      title: title.trim(),
      description: description.trim(),
      price: Number(price),
      category,
      contactInfo: contactInfo.trim()
    }
  });
  res.status(201).json(newAnnouncement);
};

export const updateAnnouncement = async (req, res) => {
  const id = Number(req.params.id);
  const updatedAnnouncement = await prisma.announcement.update({
    where: { id },
    data: req.body
  });
  res.json(updatedAnnouncement);
};

export const deleteAnnouncement = async (req, res) => {
  const id = Number(req.params.id);
  await prisma.announcement.delete({
    where: { id }
  });
  res.status(204).end();
};