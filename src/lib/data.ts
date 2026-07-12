import type { Locale } from "@/i18n/config";

export type Localized = Record<Locale, string>;

export type Category = {
  slug: string;
  name: Localized;
  image: string;
  count: number;
};

export type Product = {
  slug: string;
  name: Localized;
  category: string;
  material: Localized;
  description?: Localized;
  price: number;
  compareAt?: number;
  image: string;
  hoverImage: string;
  stock: number;
  isNew?: boolean;
};

export type Article = {
  slug: string;
  title: Localized;
  excerpt: Localized;
  content?: Localized;
  category: Localized;
  image: string;
  date: string;
  readingMinutes: number;
};

export type LookbookItem = {
  id: string;
  image: string;
  span: "tall" | "wide" | "square";
};

export const categories: Category[] = [
  {
    slug: "earrings",
    name: { he: "עגילים", en: "Earrings" },
    image: "photo-1635767798638-3e25273a8236",
    count: 48,
  },
  {
    slug: "necklaces",
    name: { he: "שרשראות", en: "Necklaces" },
    image: "photo-1599643478518-a784e5dc4c8f",
    count: 36,
  },
  {
    slug: "rings",
    name: { he: "טבעות", en: "Rings" },
    image: "photo-1605100804763-247f67b3557e",
    count: 52,
  },
  {
    slug: "bracelets",
    name: { he: "צמידים", en: "Bracelets" },
    image: "photo-1611591437281-460bfbe1220a",
    count: 29,
  },
  {
    slug: "piercing",
    name: { he: "פירסינג", en: "Piercing" },
    image: "photo-1601121141461-9d6647bca1ed",
    count: 24,
  },
];

export const products: Product[] = [
  {
    slug: "bold-hoops",
    name: { he: "חישוקי זהב Bold", en: "Bold Gold Hoops" },
    category: "earrings",
    material: { he: "זהב 14K", en: "14K Gold" },
    price: 690,
    stock: 12,
    image: "photo-1515562141207-7a88fb7ce338",
    hoverImage: "photo-1635767798638-3e25273a8236",
    isNew: true,
  },
  {
    slug: "pearl-necklace",
    name: { he: "שרשרת פנינה", en: "Pearl Necklace" },
    category: "necklaces",
    material: { he: "כסף 925 · פנינה", en: "925 Silver · Pearl" },
    price: 540,
    compareAt: 680,
    stock: 8,
    image: "photo-1599643478518-a784e5dc4c8f",
    hoverImage: "photo-1620656798579-1984d9e87df7",
  },
  {
    slug: "chain-bracelet",
    name: { he: "צמיד חוליות", en: "Chain Bracelet" },
    category: "bracelets",
    material: { he: "זהב 14K", en: "14K Gold" },
    price: 480,
    stock: 15,
    image: "photo-1573408301185-9146fe634ad0",
    hoverImage: "photo-1611591437281-460bfbe1220a",
  },
  {
    slug: "signet-ring",
    name: { he: "טבעת חותם", en: "Signet Ring" },
    category: "rings",
    material: { he: "זהב 14K", en: "14K Gold" },
    price: 620,
    stock: 6,
    image: "photo-1605100804763-247f67b3557e",
    hoverImage: "photo-1611652022419-a9419f74343d",
    isNew: true,
  },
  {
    slug: "mini-hoops",
    name: { he: "חישוקים קטנים", en: "Mini Hoops" },
    category: "earrings",
    material: { he: "זהב 14K", en: "14K Gold" },
    price: 320,
    stock: 20,
    image: "photo-1608042314453-ae338d80c427",
    hoverImage: "photo-1617038220319-276d3cfab638",
  },
  {
    slug: "ear-cuff",
    name: { he: "אר קאף", en: "Ear Cuff" },
    category: "piercing",
    material: { he: "זהב 14K", en: "14K Gold" },
    price: 260,
    stock: 10,
    image: "photo-1601121141461-9d6647bca1ed",
    hoverImage: "photo-1617038260897-41a1f14a8ca0",
  },
  {
    slug: "solitaire-ring",
    name: { he: "טבעת סוליטר", en: "Solitaire Ring" },
    category: "rings",
    material: { he: "זהב 14K · יהלום", en: "14K Gold · Diamond" },
    price: 1290,
    stock: 3,
    image: "photo-1602752250015-52934bc45613",
    hoverImage: "photo-1596944924616-7b38e7cfac36",
  },
  {
    slug: "pendant-necklace",
    name: { he: "שרשרת תליון", en: "Pendant Necklace" },
    category: "necklaces",
    material: { he: "זהב 14K", en: "14K Gold" },
    price: 450,
    compareAt: 560,
    stock: 9,
    image: "photo-1512201078372-9c6b2a0d528a",
    hoverImage: "photo-1490481651871-ab68de25d43d",
  },
];

export const featuredProducts = products;

export const lookbook: LookbookItem[] = [
  { id: "lb1", image: "photo-1531995811006-35cb42e1a022", span: "tall" },
  { id: "lb2", image: "photo-1524504388940-b1c1722653e1", span: "square" },
  { id: "lb3", image: "photo-1490481651871-ab68de25d43d", span: "square" },
  { id: "lb4", image: "photo-1506630448388-4e683c67ddb0", span: "wide" },
  { id: "lb5", image: "photo-1596944924616-7b38e7cfac36", span: "square" },
  { id: "lb6", image: "photo-1512201078372-9c6b2a0d528a", span: "tall" },
];

export const articles: Article[] = [
  {
    slug: "how-to-layer-necklaces",
    title: {
      he: "האומנות של שכבות שרשראות",
      en: "The Art of Layering Necklaces",
    },
    excerpt: {
      he: "מדריך קצר לשילוב אורכים, טקסטורות ומתכות למראה אחד מושלם.",
      en: "A short guide to mixing lengths, textures and metals into one perfect look.",
    },
    category: { he: "סטיילינג", en: "Styling" },
    image: "photo-1617038220319-276d3cfab638",
    date: "2026-06-18",
    readingMinutes: 4,
  },
  {
    slug: "caring-for-gold",
    title: {
      he: "כך שומרים על הזהב שלכן",
      en: "Caring for Your Gold",
    },
    excerpt: {
      he: "טיפים פשוטים שישמרו על הברק של התכשיטים שלכן לאורך שנים.",
      en: "Simple rituals that keep your pieces shining for years to come.",
    },
    category: { he: "טיפוח", en: "Care" },
    image: "photo-1596944924616-7b38e7cfac36",
    date: "2026-05-30",
    readingMinutes: 3,
  },
  {
    slug: "meaning-behind-piercing",
    title: {
      he: "הסיפור שמאחורי הפירסינג",
      en: "The Meaning Behind Piercing",
    },
    excerpt: {
      he: "כל חור הוא פרק. איך לתכנן קורקשן שמספר את הסיפור שלכן.",
      en: "Every piercing is a chapter. How to curate a set that tells your story.",
    },
    category: { he: "מדריך", en: "Guide" },
    image: "photo-1490481651871-ab68de25d43d",
    date: "2026-05-12",
    readingMinutes: 5,
  },
];

export const heroImage = "photo-1531995811006-35cb42e1a022";
export const storeImage = "photo-1441986300917-64674bd600d8";
export const storyImage = "photo-1441986300917-64674bd600d8";

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}
