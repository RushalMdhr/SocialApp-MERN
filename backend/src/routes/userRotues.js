import express from 'express'
import { getuser, login, logout, register, } from '../controllers/userControllers.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route("/").post(register).get(protect,getuser)
router.post("/login",login)
router.post("/logout", logout);

export default router;