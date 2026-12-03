import express from "express";
import passport from "../config/passport.js";

const router = express.Router();

router.get("/login",(req,res)=>{
    res.render("login");
})

router.get("/google/login",passport.authenticate("google",{scope:[["email"],["profile"]]}))

export default router;