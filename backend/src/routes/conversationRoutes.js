import express from 'express'
import { createConversation, getMyConversations } from '../controllers/conversationControllers.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route("/").post(protect,createConversation).get(protect,getMyConversations)

export default router