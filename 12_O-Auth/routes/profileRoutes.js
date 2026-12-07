import express from "express";
import checkAuth from "../middleware/checkAuth.js"

const routes = express.Router();

routes.get("/",checkAuth,(req,res,next)=>{
    res.render("profile",{user:req.user})
})

export default routes;