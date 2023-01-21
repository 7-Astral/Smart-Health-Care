import {NotificationContainer} from "react-notifications"
import MainRoute from "./router/main-route";

function App() {
  return (
    <>
      <MainRoute />
      <NotificationContainer />
    </>
  );
}

export default App;
