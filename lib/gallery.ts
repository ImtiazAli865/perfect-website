import fs from "node:fs";
import path from "node:path";

const IMAGES_DIR = path.join(process.cwd(), "images");
const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;

const TITLE_OVERRIDES: Record<string, string> = {
  bathslipper: "Bath Slippers",
  "kitchen appron": "Kitchen Apron",
  "perfect ballfiber": "Ball Fiber",
  "perfect wash cloth": "Wash Cloth",
  "perfect neck pillow": "Neck Pillow",
  "perfect hair drying women cap": "Hair Drying Cap",
  "baby wedge pillow": "Baby Wedge Pillow",
  "beans bag": "Beans Bag",
  "bed pillow": "Bed Pillow",
  "hanging towel": "Hanging Towel",
};

const CATEGORY_FEATURES: Record<string, string[]> = {
  bathslipper: [
    "Soft, absorbent terry fabric",
    "Non-slip textured sole",
    "Lightweight and quick-drying",
    "One-size, comfortable fit",
  ],
  "kitchen appron": [
    "Durable, stain-resistant fabric",
    "Adjustable neck and waist straps",
    "Roomy front pocket for utensils",
    "Machine washable",
  ],
  "perfect ballfiber": [
    "Premium hollow conjugated fiber",
    "Fluffy, resilient filling",
    "Hypoallergenic and odor-free",
    "Retains loft after washing",
  ],
  "perfect wash cloth": [
    "100% soft cotton weave",
    "Highly absorbent and gentle on skin",
    "Quick-drying, low-lint",
    "Fade-resistant after repeated washes",
  ],
  "perfect neck pillow": [
    "Ergonomic support for neck and shoulders",
    "Plush, breathable cover",
    "Lightweight and travel-friendly",
    "Removable, washable cover",
  ],
  "perfect hair drying women cap": [
    "Super-absorbent microfiber interior",
    "Cuts hair-drying time significantly",
    "Elastic band for a secure fit",
    "Gentle on hair, reduces frizz",
  ],
  "baby wedge pillow": [
    "Gentle incline for comfortable support",
    "Soft, breathable, baby-safe fabric",
    "Hypoallergenic filling",
    "Easy-clean removable cover",
  ],
  "beans bag": [
    "Soft, durable outer fabric",
    "Filled with resilient bean-shaped foam",
    "Molds to body for extra comfort",
    "Sturdy double-stitched seams",
  ],
  "bed pillow": [
    "Plush, supportive fill",
    "Breathable cotton-blend cover",
    "Retains shape wash after wash",
    "Hypoallergenic and skin-friendly",
  ],
  "hanging towel": [
    "Convenient hanging loop",
    "Highly absorbent cotton fabric",
    "Quick-drying and durable",
    "Fade-resistant colors",
  ],
};

export function getCategoryTitle(slug: string): string {
  return (
    TITLE_OVERRIDES[slug] ??
    slug.replace(/\b\w/g, (char) => char.toUpperCase())
  );
}

export function getCategoryFeatures(slug: string): string[] {
  return CATEGORY_FEATURES[slug] ?? [];
}

export function getCategorySlugs(): string[] {
  return fs
    .readdirSync(IMAGES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "logo")
    .map((entry) => entry.name)
    .sort();
}

export function getCategoryFilenames(slug: string): string[] {
  return fs
    .readdirSync(path.join(IMAGES_DIR, slug))
    .filter((name) => IMAGE_EXT.test(name))
    .sort();
}

export function getLogoFilename(): string | undefined {
  const logoDir = path.join(IMAGES_DIR, "logo");
  if (!fs.existsSync(logoDir)) return undefined;
  return fs
    .readdirSync(logoDir)
    .filter((name) => IMAGE_EXT.test(name))
    .sort()[0];
}
