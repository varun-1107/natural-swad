// config/db.js
// Handles the MongoDB Atlas database connection

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Connect using the URI stored in .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Stop the entire server if DB connection fails
    process.exit(1);
  }
};

module.exports = connectDB;