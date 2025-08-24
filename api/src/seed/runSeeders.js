#!/usr/bin/env node
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, "../../.env") });
const seedJobs = require("./jobSeed");
const { mongoose: db } = require("../config/index");
const seedCourses = require("./courseSeed");
console.log("Starting seeder script...");
console.log("Loading seed data...");

// require("./seedData");

const runSeeders = async () => {
  try {
    console.log("🔄 Connecting to database...");
    // await connectDB();
    mongoose.connect(db.url);
    console.log("✅ Database connected!");

    console.log("🌱 Starting course seeding...");
    await seedCourses();

    console.log("✨ All seeds completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error running seeds:", error);
    process.exit(1);
  }
};

runSeeders();
