
import passport from "passport";
import googlePassport from "passport-google-oauth20";
import User from "../model/userData.js";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const GoogleStrategy = googlePassport.Strategy;

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET,
            callbackURL: process.env.CALLBACK_URL
        },

        async (accessToken, refreshToken, profile, done) => {
            try {
                const alreadyUser = await User.findOne({
                    google_id: profile.id
                });

                if (alreadyUser) {
                    return done(null, alreadyUser);
                }

                const newUser = await User.create({
                    google_id: profile.id,
                    name: profile.displayName,
                    email: profile.emails?.[0]?.value
                });

                return done(null, newUser);

            } catch (error) {
                return done(error, null);
            }
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

export default passport;
