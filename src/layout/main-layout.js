import Header from "../components/header/header";
import Footer from "../components/Footer/Footer";
import MainRoute from "../router/main-route";


function Mainlayout() {
  return (
    <>
      <div className="wrapper">
        <Header />
        <MainRoute />
        <Footer /> 
      </div>
    </>
  );
}

export default Mainlayout;
