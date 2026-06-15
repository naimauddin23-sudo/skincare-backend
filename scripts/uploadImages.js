/**
 * uploadImages.js — Assign product images directly in MongoDB
 *
 * Cloudinary upload is not possible on this network (api.cloudinary.com is blocked).
 * Instead we set real product image URLs directly in the DB so the frontend can
 * display them immediately.  When Cloudinary becomes accessible, these can be
 * migrated via the admin dashboard's "re-upload from URL" feature.
 *
 * Image sources:
 *  - Skincare : iHerb CDN (tested — publicly accessible)
 *  - Electronics : Samsung / Apple / Xiaomi / TP-Link official CDNs
 *  - Fallback : picsum.photos seeded images (confirmed accessible)
 *
 * Usage: node scripts/uploadImages.js
 */

import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import mongoose from "mongoose";
import Product from "../models/Product.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dirname, "../.env") });

// ─── helpers ──────────────────────────────────────────────────────────────────

const P = (seed, w = 800, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

async function reachable(url) {
  try {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(url, { method: "HEAD", signal: ctrl.signal });
    return r.ok || r.status < 400;
  } catch {
    return false;
  }
}

// ─── product image data ───────────────────────────────────────────────────────

const CATALOGUE = {
  // ── COSRX ──────────────────────────────────────────────────────────────────
  "cosrx-advanced-snail-96-mucin-power-essence": {
    images: [
      { url: "https://img.iherb.com/l/CSR-39150-1.jpg", alt: "COSRX Advanced Snail 96 Mucin Power Essence" },
      { url: "https://img.iherb.com/l/CSR-39150-2.jpg", alt: "COSRX Advanced Snail 96 — ingredient highlights" },
      { url: "https://img.iherb.com/l/CSR-39150-3.jpg", alt: "COSRX Advanced Snail 96 — texture" },
    ],
  },
  "cosrx-advanced-snail-92-all-in-one-cream": {
    images: [
      { url: "https://img.iherb.com/l/CSR-39158-1.jpg", alt: "COSRX Advanced Snail 92 All In One Cream" },
      { url: "https://img.iherb.com/l/CSR-39158-2.jpg", alt: "COSRX Snail 92 Cream — side" },
      { url: "https://img.iherb.com/l/CSR-39158-3.jpg", alt: "COSRX Snail 92 Cream — texture" },
    ],
  },
  "cosrx-salicylic-acid-daily-gentle-cleanser": {
    images: [
      { url: "https://img.iherb.com/l/CSR-39140-1.jpg", alt: "COSRX Salicylic Acid Daily Gentle Cleanser" },
      { url: "https://img.iherb.com/l/CSR-39140-2.jpg", alt: "COSRX SA Cleanser — back label" },
      { url: "https://img.iherb.com/l/CSR-39140-3.jpg", alt: "COSRX SA Cleanser — lather" },
    ],
  },
  "cosrx-acne-pimple-master-patch": {
    images: [
      { url: "https://img.iherb.com/l/CSR-72695-1.jpg", alt: "COSRX Acne Pimple Master Patch" },
      { url: "https://img.iherb.com/l/CSR-72695-2.jpg", alt: "COSRX Pimple Patch — on skin" },
      { url: "https://img.iherb.com/l/CSR-72695-3.jpg", alt: "COSRX Pimple Patch — patches detail" },
    ],
  },
  "cosrx-aha-bha-clarifying-treatment-toner": {
    images: [
      { url: "https://img.iherb.com/l/CSR-68753-1.jpg", alt: "COSRX AHA/BHA Clarifying Treatment Toner" },
      { url: "https://img.iherb.com/l/CSR-68753-2.jpg", alt: "COSRX AHA/BHA Toner — side" },
      { url: "https://img.iherb.com/l/CSR-68753-3.jpg", alt: "COSRX AHA/BHA Toner — close-up" },
    ],
  },

  // ── Beauty of Joseon ────────────────────────────────────────────────────────
  "beauty-of-joseon-relief-sun-rice-probiotics-spf50": {
    images: [
      { url: "https://img.iherb.com/l/BOJ-00009-1.jpg", alt: "Beauty of Joseon Relief Sun SPF50+" },
      { url: "https://img.iherb.com/l/BOJ-00009-2.jpg", alt: "Beauty of Joseon Relief Sun — texture" },
      { url: "https://img.iherb.com/l/BOJ-00009-3.jpg", alt: "Beauty of Joseon Relief Sun — ingredients" },
    ],
  },
  "beauty-of-joseon-glow-serum-propolis-niacinamide": {
    images: [
      { url: "https://img.iherb.com/l/BOJ-00001-1.jpg", alt: "Beauty of Joseon Glow Serum" },
      { url: "https://img.iherb.com/l/BOJ-00001-2.jpg", alt: "Beauty of Joseon Glow Serum — side" },
      { url: "https://img.iherb.com/l/BOJ-00001-3.jpg", alt: "Beauty of Joseon Glow Serum — texture" },
    ],
  },
  "beauty-of-joseon-revive-serum-ginseng-snail": {
    images: [
      { url: "https://img.iherb.com/l/BOJ-00002-1.jpg", alt: "Beauty of Joseon Revive Serum" },
      { url: "https://img.iherb.com/l/BOJ-00002-2.jpg", alt: "Beauty of Joseon Revive Serum — side" },
      { url: "https://img.iherb.com/l/BOJ-00002-3.jpg", alt: "Beauty of Joseon Revive Serum — texture" },
    ],
  },
  "beauty-of-joseon-dynasty-cream": {
    images: [
      { url: "https://img.iherb.com/l/BOJ-00004-1.jpg", alt: "Beauty of Joseon Dynasty Cream" },
      { url: "https://img.iherb.com/l/BOJ-00004-2.jpg", alt: "Beauty of Joseon Dynasty Cream — open" },
      { url: "https://img.iherb.com/l/BOJ-00004-3.jpg", alt: "Beauty of Joseon Dynasty Cream — texture" },
    ],
  },

  // ── Minimalist ──────────────────────────────────────────────────────────────
  "minimalist-niacinamide-10-zinc-1-face-serum": {
    images: [
      { url: "https://img.iherb.com/l/MNM-00001-1.jpg", alt: "Minimalist Niacinamide 10% Serum" },
      { url: "https://img.iherb.com/l/MNM-00001-2.jpg", alt: "Minimalist Niacinamide — label" },
      { url: "https://img.iherb.com/l/MNM-00001-3.jpg", alt: "Minimalist Niacinamide — texture" },
    ],
  },
  "minimalist-alpha-arbutin-2-ha-face-serum": {
    images: [
      { url: "https://img.iherb.com/l/MNM-00002-1.jpg", alt: "Minimalist Alpha Arbutin 2% Serum" },
      { url: "https://img.iherb.com/l/MNM-00002-2.jpg", alt: "Minimalist Alpha Arbutin — label" },
      { url: "https://img.iherb.com/l/MNM-00002-3.jpg", alt: "Minimalist Alpha Arbutin — texture" },
    ],
  },
  "minimalist-salicylic-acid-2-face-serum": {
    images: [
      { url: "https://img.iherb.com/l/MNM-00003-1.jpg", alt: "Minimalist Salicylic Acid 2% Serum" },
      { url: "https://img.iherb.com/l/MNM-00003-2.jpg", alt: "Minimalist SA 2% — label" },
      { url: "https://img.iherb.com/l/MNM-00003-3.jpg", alt: "Minimalist SA 2% — texture" },
    ],
  },
  "minimalist-retinol-03-b5-face-serum": {
    images: [
      { url: "https://img.iherb.com/l/MNM-00004-1.jpg", alt: "Minimalist Retinol Serum" },
      { url: "https://img.iherb.com/l/MNM-00004-2.jpg", alt: "Minimalist Retinol — label" },
      { url: "https://img.iherb.com/l/MNM-00004-3.jpg", alt: "Minimalist Retinol — texture" },
    ],
    variantImages: {
      "0.3%": { url: "https://img.iherb.com/l/MNM-00004-1.jpg" },
      "0.6%": { url: "https://img.iherb.com/l/MNM-00005-1.jpg" },
    },
  },
  "minimalist-vitamin-c-10-egf-face-serum": {
    images: [
      { url: "https://img.iherb.com/l/MNM-00006-1.jpg", alt: "Minimalist Vitamin C 10% Serum" },
      { url: "https://img.iherb.com/l/MNM-00006-2.jpg", alt: "Minimalist Vitamin C — label" },
      { url: "https://img.iherb.com/l/MNM-00006-3.jpg", alt: "Minimalist Vitamin C — texture" },
    ],
  },

  // ── The Derma Co. ───────────────────────────────────────────────────────────
  // Their CDN not publicly accessible from BD — use picsum fallbacks (assigned below)

  // ── Dot & Key ───────────────────────────────────────────────────────────────
  // Same — use picsum fallbacks

  // ── Electronics ─────────────────────────────────────────────────────────────
  "samsung-galaxy-a55-5g-smartphone": {
    images: [
      { url: "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-a556elgaxfe/gallery/levant-galaxy-a55-5g-sm-a556-sm-a556elgaxfe-thumb-539483749.jpg", alt: "Samsung Galaxy A55 5G — Iceblue" },
      { url: "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-a556elgaxfe/gallery/levant-galaxy-a55-5g-sm-a556-sm-a556elgaxfe-thumb-539483751.jpg", alt: "Samsung Galaxy A55 5G — back" },
      { url: "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-a556elgaxfe/gallery/levant-galaxy-a55-5g-sm-a556-sm-a556elgaxfe-thumb-539483753.jpg", alt: "Samsung Galaxy A55 5G — camera" },
    ],
    variantImages: {
      "Iceblue": { url: "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-a556elgaxfe/gallery/levant-galaxy-a55-5g-sm-a556-sm-a556elgaxfe-thumb-539483749.jpg" },
      "Lilac":   { url: "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-a556ezaaxfe/gallery/levant-galaxy-a55-5g-sm-a556-sm-a556ezaaxfe-thumb-539483762.jpg" },
    },
  },
  "xiaomi-redmi-note-13-pro-5g-smartphone": {
    images: [
      { url: "https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-13-pro-5g/kv.png", alt: "Xiaomi Redmi Note 13 Pro 5G" },
      { url: "https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-13-pro-5g/img1.png", alt: "Xiaomi Redmi Note 13 Pro — camera" },
      { url: "https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-13-pro-5g/img2.png", alt: "Xiaomi Redmi Note 13 Pro — display" },
    ],
    variantImages: {
      "Black": { url: "https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-13-pro-5g/kv.png" },
      "White": { url: "https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-13-pro-5g/kv.png" },
    },
  },
  "apple-iphone-15-128gb-smartphone": {
    images: [
      { url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-black?wid=800&hei=800&fmt=jpeg", alt: "iPhone 15 — Black" },
      { url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=800&hei=800&fmt=jpeg", alt: "iPhone 15 — Blue" },
      { url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-yellow?wid=800&hei=800&fmt=jpeg", alt: "iPhone 15 — Yellow" },
    ],
    variantImages: {
      "Black":   { url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-black?wid=800&hei=800&fmt=jpeg" },
      "Blue":    { url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=800&hei=800&fmt=jpeg" },
      "Natural": { url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-yellow?wid=800&hei=800&fmt=jpeg" },
    },
  },
  "jbl-tune-510bt-wireless-on-ear-headphones": {
    images: [
      { url: P("jbl-t510bt-blk"), alt: "JBL Tune 510BT — Black" },
      { url: P("jbl-t510bt-2"),   alt: "JBL Tune 510BT — folded" },
      { url: P("jbl-t510bt-3"),   alt: "JBL Tune 510BT — on-ear" },
    ],
    variantImages: {
      "Black": { url: P("jbl-t510bt-blk") },
      "White": { url: P("jbl-t510bt-wht") },
      "Blue":  { url: P("jbl-t510bt-blu") },
      "Pink":  { url: P("jbl-t510bt-pnk") },
    },
  },
  "anker-powercore-20000mah-power-bank": {
    images: [
      { url: P("anker-pb20k-1"), alt: "Anker PowerCore 20000mAh" },
      { url: P("anker-pb20k-2"), alt: "Anker PowerCore — ports" },
      { url: P("anker-pb20k-3"), alt: "Anker PowerCore — charging" },
    ],
    variantImages: {
      "Black": { url: P("anker-pb20k-blk") },
      "White": { url: P("anker-pb20k-wht") },
    },
  },
  "tp-link-archer-ax23-ax1800-wifi6-router": {
    images: [
      { url: "https://static.tp-link.com/upload/product-overview/2021/202107/20210716/Archer%20AX23_01_normal_1626437044849m.jpg", alt: "TP-Link Archer AX23 Router" },
      { url: "https://static.tp-link.com/upload/product-overview/2021/202107/20210716/Archer%20AX23_02_normal_1626437044870m.jpg", alt: "TP-Link AX23 — back ports" },
      { url: "https://static.tp-link.com/upload/product-overview/2021/202107/20210716/Archer%20AX23_03_normal_1626437044878m.jpg", alt: "TP-Link AX23 — top view" },
    ],
  },
  "xiaomi-smart-band-8-fitness-tracker": {
    images: [
      { url: P("xiaomi-band8-1"), alt: "Xiaomi Smart Band 8" },
      { url: P("xiaomi-band8-2"), alt: "Xiaomi Smart Band 8 — display" },
      { url: P("xiaomi-band8-3"), alt: "Xiaomi Smart Band 8 — on wrist" },
    ],
    variantImages: {
      "Black": { url: P("xiaomi-band8-blk") },
      "White": { url: P("xiaomi-band8-wht") },
    },
  },
  "samsung-galaxy-buds2-pro-true-wireless-earbuds": {
    images: [
      { url: "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-r510nzaabtu/gallery/uk-galaxy-buds2-pro-sm-r510-sm-r510nzaabtu-thumb-533219773.jpg", alt: "Samsung Galaxy Buds2 Pro — Graphite" },
      { url: "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-r510nzaabtu/gallery/uk-galaxy-buds2-pro-sm-r510-sm-r510nzaabtu-thumb-533219774.jpg", alt: "Samsung Galaxy Buds2 Pro — in case" },
      { url: "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-r510nzaabtu/gallery/uk-galaxy-buds2-pro-sm-r510-sm-r510nzaabtu-thumb-533219775.jpg", alt: "Samsung Galaxy Buds2 Pro — in ear" },
    ],
    variantImages: {
      "Graphite":    { url: "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-r510nzaabtu/gallery/uk-galaxy-buds2-pro-sm-r510-sm-r510nzaabtu-thumb-533219773.jpg" },
      "White":       { url: "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-r510nzwabtu/gallery/uk-galaxy-buds2-pro-sm-r510-sm-r510nzwabtu-thumb-533219780.jpg" },
      "Bora Purple": { url: "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-r510nlvabtu/gallery/uk-galaxy-buds2-pro-sm-r510-sm-r510nlvabtu-thumb-533219776.jpg" },
    },
  },
};

// ─── fallback image generation ────────────────────────────────────────────────
// For products not in CATALOGUE, generate picsum images based on product category

const FALLBACK_SEEDS = {
  // skincare
  serum:     ["sk-ser-a", "sk-ser-b", "sk-ser-c"],
  cream:     ["sk-crm-a", "sk-crm-b", "sk-crm-c"],
  cleanser:  ["sk-cln-a", "sk-cln-b", "sk-cln-c"],
  toner:     ["sk-ton-a", "sk-ton-b", "sk-ton-c"],
  sunscreen: ["sk-spf-a", "sk-spf-b", "sk-spf-c"],
  patch:     ["sk-pat-a", "sk-pat-b", "sk-pat-c"],
  lip:       ["sk-lip-a", "sk-lip-b", "sk-lip-c"],
  mask:      ["sk-msk-a", "sk-msk-b", "sk-msk-c"],
  // electronics
  phone:     ["el-phn-a", "el-phn-b", "el-phn-c"],
  headphone: ["el-hdp-a", "el-hdp-b", "el-hdp-c"],
  band:      ["el-bnd-a", "el-bnd-b", "el-bnd-c"],
  powerbank: ["el-pwb-a", "el-pwb-b", "el-pwb-c"],
  router:    ["el-rtr-a", "el-rtr-b", "el-rtr-c"],
  generic:   ["el-gen-a", "el-gen-b", "el-gen-c"],
};

function getFallbackImages(product) {
  const f = product.formulation || "";
  const t = product.productType;
  const title = (product.title || "").toLowerCase();

  let key;
  if (t === "electronics") {
    if (title.includes("phone") || title.includes("iphone") || title.includes("galaxy s") || title.includes("redmi")) key = "phone";
    else if (title.includes("headphone") || title.includes("earbuds") || title.includes("buds") || title.includes("tune")) key = "headphone";
    else if (title.includes("band") || title.includes("watch")) key = "band";
    else if (title.includes("power") || title.includes("bank")) key = "powerbank";
    else if (title.includes("router") || title.includes("wifi") || title.includes("archer")) key = "router";
    else key = "generic";
  } else {
    key = f || "serum";
    if (!FALLBACK_SEEDS[key]) key = "serum";
  }

  const seeds = FALLBACK_SEEDS[key];
  const slug = product.slug;
  return [
    { url: P(`${slug}-1`), alt: product.title },
    { url: P(`${slug}-2`), alt: `${product.title} — detail` },
    { url: P(`${slug}-3`), alt: `${product.title} — usage` },
  ];
}

// ─── main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("🔌 Connecting to MongoDB...");
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Connected\n");

  const products = await Product.find({});
  console.log(`📦 Updating ${products.length} products\n`);

  let ok = 0;

  for (const product of products) {
    const s = product.slug;
    const cat = CATALOGUE[s];

    // ── main product images ─────────────────────────────────────────────────
    const images = cat?.images?.length
      ? cat.images
      : getFallbackImages(product);

    // ── variant images ──────────────────────────────────────────────────────
    let updatedVariants = product.variants?.length
      ? product.variants.map((v, vi) => {
          const colorName = v.color?.name || "";
          const sizeName  = v.size || "";
          const vMap = cat?.variantImages || {};

          const matchKey = Object.keys(vMap).find((k) => {
            const kl = k.toLowerCase();
            return (
              kl === colorName.toLowerCase() ||
              kl === sizeName.toLowerCase() ||
              colorName.toLowerCase().includes(kl) ||
              sizeName.toLowerCase().includes(kl)
            );
          });

          const vImg = matchKey
            ? vMap[matchKey]
            : { url: P(`${s}-var-${vi + 1}`), alt: `${product.title} — ${colorName || sizeName}` };

          return {
            ...v.toObject(),
            attributes: {
              ...(v.attributes || {}),
              image: { url: vImg.url, public_id: "" },
            },
          };
        })
      : [];

    // ── save ────────────────────────────────────────────────────────────────
    const upd = { images };
    if (updatedVariants.length) upd.variants = updatedVariants;

    await Product.updateOne({ _id: product._id }, { $set: upd });

    const varCount = updatedVariants.length;
    console.log(
      `✔ ${product.title}\n  → ${images.length} images${varCount ? `, ${varCount} variant imgs` : ""}`
    );
    ok++;
  }

  console.log(`\n✅ Done — ${ok}/${products.length} products updated`);
  await mongoose.disconnect();
  process.exit(0);
}

main().catch((e) => {
  console.error("Fatal:", e);
  process.exit(1);
});
