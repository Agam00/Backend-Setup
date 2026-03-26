import mongoose from "mongoose";

const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  //what is inside the conn
  console.log(`MongoDB connected : ${conn.connection.host}`);
};

export default connectDB;
