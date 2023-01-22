import React, { useState, useEffect } from "react";
import "./Register.scss";
import RegisterIlu1 from "../../assets/Image/Register.png";
import { TypeAnimation } from "react-type-animation";
import TextField from "@mui/material/TextField";
import { Backdrop, Button, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import { NotificationManager } from "react-notifications";

function Register() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setLoading] = useState(false);

  const submitHandler = (e) => {
    e.preventDefault();
    if (name === "") {
      NotificationManager.error("", "Please Enter Valid  Name", 3000);
    } else if (email === "") {
      NotificationManager.error("", "Please Enter Valid Email Address", 3000);
    } else if (phone === "") {
      NotificationManager.error("", "Please Enter Valid Number", 3000);
    } else if (password === "") {
      NotificationManager.error("", "Please Enter Valid Password", 3000);
    } else if (confirmPassword === "") {
      NotificationManager.error("", "Please Enter Confirm Password", 3000);
    } else if (confirmPassword !== password) {
      NotificationManager.error(
        "",
        "Password & ConfirmPassword Didn't Matched",
        3000
      );
    } else {
      console.log("Done");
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
    <div className="RegisterContainer">
      <div className="RegisterWrapper">
        <div className="RegisterForm">
          <h3>Register to Your Account</h3>
          <div className="RegisterFormInput">
            <TextField
              id="standard-basic1"
              label="Name"
              placeholder="Name"
              variant="standard"
              onChange={(e) => setName(e.target.value)}
              sx={{ width: "100%" }}
            />
            <TextField
              id="standard-basic2"
              label="Email"
              placeholder="Email"
              variant="standard"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              sx={{ width: "100%" }}
            />

            <TextField
              id="standard-basic3"
              label="Phone"
              type="number"
              variant="standard"
              onChange={(e) => setPhone(e.target.value)}
              sx={{ width: "100%" }}
            />
            <TextField
              id="standard-basic4"
              label="Password"
              type="password"
              variant="standard"
              onChange={(e) => setPassword(e.target.value)}
              sx={{ width: "100%" }}
            />
            <TextField
              id="standard-basic5"
              label="Confirm Password"
              type="password"
              variant="standard"
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            <p style={{ background: "#ffffff", zIndex: 10, padding: "0 20px" }}>
              OR
            </p>
          </div>
          <p>
            Already have Account ?{" "}
            <Link
              to="/login"
              style={{ color: "#00579b", textDecoration: "none" }}
            >
              Sign in{" "}
            </Link>
          </p>
        </div>
        <div className="RegisterIlustrate">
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
            <img src={RegisterIlu1} alt="" />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default Register;
