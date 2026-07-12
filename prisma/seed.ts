import { PrismaClient, ProductStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import { siteContentDefaults } from "../src/lib/db/content";

const prisma = new PrismaClient();

const categories = [
  { slug: "earrings", nameHe: "עגילים", nameEn: "Earrings", image: "photo-1635767798638-3e25273a8236", sortOrder: 1 },
  { slug: "necklaces", nameHe: "שרשראות", nameEn: "Necklaces", image: "photo-1599643478518-a784e5dc4c8f", sortOrder: 2 },
  { slug: "rings", nameHe: "טבעות", nameEn: "Rings", image: "photo-1605100804763-247f67b3557e", sortOrder: 3 },
  { slug: "bracelets", nameHe: "צמידים", nameEn: "Bracelets", image: "photo-1611591437281-460bfbe1220a", sortOrder: 4 },
  { slug: "piercing", nameHe: "פירסינג", nameEn: "Piercing", image: "photo-1601121141461-9d6647bca1ed", sortOrder: 5 },
];

const products = [
  { slug: "bold-hoops", sku: "SH-E-001", nameHe: "חישוקי זהב Bold", nameEn: "Bold Gold Hoops", category: "earrings", materialHe: "זהב 14K", materialEn: "14K Gold", price: 690, image: "photo-1515562141207-7a88fb7ce338", hoverImage: "photo-1635767798638-3e25273a8236", isNew: true, stock: 12 },
  { slug: "pearl-necklace", sku: "SH-N-001", nameHe: "שרשרת פנינה", nameEn: "Pearl Necklace", category: "necklaces", materialHe: "כסף 925 · פנינה", materialEn: "925 Silver · Pearl", price: 540, compareAt: 680, image: "photo-1599643478518-a784e5dc4c8f", hoverImage: "photo-1620656798579-1984d9e87df7", stock: 8 },
  { slug: "chain-bracelet", sku: "SH-B-001", nameHe: "צמיד חוליות", nameEn: "Chain Bracelet", category: "bracelets", materialHe: "זהב 14K", materialEn: "14K Gold", price: 480, image: "photo-1573408301185-9146fe634ad0", hoverImage: "photo-1611591437281-460bfbe1220a", stock: 15 },
  { slug: "signet-ring", sku: "SH-R-001", nameHe: "טבעת חותם", nameEn: "Signet Ring", category: "rings", materialHe: "זהב 14K", materialEn: "14K Gold", price: 620, image: "photo-1605100804763-247f67b3557e", hoverImage: "photo-1611652022419-a9419f74343d", isNew: true, stock: 6 },
  { slug: "mini-hoops", sku: "SH-E-002", nameHe: "חישוקים קטנים", nameEn: "Mini Hoops", category: "earrings", materialHe: "זהב 14K", materialEn: "14K Gold", price: 320, image: "photo-1608042314453-ae338d80c427", hoverImage: "photo-1617038220319-276d3cfab638", stock: 20 },
  { slug: "ear-cuff", sku: "SH-P-001", nameHe: "אר קאף", nameEn: "Ear Cuff", category: "piercing", materialHe: "זהב 14K", materialEn: "14K Gold", price: 260, image: "photo-1601121141461-9d6647bca1ed", hoverImage: "photo-1617038260897-41a1f14a8ca0", stock: 10 },
  { slug: "solitaire-ring", sku: "SH-R-002", nameHe: "טבעת סוליטר", nameEn: "Solitaire Ring", category: "rings", materialHe: "זהב 14K · יהלום", materialEn: "14K Gold · Diamond", price: 1290, image: "photo-1602752250015-52934bc45613", hoverImage: "photo-1596944924616-7b38e7cfac36", isFeatured: true, stock: 3 },
  { slug: "pendant-necklace", sku: "SH-N-002", nameHe: "שרשרת תליון", nameEn: "Pendant Necklace", category: "necklaces", materialHe: "זהב 14K", materialEn: "14K Gold", price: 450, compareAt: 560, image: "photo-1512201078372-9c6b2a0d528a", hoverImage: "photo-1490481651871-ab68de25d43d", stock: 9 },
];

const articles = [
  {
    slug: "how-to-layer-necklaces",
    titleHe: "האומנות של שכבות שרשראות",
    titleEn: "The Art of Layering Necklaces",
    excerptHe: "מדריך קצר לשילוב אורכים, טקסטורות ומתכות.",
    excerptEn: "A short guide to mixing lengths, textures and metals.",
    contentHe: "שכבות שרשראות הן דרך מושלמת ליצור מראה אישי וייחודי.\n\nהתחילי עם שרשרת קצרה צמודה לצוואר, הוסיפי שרשרת בינונית עם תליון, וסיימי בשרשרת ארוכה.\n\nשלבי מתכות שונות — זהב וכסף — לקבלת מראה מודרני ואופנתי.",
    contentEn: "Layered necklaces are the perfect way to create a personal, unique look.\n\nStart with a short choker, add a medium pendant chain, and finish with a long necklace.\n\nMix metals — gold and silver — for a modern, fashion-forward style.",
    categoryHe: "סטיילינג",
    categoryEn: "Styling",
    image: "photo-1617038220319-276d3cfab638",
    readingMinutes: 4,
  },
  {
    slug: "caring-for-gold",
    titleHe: "כך שומרים על הזהב שלכן",
    titleEn: "Caring for Your Gold",
    excerptHe: "טיפים פשוטים שישמרו על הברק.",
    excerptEn: "Simple rituals that keep your pieces shining.",
    contentHe: "זהב הוא מתכת עמידה, אך דורש טיפול עדין.\n\nהימנעי ממגע עם בושם וקרמים לפני שמים את התכשיט.\n\nאחסני כל פריט בנפרד, במקום יבוש ומוצל.",
    contentEn: "Gold is a durable metal, but it benefits from gentle care.\n\nAvoid contact with perfume and creams before wearing your jewelry.\n\nStore each piece separately in a dry, shaded place.",
    categoryHe: "טיפוח",
    categoryEn: "Care",
    image: "photo-1596944924616-7b38e7cfac36",
    readingMinutes: 3,
  },
  {
    slug: "meaning-behind-piercing",
    titleHe: "הסיפור שמאחורי הפירסינג",
    titleEn: "The Meaning Behind Piercing",
    excerptHe: "כל חור הוא פרק.",
    excerptEn: "Every piercing is a chapter.",
    contentHe: "פירסינג הוא הרבה יותר מקישוט — הוא ביטוי אישי.\n\nב-SHIRAZ אנחנו מלווים אתכן בבחירת המיקום, התכשיט והטיפול הנכון.\n\nכל פריט נבחר בקפידה מזהב 14K וכסף 925.",
    contentEn: "Piercing is more than adornment — it's personal expression.\n\nAt SHIRAZ we guide you through placement, jewelry selection, and proper aftercare.\n\nEvery piece is carefully chosen in 14K gold and 925 silver.",
    categoryHe: "מדריך",
    categoryEn: "Guide",
    image: "photo-1490481651871-ab68de25d43d",
    readingMinutes: 5,
  },
];

async function main() {
  console.log("🌱 Seeding SHIRAZ database...");

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.article.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.siteContent.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();
  await prisma.adminUser.deleteMany();

  const categoryMap: Record<string, string> = {};

  for (const cat of categories) {
    const created = await prisma.category.create({ data: cat });
    categoryMap[cat.slug] = created.id;
  }

  for (const p of products) {
    const { category, image, hoverImage, compareAt, isNew, isFeatured, ...rest } = p;
    await prisma.product.create({
      data: {
        ...rest,
        compareAt: compareAt ?? null,
        isNew: isNew ?? false,
        isFeatured: isFeatured ?? false,
        isSale: !!compareAt,
        status: ProductStatus.PUBLISHED,
        categoryId: categoryMap[category],
        images: {
          create: [
            { url: image, sortOrder: 0, isHover: false },
            { url: hoverImage, sortOrder: 1, isHover: true },
          ],
        },
      },
    });
  }

  for (const a of articles) {
    await prisma.article.create({ data: a });
  }

  await prisma.coupon.create({
    data: {
      code: "WELCOME10",
      type: "percent",
      value: 10,
      minPurchase: 300,
      maxUses: 100,
      active: true,
    },
  });

  const email = (process.env.ADMIN_EMAIL ?? "admin@shiraz.co.il").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "shiraz-admin-2026";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.create({
    data: { email, passwordHash, name: "SHIRAZ Admin" },
  });

  const siteContent = Object.entries(siteContentDefaults).map(([key, val]) => ({
    key,
    labelHe: val.labelHe,
    labelEn: val.labelEn,
    group: val.group,
    valueHe: val.he,
    valueEn: val.en,
  }));

  for (const item of siteContent) {
    await prisma.siteContent.create({ data: item });
  }

  console.log(`✅ Seeded ${categories.length} categories, ${products.length} products, ${articles.length} articles, ${siteContent.length} CMS items`);
  console.log(`🔐 Admin login: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
