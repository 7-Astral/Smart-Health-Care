import { Route, Routes } from "react-router-dom";
import Home from "../views/Home/Home";
import Login from "../views/Login/Login";
import Register from "../views/Register/Register";
import Messenger from "../views/Messenger/Messenger";
import Search from "../views/Search/Search";
import Booking from "../views/Booking/Booking";
import Checkout from "../views/Checkout/Checkout";
import VideoScreen from "../views/VideoScreen/VideoScreen";
import VoiceScreen from "../views/VoiceScreen/VoiceScreen";
import Profile from "../views/Profile/Profile";
import Schedule from "../views/Schedule/Schedule";
import VS from "../views/VS/VS";
import Doctordashboard from "../../src/views/Doctor-dashboard/Doctordashboard"
import ChatMessenger from "../views/ChatMesenger/ChatMessenger"
const MainRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/message" element={<Messenger />} />
      <Route path="/search" element={<Search />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/video" element={<VideoScreen />} />
      <Route path="/profile" element={<Profile/>} />
      <Route path="/voice" element={<VoiceScreen/>} />
      <Route path="/schedule" element={<Schedule/>} />
      {/* <Route path="/chatmessage" element={<ChatMessenger />} /> */}
      <Route path="/vs" element={<VS />} />
      <Route path="/doc-dashboard" element={<Doctordashboard/>} />
      
    </Routes>
  );
};

export default MainRoute;
