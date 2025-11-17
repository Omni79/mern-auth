import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
  // Prevent multiple connections in development (hot reload)
  if (isConnected) {
    console.log("Using existing database connection");
    return;
  }

  try {
    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB Connected");
      isConnected = true;
    });

    mongoose.connection.on("disconnected", () => {
      console.log("⚠️ MongoDB Disconnected");
      isConnected = false;
    });

    await mongoose.connect(`${process.env.MONGODB_URI}/mern-auth`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    throw error;
  }
};

export default connectDB;