/**
 * LIONS LANE catalogue (demo).
 *
 * Every image here is cropped from photography supplied by the company. Names and the
 * R 7,500 price come from the supplied catalogue sheet and are placeholders for the demo.
 * Descriptions only mention what is visible in the photographs; edit `details` once the
 * real specifications are confirmed.
 */
import cognacCat from "@/assets/products/cognac-tote-1.webp";
import cognacSofa from "@/assets/products/cognac-tote-sofa.webp";
import cognacFront from "@/assets/products/cognac-tote-front.webp";
import cognacSide from "@/assets/products/cognac-tote-side.webp";
import cognacBack from "@/assets/products/cognac-tote-back.webp";
import cognacBase from "@/assets/products/cognac-tote-base.webp";
import bpCat from "@/assets/products/backpack-1.webp";
import bpFront from "@/assets/products/backpack-front.webp";
import bpSide from "@/assets/products/backpack-side.webp";
import bpBack from "@/assets/products/backpack-back.webp";
import bpInterior from "@/assets/products/backpack-interior.webp";
import camCat from "@/assets/products/camera-1.webp";
import camFront from "@/assets/products/camera-front.webp";
import camSide from "@/assets/products/camera-side.webp";
import camBack from "@/assets/products/camera-back.webp";
import camTop from "@/assets/products/camera-top.webp";
import camInterior from "@/assets/products/camera-interior.webp";
import camZip from "@/assets/products/camera-zip.webp";
import camStrap from "@/assets/products/camera-strap.webp";
import camStyled from "@/assets/products/camera-styled.webp";
import pebCat from "@/assets/products/pebbled-1.webp";
import pebWorkshop from "@/assets/products/pebbled-workshop.webp";
import hoboCat from "@/assets/products/hobo-1.webp";
import hoboPhoto from "@/assets/products/hobo-photo.webp";
import hoboCatGreen from "@/assets/products/hobo-1-green.webp";
import hoboPhotoGreen from "@/assets/products/hobo-photo-green.webp";
import xbCat from "@/assets/products/crossbody-1.webp";
import xbFront from "@/assets/products/crossbody-front.webp";
import xbSide from "@/assets/products/crossbody-side.webp";
import xbBack from "@/assets/products/crossbody-back.webp";
import xbBase from "@/assets/products/crossbody-base.webp";
import pouchSage from "@/assets/products/pouch-sage.webp";
import pouchBlack from "@/assets/products/pouch-black.webp";
import pouchStack from "@/assets/products/pouch-black-stack.webp";

export type ProductImage = {
  src: string;
  alt: string;
  label: string;
  /** Show uncropped (for landscape catalogue tiles). */ fit?: "contain";
};
export type ProductType = "Totes" | "Shoulder bags" | "Crossbody" | "Backpacks" | "Pouches";

export type Product = {
  slug: string;
  name: string;
  category: "bags" | "small-goods";
  type: ProductType;
  /** Demo price in rand. */
  price: number;
  summary: string;
  /** Provisional copy — replace with confirmed product copy. */
  description: string;
  /** Only things visible in the supplied photographs. */
  details: string[];
  images: ProductImage[];
  /** Image shown on cards (may differ from the first gallery image). */
  card: ProductImage;
  /** Optional colour choices; `image` is the gallery index each colour jumps to. */
  colours?: { name: string; swatch: string; image: number }[];
};

const img = (src: string, name: string, label: string): ProductImage => ({
  src,
  label,
  alt: `${name}, ${label.toLowerCase()}`,
});

const make = (p: Omit<Product, "card"> & { cardIndex?: number }): Product => ({
  ...p,
  card: p.images[p.cardIndex ?? 0]!,
});

const n1 = "The Buckled Cognac Briefcase Tote";
const n2 = "The Structured Commuter Backpack";
const n3 = "The Double-Zip Camera Bag";
const n4 = "The Pebbled Everyday Tote";
const n5 = "The Slouch Hobo Shoulder Bag";
const n6 = "The Turn-Lock Crossbody";
const n7 = "The Suede Wristlet Pouch";

export const products: Product[] = [
  make({
    slug: "buckled-cognac-briefcase-tote",
    name: n1,
    category: "bags",
    type: "Totes",
    price: 7500,
    summary: "Cognac leather, buckled handles",
    description:
      "A cognac leather tote with two top handles and a zip-top body. Provisional copy: final product description to follow.",
    details: [
      "Two top handles with buckle detailing",
      "Zip closure along the top",
      "Cognac leather with visible topstitching",
    ],
    images: [
      img(cognacSofa, n1, "Styled on a sofa"),
      img(cognacCat, n1, "Catalogue view"),
      img(cognacFront, n1, "Front view"),
      img(cognacSide, n1, "Side view"),
      img(cognacBack, n1, "Back view"),
      img(cognacBase, n1, "Base view"),
    ],
  }),
  make({
    slug: "slouch-hobo-shoulder-bag",
    name: n5,
    category: "bags",
    type: "Shoulder bags",
    price: 7500,
    summary: "Soft shoulder bag in black or green",
    description:
      "A soft, slouched leather shoulder bag, available in black and green, with a single looped handle. Provisional copy: final product description to follow.",
    details: [
      "Single looped shoulder handle",
      "Black or green leather with a centre seam",
      "Open, slouched silhouette",
    ],
    images: [
      img(hoboPhoto, n5, "Black, workshop photograph"),
      img(hoboCat, n5, "Black, catalogue view"),
      img(hoboPhotoGreen, n5, "Green, workshop photograph"),
      img(hoboCatGreen, n5, "Green, catalogue view"),
    ],
    colours: [
      { name: "Black", swatch: "#1f1f1f", image: 0 },
      { name: "Green", swatch: "#1f5a37", image: 2 },
    ],
  }),
  make({
    slug: "structured-commuter-backpack",
    name: n2,
    category: "bags",
    type: "Backpacks",
    price: 7500,
    summary: "Black leather, zip pockets",
    description:
      "A structured black leather backpack with a top handle and zipped front pockets. Provisional copy: final product description to follow.",
    details: [
      "Top carry handle and two shoulder straps",
      "Zipped front pocket",
      "Zip-lined interior pocket",
    ],
    images: [
      img(bpCat, n2, "Catalogue view"),
      img(bpFront, n2, "Front view"),
      img(bpSide, n2, "Side view"),
      img(bpBack, n2, "Back view"),
      img(bpInterior, n2, "Interior view"),
    ],
  }),
  make({
    slug: "double-zip-camera-bag",
    name: n3,
    category: "bags",
    type: "Crossbody",
    price: 7500,
    summary: "Red leather, two zips",
    description:
      "A compact red leather bag with a double zip top and a zipped front pocket, carried on a black and red strap. Provisional copy: final product description to follow.",
    details: [
      "Two zips across the top",
      "Zipped front pocket",
      "Black and red strap with metal clips",
    ],
    images: [
      img(camCat, n3, "Catalogue view"),
      img(camFront, n3, "Front view"),
      img(camSide, n3, "Side view"),
      img(camBack, n3, "Back view"),
      img(camTop, n3, "Top view"),
      img(camInterior, n3, "Interior view"),
      img(camZip, n3, "Zip detail"),
      img(camStrap, n3, "Strap detail"),
      img(camStyled, n3, "Styled look"),
    ],
  }),
  make({
    slug: "pebbled-everyday-tote",
    name: n4,
    category: "bags",
    type: "Totes",
    price: 7500,
    summary: "Pebbled leather, flap tab",
    description:
      "A tote with two long handles and a tab flap at the front. Provisional copy: final product description to follow.",
    details: [
      "Two long shoulder handles",
      "Tab flap at the front",
      "Pebbled leather texture (shown in the workshop photograph beside a smooth-finish version)",
    ],
    images: [img(pebCat, n4, "Catalogue view"), img(pebWorkshop, n4, "Workshop photograph")],
  }),
  make({
    slug: "turn-lock-crossbody",
    name: n6,
    category: "bags",
    type: "Crossbody",
    price: 7500,
    summary: "Deep teal, turn-lock closure",
    description:
      "A deep teal crossbody with a flap and metal turn-lock closure. Provisional copy: final product description to follow.",
    details: [
      "Flap with metal turn-lock",
      "Adjustable-style crossbody strap with metal clips",
      "Deep teal leather",
    ],
    images: [
      { ...img(xbCat, n6, "Catalogue view"), fit: "contain" },
      img(xbFront, n6, "Front view"),
      img(xbSide, n6, "Side view"),
      img(xbBack, n6, "Back view"),
      img(xbBase, n6, "Base view"),
    ],
  }),
  make({
    slug: "suede-wristlet-pouch",
    name: n7,
    category: "small-goods",
    type: "Pouches",
    price: 7500,
    summary: "Zip pouch with wrist loop",
    description:
      "A zip-top suede pouch with a wrist loop. Shown here in sage and black. Provisional copy: final product description to follow.",
    details: ["Zip top", "Wrist loop", "Suede finish"],
    images: [
      img(pouchSage, n7, "Sage"),
      img(pouchBlack, n7, "Black"),
      img(pouchStack, n7, "Black, stacked in the workshop"),
    ],
    colours: [
      { name: "Sage", swatch: "#9db8a4", image: 0 },
      { name: "Black", swatch: "#2b2a29", image: 1 },
    ],
  }),
];

export const productTypes: ProductType[] = [
  "Totes",
  "Shoulder bags",
  "Crossbody",
  "Backpacks",
  "Pouches",
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const bags = products.filter((p) => p.category === "bags");
export const formatPrice = (n: number) => `R ${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
export const productsOfType = (t: ProductType) => products.filter((p) => p.type === t);
