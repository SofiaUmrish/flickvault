import { Router } from "express";
import { register, login, getMe } from "../controllers/auth.controller.js";
import validate from "../middleware/validate.js";
import verifyToken from "../middleware/auth.middleware.js";
import { registerSchema, loginSchema } from "../schemas/auth.schema.js";


const authRoutes = Router();

authRoutes.post("/register", validate(registerSchema, "body"), register)

authRoutes.post("/login", validate(loginSchema, "body"), login);

authRoutes.get("/me", verifyToken, getMe);

export default authRoutes;