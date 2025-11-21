import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const submitRating = async (req, res) => {
  const { storeId, rating } = req.body;

  const existing = await prisma.rating.findFirst({
    where: { storeId, userId: req.user.id },
  });

  if (existing) {
    const updated = await prisma.rating.update({
      where: { id: existing.id },
      data: { rating },
    });
    return res.json(updated);
  }

  const newRating = await prisma.rating.create({
    data: { storeId, userId: req.user.id, rating },
  });

  res.json(newRating);
};

export const getStoreRatings = async (req, res) => {
  const { storeId } = req.params;

  const ratings = await prisma.rating.findMany({
    where: { storeId: Number(storeId) },
  });

  const avg =
    ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length || 0;

  res.json({ ratings, average: avg });
};
