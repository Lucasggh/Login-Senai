import { Router } from "express";
import {login,register,logout} from "../controllers/userController.js"
import { authMiddleware } from "../middleware/auth.js";
const route = Router() 

route.post("/register",register)
route.post("/login",login)
route.post("/logout",authMiddleware,logout)
export default route;