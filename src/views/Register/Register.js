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
import { doctorSignup, userSignup } from "../../store/auth/auth.actions";
import Checkbox from 'rsuite/Checkbox';
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [doctor, setDoctor] = useState(false);
  const [file, setFile] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    console.log(file);
  }, [file])
  const submitHandler = async (e) => {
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
      if (!doctor) {

        const signupPayload = {
          name,
          email,
          dob,
          phoneno: phone,
          password,
        }
        dispatch(userSignup(signupPayload));
        setLoading(false);
        NotificationManager.success("", "Successfully Registered", 2000);
        navigate('/login');
      }
      else {

        const formData = new FormData();
        formData.append("file", file);

        const res1 = await axios({
          method: 'post',
          url: 'http://localhost:6004/doctor/upload',
          data: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          }
        });
        const signupPayload = {
          name,
          email,
          dob,
          phoneno: phone,
          password,
          gender,
          file: res1.data.file,
          cloud_id: res1.data.cloud_id,
        }
        dispatch(doctorSignup(signupPayload));
        // const formData = new FormData();
        // // formData.append("name", signupPayload.name);
        // // formData.append("passworrd", signupPayload.password);
        // // formData.append("email", signupPayload.email);
        // // formData.append("phoneno", signupPayload.phoneno);
        // // formData.append("dob", signupPayload.dob);
        // formData.append("file", signupPayload.file);
        // // formData.append("gender", signupPayload.gender);
        // for (const value of formData.values()) {
        //   console.log(value);
        // };
        // const config = {
        //   headers: {
        //     "Content-type": "multipart/form-data",
        //   },
        // };
        // const res=await axios.post(
        //   `http://localhost:6004/doctor/register`,
        //   formData,
        //   config
        // );



        console.log("RS", res1)
        setLoading(false);

        NotificationManager.success("", "Successfully Registered", 2000);
        navigate('/login');
      }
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
      <div className="RegisterContainer container" style={!doctor ? { height: "130vh" } : {}}>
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
              {!doctor ?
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
                  <Checkbox onChange={() => setDoctor(!doctor)} checked={doctor}>Are You Doctor ?</Checkbox>
                </div> :
                <div className="RegisterFormInput" style={{ flexDirection: "row", display: "flex", gap: 10 }}>
                  <div style={{ gap: "10px" }}>
                    <TextField
                      id="standard-basic1"
                      label="Name"
                      placeholder="Name"
                      variant="outlined"
                      onChange={(e) => setName(e.target.value)}
                      sx={{ width: "100%", marginBottom: "10px" }}
                    />
                    <TextField
                      id="standard-basic2"
                      label="Email"
                      placeholder="Email"
                      variant="outlined"
                      type="email"
                      onChange={(e) => setEmail(e.target.value)}
                      sx={{ width: "100%", marginBottom: "10px" }}
                    />

                    <TextField
                      id="standard-basic3"
                      label="Phone"
                      type="number"
                      variant="outlined"
                      onChange={(e) => setPhone(e.target.value)}
                      sx={{ width: "100%", marginBottom: "10px" }}
                    />
                    <TextField
                      id="standard-basic3"
                      label="Gender"
                      type="string"
                      variant="outlined"
                      onChange={(e) => setGender(e.target.value)}
                      sx={{ width: "100%", marginBottom: "10px" }}
                    />
                    <input
                      type="file"
                      name="image"
                      id="image"
                      onChange={(e) => setFile(e.target.files[0])}
                    />
                  </div>
                  <div style={{ gap: "10px" }}>
                    <TextField
                      id="standard-basic4"
                      label="Password"
                      type="password"
                      variant="outlined"
                      onChange={(e) => setPassword(e.target.value)}
                      sx={{ width: "100%", marginBottom: "10px" }}
                    />
                    <TextField
                      id="standard-basic1"
                      label="Date of Birth"
                      placeholder="BirthDate"
                      variant="outlined"
                      onChange={(e) => setDob(e.target.value)}
                      sx={{ width: "100%", marginBottom: "10px" }}
                    />
                    <TextField
                      id="standard-basic5"
                      label="Confirm Password"
                      type="password"
                      variant="outlined"
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      sx={{ width: "100%", marginBottom: "10px" }}
                    />
                    <div style={{ height: "57px", display: 'flex', alignItems: 'center' }}>
                      <Checkbox onChange={() => setDoctor(!doctor)} checked={doctor} >Are You Doctor ?</Checkbox>
                    </div>
                    <div style={{ height: "32px", display: 'none', alignItems: 'center' }}>
                      <Checkbox onChange={() => setDoctor(!doctor)} checked={doctor} >Are You Doctor ?</Checkbox>
                    </div>
                  </div>
                </div>
              }
              <Button
                variant="contained"
                disableElevation
                onClick={(event) => submitHandler(event)}
                style={{ backgroundColor: '#03acf2', color: "white" }}
              >
                Continue
              </Button>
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
              Welcome to [Healthcare Facility Name]! Our team of healthcare professionals is committed to providing high-quality, compassionate care to our patients. We understand that healthcare can be a complex and sometimes overwhelming experience, which is why we strive to make each patient feel comfortable and supported.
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
