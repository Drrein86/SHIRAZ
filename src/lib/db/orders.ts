import { prisma } from "@/lib/prisma";
import type { OrderStatus } from "@prisma/client";

export type CreateOrderInput = {
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingMethod?: string;
  userId?: string;
  items: { slug: string; quantity: number }[];
};

function generateOrderNumber(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SH-${ts}-${rand}`;
}

export async function createOrder(input: CreateOrderInput) {
  const products = await prisma.product.findMany({
    where: { slug: { in: input.items.map((i) => i.slug) }, status: "PUBLISHED" },
    include: { images: true },
  });

  const productMap = new Map(products.map((p) => [p.slug, p]));
  let subtotal = 0;

  const orderItems = input.items
    .map((item) => {
      const product = productMap.get(item.slug);
      if (!product) return null;
      if (product.stock < item.quantity) {
        throw new Error("INSUFFICIENT_STOCK");
      }
      subtotal += product.price * item.quantity;
      return {
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        nameHe: product.nameHe,
        nameEn: product.nameEn,
      };
    })
    .filter(Boolean) as {
    productId: string;
    quantity: number;
    price: number;
    nameHe: string;
    nameEn: string;
  }[];

  if (orderItems.length !== input.items.length) throw new Error("NO_VALID_ITEMS");
  if (orderItems.length === 0) throw new Error("NO_VALID_ITEMS");

  const shippingCost = 0;
  const total = subtotal + shippingCost;

  return prisma.order.create({
    data: {
      orderNumber: generateOrderNumber(),
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      customerPhone: input.customerPhone,
      shippingMethod: input.shippingMethod ?? "pickup",
      userId: input.userId,
      subtotal,
      shippingCost,
      total,
      items: { create: orderItems },
    },
    include: { items: true },
  });
}

export async function getOrdersByUser(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
}

export async function markOrderPaid(stripeSessionId: string) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.order.findUnique({
      where: { stripeSessionId },
      include: { items: true },
    });
    if (!existing) throw new Error("ORDER_NOT_FOUND");
    if (existing.paymentStatus === "PAID") return existing;

    for (const item of existing.items) {
      const updated = await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
      if (updated.stock < 0) throw new Error("INSUFFICIENT_STOCK");
    }

    return tx.order.update({
      where: { stripeSessionId },
      data: {
        paymentStatus: "PAID",
        status: "PAID",
        paymentMethod: "stripe",
      },
      include: { items: true },
    });
  });
}

export async function linkStripeSession(orderId: string, stripeSessionId: string) {
  return prisma.order.update({
    where: { id: orderId },
    data: { stripeSessionId, paymentMethod: "stripe" },
  });
}

export async function getOrders() {
  return prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
}

export async function getOrderById(id: string) {
  return prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: true } } },
  });
}

export async function getOrderByNumber(orderNumber: string) {
  return prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });
}

export async function getPaidOrderByNumber(orderNumber: string) {
  return prisma.order.findFirst({
    where: { orderNumber, paymentStatus: "PAID" },
    select: { orderNumber: true, total: true, customerName: true },
  });
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  return prisma.order.update({ where: { id }, data: { status } });
}

export async function getDashboardStats() {
  const [orderCount, productCount, userCount, revenueAgg, recentOrders, topProducts] =
    await Promise.all([
      prisma.order.count(),
      prisma.product.count({ where: { status: "PUBLISHED" } }),
      prisma.user.count(),
      prisma.order.aggregate({ _sum: { total: true }, where: { status: { not: "CANCELLED" } } }),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { items: true },
      }),
      prisma.orderItem.groupBy({
        by: ["productId"],
        _sum: { quantity: true },
        orderBy: { _sum: { quantity: "desc" } },
        take: 5,
      }),
    ]);

  const productIds = topProducts.map((t) => t.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, nameHe: true, nameEn: true, slug: true },
  });
  const productNameMap = new Map(products.map((p) => [p.id, p]));

  return {
    orderCount,
    productCount,
    customerCount: userCount,
    revenue: revenueAgg._sum.total ?? 0,
    recentOrders,
    topProducts: topProducts.map((t) => ({
      product: productNameMap.get(t.productId),
      quantity: t._sum.quantity ?? 0,
    })),
  };
}
