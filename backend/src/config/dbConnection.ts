import mongoose from "mongoose";

async function DBConnection(): Promise<void> {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is missing from environment variables");
  }

  await mongoose.connect(MONGODB_URI);
  console.log("DB Connection Successful ✅");
}

export default DBConnection;
