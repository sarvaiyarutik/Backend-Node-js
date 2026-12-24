import express from "express";
import userController from "./user.controller.js"
import validate from "../../../middleware/validate.js";
import userSchema from "./validation.js";


const Routes = express.Router();

Routes.post("/add", validate(userSchema), userController.UserRegister);

Routes.get("/:id",userController.getById)

Routes.patch("/UserUpdate/:id",userController.UpdateUser);

Routes.delete("/deleteUser/:id",userController.deleteUser);

Routes.post("/login",userController.login)

export default Routes;