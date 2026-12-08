import { Routes, Route,Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Bookings from "./pages/Bookings";


export default function App() {
  return (
      <>
      <h1 className="brand">BookEasy</h1>
    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/bookings" element={<Bookings />} />

    </Routes>
      </>
  );
}