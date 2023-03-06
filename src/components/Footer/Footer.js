import React from 'react'
import './Footer.scss'
import Oval from "../../assets/Image/Oval.png"
import Oval2 from "../../assets/Image/Oval_2.png"
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import { Link } from 'react-router-dom'
function Footer() {
  return (
    // <div className='FooterContainer'>
    //     <div className='FooterWrapper'>
    //         Footer
    //     </div>
    //     <img  className="Oval1" src={Oval} alt=""/>
    //     <img  className="Oval2" src={Oval2} alt=""/>
    // </div>
    <footer className="footer">
      <div className="footer-top aos" data-aos="fade-up">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="footer-widget footer-about">
                <div className="footer-logo">
                  {/* //<img src={logo} alt="logo" /> */}
                </div>
                <div className="footer-about-content">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.{" "}
                  </p>
                  <div className="social-icon">
                    <ul>
                      <li>
                        <a href="#0">
                          <i className="fab fa-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#0">
                          <i className="fab fa-twitter"></i>{" "}
                        </a>
                      </li>
                      <li>
                        <a href="#0">
                          <i className="fab fa-linkedin-in"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#0">
                          <i className="fab fa-instagram"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#0">
                          <i className="fab fa-dribbble"></i>{" "}
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="footer-widget footer-menu">
                <h2 className="footer-title">For Patients</h2>
                <ul>
                  <li>

                    <Link to="/patient/search-doctor"><KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Search for Doctors</Link>
                  </li>
                  <li>

                    <Link to="/login"><KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Login</Link>
                  </li>
                  <li>

                    <Link to="/register"><KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Register</Link>
                  </li>
                  <li>

                    <Link to="/patient/booking"><KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Booking</Link>
                  </li>
                  <li>

                    <Link to="/patient/dashboard"><KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Patient Dashboard</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="footer-widget footer-menu">
                <h2 className="footer-title">For Doctors</h2>
                <ul>
                  <li>
                    <Link to="/doctor/appointments"> <KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Appointments</Link>
                  </li>
                  <li>
                    <Link to="/doctor/chat-doctor"> <KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Chat</Link>
                  </li>
                  <li>
                    <Link to="/login"> <KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Login</Link>
                  </li>
                  <li>
                    <Link to="/doctor/doctor-register"> <KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Register</Link>
                  </li>
                  <li>
                    <Link to="/doctor/doctor-dashboard"> <KeyboardDoubleArrowRightIcon htmlColor="#ffffff" />Doctor Dashboard</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="footer-widget footer-contact">
                <h2 className="footer-title">Contact Us</h2>
                <div className="footer-contact-info">
                  <div className="footer-address">
                    <span>
                      <KeyboardDoubleArrowRightIcon />
                    </span>
                    <p>
                      {" "}
                      3556 Beech Street, San Francisco,California, CA 94108{" "}
                    </p>
                  </div>
                  <p>
                    <i className="fa fa-phone" aria-hidden="true"></i>
                    +1 315 369 5943
                  </p>
                  <p className="mb-0">
                    <i className="fa fa-envelope" aria-hidden="true"></i>
                    email@example.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container-fluid">
          <div className="copyright">
            <div className="row">
              <div className="col-md-6 col-lg-6">
                <div className="copyright-text">
                  <p className="mb-0">
                    &copy; 2023 Orion. All rights reserved.
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-6">
                <div className="copyright-menu">
                  <ul className="policy-menu">
                    <li>
                      <Link to="/terms">Terms and Conditions</Link>
                    </li>
                    <li>
                      <Link to="/privacy-policy">Policy</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default (Footer)