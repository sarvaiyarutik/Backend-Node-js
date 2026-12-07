import mongoose from "mongoose";


async function connectDB() {

  try {

    const connect = await mongoose.connect(process.env.MONGO_URI);

    console.log("connect BD successful");

    return connect;
    
  } catch (error) {
    console.log(error.message,500)
  }
    
}

export default connectDB