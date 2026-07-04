import { prisma } from "@/lib/prisma";

export async function getCustomers() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { orders: true } },
      orders: {
        take: 1,
        orderBy: { createdAt: "desc" },
        select: { total: true, createdAt: true, orderNumber: true },
      },
    },
  });
}

export async function getCustomerById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        include: { items: true },
      },
    },
  });
}
