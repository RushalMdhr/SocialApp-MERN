import { useState } from "react";
import { useCreateConversationMutation } from "../redux/api/conversationApiSlice";
import toast from "react-hot-toast";

const AddFriends = () => {
  const [friendId, setFriendId] = useState("");

  const [createConversation] = useCreateConversationMutation();

  console.log(friendId);
  const addFriend = async (e) => {
    e.preventDefault();
    toast.loading("finding friend...");
    try {
      const res = await createConversation({
        participants: [friendId],
      });
      if (res?.error) {
        toast.dismiss();
        toast.error("error in adding friend");
        return console.log("error",res)
    }
    toast.dismiss();
    console.log("res : ", res.data);
    toast.success("friend added successfully");
    } catch (error) {
      console.error(error);
      toast.dismiss();
      toast.error("error in adding friend");
    }
  };
  return (
    <>
      <form onSubmit={addFriend}>
        <input
          type="text"
          onChange={(e) => setFriendId(e.target.value)}
          placeholder="id : ?"
        />
        <button type="submit" className="border-2 m-4">
          Add
        </button>
      </form>
    </>
  );
};

export default AddFriends;
