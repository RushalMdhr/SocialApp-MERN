import Message from "../models/messageModel.js";
import Conversation from "../models/conversationModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";

const createMessage = asyncHandler(async (req, res) => {
  const { chatId } = req.params;
  const { text, fileUrl } = req.body;
  const newMessage = new Message({
    chatId: chatId,
    sender: req.user._id,
    text: text,
    fileUrl: fileUrl,
  });
  await newMessage.save();
  res.send(newMessage);
});

const getMessages = asyncHandler(async (req, res) => {
  // 1. First check if user is in this conversation
  const conversation = await Conversation.findById(req.params.chatId);

  // 2. Check if current user is a participant
  if (!conversation.participants.includes(req.user._id)) {
    return res.status(403).json({ error: "Not authorized" });
  }

  // 3. Only then fetch messages
  const messages = await Message.find({
    chatId: req.params.chatId,
  });
  res.json(messages);
});

export { createMessage, getMessages };
