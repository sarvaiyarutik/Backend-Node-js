import User from "./userData.js";
import httpError from "../../../middleware/httpError.js";
import { z } from "zod";

const UserRegister = async(req,res,next)=>{

    try {

        const {name,email,password,phone} = req.body;

        const newUser = {

          name,email,password,phone  

        }

        const register = new User(newUser);

        await register.save();

        // const register = await User.create({newUser});

        res.status(201).json({success:true,message:"User Data added successfully",register})

    } catch (error) {
            return next(new httpError(error.message,500))
    }

}


const login = async(req,res,next)=>{

    try{

        const {email,password} = req.body;


        const user = await User.findByCredential(email,password)

            console.log("email :",user)


        if(!user){
            return next(new httpError("Email and password not found",404))
        }

        res.status(200).json({success:true,message:"User login successfully",user})

    }catch(error){
            return next(new httpError(error.message,500))

    }

}


    const getById = async(req,res,next)=>{

        try {

            const {id} = req.params;

            const ById = await User.findById(id)

            if(!ById){

                return next (new httpError("id not found",404))

            }

            res.status(201).json({message:"id found ",success:true,ById})
            
        } catch (error) {
            return next(new httpError(error.message,500))
        }

    }

    const UpdateUser = async(req,res,next)=>{

        try {

            const {id} = req.params

            const UserUpdate = await User.findByIdAndUpdate(id);

            if(!UserUpdate){

      return next(new httpError("user not found with this id", 404));
            }

            const update = Object.keys(req.body);

            const allowFields = ["name","email"];

            const isValidUpdates = update.every((u)=>{
                return allowFields.includes((u))
            })

            if(!isValidUpdates){
                return next(new httpError("only allowed field can be update", 400))
            }

            update.forEach((u)=>
            UserUpdate[u] = req.body[u])

            await UserUpdate.save();

             res.status(200).json({
      success: true,
      message: "user updated successfully",
      UserUpdate,
    });
            
        } catch (error) {
               return next(new httpError(error.message, 500));
 
        }

    }

    const deleteUser = async(req,res,next)=>{

        try {

            const {id}  = req.params;

            const UserDelete = await User.findByIdAndDelete(id);

            if(!UserDelete){

                return next(new httpError("only allowed field can be update", 400))

            }

             res
      .status(200)
      .json({ success: true, message: "user data deleted successfully" });
            
        } catch (error) {
           return next(new httpError(error.message, 500));

        }

    }

export default {UserRegister,getById,UpdateUser,deleteUser,login};