import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({

   
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    role: {
      type: String,
      enum: ["customer", "admin", "organizer", "staff"],
      default: "customer",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: String,
      enum: ["active", "inactive", "disabled"],
      default: "active",
    }

},{
  timestamps:true
})

userSchema.pre("save",async function() {

  try {

    const user = this

    if(user.isModified("password")){

     user.password = await bcrypt.hash(this.password,10)

    }
    
  } catch (error) {
    throw new Error(error.message)
  }
  
})


userSchema.statics.findByCredential = async function(email,password) {

  try {

    const user =await this.findOne({email});


    if(!user){
      throw new Error("email not found",404)

    }

    const isMatched =await bcrypt.compare(password,user.password);

    if(!isMatched){

      throw new Error("password does not match")
    }

    return user;
    
  } catch (error) {
    console.log(error.message)
  }
  
}


const User = mongoose.model("UserData",userSchema)

export default User;