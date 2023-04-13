import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../Sidebar/Sidebar'
import { Container, Row, Col } from 'react-bootstrap'
import Card from '../Card'
import './D5.scss'
import { TextField } from '@mui/material';
import { Modal, Button, Placeholder } from 'rsuite';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { NotificationManager } from "react-notifications";

function D5({ doctor }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneno, setPhoneno] = useState("");
    const [gender, setGender] = useState("");
    const [dob, setDob] = useState("");
    const [degree, setDegree] = useState("");
    const [year, setYear] = useState("");
    const [insti, setInsti] = useState("");
    const [hosName, setHosName] = useState("");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [awardname, setAwardname] = useState("");
    const [awardyear, setAwardyear] = useState("");
    const [awarddesc, setAwarddesc] = useState("");
    const [bio, setBio] = useState("");
    const [ad, setAd] = useState("");
    const [city, setCity] = useState("");
    const [pro, setPro] = useState("");
    const [country, setCountry] = useState("");
    const [service, setService] = useState("");
    const [spec, setSpec] = useState("");
    const [educ, setEduc] = useState([]);
    const [exp, setExp] = useState([]);
    const [awd, setAwd] = useState([]);
    const [ser, setSer] = useState([]);
    const [con, setcon] = useState([]);
    const select = useSelector(state => state)
    const [file, setFile] = useState(null);
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const [open1, setOpen1] = React.useState(false);
    const [open2, setOpen2] = React.useState(false);
    const handleOpen1 = () => setOpen1(true);
    const handleClose1 = () => setOpen1(false);
    const handleOpen2 = () => setOpen2(true);
    const handleClose2 = () => setOpen2(false);
    const [edit, setEdit] = useState(false);
    const [i, setI] = useState();
    const handleExpChanges = (event) => {
        event.preventDefault();
        const obj = {
            id: i,
            hospital: hosName,
            from: from,
            to: to,
        }
        const newArrIndex = exp.findIndex(item => {
            if (item.id === i) {
                return item
            } else {
                return null
            }
        })
        exp[newArrIndex] = obj
        setExp(exp);
        handleClose();
        setHosName("");
        setFrom("");
        setTo("");
        setI("");
        setEdit(false);
    };

    const handleExpAddFormSubmit = (event) => {
        event.preventDefault();
        let newContact = {
            id: exp.length + 1,
            hospital: hosName,
            from: from,
            to: to,
        };
        // Add.push(newContact)
        const newContacts = [...exp, newContact];
        setExp(newContacts);
        setHosName("");
        setFrom("");
        setTo("");
        setOpen(false);
    };

    const handleExpDeleteClick = (addId) => {
        const newContacts = [...exp].filter((adds) => adds.id !== addId);
        setExp(newContacts);
    }
    const handleEducChanges = (event) => {
        event.preventDefault();
        const obj = {
            id: i,
            institute: insti,
            year: year,
            degree: degree,
        }
        const newArrIndex = educ.findIndex(item => {
            if (item.id === i) {
                return item
            } else {
                return null
            }
        })
        educ[newArrIndex] = obj
        setEduc(educ);
        handleClose1();
        setDegree("");
        setInsti("");
        setYear("");
        setI("");
        setEdit(false);
    };

    const handleAwdChanges = (event) => {
        event.preventDefault();
        const obj = {
            id: i,
            awardname: awardname,
            awarddesc: awarddesc,
            awardyear: awardyear,
        }
        const newArrIndex = awd.findIndex(item => {
            if (item.id === i) {
                return item
            } else {
                return null
            }
        })
        awd[newArrIndex] = obj
        setAwd(awd);
        handleClose2();
        setAwarddesc("");
        setAwardyear("");
        setAwardname("");
        setI("");
        setEdit(false);
    };

    const handleEducAddFormSubmit = (event) => {
        event.preventDefault();

        let newContact = {
            id: educ.length + 1,
            institute: insti,
            degree: degree,
            year: year,
        };
        // Add.push(newContact)
        const newContacts = [...educ, newContact];
        setEduc(newContacts);
        setDegree("");
        setYear("");
        setInsti("");
        handleClose1();
    };

    const handleAwdAddFormSubmit = (event) => {
        event.preventDefault();

        let newContact = {
            id: awd.length + 1,
            awardname: awardname,
            awarddesc: awarddesc,
            awardyear: awardyear,
        };
        // Add.push(newContact)
        const newContacts = [...awd, newContact];
        setAwd(newContacts);
        setAwarddesc("");
        setAwardyear("");
        setAwardname("");
        handleClose2();
    };
    const handleEducDeleteClick = (addId) => {
        const newContacts = [...educ];
        const index = educ.findIndex((adds) => adds.id === addId);
        newContacts.splice(index, 1);
        setEduc(newContacts);
    }
    const handleAwdDeleteClick = (addId) => {
        const newContacts = [...awd];
        const index = awd.findIndex((adds) => adds.id === addId);
        newContacts.splice(index, 1);
        setAwd(newContacts);
    }
    useEffect(() => {
        const dId = select.auth.doctor?._id;
        const token = select.auth.doctor?.token
        const getDD = async () => {
            try {
                await axios.get(`http://localhost:6004/doctor/getDoctor/${dId}`, { headers: { "Authorization": `Bearer ${token}` } }).then((res) => {
                    if (res.data.name !== null) {
                        setName(res.data.name)
                    }
                    if (res.data.email != null) {
                        setEmail(res.data.email)
                    }
                    if (res.data.phoneno != null) {
                        setPhoneno(res.data.phoneno)
                    }
                    if (res.data.gender != null) {
                        setGender(res.data.gender)
                    }
                    if (res.data != null) {
                        setDob(res.data.dob);

                        setSer(res.data.service.service);
                        setService(res.data.service.service)
                        setSpec(res.data.service.spec);
                        setcon(res.data.contact);
                        setBio(res.data.biography);
                        setFile(res.data.file);
                        setEduc(res.data.education)
                        setExp(res.data.experience)
                        setAwd(res.data.awards);
                        if (res.data.awards == null) {
                            setEduc([])
                            setExp([])
                            setAwd([]);
                        }
                    }
                });
            } catch (err) {
                console.log(err);
            }
        }
        getDD();
    }, [select.auth.doctor?._id])


    const submitHandler = async () => {

        const updatePayload = {
            name,
            email,
            phoneno,
            gender,
            dob,
            education: educ,
            experience: exp,
            awards: awd,
            biography: bio,
            contact: con,
            service: {
                service,
                spec
            },

            // file,
            // cloud_id,

        }
        try {
            const dId = select.auth.doctor?._id;

            const res = await axios.put(`http://localhost:6004/doctor/updateDoctor/${dId}`, updatePayload);
            if (res.data.name) {
                NotificationManager.success("", "Successfully Updated", 2000);
            }
            console.log(res);
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <>
            <div style={{ marginTop: "90px" }}>
                <div className="breadcrumb-bar">
                    <div className="container-fluid">
                        <div className="row align-items-center">
                            <div className="col-md-12 col-12">
                                <nav aria-label="breadcrumb" className="page-breadcrumb">
                                    <ol className="breadcrumb">
                                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                        <li className="breadcrumb-item active" aria-current="page">Profile Setting</li>
                                    </ol>
                                </nav>
                                <h2 className="breadcrumb-title">Profile Setting</h2>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="conatiner-fluid">
                    <div className='row'>
                        <div className="col-md-6 col-lg-3 col-xl-3">
                            <Sidebar file={file} name={name} />
                        </div>
                        <div className="col-md-6 col-lg-9 col-xl-9" style={{ padding: "40px 10px 2px 8px" }}>
                            <div>
                                <h4 style={{ marginBottom: "10px" }}>Basic Information</h4>
                                <div style={{ display: "flex", flexWrap: 'wrap', gap: "20px" }}>
                                    <div style={{ display: "flex", flexDirection: 'column', marginRight: "30px", width: "40%", }}>
                                        <span>Name</span>
                                        <TextField
                                            id="standard-basic11"
                                            // label="Name"
                                            placeholder="Name"
                                            variant="outlined"
                                            size="small"

                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: 'column', width: "40%", marginBottom: "10px" }}>
                                        <span>Email</span>
                                        <TextField
                                            id="standard-basic11"
                                            placeholder="Email"
                                            size="small"
                                            value={email}
                                            variant="outlined"
                                            onChange={(e) => setEmail(e.target.value)}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: 'column', marginRight: "30px", width: "40%" }}>
                                        <span>Phone Number</span>
                                        <TextField
                                            id="standard-basic11"
                                            // label="Name"
                                            placeholder="Phone No."
                                            variant="outlined"
                                            size="small"
                                            value={phoneno}
                                            onChange={(e) => setPhoneno(e.target.value)}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: 'column', width: "40%" }}>
                                        <span>Gender</span>
                                        <TextField
                                            id="standard-basic11"
                                            placeholder="Gender"
                                            size="small"
                                            value={gender}
                                            variant="outlined"
                                            onChange={(e) => setGender(e.target.value)}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: 'column', width: "40%" }}>
                                        <span>Date of Birth</span>
                                        <TextField
                                            id="standard-basic11"
                                            placeholder="Date of Birth"
                                            size="small"
                                            value={dob}
                                            variant="outlined"
                                            onChange={(e) => setDob(e.target.value)}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginTop: "20px", marginBottom: "20px" }}>
                                <h4 style={{ marginBottom: "10px" }}>About Me</h4>

                                <TextField
                                    id="standard-basic11"
                                    placeholder="Biography"
                                    value={bio}
                                    size="small"
                                    variant="outlined"
                                    multiline
                                    rows={4}
                                    onChange={(e) => setBio(e.target.value)}
                                    sx={{ width: "70%" }}
                                />
                            </div>

                            <div style={{ marginTop: "20px", marginBottom: "20px" }}>
                                <h4 style={{ marginBottom: "10px" }}>Contact Details</h4>
                                <div style={{ display: "flex", flexWrap: 'wrap', gap: "20px" }}>
                                    <div style={{ display: "flex", flexDirection: 'column', marginRight: "30px", width: "40%", }}>
                                        <span>Address</span>
                                        <TextField
                                            id="standard-basic11"
                                            placeholder="Address"
                                            value={con?.address}
                                            variant="outlined"
                                            onChange={(e) => setcon({ ...con, address: e.target.value })}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: 'column', width: "40%", marginBottom: "10px" }}>
                                        <span>City</span>
                                        <TextField
                                            value={con?.city}
                                            id="standard-basic11"
                                            placeholder="City"
                                            size="small"
                                            variant="outlined"
                                            onChange={(e) => {
                                                const f = e.target.value
                                                setcon({ ...con, city: f })
                                            }
                                            }
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: 'column', marginRight: "30px", width: "40%" }}>
                                        <span>State</span>
                                        <TextField
                                            id="standard-basic11"
                                            // label="Name"
                                            placeholder="State"
                                            variant="outlined"
                                            size="small"
                                            value={con?.state}
                                            onChange={(e) => setcon({ ...con, state: e.target.value })}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: 'column', width: "40%" }}>
                                        <span>Country</span>
                                        <TextField
                                            id="standard-basic11"
                                            placeholder="Country"
                                            size="small"
                                            value={con?.country}
                                            variant="outlined"
                                            onChange={(e) => setcon({ ...con, country: e.target.value })}
                                        // sx={{ width: "100%" }}
                                        />
                                    </div>
                                </div>

                            </div>
                            <div style={{ marginTop: "20px", marginBottom: "20px" }}>
                                <h4 style={{ marginBottom: "10px" }}>Services and Specialization</h4>
                                <div style={{ display: "flex", flexDirection: 'column', width: "40%", marginBottom: "20px" }}>
                                    <span>Service</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Service"
                                        variant="outlined"
                                        value={service}
                                        onChange={(e) => setService(e.target.value)}
                                    // sx={{ width: "100%" }}
                                    />
                                </div>
                                <div style={{ display: "flex", flexDirection: 'column', width: "40%" }}>
                                    <span>Specialization</span>
                                    <TextField
                                        id="standard-basic11"
                                        value={spec}
                                        variant="outlined"
                                        onChange={(e) => setSpec(e.target.value)}
                                    // sx={{ width: "100%" }}
                                    />
                                </div>
                            </div>

                            <div style={{ marginTop: "20px", marginBottom: "20px" }}>
                                <Container fluid>
                                    <Row>
                                        <Col sm="12">
                                            <Card>
                                                <Card.Header>
                                                    <Card.Header.Title>
                                                        <h4 className="card-title">Education</h4>
                                                    </Card.Header.Title>
                                                </Card.Header>
                                                <Card.Body>
                                                    <div id="table" className="table-editable">
                                                        <span className="table-add float-right mb-3 mr-2 d-flex align-items-center">
                                                            <AddCircleOutlineIcon style={{ color: "#09e5AB", marginRight: "10px" }} onClick={handleOpen1} /> <span className="pl-1" style={{ color: "#e91e63" }}>Add New</span>
                                                        </span>
                                                        <table className="table table-bordered table-responsive-md table-striped text-center">
                                                            <thead>
                                                                <tr>
                                                                    <th>Degree</th>
                                                                    <th>Institute</th>
                                                                    <th>Year</th>
                                                                    <th>Action</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {educ?.map((adds, props) => (
                                                                    <tr key={props} dataid={adds.id}>
                                                                        <td name="Degree">{adds.degree}</td>
                                                                        <td name="Institute" >{adds.institute}</td>
                                                                        <td name="Year" >{adds.year}</td>
                                                                        <td>
                                                                            <span className="table-remove" style={{ marginRight: 5 }}><button onClick={() => {
                                                                                setEdit(true);
                                                                                handleOpen1();
                                                                                setI(adds.id)
                                                                                educ.map((item) => {
                                                                                    if (item.id === adds.id) {
                                                                                        console.log(item)
                                                                                        setInsti(item.institute);
                                                                                        setDegree(item.degree);
                                                                                        setYear(item.year);
                                                                                        return item
                                                                                    } else {
                                                                                        return null
                                                                                    }
                                                                                })
                                                                            }} type="button"
                                                                                className="btn btn-primary btn-rounded btn-sm my-0"><EditIcon /></button></span>
                                                                            <span className="table-remove"><button onClick={() => handleEducDeleteClick(adds.id)} type="button"
                                                                                className="btn btn-primary btn-rounded btn-sm my-0"><DeleteIcon /></button></span>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>
                                </Container>
                            </div>



                            <div style={{ marginTop: "20px", marginBottom: "20px" }}>
                                <Container fluid>
                                    <Row>
                                        <Col sm="12">
                                            <Card>
                                                <Card.Header>
                                                    <Card.Header.Title>
                                                        <h4 className="card-title">Experience</h4>
                                                    </Card.Header.Title>
                                                </Card.Header>
                                                <Card.Body>
                                                    <div id="table" className="table-editable">
                                                        <span className="table-add float-right mb-3 mr-2 d-flex align-items-center">
                                                            <AddCircleOutlineIcon style={{ color: "#09e5AB", marginRight: "10px" }} onClick={handleOpen} /> <span className="pl-1" style={{ color: "#e91e63" }}>Add New</span>
                                                        </span>
                                                        <table className="table table-bordered table-responsive-md table-striped text-center">
                                                            <thead>
                                                                <tr>
                                                                    <th>Hospital Name</th>
                                                                    <th>From</th>
                                                                    <th>To</th>
                                                                    <th>Action</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {exp?.map((adds, props) => (
                                                                    <tr key={props}>
                                                                        <td name="Hospital Name">{adds.hospital}</td>
                                                                        <td name="From">{adds.from}</td>
                                                                        <td name="To">{adds.to}</td>
                                                                        <td>
                                                                            <span className="table-remove" style={{ marginRight: 5 }}><button onClick={() => {
                                                                                setEdit(true);
                                                                                handleOpen();
                                                                                setI(adds.id)
                                                                                exp?.map((item) => {
                                                                                    if (item.id === adds.id) {
                                                                                        console.log(item)
                                                                                        setHosName(item.hospital);
                                                                                        setFrom(item.from);
                                                                                        setTo(item.to);
                                                                                        return item
                                                                                    } else {
                                                                                        return null
                                                                                    }
                                                                                })
                                                                            }} type="button"
                                                                                className="btn btn-primary btn-rounded btn-sm my-0"><EditIcon /></button></span>
                                                                            <span className="table-remove"><button onClick={() => handleExpDeleteClick(adds.id)} type="button"
                                                                                className="btn btn-primary btn-rounded btn-sm my-0"><DeleteIcon /></button></span>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>
                                </Container>
                            </div>

                            <div style={{ marginTop: "20px", marginBottom: "20px" }}>
                                <Container fluid>
                                    <Row>
                                        <Col sm="12">
                                            <Card>
                                                <Card.Header>
                                                    <Card.Header.Title>
                                                        <h4 className="card-title">Award</h4>
                                                    </Card.Header.Title>
                                                </Card.Header>
                                                <Card.Body>
                                                    <div id="table" className="table-editable">
                                                        <span className="table-add float-right mb-3 mr-2 d-flex align-items-center">
                                                            <AddCircleOutlineIcon style={{ color: "#09e5AB", marginRight: "10px" }} onClick={handleOpen2} /> <span className="pl-1" style={{ color: "#e91e63" }}>Add New</span>
                                                        </span>
                                                        <table className="table table-bordered table-responsive-md table-striped text-center">
                                                            <thead>
                                                                <tr>
                                                                    <th>Award Name</th>
                                                                    <th>Year</th>
                                                                    <th>Description</th>
                                                                    <th>Action</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {awd?.map((adds, props) => (
                                                                    <tr key={props}>
                                                                        <td name="Award Name">{adds.awardname}</td>
                                                                        <td name="Year">{adds.awardyear}</td>
                                                                        <td name="DEsc">{adds.awarddesc}</td>
                                                                        <td>
                                                                            <span className="table-remove" style={{ marginRight: 5 }}><button onClick={() => {
                                                                                setEdit(true);
                                                                                handleOpen();
                                                                                setI(adds.id)
                                                                                awd.map((item) => {
                                                                                    if (item.id === adds.id) {
                                                                                        console.log(item)
                                                                                        setAwardname(item.awardname);
                                                                                        setAwardyear(item.awardyear);
                                                                                        setAwarddesc(item.awarddesc);
                                                                                        return item
                                                                                    } else {
                                                                                        return null
                                                                                    }
                                                                                })
                                                                            }} type="button"
                                                                                className="btn btn-primary btn-rounded btn-sm my-0"><EditIcon /></button></span>
                                                                            <span className="table-remove"><button onClick={() => handleAwdDeleteClick(adds.id)} type="button"
                                                                                className="btn btn-primary btn-rounded btn-sm my-0"><DeleteIcon /></button></span>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>
                                </Container>
                            </div>



                            <div style={{ marginTop: "20px", marginBottom: "20px" }}>

                            </div>
                            <Button variant="contained" style={{ backgroundColor: "#09e5AB", color: 'white', width: "200px", textAlign: "center" }} onClick={() => submitHandler()}>Save</Button>
                        </div>
                        <Modal size={"md"} backdrop={true} keyboard={false} open={open} onClose={() => setOpen(false)}>
                            <Modal.Header>
                                <Modal.Title style={{ color: "#e91e63", fontWeight: 600, fontSize: 24 }}>Experience</Modal.Title>
                            </Modal.Header>

                            <Modal.Body>
                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>Hospital Name</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Hospital Name"
                                        variant="outlined"
                                        value={hosName}
                                        onChange={(e) => setHosName(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />

                                </div>
                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>From</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="From"
                                        variant="outlined"
                                        value={from}
                                        onChange={(e) => setFrom(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />
                                </div>

                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>To</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="To"
                                        variant="outlined"
                                        value={to}
                                        onChange={(e) => setTo(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />
                                </div>
                            </Modal.Body>
                            <Modal.Footer>
                                {!edit && <Button appearance="primary" onClick={(event) => handleExpAddFormSubmit(event)}>
                                    Add
                                </Button>}
                                {edit && <Button onClick={(event) => handleExpChanges(event)} appearance="primary">
                                    Edit
                                </Button>}
                                <Button onClick={() => {
                                    handleClose()
                                    setEdit(false);
                                }} appearance="subtle">
                                    Cancel
                                </Button>
                            </Modal.Footer>
                        </Modal>

                        <Modal size={"md"} backdrop={true} keyboard={false} open={open1} onClose={handleClose1}>
                            <Modal.Header>
                                <Modal.Title style={{ color: "#e91e63", fontWeight: 600, fontSize: 24 }}>Education</Modal.Title>
                            </Modal.Header>

                            <Modal.Body>
                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>Degree</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Degree"
                                        variant="outlined"
                                        value={degree}
                                        onChange={(e) => setDegree(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />

                                </div>
                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>Institute</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Institute"
                                        variant="outlined"
                                        value={insti}
                                        onChange={(e) => setInsti(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />
                                </div>

                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>Year</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Year"
                                        variant="outlined"
                                        value={year}
                                        onChange={(e) => setYear(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />
                                </div>
                            </Modal.Body>
                            <Modal.Footer>
                                {!edit && <Button appearance="primary" onClick={(event) => handleEducAddFormSubmit(event)}>
                                    Add
                                </Button>}
                                {edit && <Button onClick={(event) => handleEducChanges(event)} appearance="primary">
                                    Edit
                                </Button>}
                                <Button onClick={() => {
                                    handleClose1();
                                    setDegree("");
                                    setInsti("");
                                    setYear("");
                                    setI("");
                                    setEdit(false);
                                }} appearance="subtle">
                                    Cancel
                                </Button>
                            </Modal.Footer>
                        </Modal>

                        <Modal size={"md"} backdrop={true} keyboard={false} open={open2} onClose={handleClose2}>
                            <Modal.Header>
                                <Modal.Title style={{ color: "#e91e63", fontWeight: 600, fontSize: 24 }}>Award</Modal.Title>
                            </Modal.Header>

                            <Modal.Body>
                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>Award Name</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Awards"
                                        variant="outlined"
                                        value={awardname}
                                        onChange={(e) => setAwardname(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />
                                </div>
                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>Year</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Year"
                                        variant="outlined"
                                        value={awardyear}
                                        onChange={(e) => setAwardyear(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />
                                </div>

                                <div style={{ display: "flex", flexDirection: 'column', marginBottom: "10px" }}>
                                    <span style={{ color: "#e91e63", marginBottom: 8, fontWeight: 600, fontSize: 22 }}>Description</span>
                                    <TextField
                                        id="standard-basic11"
                                        placeholder="Description"
                                        value={awarddesc}
                                        variant="outlined"
                                        onChange={(e) => setAwarddesc(e.target.value)}
                                        sx={{ marginRight: "30px" }}
                                    />
                                </div>
                            </Modal.Body>
                            <Modal.Footer>
                                {!edit && <Button appearance="primary" onClick={(event) => handleAwdAddFormSubmit(event)}>
                                    Add
                                </Button>}
                                {edit && <Button onClick={(event) => handleAwdChanges(event)} appearance="primary">
                                    Edit
                                </Button>}
                                <Button onClick={() => {
                                    handleClose2();
                                    setAwarddesc("");
                                    setAwardyear("");
                                    setAwardname("");
                                    setI("");
                                    setEdit(false);
                                }} appearance="subtle">
                                    Cancel
                                </Button>
                            </Modal.Footer>
                        </Modal>
                    </div>
                </div>
            </div>
        </>
    )
}

export default (D5)