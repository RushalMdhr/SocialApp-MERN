import { useDebugValue, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/api/authSlice";
import { useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../redux/api/userApiSlice";
import toast from "react-hot-toast";
import { useGetAllConversationsQuery } from "../redux/api/conversationApiSlice";
import Messages from "./Messages";
import { useGetAllMessagesByIdQuery } from "../redux/api/messageApiSlice";
import { socket } from "./components/socket";

const Chat = () => {
  //_____________________VARIABLES ______________________________________
  const { user: userInfo } = useSelector((state) => state.auth);
  const [selectedConvo, setSelectedConvo] = useState(null);

  //_____________________________IMPORTED VARIABLES ______________________
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
  const [logoutBackend] = useLogoutMutation();
  const { data: myConversations, isLoading: fetchingConvo } =
    useGetAllConversationsQuery();

  //_____________________________ IMPORTED FUNCTIONS ______________________
  useEffect(() => {
    let toastId;
    if (fetchingConvo) {
      toastId = toast.loading("Fetching conversations...");
    } else if (myConversations) {
      toast.dismiss(toastId);
      toast.success("Conversations loaded!");
    }
  }, [fetchingConvo, myConversations]);



  //_____________________________ FUNCTIONS ______________________
  const handleLogout = async () => {
    try {
      const res = await logoutBackend();
      if (res) {
        console.log("res : ", res?.data?.message);
        dispatch(logout());
        navigate("/");
        toast.success("logged out successfully");
      }
    } catch (error) {
      console.error(error);
      toast.error(error);
    }
  };
  myConversations && console.log("my conversation :", myConversations);

  return (
    <>
      <div>
        Welcome to chats
        <button
          onClick={handleLogout}
          className="text-red-600 bg-red-200 border-2 border-red-600 rounded-2xl p-2 mx-4"
        >
          LOG OUT
        </button>
      </div>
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
                {convo.lastMessage ? convo.lastMessage : `start conversation ?`}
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
        />
      </div>
    </>
  );
};

export default Chat;
