import React, { useEffect } from "react";
import "./Schedule.scss";
import PropTypes from "prop-types";
import moment from "moment";
import { Calendar, momentLocalizer, DateLocalizer } from "react-big-calendar";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import dayjs from "dayjs";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";

const localizer = momentLocalizer(moment);

function Schedule() {
  const DnDCalendar = withDragAndDrop(Calendar);
  const [d, setD] = React.useState();
  const [value, setValue] = React.useState(dayjs());
  console.log("Date", new Date(), "value", value.$d);
  const [events, setEvents] = React.useState([
    {
      start: moment().toDate(),
      end: moment().add(1, "hour").toDate(),
      title: "Some title",
    },
  ]);
  // setCalendarView(newCalView);
  // // wrap `thisDate` in a new moment, as moment is mutable
  // const start = moment(thisDate).startOf(currentView);
  // const end = moment(thisDate).endOf(currentView);
  // if(currentView == 'month') {
  //   start = start.startOf('week');
  //   end = end.endOf('week');
  // }
  // setdisplayedDateRange({
  //   start: start.toDate().toString(), 
  //   end: end.toDate().toString()
  // });
  
  useEffect(() => {
    console.log("Changer")
    setD(value.$d);
  }, [value]);
  return (
    <div className="scheduleContainer">
      <div className="container-fluid">
        <div className="row">
          <div className=" col-md-5 col-lg-4 col-xl-3">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <StaticDatePicker
                displayStaticWrapperAs="desktop"
                openTo="day"
                value={value}
                onChange={(newValue) => {
                  setValue(newValue);
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </LocalizationProvider>
          </div>
          <div className="col-md-7 col-lg-8 col-xl-9">
            <div style={{ padding: 20, height: "650px" }}>
              <Calendar
                localizer={localizer}
                defaultDate={d}
                defaultView="week"
                events={events}
                
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Schedule;
