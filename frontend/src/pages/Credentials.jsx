import { useEffect, useState } from "react";
import { useLoginMutation, useRegisterMutation } from "../redux/api/userApiSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { credentialHaal } from "../redux/api/authSlice";
import toast from "react-hot-toast";

const Credentials = () => {
  const [type, setType] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [login] = useLoginMutation();
  const [register] = useRegisterMutation();

  const handleCredentials = async (e) => {
    e.preventDefault();
    try {
      if(type==="login"){
        const res = await login({ username, password }).unwrap();
        dispatch(credentialHaal({ user: res.user }));
        toast.success("Login successful");
        navigate("/home");
      }
      else{
        const res = await register({username,password}).unwrap();
        toast.success("register successfull");
        setType("login")
      }
    } catch (error) {
      toast.error(error.data?.error);
      console.error("error:", error.data?.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md border border-emerald-200">
        <h2 className="text-3xl font-bold text-center text-emerald-600 mb-6">
          {type === "login" ? "Login" : "Register"}
        </h2>

        <form onSubmit={handleCredentials} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border border-emerald-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-emerald-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            className="w-full bg-emerald-500 text-white py-2 rounded-md font-semibold hover:bg-emerald-600 transition duration-200"
          >
            {type === "login" ? "Login" : "Register"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          {type === "login" ? (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setType("register")}
                className="text-emerald-600 font-semibold hover:underline"
              >
                Register here
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setType("login")}
                className="text-emerald-600 font-semibold hover:underline"
              >
                Login here
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Credentials;
