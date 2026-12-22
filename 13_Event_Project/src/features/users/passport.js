import passport from "passport";
import googlePassport from "passport-google-oauth20";
import dotenv from "dotenv";
import User from "./userData.js"

dotenv.config({path:"./.env"})

passport.use(
    new googlePassport.Strategy({
     
    clientID:process.env.USER_CLIENT_ID,
    clientSecret:process.env.USER_CLIENT_SECRETE,
    callbackURL:process.env.CALLBACK_URI

    },
   
    async function (accessToken,refreshTOken,profile,cb) {

        try {

            const alreadyUser = await User.findOne({google_id:profile.id})

            if(!alreadyUser){

                const newUser = User.create({
                    name:profile.displayName,
                    email:profile.emails[0]?.value,
                    google_id:profile.id,
                })
              cb((null,newUser))
            }
            cb(null,alreadyUser)
        } catch (error) {
            console.log(error.message)
        }
        
    }

)
)

passport.serializeUser((user,cb)=>{
    cb(null,user.id)
});

passport.deserializeUser(async (id,cb)=>{

    try {
        
        const user = await User.findById(id)

        cb(null,user)

    } catch (error) {
        cb(error,ull)
    }

})

export default passport;