import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../redux/api/authSlice";
import { useLogoutMutation } from "../../../redux/api/userApiSlice";
import { Link } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutBackend] = useLogoutMutation();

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
  return (
    <div className="bg-gradient-to-tr bg-gray-800 text-white ">
      <div>
        Welcome to chats
        <button
          onClick={handleLogout}
          className="bg-gray-600 border-2 border-gray-600 rounded-2xl p-2 mx-4"
        >
          LOG OUT
        </button>
        <button className="bg-gray-600 border-2 border-gray-600 rounded-2xl p-2 mx-4">
          <Link to="/addfriends">add friends</Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
