import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createStore = async (req, res) => {
  const { name, email, address, ownerId } = req.body;

  const store = await prisma.store.create({
    data: { name, email, address, ownerId },
  });

  res.json(store);
};

export const listStores = async (req, res) => {
  const stores = await prisma.store.findMany({
    include: { ratings: true },
  });

  const formatted = stores.map((s) => ({
    id: s.id,
    name: s.name,
    email: s.email,
    address: s.address,
    avgRating:
      s.ratings.reduce((acc, r) => acc + r.rating, 0) / s.ratings.length || 0,
  }));

  res.json(formatted);
};
