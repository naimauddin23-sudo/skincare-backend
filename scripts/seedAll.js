/**
 * Full database seed — clears existing data and inserts skincare catalogue
 * Usage: node scripts/seedAll.js
 */

import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dirname, "../.env") });
import mongoose from "mongoose";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import Brand from "../models/Brand.js";
import Discount from "../models/Discount.js";
import FeaturedSection from "../models/FeaturedSection.js";
import Setting from "../models/Setting.js";

const MONGO_URI = process.env.MONGODB_URI;

// ─── helpers ────────────────────────────────────────────────────────────────

const slug = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// ─── category data ───────────────────────────────────────────────────────────

const categoryTree = [
  // ── Skincare ──
  {
    name: "Skincare",
    slug: "skincare",
    level: 0,
    order: 1,
    children: [
      { name: "Essences & Serums", slug: "essences-serums", level: 1, order: 1 },
      { name: "Moisturizers & Creams", slug: "moisturizers-creams", level: 1, order: 2 },
      { name: "Cleansers & Face Wash", slug: "cleansers-face-wash", level: 1, order: 3 },
      { name: "Toners & Mists", slug: "toners-mists", level: 1, order: 4 },
      { name: "Sunscreens & SPF", slug: "sunscreens-spf", level: 1, order: 5 },
      { name: "Spot Treatments & Patches", slug: "spot-treatments-patches", level: 1, order: 6 },
      { name: "Lip Care", slug: "lip-care", level: 1, order: 7 },
      { name: "Sheet Masks", slug: "sheet-masks", level: 1, order: 8 },
      { name: "Eye Care", slug: "eye-care", level: 1, order: 9 },
    ],
  },
];

// ─── brand data ──────────────────────────────────────────────────────────────

const brandsData = [
  // Skincare
  {
    name: "COSRX",
    slug: "cosrx",
    type: "skincare",
    countryOfOrigin: "South Korea",
    description:
      "COSRX (Cosmetics + RX) is a leading Korean skincare brand known for effective, ingredient-focused formulas. Beloved worldwide for the iconic Snail Mucin line and Pimple Patches.",
    isVerified: true,
    isFeatured: true,
    order: 1,
  },
  {
    name: "Beauty of Joseon",
    slug: "beauty-of-joseon",
    type: "skincare",
    countryOfOrigin: "South Korea",
    description:
      "Beauty of Joseon blends traditional Korean Joseon-era beauty secrets with modern skincare science. Famous for the Relief Sun and royal heritage-inspired formulas.",
    isVerified: true,
    isFeatured: true,
    order: 2,
  },
  {
    name: "Minimalist",
    slug: "minimalist",
    type: "skincare",
    countryOfOrigin: "India",
    description:
      "Minimalist delivers science-backed, high-concentration active ingredients at affordable prices. Transparent about formulations with no unnecessary additives.",
    isVerified: true,
    isFeatured: true,
    order: 3,
  },
  {
    name: "The Derma Co.",
    slug: "the-derma-co",
    type: "skincare",
    countryOfOrigin: "India",
    description:
      "The Derma Co. is a dermatologist-recommended skincare brand offering clinically tested products with high-efficacy active ingredients for every skin concern.",
    isVerified: true,
    isFeatured: false,
    order: 4,
  },
  {
    name: "Dot & Key",
    slug: "dot-and-key",
    type: "skincare",
    countryOfOrigin: "India",
    description:
      "Dot & Key creates fun, vibrant skincare products packed with superfoods and botanicals. Known for the Watermelon range and playful yet effective formulas.",
    isVerified: true,
    isFeatured: false,
    order: 5,
  },
];

// ─── build products ──────────────────────────────────────────────────────────

function makeReviews(items) {
  return items.map(([authorName, rating, title, body]) => ({
    authorName,
    rating,
    title,
    body,
    helpful: Math.floor(Math.random() * 30),
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 86400000),
  }));
}

function buildSkincareProducts(cats, brands) {
  const cat = (s) => cats.find((c) => c.slug === s);
  const brand = (s) => brands.find((b) => b.slug === s);

  return [
    // ── COSRX ──────────────────────────────────────────────────────────────
    {
      title: "COSRX Advanced Snail 96 Mucin Power Essence",
      slug: "cosrx-advanced-snail-96-mucin-power-essence",
      description:
        "Lightweight essence packed with 96% snail secretion filtrate to deeply hydrate, repair the skin barrier, fade scars, and boost radiance. A K-beauty cult favourite.",
      detailedDescription:
        "<p><strong>96% Snail Secretion Filtrate</strong> — the star ingredient that hydrates, repairs, and brightens in one step.</p><p>This iconic COSRX essence absorbs quickly without stickiness, locks in moisture throughout the day, and visibly diminishes acne scars and hyperpigmentation with continued use. Suitable for all skin types including sensitive skin.</p>",
      productType: "skincare",
      department: "COSRX",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["korean-skincare", "snail-mucin", "hydrating", "scar-repair", "bestseller", "essence"],
      badges: ["bestseller", "trending"],
      price: 1200,
      compareAtPrice: 1500,
      buyingPrice: 780,
      inventory: 85,
      availability: "in_stock",
      featured: true,
      coupon: true,
      freeShipping: false,
      monthlySold: 320,
      formulation: "essence",
      volume: { value: 100, unit: "ml" },
      skinTypes: ["normal", "dry", "oily", "combination", "sensitive"],
      suitableConcerns: ["acne scars", "hyperpigmentation", "dehydration", "dull skin", "rough texture"],
      activeIngredients: [
        { name: "Snail Secretion Filtrate", concentration: "96%", benefit: "Repairs skin barrier, fades scars, deep hydration" },
      ],
      highlightIngredients: ["Snail Secretion Filtrate 96%", "Betaine", "Sodium Hyaluronate"],
      ingredients: [
        { name: "Snail Secretion Filtrate", inciName: "Snail Secretion Filtrate", percentage: 96, function: "humectant" },
        { name: "Betaine", inciName: "Betaine", function: "humectant" },
        { name: "Sodium Hyaluronate", inciName: "Sodium Hyaluronate", function: "humectant" },
      ],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      comedogenicRating: 0,
      directions:
        "After cleansing and toning, apply 2–3 pumps to face and gently pat in until fully absorbed. Use morning and evening.",
      precautions: "For external use only. Avoid direct contact with eyes. Discontinue if irritation occurs.",
      shelfLifeMonths: 24,
      recommendedRoutineStep: ["Step 3 – Essence (AM & PM)"],
      returnPolicy: { days: 7, refundable: true, details: "Unopened products only" },
      seo: {
        title: "COSRX Snail 96 Mucin Power Essence 100ml – Buy in Bangladesh",
        description: "Shop COSRX Advanced Snail 96 Mucin Power Essence in Bangladesh. Repair, hydrate & fade scars with 96% snail secretion filtrate.",
        keywords: ["COSRX snail essence", "snail mucin essence bangladesh", "k-beauty essence bd"],
      },
      reviews: makeReviews([
        ["Tasnia R.", 5, "Holy grail essence!", "I've been using this for 3 months and my acne scars have noticeably faded. Absorbs quickly and doesn't feel sticky at all."],
        ["Mehedi H.", 5, "Best K-beauty product I've tried", "Amazing product. My skin feels so soft and moisturized after using this. Definitely repurchasing!"],
        ["Anika S.", 4, "Great hydration, slight sticky feel", "Love the hydration but on very humid days it can feel a tiny bit tacky. Still a 4/5 for me."],
        ["Sadia K.", 5, "Faded my old acne marks", "Used daily for 6 weeks and wow — my old scars are so much lighter now. Worth every taka."],
      ]),
      faqs: [
        {
          question: "Can I use this with Vitamin C serum?",
          askerName: "Beauty Lover",
          answers: [{ authorName: "YourHaat Team", body: "Yes! Apply Vitamin C serum first, wait to absorb, then layer the snail essence on top.", isOfficial: true }],
        },
        {
          question: "Is it suitable for oily skin?",
          askerName: "Oily T-Zone",
          answers: [{ authorName: "YourHaat Team", body: "Absolutely — it's water-based and non-comedogenic, making it great for oily and combination skin too.", isOfficial: true }],
        },
      ],
    },

    {
      title: "COSRX Advanced Snail 92 All In One Cream",
      slug: "cosrx-advanced-snail-92-all-in-one-cream",
      description:
        "Multipurpose cream with 92% snail secretion filtrate that moisturizes, soothes, and repairs the skin barrier. Works as a moisturizer, sleeping mask, or spot treatment.",
      detailedDescription:
        "<p>A versatile cream powered by <strong>92% snail secretion filtrate</strong>. Use it as your main moisturizer, layer it over serums as a sleeping mask, or dab it on individual blemishes for faster healing.</p>",
      productType: "skincare",
      department: "COSRX",
      category: "Moisturizers & Creams",
      categoryId: cat("moisturizers-creams")?._id,
      tags: ["korean-skincare", "snail-mucin", "moisturizer", "soothing", "barrier-repair"],
      badges: ["bestseller"],
      price: 1100,
      compareAtPrice: 1400,
      buyingPrice: 720,
      inventory: 70,
      availability: "in_stock",
      featured: true,
      coupon: true,
      monthlySold: 240,
      formulation: "cream",
      volume: { value: 100, unit: "g" },
      skinTypes: ["normal", "dry", "sensitive", "combination"],
      suitableConcerns: ["dehydration", "redness", "acne", "barrier damage", "sensitive skin"],
      activeIngredients: [
        { name: "Snail Secretion Filtrate", concentration: "92%", benefit: "Moisturizes, repairs barrier, soothes irritation" },
      ],
      highlightIngredients: ["Snail Secretion Filtrate 92%", "Hyaluronic Acid", "Niacinamide"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      comedogenicRating: 1,
      directions: "Apply as the last step in your skincare routine. Can be used AM and PM.",
      shelfLifeMonths: 24,
      returnPolicy: { days: 7, refundable: true, details: "Unopened products only" },
      reviews: makeReviews([
        ["Farhan A.", 5, "Multi-use miracle cream", "Using this as a night cream and the texture of my skin has improved significantly. Genuinely one of the best I've used."],
        ["Nadia I.", 4, "Good but slightly thick for summer", "Works amazingly in winter but feels a bit heavy on humid summer days. Still great value."],
        ["Rafia B.", 5, "Healed my skin barrier", "My skin was super sensitive and flaky. After 2 weeks this cream restored it completely."],
      ]),
    },

    {
      title: "COSRX Salicylic Acid Daily Gentle Cleanser",
      slug: "cosrx-salicylic-acid-daily-gentle-cleanser",
      description:
        "Gentle daily face wash with 0.5% salicylic acid and betaine salicylate to unclog pores, remove excess sebum, and prevent breakouts without over-drying.",
      productType: "skincare",
      department: "COSRX",
      category: "Cleansers & Face Wash",
      categoryId: cat("cleansers-face-wash")?._id,
      tags: ["cleanser", "salicylic-acid", "acne-care", "pore-cleansing", "daily-cleanser"],
      badges: ["popular"],
      price: 950,
      compareAtPrice: 1200,
      buyingPrice: 620,
      inventory: 95,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 185,
      formulation: "cleanser",
      volume: { value: 150, unit: "ml" },
      skinTypes: ["oily", "combination"],
      suitableConcerns: ["acne", "blackheads", "clogged pores", "excess sebum", "whiteheads"],
      activeIngredients: [
        { name: "Salicylic Acid", concentration: "0.5%", benefit: "Exfoliates inside pores, prevents breakouts" },
        { name: "Betaine Salicylate", concentration: "0.5%", benefit: "Gentle BHA exfoliant" },
      ],
      highlightIngredients: ["Salicylic Acid 0.5%", "Betaine Salicylate 0.5%", "Tea Tree Oil"],
      fragranceFree: true,
      parabenFree: true,
      sulfateFree: false,
      crueltyFree: true,
      pH: 5.5,
      directions: "Wet face with lukewarm water. Lather a small amount and gently massage in circular motions for 60 seconds. Rinse thoroughly. Use twice daily.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Muntasir R.", 5, "Finally a cleanser for oily skin!", "My face isn't stripped dry after using this but it removes all oil and unclogs my nose pores too."],
        ["Sumaiya T.", 5, "Acne has reduced significantly", "Been using for 6 weeks — fewer new pimples and skin feels cleaner. Highly recommend for oily/combination."],
      ]),
    },

    {
      title: "COSRX Acne Pimple Master Patch",
      slug: "cosrx-acne-pimple-master-patch",
      description:
        "Hydrocolloid spot patches that absorb pus and protect blemishes from bacteria, fingers, and environmental damage. Heals pimples overnight.",
      productType: "skincare",
      department: "COSRX",
      category: "Spot Treatments & Patches",
      categoryId: cat("spot-treatments-patches")?._id,
      tags: ["pimple-patch", "acne-patch", "spot-treatment", "hydrocolloid", "overnight"],
      badges: ["bestseller", "new_arrival"],
      price: 550,
      compareAtPrice: 700,
      buyingPrice: 320,
      inventory: 200,
      availability: "in_stock",
      featured: false,
      coupon: true,
      freeShipping: false,
      monthlySold: 450,
      formulation: "patch",
      volume: { value: 24, unit: "patches" },
      skinTypes: ["normal", "dry", "oily", "combination", "sensitive"],
      suitableConcerns: ["acne", "pimples", "whiteheads", "popped pimples"],
      highlightIngredients: ["Hydrocolloid", "Cellulose Gum"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      directions:
        "Clean and dry the affected area. Peel and apply patch directly onto blemish. Leave on for 6–12 hours or overnight. Remove carefully.",
      shelfLifeMonths: 36,
      reviews: makeReviews([
        ["Tamanna H.", 5, "Life-saving for acne!", "These patches reduced my pimple size overnight. The white stuff they absorb is so satisfying to see!"],
        ["Zubair M.", 5, "Best pimple patches available", "Used many brands — COSRX is still the king. Sticks well even through a sweaty night."],
        ["Pritha S.", 5, "Game changer", "Popped a pimple? Slap one on. Woke up to healed skin. Cannot recommend enough."],
      ]),
    },

    {
      title: "COSRX AHA/BHA Clarifying Treatment Toner",
      slug: "cosrx-aha-bha-clarifying-treatment-toner",
      description:
        "Chemical exfoliating toner with AHA and BHA to gently resurface skin, minimize pores, even out texture, and prepare skin for the rest of your routine.",
      productType: "skincare",
      department: "COSRX",
      category: "Toners & Mists",
      categoryId: cat("toners-mists")?._id,
      tags: ["toner", "aha", "bha", "exfoliating-toner", "pore-minimizing", "chemical-exfoliant"],
      badges: ["trending"],
      price: 1400,
      compareAtPrice: 1800,
      buyingPrice: 920,
      inventory: 60,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 145,
      formulation: "toner",
      volume: { value: 150, unit: "ml" },
      skinTypes: ["oily", "combination", "normal"],
      suitableConcerns: ["enlarged pores", "uneven texture", "blackheads", "dull skin", "rough skin"],
      activeIngredients: [
        { name: "Glycolic Acid (AHA)", concentration: "0.1%", benefit: "Surface exfoliation, brightening" },
        { name: "Betaine Salicylate (BHA)", concentration: "1.8%", benefit: "Pore cleansing, anti-acne" },
      ],
      highlightIngredients: ["Glycolic Acid", "Betaine Salicylate 1.8%", "Niacinamide", "Hyaluronic Acid"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      pH: 5.0,
      directions:
        "After cleansing, apply to a cotton pad and gently swipe over face and neck. Use in PM only. Always follow with SPF in the morning after nighttime use.",
      precautions: "Avoid eye area. Start with 2–3 times per week. Wear sunscreen daily when using exfoliating toners.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Nilufar C.", 5, "Transformed my texture!", "After 4 weeks my skin is noticeably smoother and pores look smaller. Using it 3 nights a week."],
        ["Jubayer H.", 4, "Gentle but effective exfoliant", "Doesn't cause irritation like stronger toners. Takes a bit longer to see results but worth it."],
      ]),
    },

    // ── Beauty of Joseon ────────────────────────────────────────────────────
    {
      title: "Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+ PA++++",
      slug: "beauty-of-joseon-relief-sun-rice-probiotics-spf50",
      description:
        "Lightweight, non-greasy Korean sunscreen with SPF50+ PA++++ and a soothing rice complex + probiotics formula. No white cast, perfect for daily use.",
      detailedDescription:
        "<p>The most-loved Korean sunscreen of 2023–2024. <strong>SPF50+ PA++++</strong> broad-spectrum protection in a watery-serum texture that layers beautifully under makeup. The rice extract brightens, probiotics calm, and niacinamide evens skin tone.</p>",
      productType: "skincare",
      department: "Beauty of Joseon",
      category: "Sunscreens & SPF",
      categoryId: cat("sunscreens-spf")?._id,
      tags: ["sunscreen", "spf50", "korean-skincare", "no-white-cast", "daily-spf", "probiotics"],
      badges: ["bestseller", "hot_deal"],
      price: 1800,
      compareAtPrice: 2200,
      buyingPrice: 1150,
      inventory: 110,
      availability: "in_stock",
      featured: true,
      coupon: true,
      freeShipping: true,
      monthlySold: 390,
      formulation: "sunscreen",
      volume: { value: 50, unit: "ml" },
      spf: 50,
      broadSpectrum: true,
      skinTypes: ["normal", "dry", "oily", "combination", "sensitive"],
      suitableConcerns: ["sun protection", "brightening", "anti-aging", "sensitive skin", "hyperpigmentation"],
      activeIngredients: [
        { name: "Rice Extract", concentration: "30%", benefit: "Brightening, antioxidant" },
        { name: "Lactobacillus Ferment", concentration: "2%", benefit: "Strengthens skin microbiome" },
        { name: "Niacinamide", concentration: "2%", benefit: "Brightens, evens skin tone" },
      ],
      highlightIngredients: ["Rice Extract 30%", "Probiotics", "Niacinamide 2%", "Hyaluronic Acid"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      comedogenicRating: 1,
      directions:
        "Apply generously as the last step of your skincare routine 15 minutes before sun exposure. Reapply every 2 hours when outdoors.",
      shelfLifeMonths: 24,
      recommendedRoutineStep: ["Last skincare step before makeup (AM only)"],
      returnPolicy: { days: 7, refundable: true, details: "Unopened products only" },
      seo: {
        title: "Beauty of Joseon Relief Sun SPF50+ – No White Cast Sunscreen BD",
        description: "Buy Beauty of Joseon Relief Sun SPF50+ in Bangladesh. Lightweight Korean sunscreen with rice & probiotics. Free shipping available.",
        keywords: ["beauty of joseon relief sun", "korean sunscreen bd", "spf50 no white cast"],
      },
      reviews: makeReviews([
        ["Marium A.", 5, "The only sunscreen I'll ever use", "Absolutely zero white cast, doesn't pill under makeup, and my skin looks glowy all day. A must-buy."],
        ["Tanvir I.", 5, "Perfect for Dhaka summers", "Doesn't feel heavy even in 38°C humidity. Reapply easy with the watery texture."],
        ["Sabrina K.", 5, "Holy grail sunscreen", "I've tried 20+ sunscreens and this is THE ONE. Lightweight, no cast, no grease. Worth every taka."],
        ["Rezwan M.", 4, "Great formula, nice packaging", "Very lightweight and comfortable to wear. My only note is the pump dispenses slightly too much per press."],
      ]),
    },

    {
      title: "Beauty of Joseon Glow Serum: Propolis + Niacinamide",
      slug: "beauty-of-joseon-glow-serum-propolis-niacinamide",
      description:
        "Brightening serum combining propolis extract and 2% niacinamide to even skin tone, fade dark spots, boost radiance, and deeply moisturize.",
      productType: "skincare",
      department: "Beauty of Joseon",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["serum", "niacinamide", "propolis", "brightening", "korean-skincare", "glow"],
      badges: ["bestseller"],
      price: 1900,
      compareAtPrice: 2400,
      buyingPrice: 1200,
      inventory: 75,
      availability: "in_stock",
      featured: true,
      coupon: true,
      monthlySold: 210,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["normal", "dry", "combination", "sensitive"],
      suitableConcerns: ["hyperpigmentation", "dull skin", "dark spots", "uneven tone", "dehydration"],
      activeIngredients: [
        { name: "Propolis Extract", concentration: "63.3%", benefit: "Antioxidant, antibacterial, healing" },
        { name: "Niacinamide", concentration: "2%", benefit: "Brightens, reduces dark spots" },
      ],
      highlightIngredients: ["Propolis Extract 63.3%", "Niacinamide 2%", "Glycerin"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      comedogenicRating: 1,
      directions: "After toner, apply 2–3 drops to the face and gently press into skin. Use AM & PM.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Layla F.", 5, "My skin glows like never before", "After 3 weeks of use my face looks so much brighter and more even. The honey-amber color is beautiful too."],
        ["Arman J.", 4, "Effective brightening serum", "Dark spots from old acne are fading nicely. Slightly sticky texture but it absorbs well."],
      ]),
    },

    {
      title: "Beauty of Joseon Revive Serum: Ginseng + Snail",
      slug: "beauty-of-joseon-revive-serum-ginseng-snail",
      description:
        "Anti-aging serum featuring Korean white ginseng and snail secretion filtrate to firm skin, reduce fine lines, restore elasticity, and deeply nourish.",
      productType: "skincare",
      department: "Beauty of Joseon",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["serum", "ginseng", "snail-mucin", "anti-aging", "firming", "korean-skincare"],
      badges: ["new_arrival"],
      price: 2000,
      compareAtPrice: 2500,
      buyingPrice: 1280,
      inventory: 55,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 130,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["normal", "dry", "sensitive"],
      suitableConcerns: ["fine lines", "wrinkles", "loss of firmness", "dehydration", "dull skin"],
      activeIngredients: [
        { name: "White Ginseng Extract", concentration: "5%", benefit: "Anti-aging, firming, brightening" },
        { name: "Snail Secretion Filtrate", concentration: "63%", benefit: "Hydration, repair, soothing" },
      ],
      highlightIngredients: ["White Ginseng 5%", "Snail Secretion Filtrate 63%", "Adenosine"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      comedogenicRating: 1,
      directions: "After toner, apply 2–3 drops to face and neck. Gently press into skin. Use AM & PM.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Fatema K.", 5, "Best anti-aging serum at this price", "My fine lines look softer after 4 weeks. Skin feels plump and firm in the morning. Love it!"],
        ["Rubina S.", 4, "Good serum for mature skin", "I'm 42 and this serum has noticeably improved my skin's elasticity. Will keep buying."],
      ]),
    },

    {
      title: "Beauty of Joseon Dynasty Cream",
      slug: "beauty-of-joseon-dynasty-cream",
      description:
        "Nourishing face cream inspired by Joseon dynasty beauty rituals, featuring hanbang ingredients like ginseng, honey, and rice bran to deeply moisturize and restore radiance.",
      productType: "skincare",
      department: "Beauty of Joseon",
      category: "Moisturizers & Creams",
      categoryId: cat("moisturizers-creams")?._id,
      tags: ["moisturizer", "ginseng", "honey", "hanbang", "korean-skincare", "premium", "anti-aging"],
      badges: ["premium"],
      price: 2200,
      compareAtPrice: 2800,
      buyingPrice: 1400,
      inventory: 45,
      availability: "in_stock",
      featured: true,
      coupon: true,
      monthlySold: 95,
      formulation: "cream",
      volume: { value: 50, unit: "ml" },
      skinTypes: ["normal", "dry", "sensitive"],
      suitableConcerns: ["dryness", "anti-aging", "dull skin", "lack of radiance", "fine lines"],
      activeIngredients: [
        { name: "Ginseng Extract", concentration: "15%", benefit: "Anti-aging, brightening" },
        { name: "Niacinamide", concentration: "2%", benefit: "Brightening, pore minimizing" },
      ],
      highlightIngredients: ["Ginseng Extract 15%", "Honey", "Rice Bran", "Niacinamide 2%"],
      fragranceFree: false,
      parabenFree: true,
      crueltyFree: true,
      comedogenicRating: 2,
      directions: "Apply as the last step of skincare. Warm a small amount between palms and gently press onto face.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Shamima N.", 5, "Premium feel, premium results", "This cream is incredibly luxurious. Skin looks dewy and plump the next morning every time."],
        ["Khalid B.", 5, "Bought for my wife, she loves it", "She's been raving about how her dry patches have completely healed. Packaging is also beautiful."],
      ]),
    },

    // ── Minimalist ──────────────────────────────────────────────────────────
    {
      title: "Minimalist Niacinamide 10% + Zinc 1% Face Serum",
      slug: "minimalist-niacinamide-10-zinc-1-face-serum",
      description:
        "High-strength niacinamide serum with 10% niacinamide and 1% zinc to visibly minimize pores, control sebum, fade dark spots, and improve uneven skin tone.",
      productType: "skincare",
      department: "Minimalist",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["niacinamide", "serum", "pore-minimizing", "oil-control", "brightening", "budget-friendly"],
      badges: ["bestseller", "budget_pick"],
      price: 850,
      compareAtPrice: 1100,
      buyingPrice: 540,
      inventory: 150,
      availability: "in_stock",
      featured: true,
      coupon: true,
      freeShipping: false,
      monthlySold: 420,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["oily", "combination", "normal"],
      suitableConcerns: ["enlarged pores", "excess sebum", "hyperpigmentation", "uneven tone", "acne marks"],
      activeIngredients: [
        { name: "Niacinamide", concentration: "10%", benefit: "Pore minimizing, brightening, sebum control" },
        { name: "Zinc PCA", concentration: "1%", benefit: "Controls sebum, antibacterial" },
      ],
      highlightIngredients: ["Niacinamide 10%", "Zinc PCA 1%"],
      fragranceFree: true,
      parabenFree: true,
      sulfateFree: true,
      crueltyFree: true,
      vegan: true,
      pH: 5.5,
      directions: "Apply 3–4 drops to face after toning. Can be used AM & PM. Follow with moisturizer.",
      shelfLifeMonths: 24,
      returnPolicy: { days: 7, refundable: true, details: "Unopened products only" },
      reviews: makeReviews([
        ["Nusrat J.", 5, "Best budget niacinamide serum", "At this price it's unbeatable. My pores are visibly smaller and skin is much less oily after 3 weeks."],
        ["Imran K.", 5, "Faded my dark spots", "Been using for 2 months. Old acne marks are fading and skin tone looks way more even. No irritation at all."],
        ["Tania C.", 4, "Works but takes patience", "Took about 5 weeks to see results. But results are real — skin looks smoother and less shiny."],
      ]),
    },

    {
      title: "Minimalist Alpha Arbutin 2% + HA Face Serum",
      slug: "minimalist-alpha-arbutin-2-ha-face-serum",
      description:
        "Potent brightening serum with 2% alpha arbutin and hyaluronic acid to fade hyperpigmentation, sun spots, and post-acne marks while keeping skin hydrated.",
      productType: "skincare",
      department: "Minimalist",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["alpha-arbutin", "brightening", "serum", "hyperpigmentation", "dark-spots"],
      badges: [],
      price: 950,
      compareAtPrice: 1200,
      buyingPrice: 610,
      inventory: 100,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 195,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["normal", "dry", "oily", "combination", "sensitive"],
      suitableConcerns: ["hyperpigmentation", "sun spots", "post-acne marks", "uneven skin tone", "dark spots"],
      activeIngredients: [
        { name: "Alpha Arbutin", concentration: "2%", benefit: "Brightening, fades dark spots" },
        { name: "Hyaluronic Acid", concentration: "1%", benefit: "Deep hydration" },
      ],
      highlightIngredients: ["Alpha Arbutin 2%", "Hyaluronic Acid 1%"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      directions: "Apply 3–4 drops to face after toning. AM & PM use. Pair with SPF during daytime.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Sara M.", 5, "Dark spots are fading!", "Used for 8 weeks — my sun spots are noticeably lighter. Gentle enough for sensitive skin too."],
        ["Ahmed R.", 4, "Good brightening serum", "Results take time but they are real. Skin tone is more even and marks from old pimples are lighter."],
      ]),
    },

    {
      title: "Minimalist Salicylic Acid 2% Face Serum",
      slug: "minimalist-salicylic-acid-2-face-serum",
      description:
        "BHA serum with 2% salicylic acid to penetrate pores, dissolve blackheads, reduce whiteheads, and prevent future breakouts while calming active acne.",
      productType: "skincare",
      department: "Minimalist",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["salicylic-acid", "bha", "acne-serum", "blackheads", "anti-acne"],
      badges: [],
      price: 800,
      compareAtPrice: 1000,
      buyingPrice: 510,
      inventory: 120,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 230,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["oily", "combination"],
      suitableConcerns: ["acne", "blackheads", "whiteheads", "clogged pores", "breakouts"],
      activeIngredients: [
        { name: "Salicylic Acid", concentration: "2%", benefit: "Exfoliates pores, anti-acne, anti-blackhead" },
      ],
      highlightIngredients: ["Salicylic Acid 2%", "Niacinamide", "Hyaluronic Acid"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      pH: 3.5,
      directions: "Apply 3–4 drops to affected areas after toning. Use in PM only. Start with 3x per week.",
      precautions: "Avoid sun exposure — use SPF daily. Do not use with other BHA/AHA products.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Nowrin F.", 5, "Cleared my blackheads", "My nose blackheads have reduced dramatically after 4 weeks. Best budget BHA serum in BD."],
        ["Riaz H.", 5, "Effective acne treatment", "Using every other night. My breakouts have reduced by 70%. Skin is clearer and less congested."],
      ]),
    },

    {
      title: "Minimalist Retinol 0.3% + B5 Face Serum",
      slug: "minimalist-retinol-03-b5-face-serum",
      description:
        "Entry-level retinol serum with 0.3% pure retinol plus vitamin B5 to gently introduce retinoids — reduces fine lines, refines texture, and boosts skin cell turnover.",
      productType: "skincare",
      department: "Minimalist",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["retinol", "anti-aging", "serum", "cell-turnover", "vitamin-a"],
      badges: [],
      price: 1200,
      compareAtPrice: 1500,
      buyingPrice: 780,
      inventory: 80,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 160,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      variants: [
        { name: "0.3% Retinol", size: "0.3%", price: 1200, compareAtPrice: 1500, inventory: 80, sku: "MIN-RET-03" },
        { name: "0.6% Retinol", size: "0.6%", price: 1300, compareAtPrice: 1650, inventory: 60, sku: "MIN-RET-06" },
      ],
      skinTypes: ["normal", "combination", "oily"],
      suitableConcerns: ["fine lines", "uneven texture", "large pores", "dull skin", "aging signs"],
      activeIngredients: [
        { name: "Retinol", concentration: "0.3%", benefit: "Reduces fine lines, boosts cell turnover" },
        { name: "Vitamin B5 (Panthenol)", concentration: "1%", benefit: "Soothes and hydrates retinol-irritated skin" },
      ],
      highlightIngredients: ["Retinol 0.3%", "Panthenol (B5)", "Squalane"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      directions: "Use PM only. Apply 2–3 drops to face. Start 2x per week and increase gradually. Always use SPF in AM.",
      precautions:
        "Do not use if pregnant/nursing. Avoid mixing with vitamin C or AHA/BHA on the same step. Sunscreen is mandatory the next morning.",
      shelfLifeMonths: 12,
      reviews: makeReviews([
        ["Shirin B.", 5, "Perfect starter retinol", "As a retinol beginner this was ideal. No dryness or peeling, and my skin texture improved in 6 weeks."],
        ["Omar F.", 4, "Great value for the price", "The 0.6% is stronger — I started with 0.3% for 2 months then switched up. Works really well."],
      ]),
    },

    {
      title: "Minimalist Vitamin C 10% + EGF Face Serum",
      slug: "minimalist-vitamin-c-10-egf-face-serum",
      description:
        "Brightening serum with stable 10% ethylated ascorbic acid (Vitamin C) and EGF to fade dark spots, boost collagen, and deliver a radiant, even complexion.",
      productType: "skincare",
      department: "Minimalist",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["vitamin-c", "brightening", "serum", "antioxidant", "collagen-boost"],
      badges: [],
      price: 900,
      compareAtPrice: 1150,
      buyingPrice: 580,
      inventory: 90,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 175,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["normal", "dry", "combination"],
      suitableConcerns: ["dull skin", "hyperpigmentation", "anti-aging", "dark spots", "uneven tone"],
      activeIngredients: [
        { name: "Ethylated Ascorbic Acid (Vitamin C)", concentration: "10%", benefit: "Brightening, antioxidant, collagen boost" },
        { name: "EGF (Epidermal Growth Factor)", benefit: "Promotes cell regeneration" },
      ],
      highlightIngredients: ["Vitamin C 10% (Ethylated Ascorbic Acid)", "EGF", "Hyaluronic Acid"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      directions: "Apply 3–4 drops to face in the AM after toning. Follow with SPF. Avoid with retinol at the same time.",
      shelfLifeMonths: 18,
      reviews: makeReviews([
        ["Mim T.", 5, "Skin looks brighter from week 2!", "No oxidization issues unlike other Vitamin C serums. My skin tone evened out and dark spots faded."],
        ["Nadim A.", 4, "Effective and affordable", "Works very well for the price. Stable formula doesn't turn orange. Happy with the results."],
      ]),
    },

    // ── The Derma Co. ────────────────────────────────────────────────────────
    {
      title: "The Derma Co. 2% Salicylic Acid Daily Face Wash",
      slug: "the-derma-co-2-salicylic-acid-daily-face-wash",
      description:
        "Dermatologist-recommended acne-control face wash with 2% salicylic acid to deep-cleanse pores, reduce breakouts, and clear blackheads without stripping moisture.",
      productType: "skincare",
      department: "The Derma Co.",
      category: "Cleansers & Face Wash",
      categoryId: cat("cleansers-face-wash")?._id,
      tags: ["cleanser", "salicylic-acid", "acne-control", "face-wash", "dermatologist"],
      badges: [],
      price: 750,
      compareAtPrice: 950,
      buyingPrice: 480,
      inventory: 130,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 200,
      formulation: "cleanser",
      volume: { value: 100, unit: "ml" },
      skinTypes: ["oily", "combination"],
      suitableConcerns: ["acne", "blackheads", "clogged pores", "excess oil", "breakouts"],
      activeIngredients: [
        { name: "Salicylic Acid", concentration: "2%", benefit: "Penetrates pores, reduces acne" },
      ],
      highlightIngredients: ["Salicylic Acid 2%", "Glycerin", "Niacinamide"],
      fragranceFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      pH: 5.0,
      directions: "Wet face with water. Apply and lather for 60 seconds. Rinse. Use twice daily.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Farhana R.", 5, "My acne cleared up!", "Used this for a month and the difference is incredible. Pores look smaller and almost no new breakouts."],
        ["Liton D.", 4, "Good for oily skin", "Removes oil well without drying. Breakouts reduced after 3 weeks."],
      ]),
    },

    {
      title: "The Derma Co. 10% Niacinamide Face Serum",
      slug: "the-derma-co-10-niacinamide-face-serum",
      description:
        "Clinically tested 10% niacinamide serum that significantly reduces hyperpigmentation, minimizes pores, controls oil, and delivers radiant even-toned skin.",
      productType: "skincare",
      department: "The Derma Co.",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["niacinamide", "serum", "brightening", "pore-minimizing", "dermatologist"],
      badges: [],
      price: 1050,
      compareAtPrice: 1350,
      buyingPrice: 680,
      inventory: 85,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 165,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["oily", "combination", "normal"],
      suitableConcerns: ["hyperpigmentation", "enlarged pores", "excess sebum", "uneven tone"],
      activeIngredients: [
        { name: "Niacinamide", concentration: "10%", benefit: "Brightening, pore minimizing, oil control" },
      ],
      highlightIngredients: ["Niacinamide 10%", "Hyaluronic Acid", "Vitamin E"],
      fragranceFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      directions: "Apply 4–5 drops to face after cleansing. Use AM & PM. Follow with moisturizer.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Kamrun N.", 5, "Skin looks like glass!", "My skin is so much smoother and brighter. The dark spots from old pimples are barely visible now."],
      ]),
    },

    {
      title: "The Derma Co. 1% Hyaluronic Acid Face Serum",
      slug: "the-derma-co-1-hyaluronic-acid-face-serum",
      description:
        "Multi-molecular hyaluronic acid serum with 1% HA in multiple molecular weights to hydrate skin at multiple depths — plumps, softens fine lines, and restores moisture.",
      productType: "skincare",
      department: "The Derma Co.",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["hyaluronic-acid", "hydrating", "serum", "plumping", "anti-aging"],
      badges: [],
      price: 1200,
      compareAtPrice: 1500,
      buyingPrice: 780,
      inventory: 70,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 145,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["normal", "dry", "sensitive"],
      suitableConcerns: ["dehydration", "fine lines", "dull skin", "rough texture"],
      activeIngredients: [
        { name: "Hyaluronic Acid", concentration: "1%", benefit: "Deep and surface hydration" },
        { name: "Vitamin B5", benefit: "Moisture retention, soothing" },
      ],
      highlightIngredients: ["Hyaluronic Acid 1% (3 molecular weights)", "Vitamin B5", "Glycerin"],
      fragranceFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      directions: "Apply 4–5 drops to damp skin after toning. Press gently. Use AM & PM. Follow with moisturizer to seal in hydration.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Popy S.", 5, "Instant plumping effect", "My skin literally looks more plump and bouncy after applying. Great for dry winter skin!"],
      ]),
    },

    {
      title: "The Derma Co. 0.3% Retinol Face Serum",
      slug: "the-derma-co-03-retinol-face-serum",
      description:
        "Dermatologist-approved 0.3% retinol anti-aging serum to visibly reduce fine lines, wrinkles, and age spots while improving skin firmness and overall texture.",
      productType: "skincare",
      department: "The Derma Co.",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["retinol", "anti-aging", "serum", "firming", "dermatologist"],
      badges: [],
      price: 1400,
      compareAtPrice: 1800,
      buyingPrice: 900,
      inventory: 50,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 110,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["normal", "combination", "oily"],
      suitableConcerns: ["fine lines", "wrinkles", "sagging", "uneven texture", "age spots"],
      activeIngredients: [
        { name: "Retinol", concentration: "0.3%", benefit: "Reduces fine lines, boosts collagen" },
        { name: "Vitamin B3 (Niacinamide)", benefit: "Calms retinol irritation" },
      ],
      highlightIngredients: ["Retinol 0.3%", "Niacinamide", "Squalane", "Centella Asiatica"],
      fragranceFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      directions: "Use PM only. Apply 4 drops to face. Start 2x per week, increase to nightly once skin adapts. Always use SPF next morning.",
      precautions: "Not for use during pregnancy. Avoid contact with eyes.",
      shelfLifeMonths: 12,
      reviews: makeReviews([
        ["Brishti H.", 4, "Good anti-aging starter retinol", "I'm new to retinol and this was a gentle introduction. No severe peeling, skin looks better after 6 weeks."],
      ]),
    },

    {
      title: "The Derma Co. SPF 50 PA++++ Daily Sunscreen",
      slug: "the-derma-co-spf-50-pa-daily-sunscreen",
      description:
        "Lightweight broad-spectrum SPF50 PA++++ sunscreen with hyaluronic acid that protects against UVA/UVB rays, prevents tanning, and keeps skin hydrated all day.",
      productType: "skincare",
      department: "The Derma Co.",
      category: "Sunscreens & SPF",
      categoryId: cat("sunscreens-spf")?._id,
      tags: ["sunscreen", "spf50", "pa++++", "daily-spf", "anti-tan", "dermatologist"],
      badges: [],
      price: 1300,
      compareAtPrice: 1650,
      buyingPrice: 840,
      inventory: 90,
      availability: "in_stock",
      featured: false,
      coupon: true,
      freeShipping: false,
      monthlySold: 155,
      formulation: "sunscreen",
      volume: { value: 50, unit: "g" },
      spf: 50,
      broadSpectrum: true,
      skinTypes: ["normal", "dry", "oily", "combination"],
      suitableConcerns: ["sun protection", "tanning", "hyperpigmentation", "anti-aging"],
      activeIngredients: [
        { name: "Hyaluronic Acid", benefit: "Hydration while protecting" },
      ],
      highlightIngredients: ["SPF50 PA++++", "Hyaluronic Acid", "Niacinamide"],
      fragranceFree: true,
      crueltyFree: true,
      dermatologistTested: true,
      directions: "Apply generously 15 min before sun exposure. Reapply every 2 hours when outdoors.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Rahel I.", 5, "No white cast and hydrating", "Doesn't leave any residue or cast. My skin stays moisturized and protected throughout the day."],
      ]),
    },

    // ── Dot & Key ────────────────────────────────────────────────────────────
    {
      title: "Dot & Key Watermelon Cooling Moisturizer",
      slug: "dot-and-key-watermelon-cooling-moisturizer",
      description:
        "Refreshing, oil-free moisturizer loaded with watermelon extract, hyaluronic acid, and niacinamide to hydrate, cool, and brighten skin without heaviness.",
      productType: "skincare",
      department: "Dot & Key",
      category: "Moisturizers & Creams",
      categoryId: cat("moisturizers-creams")?._id,
      tags: ["moisturizer", "watermelon", "oil-free", "hydrating", "brightening", "summer-skincare"],
      badges: [],
      price: 1350,
      compareAtPrice: 1700,
      buyingPrice: 870,
      inventory: 65,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 125,
      formulation: "cream",
      volume: { value: 50, unit: "ml" },
      skinTypes: ["oily", "combination", "normal"],
      suitableConcerns: ["dehydration", "dull skin", "oiliness", "brightening"],
      activeIngredients: [
        { name: "Watermelon Extract", concentration: "74%", benefit: "Hydration, cooling, antioxidant" },
        { name: "Niacinamide", concentration: "3%", benefit: "Brightening" },
        { name: "Hyaluronic Acid", benefit: "Deep hydration" },
      ],
      highlightIngredients: ["Watermelon Extract 74%", "Niacinamide 3%", "Hyaluronic Acid"],
      fragranceFree: false,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      directions: "Apply onto cleansed face and neck. Massage gently until absorbed. Use AM & PM.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Mishty A.", 5, "Smells amazing, works better!", "The watermelon scent is so refreshing. My face feels cool and hydrated, not greasy at all."],
        ["Fahim R.", 4, "Great summer moisturizer", "Perfect for hot humid weather. Lightweight and keeps skin hydrated. Would buy again."],
      ]),
    },

    {
      title: "Dot & Key Vitamin C + E Illuminating Face Serum",
      slug: "dot-and-key-vitamin-c-e-illuminating-face-serum",
      description:
        "Brightening serum combining 15% stable Vitamin C with Vitamin E and ferulic acid to protect skin from free radicals, fade dark spots, and achieve a lit-from-within glow.",
      productType: "skincare",
      department: "Dot & Key",
      category: "Essences & Serums",
      categoryId: cat("essences-serums")?._id,
      tags: ["vitamin-c", "brightening", "serum", "antioxidant", "glow", "vitamin-e"],
      badges: [],
      price: 1150,
      compareAtPrice: 1450,
      buyingPrice: 740,
      inventory: 55,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 110,
      formulation: "serum",
      volume: { value: 30, unit: "ml" },
      skinTypes: ["normal", "dry", "combination"],
      suitableConcerns: ["dull skin", "dark spots", "hyperpigmentation", "anti-aging", "free radical damage"],
      activeIngredients: [
        { name: "Vitamin C (Ascorbic Acid)", concentration: "15%", benefit: "Brightening, antioxidant, collagen synthesis" },
        { name: "Vitamin E", benefit: "Antioxidant, moisture seal" },
        { name: "Ferulic Acid", benefit: "Boosts Vitamin C efficacy, UV protection" },
      ],
      highlightIngredients: ["Vitamin C 15%", "Vitamin E", "Ferulic Acid", "Turmeric Extract"],
      fragranceFree: false,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      directions: "Apply 4–5 drops onto cleansed face. Use in AM. Follow with moisturizer and SPF.",
      shelfLifeMonths: 18,
      reviews: makeReviews([
        ["Sumona P.", 5, "Instant glow boost", "Skin looks visibly brighter right away. Dark spots are fading noticeably after 5 weeks."],
      ]),
    },

    {
      title: "Dot & Key Cica Calming Face Moisturizer",
      slug: "dot-and-key-cica-calming-face-moisturizer",
      description:
        "Soothing, barrier-repairing moisturizer with Cica (Centella Asiatica), ceramides, and oat extract to calm redness, irritation, and strengthen sensitive skin.",
      productType: "skincare",
      department: "Dot & Key",
      category: "Moisturizers & Creams",
      categoryId: cat("moisturizers-creams")?._id,
      tags: ["cica", "moisturizer", "soothing", "sensitive-skin", "barrier-repair", "centella"],
      badges: [],
      price: 1200,
      compareAtPrice: 1500,
      buyingPrice: 780,
      inventory: 60,
      availability: "in_stock",
      featured: false,
      coupon: true,
      monthlySold: 95,
      formulation: "cream",
      volume: { value: 50, unit: "ml" },
      skinTypes: ["sensitive", "dry", "normal"],
      suitableConcerns: ["redness", "irritation", "sensitive skin", "barrier damage", "dryness"],
      activeIngredients: [
        { name: "Centella Asiatica (Cica)", concentration: "5%", benefit: "Anti-inflammatory, healing, soothing" },
        { name: "Ceramides", benefit: "Barrier repair, moisture lock" },
        { name: "Oat Extract", benefit: "Calming, anti-itch" },
      ],
      highlightIngredients: ["Centella Asiatica 5%", "Ceramides", "Oat Extract", "Allantoin"],
      fragranceFree: true,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      dermatologistTested: true,
      directions: "Apply onto cleansed face morning and evening. Can be used as a sleeping mask for extra nourishment.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Noor H.", 5, "Perfect for my reactive skin", "My skin calmed down within days of using this. No redness, no tightness. Absolutely love it."],
        ["Dip B.", 4, "Gentle and effective", "Very soothing on my sensitive skin. No irritation whatsoever. Would recommend to anyone with reactive skin."],
      ]),
    },

    {
      title: "Dot & Key SPF 50 PA++++ Invisible Sunscreen",
      slug: "dot-and-key-spf-50-pa-invisible-sunscreen",
      description:
        "Weightless, invisible-finish sunscreen with SPF50 PA++++ protection enriched with sea buckthorn and vitamin E for sun protection and skin nourishment.",
      productType: "skincare",
      department: "Dot & Key",
      category: "Sunscreens & SPF",
      categoryId: cat("sunscreens-spf")?._id,
      tags: ["sunscreen", "spf50", "pa++++", "invisible-sunscreen", "daily-spf"],
      badges: [],
      price: 1100,
      compareAtPrice: 1400,
      buyingPrice: 710,
      inventory: 75,
      availability: "in_stock",
      featured: false,
      coupon: true,
      freeShipping: false,
      monthlySold: 130,
      formulation: "sunscreen",
      volume: { value: 50, unit: "ml" },
      spf: 50,
      broadSpectrum: true,
      skinTypes: ["normal", "oily", "combination"],
      suitableConcerns: ["sun protection", "tanning", "hyperpigmentation"],
      highlightIngredients: ["SPF50 PA++++", "Sea Buckthorn", "Vitamin E"],
      fragranceFree: false,
      parabenFree: true,
      crueltyFree: true,
      vegan: true,
      directions: "Apply generously as last skincare step. Reapply every 2 hours when outdoors.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Rimi C.", 4, "Lightweight and invisible", "No white cast at all. Feels like nothing on my skin but keeps it protected."],
      ]),
    },

    {
      title: "Dot & Key Lip Plumping & Nourishing Mask",
      slug: "dot-and-key-lip-plumping-nourishing-mask",
      description:
        "Overnight lip mask with shea butter, vitamin E, and cinnamon extract to plump, hydrate, and soften lips. Wake up to visibly fuller, smoother lips.",
      productType: "skincare",
      department: "Dot & Key",
      category: "Lip Care",
      categoryId: cat("lip-care")?._id,
      tags: ["lip-mask", "lip-care", "plumping", "nourishing", "overnight-treatment"],
      badges: [],
      price: 650,
      compareAtPrice: 850,
      buyingPrice: 400,
      inventory: 100,
      availability: "in_stock",
      featured: false,
      coupon: false,
      monthlySold: 85,
      formulation: "mask",
      volume: { value: 15, unit: "g" },
      skinTypes: ["normal", "dry", "sensitive"],
      suitableConcerns: ["chapped lips", "dry lips", "thin lips"],
      highlightIngredients: ["Shea Butter", "Vitamin E", "Cinnamon Extract", "Hyaluronic Acid"],
      fragranceFree: false,
      crueltyFree: true,
      vegan: true,
      directions: "Apply generously to clean lips. Leave on overnight or for 20 minutes. Wipe or wash off and enjoy plump soft lips.",
      shelfLifeMonths: 24,
      reviews: makeReviews([
        ["Ritika J.", 5, "Lips feel so soft!", "Used as an overnight mask. Woke up with the softest lips I've ever had. Bought 3 backups already."],
      ]),
    },
  ];
}

// ─── discount / coupon data ──────────────────────────────────────────────────

const discountsData = [
  {
    title: "Welcome Offer",
    subtitle: "New to YourHaat?",
    spend: "Any order",
    highlight: "10% OFF",
    description: "Get 10% off your very first order on YourHaat. No minimum order required.",
    couponCode: "WELCOME10",
    theme: "green",
    discountType: "percentage",
    discountValue: 10,
    minOrderAmount: 0,
    maxDiscountAmount: 300,
    isFirstOrderOnly: true,
    isNewUserOnly: false,
    maxUsesTotal: 0,
    maxUsesPerUser: 1,
    stackable: false,
    isActive: true,
    order: 1,
  },
  {
    title: "Skincare Exclusive",
    subtitle: "Skincare lovers",
    spend: "Orders ৳2000+",
    highlight: "15% OFF",
    description: "Save 15% on any skincare order above ৳2000. Max discount ৳400.",
    couponCode: "SKINCARE15",
    theme: "pink",
    discountType: "percentage",
    discountValue: 15,
    minOrderAmount: 2000,
    maxDiscountAmount: 400,
    isFirstOrderOnly: false,
    isNewUserOnly: false,
    maxUsesTotal: 0,
    maxUsesPerUser: 3,
    stackable: false,
    isActive: true,
    order: 2,
  },
  {
    title: "First Order Special",
    subtitle: "First time buyer",
    spend: "Orders ৳1000+",
    highlight: "৳150 OFF",
    description: "Flat ৳150 off on your first order above ৳1000. One time only.",
    couponCode: "FIRSTORDER",
    theme: "blue",
    discountType: "fixed",
    discountValue: 150,
    minOrderAmount: 1000,
    maxDiscountAmount: 0,
    isFirstOrderOnly: true,
    isNewUserOnly: false,
    maxUsesTotal: 0,
    maxUsesPerUser: 1,
    stackable: false,
    isActive: true,
    order: 3,
  },
  {
    title: "Mega Saver",
    subtitle: "Big cart? Save bigger",
    spend: "Orders ৳2500+",
    highlight: "৳200 OFF",
    description: "Flat ৳200 off on orders above ৳2500. Valid for all customers.",
    couponCode: "SAVE200",
    theme: "orange",
    discountType: "fixed",
    discountValue: 200,
    minOrderAmount: 2500,
    maxDiscountAmount: 0,
    isFirstOrderOnly: false,
    isNewUserOnly: false,
    maxUsesTotal: 500,
    maxUsesPerUser: 5,
    stackable: false,
    isActive: true,
    order: 4,
  },
  {
    title: "Free Shipping",
    subtitle: "On all orders",
    spend: "Orders ৳1500+",
    highlight: "FREE",
    highlightSecondary: "Shipping",
    description: "Get free home delivery on any order above ৳1500 anywhere in Bangladesh.",
    couponCode: "FREESHIP",
    theme: "teal",
    discountType: "free_shipping",
    discountValue: 0,
    minOrderAmount: 1500,
    maxDiscountAmount: 0,
    isFirstOrderOnly: false,
    isNewUserOnly: false,
    maxUsesTotal: 0,
    maxUsesPerUser: 0,
    stackable: true,
    isActive: true,
    order: 5,
  },
  {
    title: "Korean Skincare Deal",
    subtitle: "COSRX & Beauty of Joseon",
    spend: "Any K-beauty order",
    highlight: "20% OFF",
    description: "20% discount on Korean skincare brands. Max discount ৳500.",
    couponCode: "KOREAN20",
    theme: "purple",
    discountType: "percentage",
    discountValue: 20,
    minOrderAmount: 0,
    maxDiscountAmount: 500,
    isFirstOrderOnly: false,
    isNewUserOnly: false,
    maxUsesTotal: 200,
    maxUsesPerUser: 2,
    stackable: false,
    isActive: true,
    order: 6,
  },
  {
    title: "Flash Deal",
    subtitle: "Limited time offer",
    spend: "Orders ৳5000+",
    highlight: "৳500 OFF",
    description: "Whopping ৳500 off on orders above ৳5000. Use before it's gone!",
    couponCode: "FLASH500",
    theme: "red",
    discountType: "fixed",
    discountValue: 500,
    minOrderAmount: 5000,
    maxDiscountAmount: 0,
    isFirstOrderOnly: false,
    isNewUserOnly: false,
    maxUsesTotal: 100,
    maxUsesPerUser: 1,
    stackable: false,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    isActive: true,
    order: 7,
  },
  {
    title: "New User Gift",
    subtitle: "Registered within 30 days",
    spend: "Orders ৳800+",
    highlight: "৳100 OFF",
    description: "Special ৳100 discount for users who recently joined YourHaat.",
    couponCode: "NEWUSER100",
    theme: "yellow",
    discountType: "fixed",
    discountValue: 100,
    minOrderAmount: 800,
    maxDiscountAmount: 0,
    isFirstOrderOnly: false,
    isNewUserOnly: true,
    maxUsesTotal: 0,
    maxUsesPerUser: 1,
    stackable: true,
    isActive: true,
    order: 8,
  },
];

// ─── main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log("🔌 Connecting to MongoDB...");
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected\n");

  // ── 1. clear existing data ──────────────────────────────────────────────
  console.log("🗑️  Clearing existing data...");
  const models = ["Product", "Category", "Brand", "Discount", "FeaturedSection"];
  for (const m of models) {
    const count = await mongoose.model(m).deleteMany({});
    console.log(`   Cleared ${count.deletedCount} ${m} documents`);
  }
  console.log();

  // ── 2. insert categories ────────────────────────────────────────────────
  console.log("📂 Inserting categories...");
  const allCategories = [];

  for (const group of categoryTree) {
    const parent = await new Category({ name: group.name, slug: group.slug, level: group.level, order: group.order }).save();
    allCategories.push(parent);
    console.log(`   ✔ ${parent.name}`);
    for (const child of group.children) {
      const c = await new Category({ name: child.name, slug: child.slug, parent: parent._id, level: child.level, order: child.order }).save();
      allCategories.push(c);
      console.log(`     ↳ ${c.name}`);
    }
  }
  console.log();

  // ── 3. insert brands ────────────────────────────────────────────────────
  console.log("🏷️  Inserting brands...");
  const savedBrands = [];
  for (const b of brandsData) {
    const brand = await new Brand(b).save();
    savedBrands.push(brand);
    console.log(`   ✔ ${brand.name}`);
  }
  console.log();

  // ── 4. insert products ──────────────────────────────────────────────────
  console.log("📦 Inserting skincare products...");
  const skincareProducts = buildSkincareProducts(allCategories, savedBrands);
  const savedSkincareProducts = [];
  for (const p of skincareProducts) {
    const product = await new Product(p).save();
    savedSkincareProducts.push(product);
    console.log(`   ✔ ${product.title}`);
  }
  console.log();

  const allProducts = savedSkincareProducts;

  // ── 5. insert discounts ─────────────────────────────────────────────────
  console.log("🎟️  Inserting discount coupons...");
  for (const d of discountsData) {
    await new Discount(d).save();
    console.log(`   ✔ ${d.couponCode} — ${d.title}`);
  }
  console.log();

  // ── 6. insert featured sections ─────────────────────────────────────────
  console.log("⭐ Inserting featured sections...");

  const bestsellers = allProducts.filter((p) => p.badges?.includes("bestseller")).slice(0, 8).map((p) => p._id);
  const newArrivals = allProducts.filter((p) => p.badges?.includes("new_arrival")).slice(0, 8).map((p) => p._id);
  const koreanPicks = savedSkincareProducts.filter((p) => p.department === "COSRX" || p.department === "Beauty of Joseon").slice(0, 8).map((p) => p._id);
  const budgetPicks = savedSkincareProducts.filter((p) => p.badges?.includes("budget_pick") || p.price <= 1000).slice(0, 8).map((p) => p._id);
  const sunscreens = savedSkincareProducts.filter((p) => p.spf).slice(0, 6).map((p) => p._id);
  const flashDeals = allProducts.filter((p) => p.badges?.includes("hot_deal") || p.compareAtPrice > p.price * 1.15).slice(0, 8).map((p) => p._id);

  const featuredSections = [
    { title: "🔥 Bestsellers", viewAllLink: "/category/skincare", productIds: bestsellers, order: 1 },
    { title: "✨ New Arrivals", viewAllLink: "/category/skincare", productIds: newArrivals, order: 2 },
    { title: "🇰🇷 Korean Skincare Picks", viewAllLink: "/tag/korean-skincare", productIds: koreanPicks, order: 3 },
    { title: "💰 Budget-Friendly Skincare", viewAllLink: "/category/skincare", productIds: budgetPicks, order: 4 },
    { title: "☀️ Top Sunscreens", viewAllLink: "/category/sunscreens-spf", productIds: sunscreens, order: 5 },
    { title: "💥 Flash Deals", viewAllLink: "/", productIds: flashDeals, order: 6 },
  ];

  for (const fs of featuredSections) {
    if (fs.productIds.length > 0) {
      await new FeaturedSection(fs).save();
      console.log(`   ✔ ${fs.title} (${fs.productIds.length} products)`);
    }
  }
  console.log();

  // ── 7. update Settings ───────────────────────────────────────────────────
  console.log("⚙️  Updating store settings...");
  await Setting.findOneAndUpdate(
    {},
    {
      $set: {
        storeName: "YourHaat",
        storeEmail: "naimaa2it@gmail.com",
        defaultShipping: 100,
        lowStockThreshold: 5,
        productBadgeOptions: [
          { key: "bestseller", label: "Best Seller", color: "#f59e0b" },
          { key: "new_arrival", label: "New Arrival", color: "#10b981" },
          { key: "hot_deal", label: "Hot Deal", color: "#ef4444" },
          { key: "trending", label: "Trending", color: "#8b5cf6" },
          { key: "premium", label: "Premium", color: "#6366f1" },
          { key: "budget_pick", label: "Budget Pick", color: "#06b6d4" },
          { key: "popular", label: "Popular", color: "#f97316" },
          { key: "limited", label: "Limited Stock", color: "#ec4899" },
          { key: "flash_sale", label: "Flash Sale", color: "#dc2626" },
        ],
        megaMenuTags: [
          { name: "Korean Skincare", href: "/tag/korean-skincare", icon: "🇰🇷", color: "#f472b6", isActive: true, order: 1 },
          { name: "Sunscreens", href: "/category/sunscreens-spf", icon: "☀️", color: "#fbbf24", isActive: true, order: 2 },
          { name: "Serums", href: "/category/essences-serums", icon: "💧", color: "#60a5fa", isActive: true, order: 3 },
          { name: "Cleansers", href: "/category/cleansers-face-wash", icon: "🧴", color: "#34d399", isActive: true, order: 4 },
          { name: "Moisturizers", href: "/category/moisturizers-creams", icon: "✨", color: "#a78bfa", isActive: true, order: 5 },
          { name: "Spot Treatments", href: "/category/spot-treatments-patches", icon: "🩹", color: "#fb7185", isActive: true, order: 6 },
          { name: "Lip Care", href: "/category/lip-care", icon: "💋", color: "#f43f5e", isActive: true, order: 7 },
          { name: "New Arrivals", href: "/tag/new_arrival", icon: "🆕", color: "#10b981", isActive: true, order: 8 },
        ],
      },
    },
    { upsert: true, new: true }
  );
  console.log("   ✔ Store settings updated");
  console.log();

  // ── summary ─────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════");
  console.log("✅ Seed complete!");
  console.log(`   Categories : ${allCategories.length}`);
  console.log(`   Brands     : ${savedBrands.length}`);
  console.log(`   Products   : ${allProducts.length} skincare`);
  console.log(`   Coupons    : ${discountsData.length}`);
  console.log(`   Sections   : ${featuredSections.filter((f) => f.productIds.length > 0).length}`);
  console.log("═══════════════════════════════════════════════════════");

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
