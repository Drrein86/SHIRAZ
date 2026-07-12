import { prisma } from "@/lib/prisma";

export async function subscribeNewsletter(email: string) {
  const normalized = email.trim().toLowerCase();
  return prisma.newsletterSubscriber.upsert({
    where: { email: normalized },
    create: { email: normalized },
    update: {},
  });
}

export async function getSubscriberCount() {
  return prisma.newsletterSubscriber.count();
}

export async function getNewsletterSubscribers(limit = 200) {
  return prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
