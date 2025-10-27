import { useEffect, useState } from "react";
import {
  useCreateMessageMutation,
  useGetAllMessagesByIdQuery,
} from "../redux/api/messageApiSlice";
import toast from "react-hot-toast";

const Messages = ({ selectedConvo, userInfo, socket }) => {
  const [text, setText] = useState("");
  const [fileUrl, setFileUrl] = useState(null);
  const [messages, setMessages] = useState([]);

  const { data: msg, isLoading: fetchingMessages } = useGetAllMessagesByIdQuery(
    { conversation_Id: selectedConvo?._id },
    { skip: !selectedConvo?._id }
  );
  const [createMessage, { isloading }] = useCreateMessageMutation();

  useEffect(() => {
    if (msg) setMessages(msg);
  }, [msg]);

  useEffect(() => {
    if (!socket) return;
    const handleTestEvent = (data) => {
      toast.success(`msg : ${data.text}`);
      setMessages((prev) => [...prev, data]);
      // console.log("msg : ___", messages);
    };

    socket.on("server_message", handleTestEvent);

    return () => {
      socket.off("server_message", handleTestEvent);
    };
  }, [socket]);

  const happen = (e) => {
    e.preventDefault();
  };

  const sendMessage = async (e) => {
    e.preventDefault(); // ✅ Prevent page refresh

    if (!text.trim()) {
      toast.error("Message cannot be empty");
      return;
    }
    try {
      const data = {
        // ✅ Add const/let
        _id: Date.now().toString(), // Temporary ID
        chatId: selectedConvo._id,
        sender: userInfo.id,
        text: text,
        fileUrl: fileUrl,
      };
      socket.emit("client_message", data);
      toast.loading("saving msges...");
      const res = await createMessage({
        // ✅ Add await
        data: { text: text.trim(), fileUrl: fileUrl },
        conversation_Id: selectedConvo._id,
      }).unwrap();
      toast.dismiss();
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

  // selectedConvo && console.log("selected : ", messages);

  return (
    <>
      {/* {msg && <>{msg}</>} */}
      <h1 className="font-bold text-2xl">
        {selectedConvo?.name
          ? selectedConvo.name
          : selectedConvo?.participants.map((n) => (
              <div key={n._id}>{n.username}</div>
            ))}
      </h1>
      <div>
        {messages?.map((message) => (
          <div
            key={message._id}
            className={`bg-${
              message.sender === userInfo.id ? "blue" : "gray"
            }-200 bg-gray`}
          >
            {message.text ? message.text : message.fileUrl}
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
          {/* <button onClick={happen} className="bg-red">
            HAPPEN
          </button> */}
        </div>
      )}
    </>
  );
};

export default Messages;
