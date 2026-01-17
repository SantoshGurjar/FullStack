import { Router } from "express";
import { registerUser, loginUser, logoutuser } from "../controllers/user.controller.js";

const router = Router();

router.route('/register',registerUser).post(registerUser);
router.route('/login',loginUser).post(loginUser);
router.route('/logout',logoutuser).post(logoutuser);

export default router;