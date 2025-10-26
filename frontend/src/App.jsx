import { Routes, Route } from "react-router-dom";
import Error from "./pages/utils/Error.jsx";
import Chat from "./pages/Chat.jsx";
import Credentials from "./pages/Credentials.jsx";
import PrivateRoute from "./pages/components/PrivateRoute.jsx";

function App() {
  return (
    <>
      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Credentials />} />
        <Route path="/" element={<PrivateRoute />}>
          <Route path="/home" element={<Chat />} />
        </Route>
        {/* <Route path="/error" element={<Error />} /> */}
      </Routes>
    </>
  );
}

export default App;
