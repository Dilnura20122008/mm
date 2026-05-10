// Curated luxury furniture imagery (Unsplash CDN)
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  hero1: u("1567538096630-e0c55bd6374c"),
  hero2: u("1505691938895-1758d7feb511"),
  hero3: u("1493663284031-b7e3aefcae8e"),
  hero4: u("1616486338812-3dadae4b4ace"),
  sofa1: u("1555041469-a586c61ea9bc", 1200),
  sofa2: u("1540574163026-643ea20ade25", 1200),
  sofa3: u("1556228453-efd6c1ff04f6", 1200),
  chair1: u("1517705008128-361805f42e86", 1200),
  chair2: u("1567016432779-094069958ea5", 1200),
  chair3: u("1592078615290-033ee584e267", 1200),
  table1: u("1533090481720-856c6e3c1fdc", 1200),
  table2: u("1503602642458-232111445657", 1200),
  bedroom1: u("1505693416388-ac5ce068fe85", 1200),
  bedroom2: u("1522771739844-6a9f6d5f14af", 1200),
  kitchen1: u("1556909114-f6e7ad7d3136", 1200),
  kitchen2: u("1556909172-54557c7e4fb7", 1200),
  office1: u("1497366216548-37526070297c", 1200),
  office2: u("1497366811353-6870744d04b2", 1200),
  dining1: u("1530018607912-eff2daa1bac4", 1200),
  dining2: u("1568165180-15b6acba8865", 1200),
  living1: u("1586023492125-27b2c045efd7", 1200),
  living2: u("1583847268964-b28dc8f51f92", 1200),
  interior1: u("1618221195710-dd6b41faaea6", 1400),
  interior2: u("1600210492486-724fe5c67fb0", 1400),
  interior3: u("1600210491892-03d54c0aaf87", 1400),
  interior4: u("1600585154340-be6161a56a0c", 1400),
  detail1: u("1581539250439-c96689b516dd", 1200),
  detail2: u("1532372320572-cda25653a26d", 1200),
  detail3: u("1551298370-9d3d53740c72", 1200),
  showroom: u("1604014237800-1c9102c219da", 1600),
  blog1: u("1493663284031-b7e3aefcae8e", 1000),
  blog2: u("1616486338812-3dadae4b4ace", 1000),
  blog3: u("1505693416388-ac5ce068fe85", 1000),
};

export const COLLECTIONS = [
  { slug: "luxury-sofas", title: "Luxury Sofas", img: IMG.sofa1, count: 24 },
  { slug: "kitchen", title: "Kitchen Furniture", img: IMG.kitchen1, count: 18 },
  { slug: "office", title: "Office Furniture", img: IMG.office1, count: 16 },
  { slug: "bedroom", title: "Bedroom", img: IMG.bedroom1, count: 22 },
  { slug: "dining", title: "Dining Room", img: IMG.dining1, count: 14 },
  { slug: "living", title: "Living Room", img: IMG.living1, count: 28 },
  { slug: "chairs", title: "Modern Chairs", img: IMG.chair1, count: 32 },
  { slug: "tables", title: "Premium Tables", img: IMG.table1, count: 19 },
];

export type ColorVariant = { name: string; hex: string; img: string };

export const PRODUCTS: Array<{
  id: string;
  name: string;
  price: number;
  category: string;
  img: string;
  alt: string;
  colors: ColorVariant[];
}> = [
  { id: "p1", name: "Noir Lounge Sofa", price: 4800, category: "Sofa", img: IMG.sofa1, alt: IMG.sofa2,
    colors: [
      { name: "Charcoal", hex: "#2b2b2b", img: IMG.sofa1 },
      { name: "Bouclé Ivory", hex: "#ece4d3", img: IMG.sofa2 },
      { name: "Cognac", hex: "#8a4b2a", img: IMG.sofa3 },
    ] },
  { id: "p2", name: "Velvet Dune Chair", price: 1290, category: "Chair", img: IMG.chair1, alt: IMG.chair2,
    colors: [
      { name: "Sand", hex: "#d8c2a3", img: IMG.chair1 },
      { name: "Forest", hex: "#3a4a3a", img: IMG.chair2 },
      { name: "Blush", hex: "#d8a39a", img: IMG.chair3 },
    ] },
  { id: "p3", name: "Oslo Oak Table", price: 2350, category: "Table", img: IMG.table1, alt: IMG.table2,
    colors: [
      { name: "Natural Oak", hex: "#c9a572", img: IMG.table1 },
      { name: "Walnut", hex: "#5a3a22", img: IMG.table2 },
      { name: "Ebony", hex: "#1a1a1a", img: IMG.detail1 },
    ] },
  { id: "p4", name: "Atelier Bed Frame", price: 3900, category: "Bedroom", img: IMG.bedroom1, alt: IMG.bedroom2,
    colors: [
      { name: "Linen", hex: "#e8e0d0", img: IMG.bedroom1 },
      { name: "Slate", hex: "#5a6470", img: IMG.bedroom2 },
      { name: "Walnut", hex: "#5a3a22", img: IMG.interior1 },
    ] },
  { id: "p5", name: "Marble Kitchen Island", price: 6800, category: "Kitchen", img: IMG.kitchen1, alt: IMG.kitchen2,
    colors: [
      { name: "Carrara", hex: "#eeeae3", img: IMG.kitchen1 },
      { name: "Nero", hex: "#1c1c1c", img: IMG.kitchen2 },
      { name: "Travertine", hex: "#c8b89a", img: IMG.detail2 },
    ] },
  { id: "p6", name: "Executive Walnut Desk", price: 3200, category: "Office", img: IMG.office1, alt: IMG.office2,
    colors: [
      { name: "Walnut", hex: "#5a3a22", img: IMG.office1 },
      { name: "Oak", hex: "#c9a572", img: IMG.office2 },
      { name: "Black Ash", hex: "#1a1a1a", img: IMG.detail3 },
    ] },
  { id: "p7", name: "Sculptura Dining Set", price: 5400, category: "Dining", img: IMG.dining1, alt: IMG.dining2,
    colors: [
      { name: "Oak", hex: "#c9a572", img: IMG.dining1 },
      { name: "Walnut", hex: "#5a3a22", img: IMG.dining2 },
      { name: "Marble", hex: "#eeeae3", img: IMG.interior2 },
    ] },
  { id: "p8", name: "Monolith Sectional", price: 7200, category: "Sofa", img: IMG.sofa2, alt: IMG.sofa3,
    colors: [
      { name: "Cream", hex: "#ece4d3", img: IMG.sofa2 },
      { name: "Cognac", hex: "#8a4b2a", img: IMG.sofa3 },
      { name: "Charcoal", hex: "#2b2b2b", img: IMG.sofa1 },
    ] },
];
