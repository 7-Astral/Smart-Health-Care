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
import Doctordashboard from "../../src/views/Doctor-dashboard/Doctordashboard";
import D1 from "../../src/components/D1/D1";
import D2 from "../../src/components/D2/D2";
import D3 from "../../src/components/D3/D3";
import D4 from "../../src/components/D4/D4";
import D5 from "../../src/components/D5/D5";
import ChatMessenger from "../views/ChatMesenger/ChatMessenger"
import Success from "../../src/views/success/success";
import UserProfile from '../views/UserProfile/UserProfile';
import MedicalRecord from '../views/UserProfile/MedicalRecord';
import MedicalDetail from '../views/UserProfile/MedicalDetail';

const MainRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/message" element={<Messenger />} />
      <Route path="/search" element={<Search />} />
      <Route path="/booking" element={<Booking />} />
      {/* <Route path="/checkout" element={<Checkout />} /> */}
      <Route path="/video" element={<VideoScreen />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/voice" element={<VoiceScreen />} />
      <Route path="/schedule" element={<Schedule />} />
      {/* <Route path="/chatmessage" element={<ChatMessenger />} /> */}
      <Route path="/vs" element={<VS />} />
      <Route path="/doc-dashboard" element={<Doctordashboard />} />
      <Route path="/doc-dashboard/d1" element={<D1 />} />
      <Route path="/doc-dashboard/d2" element={<D2 />} />
      <Route path="/doc-dashboard/d3" element={<D3 />} />
      <Route path="/doc-dashboard/d4" element={<D4 />} />
      <Route path="/doc-dashboard/d5" element={<D5 />} />
      <Route path="/user-profile" element={<UserProfile />} />
      <Route path="/medicalrecords" element={<MedicalRecord />} />
      <Route path="/medicaldetail" element={<MedicalDetail />} />
      <Route path="/Success" element={<Success />} />
    </Routes>
  );
};

export default MainRoute;
