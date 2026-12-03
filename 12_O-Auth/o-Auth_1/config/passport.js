
import passport from "passport";
import googlePassport from "passport-google-oauth20";
import dotenv from "dotenv";
import User from "../model/userModel.js";

import path from "node:path";
import { fileURLToPath } from "node:url";


dotenv.config({path:"./.env"});

const googleStrategy = googlePassport.Strategy;

passport.use(googleStrategy({

    clientId:process.env.CLIENT_ID,
    clientSecrete:process.env.CLIENT_SECRET,
    callBackURL:"http://localhost:5000/auth/login/callBack",

},



async function (accessToken,refreshToken,profile,cb) {

    try {
        
        const alreadyUser = await User.findOne({googleId:profile.id})

        if(!alreadyUser){
            const newUser = await User.create({
                googleId:profile.id,
                name:profile.displayName,
                email:profile.emails[o]?.value
            })

            cb(null,newUser);
        }

        cb(null,alreadyUser);

    } catch (error) {

        console.log(error.message)
        
    }   
}

))

console.log("Client ID:", Boolean(process.env.CLIENT_ID));
console.log("Client Secret:", Boolean(process.env.CLIENT_SECRET));
export default passport