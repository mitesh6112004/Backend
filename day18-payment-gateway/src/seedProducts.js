import mongoose from "mongoose";
import config from "./config/config.js";
import Product from "./model/product.model.js";

console.log("Mongo URI exists:", Boolean(config.MONGO_URI));

await mongoose.connect(config.MONGO_URI);
console.log("MongoDB connected");

const seedProducts = async () => {
  try {
    await mongoose.connect(config.MONGO_URI);

    console.log("MongoDB connected");

    const products = [
      {
        title: "Wireless Headphones",
        description: "Bluetooth headphones with noise cancellation",
        price: { amount: 2499, currency: "INR" },
      },
      {
        title: "Mechanical Keyboard",
        description: "RGB mechanical keyboard for gaming",
        price: { amount: 3499, currency: "INR" },
      },
      {
        title: "Gaming Mouse",
        description: "High precision mouse with adjustable DPI",
        price: { amount: 1299, currency: "INR" },
      },
      {
        title: "Laptop Stand",
        description: "Adjustable aluminium laptop stand",
        price: { amount: 899, currency: "INR" },
      },
      {
        title: "USB-C Hub",
        description: "Multiport hub with HDMI and USB ports",
        price: { amount: 1799, currency: "INR" },
      },
      {
        title: "Smart Watch",
        description: "Smart watch with fitness tracking",
        price: { amount: 4999, currency: "INR" },
      },
      {
        title: "Power Bank",
        description: "20000mAh fast charging power bank",
        price: { amount: 1599, currency: "INR" },
      },
      {
        title: "Webcam",
        description: "1080p webcam for online meetings",
        price: { amount: 2199, currency: "INR" },
      },
      {
        title: "Bluetooth Speaker",
        description: "Portable speaker with deep bass",
        price: { amount: 1999, currency: "INR" },
      },
      {
        title: "External SSD",
        description: "Portable 1TB solid state drive",
        price: { amount: 6999, currency: "INR" },
      },
    ];

    await Product.insertMany(products);

    console.log("10 products inserted successfully!");
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();

const result = await Product.insertMany(products);

console.log("Inserted products:", result.length);
console.log("Database:", mongoose.connection.name);
console.log("Collection:", Product.collection.name);