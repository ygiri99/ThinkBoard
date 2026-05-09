import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI_ATLAS);
    console.log("Connected to the database successfully");
  } catch (error) {
    console.log(`Error in connecting to the database: ${error.message}`);
    process.exit(1); // exit with failure
  }
};
