import React from "react";
import "./TimeTable.scss";
function TimeTable() {
  return (
    <div className="TimeTableWrapper">
      <div className="row">
        <div className="col-md-3 col-lg-4 col-xl-4" />
        <div
          className="col-md-6 col-lg-4 col-xl-4"
          style={{
            border: " 1px solid #f0f0f0",
            backgroundColor: "#fcfcfc",
            padding: "20px",
          }}
        >
          <div className="WeekList">
            <span>Monday</span>
            <span className="time-item">07:00 AM - 09:00 PM</span>
          </div>
          <div className="WeekList">
            <span>Tuesday</span>
            <span className="time-item">07:00 AM - 09:00 PM</span>
          </div>
          <div className="WeekList">
            <span>Wednesday</span>
            <span className="time-item">07:00 AM - 09:00 PM</span>
          </div>
          <div className="WeekList">
            <span>Thursday</span>
            <span className="time-item">07:00 AM - 09:00 PM</span>
          </div>
          <div className="WeekList">
            <span>Friday</span>
            <span className="time-item">07:00 AM - 09:00 PM</span>
          </div>
          <div className="WeekList">
            <span>Saturday</span>
            <span className="time-item">07:00 AM - 09:00 PM</span>
          </div>
          <div className="WeekList">
            <span>Sunday</span>
            <span className="time-item">07:00 AM - 09:00 PM</span>
          </div>
        </div>
        <div className="col-md-3 col-lg-4  col-xl-4" />
      </div>
    </div>
  );
}

export default TimeTable;
