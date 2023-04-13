import React from 'react'
import { Link } from 'react-router-dom'
import Sidebar from "../../components/Sidebar/Sidebar"
import './D3.scss'
import StarBorderIcon from "@mui/icons-material/StarBorder";

function D3() {
    return (
        <div style={{ marginTop: "90px" }}>
            <div className="breadcrumb-bar">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-12 col-12">
                            <nav aria-label="breadcrumb" className="page-breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/home">Home</Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Dashboard
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Review</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="conatiner-fluid">
                <div className='row'>
                    <div className="col-md-6 col-lg-4 col-xl-3">
                        <Sidebar />
                    </div>
                    <div className="col-md-6 col-lg-8 col-xl-9" style={{ padding: "40px 5px 2px 8px" }}>
                        <h4>List of Reviews:</h4>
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
                                                    <div className="" style={{ position: "absolute", top: 0, right: 0 }}>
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
                    </div>
                </div>

            </div>
        </div>
    )
}

export default D3