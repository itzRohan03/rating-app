import express from "express";
import { signup, login, updatePassword } from "../controllers/userController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.put("/password", auth, updatePassword);

export default router;
