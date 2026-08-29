import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn("MongoDB connection error:", error.message);
    
    if (process.env.NODE_ENV === "development") {
      console.log("Starting in-memory MongoDB for development...");
      try {
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();
        
        const conn = await mongoose.connect(mongoUri, {
          serverSelectionTimeoutMS: 5000,
        });
        
        console.log("✓ In-memory MongoDB connected for development");
      } catch (memoryError) {
        console.error("Failed to start in-memory MongoDB:", memoryError.message);
        process.exit(1);
      }
    } else {
      process.exit(1);
    }
  }
};

export default connectDB;
