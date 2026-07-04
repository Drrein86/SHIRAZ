"use server";

import { revalidatePath } from "next/cache";
import { updateOrderStatus } from "@/lib/db/orders";
import type { OrderStatus } from "@prisma/client";

export async function setOrderStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "PENDING") as OrderStatus;
  await updateOrderStatus(id, status);
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
}
