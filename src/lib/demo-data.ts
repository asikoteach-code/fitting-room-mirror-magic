import type { Category, KioskDevice, Product, Store } from "./types";

const palette = {
  camel: { name: "Camel", hex: "#B9A078" },
  ivory: { name: "Ivory", hex: "#F1EEE7" },
  black: { name: "Black", hex: "#242424" },
  denim: { name: "Light wash", hex: "#91A4B5" },
  sage: { name: "Sage", hex: "#8B9481" },
  champagne: { name: "Champagne", hex: "#D4BEA0" },
};

const images = {
  coat: "/images/product-camel-coat.jpg",
  blazer: "/images/product-black-blazer.jpg",
  shirt: "/images/product-white-shirt.jpg",
  denim: "/images/product-denim.jpg",
  dress: "/images/product-satin-dress.jpg",
  knit: "/images/product-cashmere.jpg",
};

const productNames = [
  "Aria Belted Wool Coat", "The Sculpted Blazer", "Essential Cotton Shirt", "Straight Leg Denim", "Lumière Satin Dress", "Cloud Cashmere Knit",
  "Milano Longline Coat", "Noir Double-Breasted Blazer", "Everyday Poplin Shirt", "Vintage Straight Jean", "Bias Cut Midi Dress", "Soft Structure Crewneck",
  "Copenhagen Wrap Coat", "Tailored Hourglass Blazer", "Relaxed Oxford Shirt", "High Rise Wide Denim", "Serene Slip Dress", "Ribbed Cashmere Sweater",
  "Belted Weekend Coat", "The Evening Blazer", "Crisp Signature Shirt", "Washed Column Jean", "Champagne Drape Dress", "Oatmeal Knit Polo",
  "Atelier Camel Coat", "Single-Breasted Blazer", "Fluid Cotton Shirt", "Classic Slim Denim", "Sculpted Satin Dress", "Featherweight Knit",
] as const;

const imageList = [images.coat, images.blazer, images.shirt, images.denim, images.dress, images.knit];
const colorList = [
  [palette.camel, palette.black], [palette.black, palette.ivory], [palette.ivory, palette.sage],
  [palette.denim, palette.black], [palette.champagne, palette.black], [palette.ivory, palette.camel],
];

export const initialProducts: Product[] = productNames.map((name, index) => {
  const group = index % 3 === 0 ? "Men" : index % 3 === 1 ? "Women" : "Kids";
  const image = imageList[index % imageList.length] ?? images.coat;
  return {
    id: `product-${index + 1}`,
    name,
    description: "Considered proportions, a refined silhouette and an effortlessly comfortable fit. Crafted for the modern wardrobe.",
    price: [189, 129, 79, 95, 149, 110][index % 6] ?? 99,
    category: group,
    type: ["Outerwear", "Tailoring", "Shirts", "Denim", "Dresses", "Knitwear"][index % 6] ?? "Apparel",
    image,
    images: [image],
    colors: colorList[index % colorList.length] ?? [palette.camel],
    sizes: group === "Kids" ? ["6Y", "8Y", "10Y", "12Y"] : ["XS", "S", "M", "L", "XL"],
    sku: `AT-${String(index + 1).padStart(4, "0")}`,
    stock: 4 + ((index * 7) % 32),
    enabled: index !== 27,
    featured: index < 5 || index === 9,
    aiStatus: index === 8 ? "processing" : index === 14 ? "pending" : index === 27 ? "failed" : "ready",
    tryOns: 28 + ((index * 47) % 420),
  };
});

export const initialCategories: Category[] = [
  { id: "cat-women", name: "Women", group: "Women", image: "/images/fittora-women.jpg", description: "Fluid silhouettes and modern essentials.", enabled: true },
  { id: "cat-men", name: "Men", group: "Men", image: "/images/fittora-men.jpg", description: "Considered tailoring and elevated staples.", enabled: true },
  { id: "cat-kids", name: "Kids", group: "Kids", image: "/images/fittora-kids.jpg", description: "Comfortable pieces for every day.", enabled: true },
  { id: "cat-new", name: "New Arrivals", group: "Collection", image: "/images/product-white-shirt.jpg", description: "The latest edit, curated for now.", enabled: true },
  { id: "cat-featured", name: "Featured Collection", group: "Collection", image: "/images/product-camel-coat.jpg", description: "Our most loved pieces, all in one place.", enabled: true },
];

export const initialKiosks: KioskDevice[] = [
  { id: "kiosk-1", name: "Atelier Main Floor", location: "Entrance · Level 1", code: "FIT-7K2P-9Q", online: true, enabled: true, idleTimeout: 60, sessionDuration: 180, lastSeen: "Online now" },
  { id: "kiosk-2", name: "Women’s Studio", location: "Women’s · Level 2", code: "FIT-4M8R-2A", online: true, enabled: true, idleTimeout: 45, sessionDuration: 240, lastSeen: "Online now" },
  { id: "kiosk-3", name: "Fitting Lounge", location: "Fitting rooms · Level 1", code: "FIT-6D3N-5L", online: false, enabled: false, idleTimeout: 60, sessionDuration: 180, lastSeen: "18 min ago" },
];

export const demoStores: Store[] = [
  { id: "store-atelier", name: "Atelier No. 8", slug: "atelier-no-8", location: "Tashkent", plan: "Flagship", status: "active", products: 30, tryOns: 12840, kiosks: 3, monthlyRevenue: 1200 },
  { id: "store-noma", name: "NOMA Studio", slug: "noma-studio", location: "Almaty", plan: "Boutique", status: "active", products: 18, tryOns: 8240, kiosks: 2, monthlyRevenue: 600 },
  { id: "store-form", name: "FORME", slug: "forme", location: "Dubai", plan: "Studio", status: "suspended", products: 12, tryOns: 3160, kiosks: 1, monthlyRevenue: 0 },
];

export const weeklyActivity = [
  { day: "Mon", tryOns: 214, sessions: 142 }, { day: "Tue", tryOns: 268, sessions: 175 },
  { day: "Wed", tryOns: 242, sessions: 160 }, { day: "Thu", tryOns: 326, sessions: 211 },
  { day: "Fri", tryOns: 388, sessions: 254 }, { day: "Sat", tryOns: 472, sessions: 318 },
  { day: "Sun", tryOns: 405, sessions: 267 },
];

export const monthlyActivity = [
  { month: "Jan", tryOns: 6840, revenue: 8200 }, { month: "Feb", tryOns: 7420, revenue: 9100 },
  { month: "Mar", tryOns: 7980, revenue: 10400 }, { month: "Apr", tryOns: 8560, revenue: 11200 },
  { month: "May", tryOns: 9240, revenue: 12600 }, { month: "Jun", tryOns: 10120, revenue: 13800 },
  { month: "Jul", tryOns: 11280, revenue: 15100 }, { month: "Aug", tryOns: 12040, revenue: 16600 },
  { month: "Sep", tryOns: 12980, revenue: 18200 }, { month: "Oct", tryOns: 14120, revenue: 19800 },
  { month: "Nov", tryOns: 15340, revenue: 21400 }, { month: "Dec", tryOns: 16820, revenue: 24200 },
];
