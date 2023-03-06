import React from 'react'
import { Link } from 'react-router-dom'
import './AnimatedLCard.scss'
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { Button } from 'rsuite';
function AnimatedLCard() {
    return (
        <>
            <div className="container" style={{ marginBottom: "50px", marginTop: "50px" }}>
                <div className="row">
                    <div className="col-md-12">
                        <div className="header-three">
                            <h2 style={{ marginBottom: 0 }}>What are you looking for?</h2>
                        </div>
                    </div>
                </div>

                <div style={{ display: "flex", gap: "30px",justifyContent:'center' }} className="mflex">
                    <div className="col-lg-4 col-md-6" style={{ display: "flex" }}>
                        <div className="looking-box hvr-bounce-to-bottom" style={{ width: "100%" }}>
                            <div className="looking-icon">
                                <div className="icon-inner">
                                    <LocalHospitalIcon />
                                </div>
                            </div>
                            <div className="looking-info">
                                <Link to="/patient/search-doctor" className="looking-link" style={{ textDecoration: 'none' }}>
                                    Visit a Doctor
                                </Link>
                                <p>
                                    We hire the best specialists to deliver top-notch diagnostic
                                    services for you.
                                </p>
                            </div>
                            <div className="looking-btn">
                                <Link to="/patient/booking" style={{ textDecoration: 'none' }}>
                                    <Button className="btn2 btn-one2" style={{ width: "100%" }}>
                                        <span >Book Now</span>
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>




                    <div className="col-lg-4 col-md-6" style={{ display: "flex" }}>
                        <div className="looking-box hvr-bounce-to-bottom" style={{ width: "100%" }}>
                            <div className="looking-icon">
                                <div className="icon-inner">
                                    <LocalHospitalIcon />
                                </div>
                            </div>
                            <div className="looking-info">
                                <Link to="/patient/search-doctor" className="looking-link" style={{ textDecoration: 'none' }}>
                                    Visit a Doctor
                                </Link>
                                <p>
                                    We hire the best specialists to deliver top-notch diagnostic
                                    services for you.
                                </p>
                            </div>
                            <div className="looking-btn">
                                <Link to="/patient/booking" style={{ textDecoration: 'none' }}>
                                    <Button className="btn2 btn-one2" style={{ width: "100%" }}>
                                        <span >Book Now</span>
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>


                    {/* <div className="row" style={{ justifyContent: 'center', display: 'flex' }}> */}
                    <div className="col-lg-4 col-md-6" style={{ display: "flex" }}>
                        <div className="looking-box hvr-bounce-to-bottom" style={{ width: "100%" }}>
                            <div className="looking-icon">
                                <div className="icon-inner">
                                    <LocalHospitalIcon />
                                </div>
                            </div>
                            <div className="looking-info">
                                <Link to="/patient/search-doctor" className="looking-link" style={{ textDecoration: 'none' }}>
                                    Visit a Doctor
                                </Link>
                                <p>
                                    We hire the best specialists to deliver top-notch diagnostic
                                    services for you.
                                </p>
                            </div>
                            <div className="looking-btn">
                                <Link to="/patient/booking" style={{ textDecoration: 'none' }}>
                                    <Button className="btn2 btn-one2" style={{ width: "100%" }}>
                                        <span >Book Now</span>
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* </div> */}
                </div>
            </div>
        </>
    )
}

export default AnimatedLCard