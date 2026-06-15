/**
 * Admin seed — creates or resets the super-admin account.
 * Usage: node scripts/seedAdmin.js
 *
 * Reads from .env:
 *   ADMIN_EMAIL    — admin login email
 *   ADMIN_PASSWORD — plain-text password to set (falls back to "Admin@1234")
 */

import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dirname, "../.env") });

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

const SALT_ROUNDS = 12;
const MONGO_URI = process.env.MONGODB_URI;
const EMAIL = process.env.ADMIN_EMAIL;
const PASSWORD = process.env.ADMIN_PASSWORD ;
const NAME = process.env.ADMIN_NAME ;

if (!MONGO_URI) {
  console.error("❌ MONGODB_URI not set in .env");
  process.exit(1);
}
if (!EMAIL) {
  console.error("❌ ADMIN_EMAIL not set in .env");
  process.exit(1);
}

async function main() {
  console.log("🔌 Connecting to MongoDB...");
  await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 30000, family: 4 });
  console.log("✅ Connected\n");

  const hashedPassword = await bcrypt.hash(PASSWORD, SALT_ROUNDS);

  const existing = await Admin.findOne({ email: EMAIL.toLowerCase() });

  if (existing) {
    existing.name = NAME;
    existing.hashedPassword = hashedPassword;
    existing.role = "admin";
    existing.isActive = true;
    existing.isLocked = false;
    existing.loginAttempts = 0;
    existing.lockUntil = undefined;
    await existing.save();
    console.log(`♻️  Admin updated: ${EMAIL}`);
  } else {
    await new Admin({
      name: NAME,
      email: EMAIL.toLowerCase(),
      hashedPassword,
      role: "admin",
      isActive: true,
    }).save();
    console.log(`✅ Admin created: ${EMAIL}`);
  }

  console.log("");
  console.log("═══════════════════════════════════════");
  console.log("  Login credentials");
  console.log("═══════════════════════════════════════");
  console.log(`  Email    : ${EMAIL}`);
  console.log(`  Password : ${PASSWORD}`);
  console.log("═══════════════════════════════════════");
  console.log("  ⚠️  Change the password after first login.");
  console.log("═══════════════════════════════════════\n");

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Failed:", err.message);
  process.exit(1);
});
