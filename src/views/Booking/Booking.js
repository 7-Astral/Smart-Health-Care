import React, { useEffect, useState } from "react";
import "./Booking.scss";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs, { Dayjs } from "dayjs";
import { Link } from "react-router-dom";
import { Button, Checkbox } from "@mui/material";
import { StaticDatePicker } from "@mui/x-date-pickers";
import APILU from "../../assets/Image/6274.jpg"

function Booking() {
  const [value, setValue] = useState();
  const [checked, setChecked] = useState(true);
  const [slot, setSlot] = useState([{
    id: "1",
    slot: "09:00 AM - 10:00 AM"
  },
  {
    id: "2",
    slot: "09:00 AM - 10:00 AM"
  }
  ]);
  const [selectedSlot, setselectedSlot] = useState();
  useEffect(() => {
    setSlot([...slot, {
      slot: "09:00 AM - 10:00 AM"
    }])
  }, [value]);

  const slotSelect = (id) => {
    setselectedSlot(
      {
        id,
        slot: '09:00 AM'
      }
    )
  }

  const handleChange = (event) => {
    setChecked(event.target.checked);
  };
  return (
    <div className="booking" style={{ zIndex: 9, position: "relative" }}>
      <div className="container" style={{ paddingBottom: 20 }}>
        <div className="row" style={{ backgroundColor: "#fff", padding: 10, paddingTop: 30 }}>
          <div className="col-12">
            <div className="card">
              <div className="card-container">
                <img
                  src="https://doccure.dreamguystech.com/react/template/bc4e8d916b11472fc8050d8ff94e9a9a.jpg"
                  alt=""
                />
                <div className="card-detail">
                  <h4>Dentist</h4>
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
                      New York, USA
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: 'space-evenly', padding: 10 }}>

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
                selectedSlot ? (<div className="slot1">
                  <p>{selectedSlot.slot}</p>
                </div>) : (<div className="slot1">
                  <p>--</p>
                </div>)
              }
              <h5 style={{ color: '#03ACF2' }}>All Slot:</h5>
              <div className="slotList">
                {
                  slot.map((e, index) => (<div key={index} id={e.id} className="slot" onClick={() => slotSelect(e.id)}>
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
            >
              <Link to="/checkout" style={{ textDecoration: "none", color: "#fff" }}>
                Proceed to Pay
              </Link>
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Booking;
