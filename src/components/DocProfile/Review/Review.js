import React from 'react'
import './Review.scss'
import StarBorderIcon from "@mui/icons-material/StarBorder";

function Review() {
  return (
    <>
    <div className='reviewWrapper'>
      <ul>
        <li>
          <div>
            <div style={{ marginBottom: "30px", display: "flex" }}>
              <img style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', position: 'relative' }} src="https://doccure.dreamguystech.com/react/template/056329162890c39a0ec006fbc2bb9021.jpg" alt="" />
              <div className='review'>
                <div style={{ position: "relative" }}>
                  <span style={{ display: "block", fontSize: "16px" }}>John Dave</span>
                  <span style={{ fontSize: "14px", color: "#757575" }}>2 Days Ago</span>
                  <div className="rating" style={{ position: "absolute", top: 0, right: 0 }}>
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
                  </div>
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation. Curabitur non nulla sit amet nisl tempus</p>
              </div>
            </div>
          </div>

        </li>
        <li>
          <div>
            <div style={{ marginBottom: "30px", display: "flex" }}>
              <img style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', position: 'relative' }} src="https://doccure.dreamguystech.com/react/template/056329162890c39a0ec006fbc2bb9021.jpg" alt="" />
              <div className='review'>
                <div style={{ position: "relative" }}>
                  <span style={{ display: "block", fontSize: "16px" }}>John Dave</span>
                  <span style={{ fontSize: "14px", color: "#757575" }}>2 Days Ago</span>
                  <div className="rating" style={{ position: "absolute", top: 0, right: 0 }}>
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
                  </div>
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation. Curabitur non nulla sit amet nisl tempus</p>
              </div>
            </div>
          </div>

        </li>
        <li>
          <div>
            <div style={{ marginBottom: "30px", display: "flex" }}>
              <img style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', position: 'relative' }} src="https://doccure.dreamguystech.com/react/template/056329162890c39a0ec006fbc2bb9021.jpg" alt="" />
              <div className='review'>
                <div style={{ position: "relative" }}>
                  <span style={{ display: "block", fontSize: "16px" }}>John Dave</span>
                  <span style={{ fontSize: "14px", color: "#757575" }}>2 Days Ago</span>
                  <div className="rating" style={{ position: "absolute", top: 0, right: 0 }}>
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
                  </div>
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation. Curabitur non nulla sit amet nisl tempus</p>
              </div>
            </div>
          </div>

        </li>
      </ul>
    </div>
    <div>
      <h4 style={{fontSize:"1.125rem",fontWeight:"500"}}>Write a review <strong>Dr.John Dave</strong></h4>
    </div>
    </>
  )
}

export default Review