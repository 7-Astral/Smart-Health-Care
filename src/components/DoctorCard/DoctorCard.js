import React from 'react'
import './DoctorCard.scss'
import { Link } from 'react-router-dom';
import StarBorderIcon from "@mui/icons-material/StarBorder";
function DoctorCard() {
    
    return (
        <section className="our-doctors-section">
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <div className="section-heading" >
                            <h2>Clinic &amp; Specialities</h2>
                            <p>Access to expert physicians and surgeons, advanced technologies and top-quality surgery facilities right here.</p>
                        </div>
                    </div>
                    <div className="col-md-6 text-end ">
                        <h1>LO</h1>
                    </div>
                </div>
                <div className="owl-carousel our-doctors owl-theme">
                    
                        <div className="item">
                            <div className="our-doctors-card">
                                <div className="doctors-header">
                                    <a href="#"><img src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678020897/shc/4c4edf4d3fc07e7acd8f249becdbcc04_wn9xpi.jpg" className="img-fluid" /></a>
                                    <div className="img-overlay">
                                        <span>$20 - $50</span>
                                    </div>
                                </div>
                                <div className="doctors-body">
                                    <div className="rating">
                                        <StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        />
                                        <StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        /><StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        /><StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        />
                                        <span className="d-inline-block average-ratings">3.5</span>
                                    </div>
                                    <Link to="/patient/doctor-profile"><h4>Dr. Darren Elder</h4></Link>
                                    <p>BDS, MDS - Oral &amp; Maxillofacial Surgery</p>
                                    <div className="location d-flex">
                                        <p> Georgia, USA</p>
                                        <p className="ml-auto"> 450 Consultations</p>
                                    </div>
                                    <div className="row row-sm">
                                        <div className="col-6">
                                            <Link to="/patient/doctor-profile" className="btn view-btn">View Profile</Link>
                                        </div>
                                        <div className="col-6">
                                            <Link to="/patient/booking" className="btn book-btn">Book Now</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="item">
                            <div className="our-doctors-card">
                                <div className="doctors-header">
                                    {/* <a href="#"><img src={Doctor2} className="img-fluid" /></a> */}
                                    <div className="img-overlay">
                                        <span>$20 - $50</span>
                                    </div>
                                </div>
                                <div className="doctors-body">
                                    <div className="rating">
                                        <StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        />
                                        <StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        /><StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        /><StarBorderIcon
                                            style={{ marginRight: "3px", color: "#f4c150" }}
                                        />
                                        <span className="d-inline-block average-ratings">3.5</span>
                                    </div>
                                    <Link to="/patient/doctor-profile"><h4>Dr. Darren Elder</h4></Link>
                                    <p>BDS, MDS - Oral &amp; Maxillofacial Surgery</p>
                                    <div className="location d-flex">
                                        <p> Georgia, USA</p>
                                        <p className="ml-auto"> 450 Consultations</p>
                                    </div>
                                    <div className="row row-sm">
                                        <div className="col-6">
                                            <Link to="/patient/doctor-profile" className="btn view-btn">View Profile</Link>
                                        </div>
                                        <div className="col-6">
                                            <Link to="/patient/booking" className="btn book-btn">Book Now</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>
            </div>
        </section>

    )
}

export default DoctorCard