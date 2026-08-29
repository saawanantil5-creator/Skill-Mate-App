import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.warn("⚠️ MONGO_URI is not set. Database operations will be limited.");
    if (process.env.NODE_ENV !== "production") {
      try {
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();
        const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
        console.log(`✓ In-memory MongoDB connected: ${conn.connection.host}`);
        return;
      } catch (e) {
        console.error("Failed to start in-memory MongoDB:", e.message);
      }
    }
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 8000,
    });

    console.log(`✓ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    if (process.env.NODE_ENV !== "production") {
      try {
        console.log("Starting in-memory MongoDB fallback...");
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();
        const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
        console.log(`✓ In-memory MongoDB connected: ${conn.connection.host}`);
      } catch (memoryError) {
        console.error("Failed to start in-memory MongoDB:", memoryError.message);
      }
    }
  }
};

export default connectDB;
