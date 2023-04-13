import React, { useEffect, useState } from 'react'
import './success.css'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Link, useLocation } from 'react-router-dom';
import Confetti from 'react-confetti'

function Success() {
    const {state}=useLocation();
    useEffect(()=>{
        console.log(state)
    },[])

    return (
        <>
            <div className="breadcrumb-bar" style={{marginTop:"90px"}}>
            <Confetti run={state.success}/>
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-12 col-12">
                            <nav aria-label="breadcrumb" className="page-breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Home</Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Booking
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Booking</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="content success-page-cont" style={{ height: "70vh", marginTop: "10px" }}>
                <div className="container-fluid">

                    <div className="row" style={{ justifyContent: "center" }}>
                        <div className="col-lg-6">

                            <div className="card success-card">

                                <div className="card-body" style={{ display: 'flex', flexDirection: "column", alignItems: "center" }}>
                                    <CheckCircleOutlineIcon fontSize='large' style={state.success?{ color: '#09e5ab', height: "100", width: "auto" }:{ color: 'red', height: "100", width: "auto" }}></CheckCircleOutlineIcon>
                                    <div className="success-cont" style={{ textAlign: "center" }}>
                                        {
                                            state.success?<h3>Appointment booked Successfully! </h3>:<h3>Booking Failed!!</h3>
                                        }
                                        {
                                            state.success&& <p>Appointment booked with <strong>{state.doctor}</strong><br /></p>
                                        }
                                       
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Success