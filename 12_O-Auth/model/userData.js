import mongoose from "mongoose";

const UserSchema  = new mongoose.Schema({

    name:{
        type:String,
        trim:true,
        required:true
    },
    email:{
        type:String,
        trim:true,
        required:true,
        unique:true
    },
    google_id:{
        type:String,
        trim:true,
        required:true
    }

},{
    timestamps:true
})

const User = mongoose.model("userData",UserSchema);

export default User;