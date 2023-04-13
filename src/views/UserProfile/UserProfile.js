import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom';
import StickyBox from "react-sticky-box";
import { DashboardSidebar } from "./sidebar.js";
import './UserProfile.css'
function UserProfile() {

    return (
        <>
            <div className="breadcrumb-bar" style={{ marginTop: "90px" }}>
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-12 col-12">
                            <nav aria-label="breadcrumb" className="page-breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Home</Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        UserProfile
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">UserProfile</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-5 col-lg-4 col-xl-3 theiaStickySidebar" >
                            <StickyBox offsetTop={20} offsetBottom={20}>
                                <DashboardSidebar />
                            </StickyBox>
                        </div>
                        <div className="col-md-7 col-lg-8 col-xl-9">
                            <div className="card" style={{marginTop:30,padding:10}}>  
                                <div className="card-body pt-0">
                                    {/* <!-- Tab Menu --> */}
                                    <nav className="user-tabs mb-4">
                                        <ul className="nav nav-tabs nav-tabs-bottom nav-justified">
                                            <li className="nav-item">
                                                <a className="nav-link active" href="#pat_appointments" data-bs-toggle="tab">Appointments</a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" href="#pat_medical_records" data-bs-toggle="tab"><span className="med-records">Medical Records</span></a>
                                            </li>
                                        </ul>
                                    </nav>
                                    {/* <!-- /Tab Menu --> */}
                                    <div className="tab-content pt-0">
                                        <div id="pat_appointments" className="tab-pane fade show active">
                                            <div className="card card-table mb-0">
                                                <div className="card-body">
                                                    <div className="table-responsive">
                                                        <table className="table table-hover table-center mb-0">
                                                            <thead>
                                                                <tr>
                                                                    <th>Doctor</th>
                                                                    <th>Appt Date</th>
                                                                    <th>Booking Date</th>

                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td>
                                                                        <h2 className="table-avatar">
                                                                            <img
                                                                                style={{ height: 40 }}
                                                                                src={"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                                                                                alt="User"
                                                                            />
                                                                            Dr. Ruby Perrin
                                                                        </h2>
                                                                    </td>
                                                                    <td>
                                                                        14 Nov 2019{" "}
                                                                        <span className="d-block text-info">
                                                                            10.00 AM
                                                                        </span>
                                                                    </td>
                                                                    <td>12 Nov 2019</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div id="pat_medical_records" className="tab-pane fade">
                                            <div className="card card-table mb-0">
                                                <div className="card-body">
                                                    <div className="table-responsive">
                                                        <table className="table table-hover table-center mb-0">
                                                            <thead>
                                                                <tr>
                                                                    <th>ID</th>
                                                                    <th>Date </th>
                                                                    <th>Description</th>
                                                                    <th>Attachment</th>
                                                                    <th>Created</th>
                                                                    <th></th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td>
                                                                        <a href="#0">#MR-0010</a>
                                                                    </td>
                                                                    <td>14 Nov 2019</td>
                                                                    <td>Dental Filling</td>
                                                                    <td>
                                                                        <a href="#0">dental-test.pdf</a>
                                                                    </td>
                                                                    <td>
                                                                        <h2 className="table-avatar">
                                                                            <Link
                                                                                to="/patient/doctor-profile"
                                                                                className="avatar avatar-sm me-2"
                                                                            >
                                                                                <img
                                                                                    className="avatar-img rounded-circle"
                                                                                    src={"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                                                                                    alt="User "
                                                                                />
                                                                            </Link>
                                                                            Dr. Ruby Perrins
                                                                        </h2>
                                                                    </td>
                                                                    <td className="text-end">
                                                                        <div className="table-action" >
                                                                            <Link to="#0" className="btn btn-sm bg-primary-light" style={{marginRight:10}}>
                                                                                <i className="fas fa-print"></i> Print
                                                                            </Link>
                                                                            <Link to="#0" className="btn btn-sm bg-info-light">
                                                                                <i className="far fa-eye"></i> View
                                                                            </Link>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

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

export default UserProfile