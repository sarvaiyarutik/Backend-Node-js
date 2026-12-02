
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log("DB Connected Successfully");

        return connect;

    } catch (error) {
        console.log("DB Connection Error:", error.message);
        throw error;
    }
};

export default connectDB;
