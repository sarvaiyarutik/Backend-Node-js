import passport from "passport";

import googlePassport from "passport-google-oauth20";
import dotenv from "dotenv";
import User from "../model/userData.js";

dotenv.config({ path: "./.env" });

passport.use(new googlePassport.Strategy({
    clientID:process.env.CLIENT_ID,
    clientSecret:process.env.CLIENT_SECRET,
    callbackURL:process.env.CALLBACK_URL


},

async function (accessToken,refreshToken,profile,cb) {

    try {

        const alreadyUser = await User.findOne({google_id:profile.id})

        if(!alreadyUser){

            const newUser =await User.create({
                name:profile.displayName,
                email:profile.emails[0]?.value,
                google_id:profile.id
            })

            cb(null,newUser)
        }
        
    } catch (error) {

        console.log(error.message)
        
    }
}

))

passport.serializeUser((user,done)=>{
    done(null,user.id)
})

passport.deserializeUser(async(id,done)=>{

    try {
        
        const user = await User.findById(id);

        done(null,user)

    } catch (error) {
        done(error,null)
    }

})


export default passport;