import mongoose from "mongoose";

async function connectDB() {

    try {

        const connect = await mongoose.connect()

        console.log("DB connected successfully")

        return connect;
        
    } catch (error) {
        console.log(error.message)
    }
    
}

export default connectDB