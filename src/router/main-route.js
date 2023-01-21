import { Route, Routes } from "react-router-dom";
import Home from "../views/home/home";

const MainRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
};

export default MainRoute;
