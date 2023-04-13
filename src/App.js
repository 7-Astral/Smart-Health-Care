import { useEffect } from "react";
import { NotificationContainer } from "react-notifications";
import { useDispatch } from "react-redux";
import Mainlayout from "./layout/main-layout";
import { updateReduxStore } from "./store/auth/auth.actions";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const doctor = JSON.parse(localStorage.getItem("doctor"));
    if (user !== null) {
      console.log(user)
        dispatch(updateReduxStore({user,doctor:""}))
    }else if (doctor !==null){
      dispatch(updateReduxStore({user:"",doctor}))
    }
  }, [])
  return (
    <>
      <Mainlayout />
      <NotificationContainer />
    </>
  );
}

export default App;
