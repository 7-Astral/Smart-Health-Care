import React, { useState, useEffect } from "react";
import "./Login.scss";
import LoginIlu1 from "../../assets/Image/Login_1.jpg";
import { TypeAnimation } from "react-type-animation";
import TextField from "@mui/material/TextField";
import { Button, CircularProgress,Backdrop } from "@mui/material";
import { Link } from "react-router-dom";
import GoogleLogo from "../../assets/Image/Google_LOGO.png";
import { NotificationManager } from "react-notifications";
function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);
  const submitHandler = (e) => {
    e.preventDefault();
    if (name === "") {
      NotificationManager.error("", "Please Enter Valid  Name", 3000);
    } else if (password === "") {
      NotificationManager.error("", "Please Enter Valid Password", 3000);
    } else {
      console.log("Done");
      setLoading(true);
      setLoading(false);
    }
  };
  return (
    <>
      {isLoading && (
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={isLoading}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      )}
      <div className="LoginContainer">
        <div className="LoginWrapper">
          <div className="LoginForm">
            <h3>Login to Your Account</h3>
            <div className="LoginFormInput">
              <TextField
                id="standard-basic11"
                label="Name"
                placeholder="Name"
                variant="standard"
                onChange={(e) => setName(e.target.value)}
                sx={{ width: "100%" }}
              />
              <TextField
                id="standard-basic12"
                label="Password"
                type="password"
                variant="standard"
                onChange={(e) => setPassword(e.target.value)}
                sx={{ width: "100%" }}
              />
              <Button
                variant="contained"
                disableElevation
                onClick={(event) => submitHandler(event)}
              >
                Continue
              </Button>
            </div>
            <div
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <div
                style={{
                  height: "1px",
                  width: "100%",
                  backgroundColor: "#dddddd",
                  position: "absolute",
                }}
              />
              <p
                style={{ background: "#ffffff", zIndex: 10, padding: "0 20px" }}
              >
                OR
              </p>
            </div>
            <Button
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
              }}
              variant="contained"
              disableElevation
            >
              <img src={GoogleLogo} alt="" />
              Continue With Google
            </Button>
            <p>
              Not Register yet!{" "}
              <Link
                to="/register"
                style={{ color: "#00579b", textDecoration: "none" }}
              >
                Create an Account ?{" "}
              </Link>
            </p>
          </div>
          <div className="LoginIlustrate">
            <TypeAnimation
              sequence={["Hello", 1000, "Welcome User", 2000, "Dave"]}
              wrapper="h2"
              cursor={true}
              repeat={Infinity}
              speed={1}
            />
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s
            </p>
            <div>
              <img src={LoginIlu1} alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
