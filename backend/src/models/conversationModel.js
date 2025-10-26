import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const conversationSchema = mongoose.Schema(
  {
    type: { type: String, enum: ["direct", "group"], required: true },
    participants: [{ type: ObjectId, ref: "User", index: true }],
    name: String,
    admins: [{ type: ObjectId, ref: "User" }], // optional
    lastMessage: { type: ObjectId, ref: "Message" },
  },
  {
    timestamps: true,
  }
);

const Conversation = mongoose.model("Conversation", conversationSchema);
export default Conversation;
