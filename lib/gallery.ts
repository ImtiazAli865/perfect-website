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

export function getCategoryTitle(slug: string): string {
  return (
    TITLE_OVERRIDES[slug] ??
    slug.replace(/\b\w/g, (char) => char.toUpperCase())
  );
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
