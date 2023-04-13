import React, { useEffect, useState } from "react";
import "./Booking.scss";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs, { Dayjs } from "dayjs";
import { Link, useNavigate } from "react-router-dom";
import { Button, Checkbox } from "@mui/material";
import { StaticDatePicker } from "@mui/x-date-pickers";
import APILU from "../../assets/Image/6274.jpg"
import axios from "axios";
import { useLocation } from 'react-router-dom'
import t2 from "../../assets/Image/t1.PNG"
import { NotificationManager } from "react-notifications";
import Confetti from 'react-confetti'
import { useSelector } from "react-redux";

function Booking() {
  const select = useSelector(state => state.auth.user)
  const location = useLocation()
  const { doctor } = location.state
  const navigate = useNavigate();
  const [value, setValue] = useState();
  const [checked, setChecked] = useState(true);
  const [slot, setSlot] = useState([]);
  const [selectedSlot, setselectedSlot] = useState([]);
  useEffect(() => {
    // console.log()
    // setSlot([...slot, {
    //   slot: "09:00 AM - 10:00 AM"
    // }])
    try {
      getSlotList();
    } catch (err) {
      console.log(err)
    }
  }, [value]);

  const slotSelect = (id) => {
    const selectedslote = slot.filter(e => e._id === id)
    console.log(selectedslote)
    setselectedSlot(
      selectedslote)
  }

  const handleChange = (event) => {
    setChecked(event.target.checked);

  };
  const proceedHandler = () => {
    if (!checked) {
      NotificationManager.error("", "Please Agree Our Policy", 3000)
    } else {
      if (selectedSlot.length > 0) {
        bookSlot()
      } else {
        NotificationManager.error("", "Please Select Your Slot", 3000);
      }
    }
  }
  const getSlotList = async () => {
    const res = await axios.post('http://localhost:6004/appoinment/date', {
      doctorId: doctor._id,
      date: value.$d.toISOString()
    });
    const availableSlot = res.data.available.map((e, index) => { return { slot: e.startTime + " - " + e.endTime, _id: e._id } })
    console.log(availableSlot)
    if (res) {
      setSlot(availableSlot)
    }
  }
  const bookSlot = async () => {
    const slot1 = slot.filter(e => e._id == selectedSlot[0]._id);
    console.log(slot1, "D")
    const res = await axios.post('http://localhost:6004/appoinment/newSlote', {
      doctorId: doctor._id,
      date: value.$d.toISOString(),
      startTime: selectedSlot[0].slot.split("-")[0].replace(' ', ''),
      endTime: selectedSlot[0].slot.split("-")[1].replace(' ', ''),
      userId: select._id
    });
    console.log(res)
    if (res.data.message) {
      navigate("/success", { state: { success: false } });
      NotificationManager.error("", "Appoinment is Not Booked", 3000);
    } else {
      const data = res.data.data
      NotificationManager.success("", "Successfully Appoinment is Booked", 3000);
      navigate("/success", { state: { success: true, appoinment: data, doctor: doctor.name } });
    }
  }

  return (
    <div className="booking" style={{ zIndex: 9, position: "relative" }}>
      <div className="container" style={{ paddingBottom: 20 }}>
        <div className="row" style={{ backgroundColor: "#fff", padding: 10, paddingTop: 30 }}>
          <div className="col-12">
            <div className="card">
              <div className="card-container">
                <img
                  src={doctor.file}
                  alt=""
                />
                <div className="card-detail">
                  <h4>{doctor.name}</h4>
                  <h5>Dentist</h5>
                  <div className="rating">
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
                    <span style={{ fontSize: "14px", fontWeight: "500" }}>
                      (27)
                    </span>
                  </div>
                  <div className="clinic-info">
                    <p>
                      <LocationOnIcon color={"#757575"} />
                      {doctor.contact.city + "," + doctor.contact.country}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: 'space-evenly', padding: 10 }} className="cs">

            <div>
              <h5 style={{ marginLeft: 20, color: '#03ACF2' }}>Select Date:</h5>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <StaticDatePicker
                  displayStaticWrapperAs="desktop"
                  openTo="day"
                  renderInput={(props) => <TextField {...props} />}
                  label="DateTime"
                  value={value}
                  disablePast
                  onChange={(newValue) => {
                    setValue(newValue);
                    setselectedSlot([]);
                  }}
                />
              </LocalizationProvider>
            </div>
            <div>
              <img src={APILU} alt="" height="310" width="310" />
            </div>
            <div>
              <h5 style={{ color: '#00579b' }}>Selected Slot:</h5>
              {
                selectedSlot.length > 0 ? (<div className="slot1">
                  <p>{selectedSlot[0].slot}</p>
                </div>) : (<div className="slot1">
                  <p>--</p>
                </div>)
              }
              <h5 style={{ color: '#03ACF2' }}>All Slot:</h5>
              <div className="slotList">

                {
                  slot.length == 0 ? <div style={{ display: "flex", flexDirection: 'column', alignItems: 'center' }}><p style={{ color: '#003087', padding: 4, textAlign: 'center', marginTop: 25 }}> Sorry,Doctor is Not Available on this Day</p><img style={{ width: 200 }} src={t2} alt="" /></div> :
                    slot.map((e, index) => (<div key={index} id={e._id} className="slot" onClick={() => slotSelect(e._id)}>
                      <p>{e.slot}</p>
                    </div>))
                }
              </div>
            </div>

          </div>
          <div style={{ display: "flex", alignItems: 'center', marginTop: "20px" }}>
            <Checkbox
              checked={checked}
              onChange={handleChange}
              inputProps={{ 'aria-label': 'controlled' }}
            />
            <p style={{ marginLeft: "6px", marginBottom: 0 }}>By Clicking Proceed To Pay,you agree to our <span style={{ color: "red" }}>Terms and Conditions</span> and  <span style={{ color: "red" }}>Privacy</span> Statement.</p>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              padding: "20px",
            }}
          >
            <Button
              className="btn2"
              variant="contained"
              disableElevation
              style={{ minWidth: "220px", height: "45px", backgroundColor: "#4CAF50", borderRadius: 5, fontWeight: 500, fontSize: 20, marginRight: 50 }}
              onClick={() => {
                proceedHandler()
              }}
            >

              Proceed to Pay
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Booking;
