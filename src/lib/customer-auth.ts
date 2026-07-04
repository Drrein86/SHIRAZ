import { auth } from "@/auth";

export async function getCustomerSession() {
  return auth();
}

export async function requireCustomer() {
  const session = await auth();
  if (!session?.user) throw new Error("UNAUTHORIZED");
  return session;
}
