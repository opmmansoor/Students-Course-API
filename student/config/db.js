
 import mongoose from "mongoose";
 import 'dotenv/config'

 const connectDB = async () => {
    console.log("mongodbb",process.env.MONGODB_URI);
    
   try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
};
export default connectDB;
