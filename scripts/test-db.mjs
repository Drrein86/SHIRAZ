/**
 * Quick Supabase / Postgres connectivity check.
 * Usage: node scripts/test-db.mjs
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const url = process.env.DATABASE_URL ?? "";
  if (!url || url.includes("YOUR_")) {
    console.error("❌ DATABASE_URL לא מוגדר — מלאו את .env עם פרטי Supabase");
    process.exit(1);
  }

  await prisma.$queryRaw`SELECT 1`;
  const tables = await prisma.$queryRaw`
    SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename
  `;

  console.log("✅ חיבור ל-Supabase הצליח");
  console.log(`📋 טבלאות קיימות: ${tables.length}`);
  if (tables.length > 0) {
    console.log(tables.map((t) => `   - ${t.tablename}`).join("\n"));
  } else {
    console.log("   (אין טבלאות עדיין — הריצו: npx prisma db push)");
  }
}

main()
  .catch((err) => {
    console.error("❌ שגיאת חיבור:", err.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
