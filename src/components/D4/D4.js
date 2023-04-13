import React, { useEffect, useState } from 'react'
import { Modal, ButtonToolbar, Button, RadioGroup, Radio, Placeholder } from 'rsuite';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { FormControlLabel } from '@mui/material';
import { AutoComplete } from 'rsuite';
import { Divider } from '@mui/material';
import Sidebar from "../../components/Sidebar/Sidebar"
import './D4.scss';
import { Link } from 'react-router-dom';
import ED from './ED.js'
import { useSelector } from 'react-redux';
import axios from 'axios';
function D4() {
	const [open, setOpen] = React.useState(false);
	const [backdrop, setBackdrop] = React.useState('static');
	const [schedule, setSchedule] = useState([]);
	const [file, setFile] = useState();
	const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);
	const data = [
		'01:00',
		'02:00',
		'03:00',
		'04:00',
		'05:00',
		'06:00',
		'07:00',
		'08:00',
		'09:00'
	];
	const select = useSelector(state => state.auth)
	const [start, setStart] = useState("");
	const [end, setEnd] = useState("");

	const getSchduleList = async () => {
		const doc = JSON.parse(localStorage.getItem('doctor'))
		await axios.get(`http://localhost:6004/doctor/getDoctor/${doc._id}`, { headers: { "Authorization": `Bearer ${doc.token}` } }).then((res) => { setFile(res.data.data.file);
	console.log(res)
	});
		const res = await axios.get(`http://localhost:6004/slot/getAllSlots/${doc._id}`);
		if (res) {
			setSchedule(res.data.data);
			console.log(res.data.data)
		}
	}
	useEffect(() => {
		try {
			getSchduleList();
		} catch (err) {
			console.log(err)
		}
	}, [])
	return (
		<>
			<div style={{ marginTop: "90px" }}>
				<div className="breadcrumb-bar">
					<div className="container-fluid">
						<div className="row align-items-center">
							<div className="col-md-12 col-12">
								<nav aria-label="breadcrumb" className="page-breadcrumb">
									<ol className="breadcrumb">
										<li className="breadcrumb-item"><Link to="/home">Home</Link></li>
										<li className="breadcrumb-item active" aria-current="page">Schedule Timings</li>
									</ol>
								</nav>
								<h2 className="breadcrumb-title">Schedule Timings</h2>
							</div>
						</div>
					</div>
				</div>
				<div className="conatiner-fluid">
					<div className='row'>
						<div className="col-md-6 col-lg-3 col-xl-3">
							<Sidebar name={select.doctor.name}file={file}/>
						</div>
						<div className="col-md-6 col-lg-9 col-xl-9" style={{ padding: "40px 10px 2px 8px" }}>
							<div className="container-fluid">
								<div className="row">
									<div className="col-sm-12">
										<div className="card">
											<div className="card-body">
												<h4 className="card-title">Schedule Timings</h4>
												<div className="profile-box">
													<div className="row">
														<div className="col-md-12">
															<div className="card schedule-widget mb-0">
																{/* <!-- Schedule Header --> */}
																<div className="schedule-header">

																	{/* <!-- Schedule Nav --> */}
																	<div className="schedule-nav">
																		<ul className="nav nav-tabs nav-justified">
																			<li className="nav-item">
																				<a className="nav-link" data-bs-toggle="tab" href="#slot_sunday">Sunday</a>
																			</li>
																			<li className="nav-item">
																				<a className="nav-link active" data-bs-toggle="tab" href="#slot_monday">Monday</a>
																			</li>
																			<li className="nav-item">
																				<a className="nav-link" data-bs-toggle="tab" href="#slot_tuesday">Tuesday</a>
																			</li>
																			<li className="nav-item">
																				<a className="nav-link" data-bs-toggle="tab" href="#slot_wednesday">Wednesday</a>
																			</li>
																			<li className="nav-item">
																				<a className="nav-link" data-bs-toggle="tab" href="#slot_thursday">Thursday</a>
																			</li>
																			<li className="nav-item">
																				<a className="nav-link" data-bs-toggle="tab" href="#slot_friday">Friday</a>
																			</li>
																			<li className="nav-item">
																				<a className="nav-link" data-bs-toggle="tab" href="#slot_saturday">Saturday</a>
																			</li>
																		</ul>
																	</div>
																</div>

																<div className="tab-content schedule-cont">


																	<div id="slot_sunday" className="tab-pane fade">
																		<h4 className="card-title d-flex justify-content-between">
																			<span>Time Slots</span>
																			<ButtonToolbar>
																				<Button onClick={handleOpen} style={{ backgroundColor: 'white', color: "#003087", display: 'flex', alignItems: 'center', gap: '10px' }}><AddCircleOutlineIcon /> Add Slot</Button>
																			</ButtonToolbar>
																		</h4>

																		{
																			schedule[1] !== null && schedule[1] !== undefined ? schedule[0]?.slote.map((e) =>
																				<div className="doc-times">
																					<div className="doc-slot-list">
																						{e.startTime + "-" + e.endTime}
																						<a href="#" className="delete_schedule">
																							<i className="fa fa-times"></i>
																						</a>
																					</div>
																				</div>) : <p className="text-muted mb-0">Not Available</p>
																		}
																	</div>

																	<div id="slot_monday" className="tab-pane fade show active">
																		<h4 className="card-title d-flex justify-content-between">
																			<span>Time Slots</span>
																			<ButtonToolbar>
																				<Button onClick={handleOpen} style={{ backgroundColor: 'white', color: "#003087", display: 'flex', alignItems: 'center', gap: '10px' }}><AddCircleOutlineIcon /> Add Slot</Button>
																			</ButtonToolbar>
																		</h4>
																		{
																			schedule[1] !== null && schedule[1] !== undefined ? schedule[1]?.slote.map((e) =>
																				<div className="doc-times" key={e._id}>
																					<div className="doc-slot-list">
																						{e.startTime + "-" + e.endTime}
																						<a href="#" className="delete_schedule">
																							<i className="fa fa-times"></i>
																						</a>
																					</div>
																				</div>) : <p className="text-muted mb-0">Not Available</p>
																		}
																	</div>

																	<div id="slot_tuesday" className="tab-pane fade">
																		<h4 className="card-title d-flex justify-content-between">
																			<span>Time Slots</span>
																			<ButtonToolbar>
																				<Button onClick={handleOpen} style={{ backgroundColor: 'white', color: "#003087", display: 'flex', alignItems: 'center', gap: '10px' }}><AddCircleOutlineIcon /> Add Slot</Button>
																			</ButtonToolbar>
																		</h4>
																		{
																			schedule[2] !== null && schedule[2] !== undefined ? schedule[2]?.slote.map((e) =>
																				<div className="doc-times" key={e._id}>
																					<div className="doc-slot-list">
																						{e.startTime + "-" + e.endTime}
																						<a href="#" className="delete_schedule">
																							<i className="fa fa-times"></i>
																						</a>
																					</div>
																				</div>) : <p className="text-muted mb-0">Not Available</p>
																		}
																	</div>

																	<div id="slot_wednesday" className="tab-pane fade">
																		<h4 className="card-title d-flex justify-content-between">
																			<span>Time Slots</span>
																			<ButtonToolbar>
																				<Button onClick={handleOpen} style={{ backgroundColor: 'white', color: "#003087", display: 'flex', alignItems: 'center', gap: '10px' }}><AddCircleOutlineIcon /> Add Slot</Button>
																			</ButtonToolbar>
																		</h4>
																		{
																			schedule[3] !== null && schedule[3] !== undefined ? schedule[3]?.slote.map((e) =>
																				<div className="doc-times" key={e._id}>
																					<div className="doc-slot-list">
																						{e.startTime + "-" + e.endTime}
																						<a href="#" className="delete_schedule">
																							<i className="fa fa-times"></i>
																						</a>
																					</div>
																				</div>) : <p className="text-muted mb-0">Not Available</p>
																		}
																	</div>

																	<div id="slot_thursday" className="tab-pane fade">
																		<h4 className="card-title d-flex justify-content-between">
																			<span>Time Slots</span>
																			<ButtonToolbar>
																				<Button onClick={handleOpen} style={{ backgroundColor: 'white', color: "#003087", display: 'flex', alignItems: 'center', gap: '10px' }}><AddCircleOutlineIcon /> Add Slot</Button>
																			</ButtonToolbar>
																		</h4>
																		{
																			schedule[4] !== null && schedule[4] !== undefined ? schedule[4]?.slote.map((e) =>
																				<div className="doc-times" key={e._id}>
																					<div className="doc-slot-list">
																						{e.startTime + "-" + e.endTime}
																						<a href="#" className="delete_schedule">
																							<i className="fa fa-times"></i>
																						</a>
																					</div>
																				</div>) : <p className="text-muted mb-0">Not Available</p>
																		}
																	</div>

																	<div id="slot_friday" className="tab-pane fade">
																		<h4 className="card-title d-flex justify-content-between">
																			<span>Time Slots</span>
																			<ButtonToolbar>
																				<Button onClick={handleOpen} style={{ backgroundColor: 'white', color: "#003087", display: 'flex', alignItems: 'center', gap: '10px' }}><AddCircleOutlineIcon /> Add Slot</Button>
																			</ButtonToolbar>
																		</h4>
																		{
																			schedule[5] !== null && schedule[5] !== undefined ? schedule[5]?.slote.map((e) =>
																				<div className="doc-times" key={e._id}>
																					<div className="doc-slot-list">
																						{e.startTime + "-" + e.endTime}
																						<a href="#" className="delete_schedule">
																							<i className="fa fa-times"></i>
																						</a>
																					</div>
																				</div>) : <p className="text-muted mb-0">Not Available</p>
																		}
																	</div>

																	<div id="slot_saturday" className="tab-pane fade">
																		<h4 className="card-title d-flex justify-content-between">
																			<span>Time Slots</span>
																			<ButtonToolbar>
																				<Button onClick={handleOpen} style={{ backgroundColor: 'white', color: "#003087", display: 'flex', alignItems: 'center', gap: '10px' }}><AddCircleOutlineIcon /> Add Slot</Button>
																			</ButtonToolbar>
																		</h4>
																		{
																			schedule[6] !== null && schedule[6] !== undefined ? schedule[6]?.slote.map((e) =>
																				<div className="doc-times" key={e._id}>
																					<div className="doc-slot-list">
																						{e.startTime + "-" + e.endTime}
																						<a href="#" className="delete_schedule">
																							<i className="fa fa-times"></i>
																						</a>
																					</div>
																				</div>) : <p className="text-muted mb-0">Not Available</p>
																		}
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
						</div>
					</div>

				</div>
			</div>
			<Modal overflow={true} backdrop={backdrop} keyboard={false} open={open} onClose={handleClose} size={"md"} >
				<Modal.Header>
					<Modal.Title>Add Time Slot</Modal.Title>
				</Modal.Header>

				<Modal.Body style={{ paddingBottom: 0 }}>
					<Divider color='rgba(0, 0, 0, 0.54)' />
					<div style={{ marginTop: "30px", height: "150px" }} className="modeldiv">
						<FormControlLabel
							control={
								<AutoComplete data={data} style={{ width: 224 }} onChange={(e) => setStart(e)} />
							}
							labelPlacement='top'
							label="Start Time"
							sx={{ color: '#e91e63' }}
						/>
						<FormControlLabel
							control={
								<AutoComplete data={data} style={{ width: 224 }} onChange={(e) => setEnd(e)} />
							}
							label="End Time"
							labelPlacement='top'
							sx={{ color: '#e91e63' }}
						/>
						<div style={{ display: 'flex', alignItems: 'center', margin: '20px 0px 10px 20px' }}>
							<span>Your Slot:</span>
							<div className="slot">
								<p>{start + "-" + end}</p>
							</div>
						</div>
					</div>
				</Modal.Body>
				<Modal.Footer style={{ display: "flex", justifyContent: 'center' }}>
					<Button onClick={handleClose} appearance="primary" style={{ backgroundColor: "#4CAF50", width: "150px", display: 'flex', justifyContent: 'center' }}>
						Save
					</Button>
				</Modal.Footer>
			</Modal>

		</>
	)
}

export default D4