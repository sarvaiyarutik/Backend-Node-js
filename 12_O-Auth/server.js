
import dotenv from "dotenv";

import express from "express";
import httpError from "./middleware/httpError.js";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoute.js";
import passport from "./config/passport.js";
import session from "express-session";
import profileRoutes from "./routes/profileRoutes.js"

dotenv.config({path:"./.env"})


const app = express();

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(passport.initialize())
app.use(passport.session())

app.set("view engine","ejs")

app.use(express.json());

app.use("/auth",authRouter)
app.use("/profile", profileRoutes);

app.get("/",(req,res,next)=>{

    res.render("home");

})

app.use((req,res,next)=>{

    return next(new httpError("request routes not found",404));

})

app.use((error,req,res,next)=>{

    if(res.headersSent){
        return next(error)
    }

    res.status(error.statusCode || 500).json({message:error.message || "internal server error"})

})

const port = process.env.PORT || 1200

async function startServer() {

    try {
        
        const connect = await connectDB();

        if(!connect){

            throw new Error("failed to connectDB")

        }

        app.listen(port,(error)=>{

            console.log(`server running on ${port}`)
        })

    } catch (error) {
        console.log(error.message)
    }
    
}

startServer()