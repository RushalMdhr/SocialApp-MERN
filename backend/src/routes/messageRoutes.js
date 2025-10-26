import express from 'express'
import { protect } from '../middlewares/authMiddleware.js';
import { createMessage, getMessages } from '../controllers/messageControllers.js';

const router = express.Router();

router.route("/:chatId").post(protect,createMessage).get(protect,getMessages);

export default router;