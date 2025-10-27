import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLogoutMutation } from "../redux/api/userApiSlice";
import toast from "react-hot-toast";
import { useGetAllConversationsQuery } from "../redux/api/conversationApiSlice";
import Messages from "./Messages";
import { socket } from "./components/socket";
import Navbar from "./components/base/Navbar";

const Chat = () => {
  //_____________________VARIABLES ______________________________________
  const { user: userInfo } = useSelector((state) => state.auth);
  const [selectedConvo, setSelectedConvo] = useState(null);
  const [myConversations, setMyConversations] = useState([]);

  //_____________________________IMPORTED VARIABLES ______________________


  // _________________ SOCKET CONNECTION SETUP __________________
  socket.on("connect", () => {
    console.log("Connected with ID:", socket.id);
    // Add user to online list
    if (userInfo?.id) {
      socket.emit("addUser", userInfo.id);
    }
  });
  // _______________SOCKET EVENT LISTENERS _________________
  useEffect(() => {
    if (!socket || !selectedConvo) return;
    socket.emit("join_room", selectedConvo._id);
  }, [selectedConvo]);

  //_____________________________ API SLICES ______________________
  const { data: myconvo, isLoading: fetchingConvo } =
    useGetAllConversationsQuery();

  //_____________________________ IMPORTED FUNCTIONS ______________________
  useEffect(() => {
    let toastId;
    if (fetchingConvo) {
      toastId = toast.loading("Fetching conversations...");
    } else if (myconvo) {
      toast.dismiss(toastId);
      setMyConversations(myconvo);
      toast.success("Conversations loaded!");
    }
  }, [fetchingConvo, myconvo]);

  //_____________________________ FUNCTIONS ______________________

  const setLastMessage = (newMsg) => {
    setMyConversations((prev) =>
      prev.map((convo) =>
        convo._id === newMsg.chatId ? { ...convo, lastMessage: newMsg } : convo
      )
    );
  };

  myConversations?.map((convo) => {
    console.log("convo : ", convo);
  });

  return (
    <>
      <Navbar/>
      <div>
        {myConversations ? (
          myConversations.map((convo) => (
            <div
              key={convo._id}
              className="bg-blue-200 border-2 border-blue-400"
              onClick={() => setSelectedConvo(convo)}
            >
              <div className="text-blue-400 font-bold text-2xl">Profile</div>
              {convo.type === "direct" ? (
                <div className="text-blue-400 font-bold">
                  {convo.participants[0].username}
                </div>
              ) : (
                <div className="text-blue-400 font-bold">
                  {convo.name
                    ? convo.name
                    : convo.participants.map((n) => (
                        <div key={n._id}>{n.username} </div>
                      ))}
                </div>
              )}
              <div className="text-red-400 font-bold">
                {convo.lastMessage ? (
                  <>
                    <>{convo.lastMessage.text}</>
                    {/* <>{}</> */}
                    <>{console.log("last ", convo.lastMessage)}</>
                  </>
                ) : (
                  `start conversation ?`
                )}
              </div>
            </div>
          ))
        ) : (
          <>No Chats Yet... Start Making Friends ??</>
        )}
      </div>
      <div>
        <h1>chats here</h1>
        <Messages
          selectedConvo={selectedConvo}
          userInfo={userInfo}
          socket={socket}
          setLastMessage={setLastMessage}
        />
      </div>
    </>
  );
};

export default Chat;
