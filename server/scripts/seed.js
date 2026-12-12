import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/db.js";
import User from "../src/models/User.js";
import WishlistItem from "../src/models/WishlistItem.js";

const demo = {
  name: "Demo User",
  email: "demo@example.com",
  password: "Demo123!",
};
const samples = [
  {
    title: "Sony WH-1000XM5 Headphones",
    description: "Noise-cancelling headphones for focused work and travel.",
    category: "Electronics",
    priority: "High",
    price: 29990,
    currency: "INR",
    productUrl: "https://www.sony.co.in/",
  },
  {
    title: "Kindle Paperwhite",
    description: "A lightweight e-reader for books on the go.",
    category: "Books",
    priority: "Medium",
    price: 14999,
    currency: "INR",
    productUrl: "https://www.amazon.in/kindle",
  },
  {
    title: "Everyday Backpack",
    description: "A durable backpack with a laptop compartment.",
    category: "Lifestyle",
    priority: "Low",
    price: 4500,
    currency: "INR",
  },
  {
    title: "Mechanical Keyboard",
    description: "A compact keyboard for the desk setup.",
    category: "Electronics",
    priority: "High",
    price: 7999,
    currency: "INR",
    purchased: true,
  },
];

try {
  await connectDB();
  let user = await User.findOne({ email: demo.email });
  if (user) {
    user.name = demo.name;
    user.password = demo.password;
    await user.save();
  } else {
    user = await User.create(demo);
  }
  await WishlistItem.deleteMany({ user: user._id });
  await WishlistItem.insertMany(
    samples.map((item) => ({ ...item, user: user._id })),
  );
  console.log("Seed complete.");
  console.log(`Email: ${demo.email}`);
  console.log(`Password: ${demo.password}`);
} catch (err) {
  console.error("Seed failed:", err);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
