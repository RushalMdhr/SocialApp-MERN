import { useState } from "react";
import {
  useCreateMessageMutation,
  useGetAllMessagesByIdQuery,
} from "../redux/api/messageApiSlice";
import toast from "react-hot-toast";

const Messages = ({ messages, selectedConvo, userInfo }) => {
  const [text, setText] = useState("");
  const [fileUrl, setFileUrl] = useState(null);
  const [createMessage, { isloading }] = useCreateMessageMutation();

  const sendMessage = async (e) => {
    e.preventDefault(); // ✅ Prevent page refresh
    if (!text.trim()) {
      toast.error("Message cannot be empty");
      return;
    }
    try {
      const data = {
        // ✅ Add const/let
        text: text,
        fileUrl: fileUrl,
      };
      const res = await createMessage({
        // ✅ Add await
        data,
        conversation_Id: selectedConvo._id,
      }).unwrap();
      if (!res) {
        toast.error("no respond");
      }
      console.log(res);
      toast.success("message sent");
      setText(""); // ✅ Clear input after send
    } catch (error) {
      console.error(error);
      toast.error("error sending message");
    }
  };

  selectedConvo && console.log("selected : ", selectedConvo._id);

  return (
    <>
      <h1 className="font-bold text-2xl">
        {selectedConvo?.name
          ? selectedConvo.name
          : selectedConvo?.participants.map((n) => <div key={n._id}>{n.username}</div>)}
      </h1>
      <div>
        {messages?.map((message) => (
          <div
            key={message._id}
            className={`bg-${
              message.sender === userInfo.id ? "blue" : "gray"
            }-200 bg-gray`}
          >
            {message.text ? message.text : message.file}
          </div>
        ))}
      </div>
      {selectedConvo && (
        <div>
          <form onSubmit={sendMessage}>
            <input
              type="text"
              className="border-2"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              type="submit"
              disabled={isloading || !text}
              className="p-1 border-2 bg-green-200 text-green-600 border-green-600 rounded-2xl"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Messages;
