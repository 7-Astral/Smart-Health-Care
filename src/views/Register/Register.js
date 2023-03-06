import React, { useState, useEffect } from "react";
import "./Register.scss";
import RegisterIlu1 from "../../assets/Image/Register.png";
import { TypeAnimation } from "react-type-animation";
import TextField from "@mui/material/TextField";
import { Backdrop, Button, CircularProgress } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { NotificationManager } from "react-notifications";
import UserService from "../../services/user/user.service";
import { useDispatch } from "react-redux";
import { userSignup } from "../../store/auth/auth.actions";

function Register() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate=useNavigate();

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
      setLoading(true);
      console.log("Done");
      const signupPayload = {
        name,
        email,
        dob,
        phoneno:phone,
        password,
      }
      dispatch(userSignup(signupPayload));
      setLoading(false);
      navigate('/login');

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
      <div className="RegisterContainer container">
        <div
          className="RegisterWrapper row rw1"
          style={{ flexDirection: "row-reverse" }}
        >
          <div className="RegisterForm col-lg-5">
            <div
              style={{
                border: "2px solid #f0f0f0",
                borderRadius: "10px",
                backgroundColor: "#ffffff",
                padding: "25px",
                paddingTop: "20px",
                paddingBottom: "14px",
              }}
            >
              <h3>Register to Your Account</h3>
              <div className="RegisterFormInput">
                <TextField
                  id="standard-basic1"
                  label="Name"
                  placeholder="Name"
                  variant="outlined"
                  onChange={(e) => setName(e.target.value)}
                  sx={{ width: "100%" }}
                />
                <TextField
                  id="standard-basic2"
                  label="Email"
                  placeholder="Email"
                  variant="outlined"
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{ width: "100%" }}
                />

                <TextField
                  id="standard-basic3"
                  label="Phone"
                  type="number"
                  variant="outlined"
                  onChange={(e) => setPhone(e.target.value)}
                  sx={{ width: "100%" }}
                />
                <TextField
                  id="standard-basic4"
                  label="Password"
                  type="password"
                  variant="outlined"
                  onChange={(e) => setPassword(e.target.value)}
                  sx={{ width: "100%" }}
                />
                <TextField
                  id="standard-basic1"
                  label="Date of Birth"
                  placeholder="BirthDate"
                  variant="outlined"
                  onChange={(e) => setDob(e.target.value)}
                  sx={{ width: "100%" }}
                />
                <TextField
                  id="standard-basic5"
                  label="Confirm Password"
                  type="password"
                  variant="outlined"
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
                <p
                  style={{
                    background: "#ffffff",
                    zIndex: 10,
                    padding: "0 20px",
                  }}
                >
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
          </div>
          <div className="RegisterIlustrate col-lg-6">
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
