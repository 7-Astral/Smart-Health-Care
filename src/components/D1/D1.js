import React from 'react'
import { Link } from 'react-router-dom'
import Sidebar from "../../components/Sidebar/Sidebar"
import './D1.scss'
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
function D1() {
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
                            <h2 className="breadcrumb-title">Appoinment</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="conatiner-fluid">
                <div className='row'>
                    <div className="col-md-6 col-lg-3 col-xl-3">
                        <Sidebar />
                    </div>
                    <div className="col-md-6 col-lg-9 col-xl-9" style={{ padding: "40px 10px 2px 8px" }}>
                        <h2>Apponiment's:</h2>
                        <div style={{ overflowY: "scroll" }}>
                            <div style={{ display: "flex", alignItems: "center", border: "2px solid #ccc", width: "50%", justifyContent: "space-between", padding: "10px 20px 10px 20px", borderRadius: '5px', marginBottom: "10px" }}>
                                <div>
                                    <img src="https://doccure.dreamguystech.com/react/template/bc4e8d916b11472fc8050d8ff94e9a9a.jpg" alt="" style={{ borderRadius: "8px" }} height="90" />
                                </div>
                                <div style={{ display: "flex", flexDirection: 'column' }} className="listFC">
                                    <span style={{ color: "blue", fontSize: 20, fontWeight: 500 }}>Dave Frod</span>
                                    <span><EmailIcon fontSize='small' />richard@example.com
                                    </span>
                                    <span><AccessTimeIcon fontSize='small' />14 Nov 2019, 10.00 AM</span>
                                    <span> <CallIcon fontSize='small' />+1 923 782 4575
                                    </span>
                                    <span><LocationOnIcon fontSize='small' />USA</span>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>

            </div>
        </div>
    )
}

export default D1