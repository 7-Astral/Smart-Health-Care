import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./header.css";
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { userSignOut } from '../../store/auth/auth.actions';

function Header() {
  const select = useSelector(state => state.auth)
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const signOut = () => {
    localStorage.removeItem('doctor');
    localStorage.removeItem('user');
    dispatch(userSignOut());
  }
  useEffect(() => {
    //select.signinSuccess && navigate("/", { state: { user: select.user } })
  }, [select.user?._id]);
  useEffect(() => {
    //select.signinSuccess && navigate("/", { state: { doctor: select.doctor } })
  }, [select.doctor?._id])
  return (
    <div className="header">
      <div className="headerContainer container-fluid container-xl">
        <Link to="/" style={{ textDecoration: "none" }}>
          {" "}
          <h1>Smart Health Care</h1>
        </Link>
        <div className="navbar">
          <ul>
            <li>
              <a>HOME</a>
            </li>
            <li>
              <a>ABOUT</a>
            </li>
            <li>
              <a>Services</a>
            </li>
            <li>
              <a>DOCTOR</a>
            </li>
            <li>
              <a>PATIENT</a>
            </li>
            <li>
              <button style={{backgroundColor:"#03ACF2"}} className="df"onClick={() => signOut()}>
                SIGN_OUT
              </button>

            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Header;
