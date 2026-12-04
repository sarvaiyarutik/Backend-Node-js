import express from "express";
import httpError from "./middleware/httpError.js"
import connectDB from "./config/db.js"
import dotenv from "dotenv"
import authRouter from "./routes/authRouter.js";
import  profileRouter from "./routes/profileRoutes.js"
import passport from "./config/passport.js"
import session from "express-session"
dotenv.config({path:"./.env"})

const app = express();

app.use(session({
    resave:false,
    secret:process.env.SESSION_SECRET,
    saveUninitialized:false,
    cookie:{
        secure:false,
        maxAge:24*60*60*1000
    }
}))

app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs")

app.use(express.json());

app.use(passport.initialize())
app.use(passport.session());

app.use("/auth",authRouter)
app.use("/profile",profileRouter)




app.get("/",(req,res,next)=>{
      res.render("home")
})


app.use((req, res, next) => {
  return next(new httpError("requested route not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error.message);
  }
  res
    .status(error.statusCode || 500)
    .json({ message: error.message || "internal server error" });
});

const port = process.env.PORT || 5000;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("Failed to connect DB");
    }
    app.listen(port, (err) => {
      if (err) {
        return console.log(err);
      }
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}


startServer();