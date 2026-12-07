
const checkAuth = (req, res, next) => {
    try {
        if (!req.user) {
            return res.redirect("/auth/login");
        }

        next();

    } catch (error) {
        next(error);
    }
};

export default checkAuth;
