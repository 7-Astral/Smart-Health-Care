import React, { useState, useEffect } from "react";
import "./Login.scss";
import LoginIlu1 from "../../assets/Image/Login_1.jpg";
import { TypeAnimation } from "react-type-animation";
import TextField from "@mui/material/TextField";
import { Button, CircularProgress, Backdrop, Checkbox } from "@mui/material";
import { Link } from "react-router-dom";
import GoogleLogo from "../../assets/Image/Google_LOGO.png";
import { NotificationManager } from "react-notifications";
import { useDispatch, useSelector } from "react-redux";
import { doctorSignin, userSignin } from "../../store/auth/auth.actions"
import { selectSigninStatus } from "../../store/auth/auth.selectors"
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const dispatch = useDispatch();
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState(selectSigninStatus.user);
  const [doctor,setDoctor]=useState(false);
  const select = useSelector(state => state.auth)

  const submitHandler = (e) => {
    e.preventDefault();
    if (name === "") {
      NotificationManager.error("", "Please Enter Valid  Name", 3000);
    } else if (password === "") {
      NotificationManager.error("", "Please Enter Valid Password", 3000);
    } else {
      console.log("Done");
      setLoading(true);
      //Saga Calling VerifyUser
      const userPayload = {
        email: name,
        password: password,
      }
      if(doctor){
        dispatch(doctorSignin(userPayload));
      }else{
        dispatch(userSignin(userPayload));
      }
      setLoading(false);
      NotificationManager.success("", "Successfully Login", 2000);
      console.log("L", selectSigninStatus.auth, select)
    }
  };
  useEffect(() => {
    select.signinSuccess && navigate("/", { state: { user: select.user } })
  }, [select.user?._id]);
  useEffect(() => {
    select.signinSuccess && navigate("/", { state: { doctor: select.doctor } })
  }, [select.doctor?._id])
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
        <div className="LoginWrapper container">
          <div className="row rw">
            <div className="LoginForm col-lg-5">
              <div style={{ borderRadius: "10px", padding: "40px", backgroundColor: "#ffffff", border: "2px solid #f0f0f0" }}>
                <h3>Login to Your Account</h3>
                <div className="LoginFormInput">
                  <TextField
                    id="standard-basic11"
                    label="Email"
                    placeholder="Email"
                    variant="outlined"
                    onChange={(e) => setName(e.target.value)}
                    sx={{ width: "100%" }}
                  />
                  <TextField
                    id="standard-basic12"
                    label="Password"
                    type="password"
                    variant="outlined"
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ width: "100%" }}
                  />
                  <div style={{ height: "57px", display: 'flex', alignItems: 'center' }}>
                    <Checkbox onChange={() => setDoctor(!doctor)} checked={doctor} ></Checkbox><span>Are You Doctor ?</span>
                  </div>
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
            </div>
            <div className="LoginIlustrate col-lg-6">
              <TypeAnimation
                sequence={["Hello", 1000, "Welcome User", 2000, "Dave"]}
                wrapper="h2"
                cursor={true}
                repeat={Infinity}
                speed={1}
              />
              <TypeAnimation
                sequence={["Welcome to Smart Health Care! Our team of healthcare professionals is committed to providing high-quality, compassionate care to our patients. We understand that healthcare can be a complex and sometimes overwhelming experience, which is why we strive to make each patient feel comfortable and supported.", 1000, "", 1000]}
                wrapper="p"
                cursor={true}
                repeat={Infinity}
                speed={1}
                style={{ minHeight: 88 }}
              />
              {/* <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s
              </p> */}
              <div>
                <img src={LoginIlu1} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
