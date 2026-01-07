import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import AddRoom from "./pages/AddRoom";
import MyRooms from "./pages/MyRooms";
import EditRoom from "./pages/EditRoom";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/add-room" element={<AddRoom />} />
          <Route path="/my-rooms" element={<MyRooms />} />
          <Route path="/edit-room/:id" element={<EditRoom />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
