import { prisma } from "@/lib/prisma";

export async function saveContactMessage(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}) {
  return prisma.contactMessage.create({ data });
}

export async function getRecentContactMessages(limit = 50) {
  return prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
