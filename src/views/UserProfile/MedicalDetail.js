import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom';
import StickyBox from "react-sticky-box";
import { DashboardSidebar } from "./sidebar.js";
import { Modal } from 'react-bootstrap';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import './MedicalStyle.css'
import './Modal.scss'
function MedicalDetail() {
    const [show, setShow] = useState(false);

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
                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="card" style={{marginTop:30}}>
                                        <div className="card-header">
                                            <h4 className="card-title float-start">Medical details</h4>
                                            <a href="#modal_medical_form" className="btn btn-primary float-end" style={{ backgroundColor: '#003087', color: 'white', textDecoration: 'none' }} onClick={() => setShow(true)} data-bs-toggle="modal">Add Details</a>
                                        </div>
                                        <div className="card-body ">
                                            {/* Dependent Tab */}
                                            <div className="card card-table mb-0">
                                                <div className="card-body">
                                                    <div className="table-responsive">
                                                        <table className="table table-hover table-center mb-0">
                                                            <thead>
                                                                <tr>
                                                                    <th>#</th>
                                                                    <th>Name</th>
                                                                    <th>BMI</th>
                                                                    <th className="text-center">Heart Rate</th>
                                                                    <th className="text-center">FBC</th>
                                                                    <th>Weight</th>
                                                                    <th>Action</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td>1</td>
                                                                    <td>Richard Wilson</td>
                                                                    <td>23.7</td>
                                                                    <td className="text-center">89</td>
                                                                    <td className="text-center">140</td>
                                                                    <td>74Kg</td>
                                                                    <td>
                                                                        <div className="table-action">
                                                                            <a href="#edit_medical_form" onClick={() => setShow(true)} className="btn btn-sm bg-info-light" style={{ textDecoration: 'none',marginRight:10 }} data-bs-toggle="modal">
                                                                                <EditIcon />
                                                                            </a>
                                                                            <a href="#" className="btn btn-sm bg-danger-light" style={{ textDecoration: 'none' }}>
                                                                                <DeleteIcon />
                                                                            </a>
                                                                        </div>
                                                                    </td>
                                                                </tr>

                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* /Dependent Tab */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal show={show} onHide={() =>
                setShow(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        <h5 className="modal-title">Add Data</h5>
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="modal-body">
                        <div>
                            <form action="#" encType="multipart/form-data" autoComplete="off" method="post">
                                <div className="modal-body">
                                    <input type="hidden" defaultValue name="id" />
                                    <input type="hidden" defaultValue="insert" name="method" />
                                    <div className="form-group">
                                        <label className="control-label mb-10"> BMI <span className="text-danger">*</span></label>
                                        <input type="text" name="bmi" className="form-control" defaultValue="23.7" />
                                    </div>
                                    <div className="form-group">
                                        <label className="control-label mb-10">Heart rate </label>
                                        <input type="text" name="hr" className="form-control" defaultValue={89} />
                                    </div>
                                    <div className="form-group">
                                        <label className="control-label mb-10">Weight</label>
                                        <input type="text" name="Weight" className="form-control" defaultValue={74} />
                                    </div>
                                    <div className="form-group">
                                        <label className="control-label mb-10">Fbc</label>
                                        <input type="text" name="Fbc" className="form-control" defaultValue={140} />
                                    </div>
                                    <div className="form-group">
                                        <label className="control-label mb-10">Created Date </label>
                                        <input type="text" name="dob" id="editdob" defaultValue="11/11/2019" readOnly className="form-control" />
                                    </div>
                                </div>
                                <div className="modal-footer text-center">
                                    <button type="submit" className="btn btn-outline btn-success " style={{backgroundColor:"#003087",color:'white'}}>Submit</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>

        </>
    )
}

export default MedicalDetail