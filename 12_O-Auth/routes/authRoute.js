
import express from "express";
import passport from "passport";
import httpError from "../middleware/httpError.js";

const routes = express.Router();

routes.get("/login", (req, res) => {
    res.render("login");
});

routes.get(
    "/google/login",
    passport.authenticate("google", {
        scope: ["email", "profile"]
    })
);

routes.get(
    "/google/redirect",
    passport.authenticate("google", {
        failureRedirect: "/auth/login"
    }),
    (req, res) => {
        res.redirect("/profile");
    }
);

routes.get("/logout", (req, res, next) => {
    req.logout((error) => {
        if (error) {
            return next(new httpError(error.message, 500));
        }

        req.session.destroy((error) => {
            if (error) {
                return next(new httpError(error.message, 500));
            }

            res.clearCookie("connect.sid");
            return res.redirect("/");
        });
    });
});

export default routes;
