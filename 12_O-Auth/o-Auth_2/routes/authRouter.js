import express from "express";
import passport from "passport";

const router = express.Router();

router.get("/login",(req,res,next)=>{
    res.render("login")
})

router.get("/google",
    passport.authenticate("google", {
        scope: ["profile", "email"]
    })
);
router.get(
    "/google/callback",
    passport.authenticate("google", {
        failureRedirect: "/auth/login"
    }),
    (req, res) => {
        console.log("Google Login Success:", req.user);

        return res.redirect("/");
    }
);


export default router;
