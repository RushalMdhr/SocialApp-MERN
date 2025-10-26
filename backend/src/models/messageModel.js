import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const messageSchema = mongoose.Schema(
  {
    chatId: { type: ObjectId, ref: "Conversation" },
    sender: { type: ObjectId, ref: "User" },
    text: String,
    fileUrl: String,
    status: {
      type: String,
      enum: ["sent", "delivered", "seen"],
      default: "sent",
    },
  },
  {
    timestamps: true,
  }
);

const Message = mongoose.model("Message", messageSchema);
export default Message;
