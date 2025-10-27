import asyncHandler from "../middlewares/asyncHandler.js";
import Conversation from "../models/conversationModel.js";
import Message from "../models/messageModel.js";

const createConversation = asyncHandler(async (req, res) => {
  const { participants } = req.body;
  const current_user = req.user._id.toString();
  participants.push(current_user);
  console.log(participants);

  if (participants.length == 2) {
    const newConversation = new Conversation({
      type: "direct",
      participants: participants,
    });
    await newConversation.save();
    res.send(newConversation);
  } else if (participants.length > 2) {
    const { name } = req.body;
    const newConversation = new Conversation({
      type: "group",
      participants: participants,
      name: name,
      admins: [current_user],
    });
    await newConversation.save();
    res.send(newConversation);
  } else {
    res.status(400).send("must be atleast two users to start conversations");
  }
});

const getMyConversations = asyncHandler(async (req, res) => {
  let myConversations = await Conversation.find({
    participants: req.user._id,
  }).populate({
    path: "participants",
    select: "username",
    match: { _id: { $ne: req.user._id } },
  });

  myConversations =
  await Promise.all(
    myConversations.map(async (convo) => {
      const lastMessage = await Message.findOne({ chatId: convo._id })
        .sort({ createdAt: -1 })
        .lean(); // get plain object instead of Mongoose doc
      console.log("last msg :", lastMessage);
      // convo.lastMessage = lastMessage
      // console.log("convo :", {
      //   ...convo.toObject(),
      //   lastMessage: lastMessage || null,
      // });
      return { ...convo.toObject(), lastMessage: lastMessage || null };
    })
  );

  res.status(200).json(myConversations);
});

export { createConversation, getMyConversations };
