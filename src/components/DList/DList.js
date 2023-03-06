import { Button } from "@mui/material";
import React from "react";
import "./DList.scss";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Link } from "react-router-dom";
import VideocamIcon from "@mui/icons-material/Videocam";
import CallIcon from "@mui/icons-material/Call";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import BookmarkAddOutlinedIcon from "@mui/icons-material/BookmarkAddOutlined";

function DList({ option, handleOpen }) {
  return (
    <div className="DList">
      <div className="DListWrapper">
        <div className="DList-Info">
          <div className="info-left">
            <div className="docto-img">
              <img
                src="https://doccure.dreamguystech.com/react/template/210634dca875b5880520c51b4577e6aa.jpg"
                alt=""
              />
            </div>
            <div className="docto-info">
              <h4>Dr.Ruby Perrin</h4>
              <p>MDS - Periodontology and Oral Implantology,BDS</p>
              <h5>Dentist</h5>
              <div className="rating">
                <StarBorderIcon
                  style={{ marginRight: "3px", color: "#f4c150" }}
                />
                <StarBorderIcon
                  style={{ marginRight: "3px", color: "#f4c150" }}
                />
                <StarBorderIcon
                  style={{ marginRight: "3px", color: "#f4c150" }}
                />
                <StarBorderIcon
                  style={{ marginRight: "3px", color: "#f4c150" }}
                />
                <span style={{ fontSize: "14px", fontWeight: "500" }}>
                  (27)
                </span>
              </div>
              <div className="clinic-info">
                <p>
                  <LocationOnIcon color={"#757575"} />
                  New York, USA
                </p>
              </div>
              <div className="DF">
                <ul>
                  <li>
                    <img
                      src="https://doccure.dreamguystech.com/react/template/1eb95d47909144cd3761c65e9c4c776c.jpg"
                      alt="Feature"
                    />
                  </li>
                  <li>
                    <img
                      src="https://doccure.dreamguystech.com/react/template/1eb95d47909144cd3761c65e9c4c776c.jpg"
                      alt="Feature1"
                    />
                  </li>
                  <li>
                    <img
                      src="https://doccure.dreamguystech.com/react/template/1eb95d47909144cd3761c65e9c4c776c.jpg"
                      alt="Feature3"
                    />
                  </li>
                </ul>
              </div>
              <div className="clinic-service">
                <span>Dental Fillings</span>
                <span>Whitneing</span>
              </div>
            </div>
          </div>
          <div className="info-right">
            <div className="info1">
              <ul>
                <li>98%</li>
                <li>17 Feedback</li>
                <li>Florida, USA</li>
                <li>$300 - $1000 </li>
              </ul>
            </div>
            <div className="info2">
              {option ? (
                <div className="item-content">
                  <BookmarkAddOutlinedIcon fontSize="large" />
                  <Link to="/message"><ChatOutlinedIcon fontSize="large" /></Link>
                  <Button
                    variant="contained"
                    disableElevation
                    onClick={handleOpen}
                  >
                    <CallIcon fontSize="large" />
                  </Button>
                  <Button
                    variant="contained"
                    disableElevation
                    onClick={handleOpen}
                  >
                    <VideocamIcon fontSize="large" />
                  </Button>
                </div>
              ) : (
                <Link to="/profile" style={{ textDecoration: "none" }}>
                  <Button className="btn1" variant="contained" disableElevation>
                    View Profile
                  </Button>
                </Link>
              )}
              <Link to="/booking" style={{ textDecoration: "none" }}>
                {" "}
                <Button
                  className="btn2"
                  variant="contained"
                  disableElevation
                  style={
                    option
                      ? {
                          backgroundColor: "#15558d",
                          borderColor: "#15558d",
                          width: "100%",
                        }
                      : { width: "100%" }
                  }
                >
                  BOOK APPOINMENT
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DList;
