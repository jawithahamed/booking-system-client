import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Bookings() {
  const [form, setForm] = useState({ service: "", date: "", timeSlot: "" });
  const [bookings, setBookings] = useState([]);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const loadBookings = async () => {
    try {
      const res = await api.get("/bookings/my");
      setBookings(res.data);
    } catch {
      navigate("/login");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bookings", form);
      setMsg("Booked successfully!");
      loadBookings();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container">
      <button className="{logout}" onClick={logout}>Logout</button>
      <h2>Book a Slot</h2>
      <form onSubmit={handleSubmit}>
        <input name="service" placeholder="Service" onChange={handleChange} />
        <input name="date" type="date" onChange={handleChange} />
        <input name="timeSlot" placeholder="e.g. 10:00 AM" onChange={handleChange} />
        <button type="submit">Book</button>
      </form>
      <p>{msg}</p>

      <h2>My Bookings</h2>
      {bookings.map((b) => (
        <p  className="booking" key={b._id}>
          {b.service} - {b.date} - {b.timeSlot}
        </p>
      ))}
    </div>
  );
}