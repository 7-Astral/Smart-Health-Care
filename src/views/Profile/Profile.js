import { Button, Modal, Tab, Tabs } from "@mui/material";
import React, { useEffect, useState } from "react";
import DList from "../../components/DList/DList";
import "./Profile.scss";
import Box from "@mui/material/Box";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import CallEndIcon from "@mui/icons-material/CallEnd";
import TabPanel from "../../components/TabPanel/TabPanel";
import TimeTable from "../../components/DocProfile/TimeTable/TimeTable";
import Review from "../../components/DocProfile/Review/Review";
import Overview from "../../components/DocProfile/Overview/Overview";
import Location from "../../components/DocProfile/Location/Location";
import { useLocation } from 'react-router-dom'

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`, 
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

function Profile() {
  const location = useLocation()
  const { doctor } = location.state
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [value, setValue] = React.useState(0);

  useEffect(()=>{
    console.log(doctor)
  },[])
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const Boxstyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    backgroundColor: "#fff",
    border: "1px solid #f0f0f0",
    borderRadius: "0.5rem",
    boxShadow: 24,
    p: 4,
  };
  return (
    <div className="profileWrapper">
      <div className="container">
       <DList address={doctor.contact} service={doctor.service}  name={doctor.name} file={doctor.file} doctor={doctor} option={true} handleOpen={handleOpen} />
        <div className="">
          <div className="main-info">
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="scrollable auto tabs example"
                variant="scrollable"
                allowScrollButtonsMobile
              >
                <Tab label="Overview" {...a11yProps(0)} />
                <Tab label="Location" {...a11yProps(1)} />
                <Tab label="Reviews" {...a11yProps(2)} />
                <Tab label="Business Hours" {...a11yProps(3)} />
              </Tabs>
            </Box>
            <TabPanel value={value} index={0}>
              <Overview  overview={doctor} />
            </TabPanel>
            <TabPanel value={value} index={1}>
              <Location />
            </TabPanel>
            <TabPanel value={value} index={2}>
              <Review  doctor={doctor}/>
            </TabPanel>
            <TabPanel value={value} index={3}>
              <TimeTable />
            </TabPanel>
          </div>
        </div>
      </div>
      <div className="modal">
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box style={Boxstyle} className="ws">
            <div className="caller">
              <div className="caller-img">
                <img
                  className="i2"
                  src="https://doccure.dreamguystech.com/react/template/210634dca875b5880520c51b4577e6aa.jpg"
                  alt=""
                />
              </div>
              <div className="caller-info">
                <h4>Dr. Ruby Perrin</h4>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "20px" }}
                >
                  <span>Connecting</span>
                  <div class="dot-pulse"></div>
                </div>
                <div style={{ marginTop: "10px" }}>
                  <span className="span1">
                    <CallEndIcon />
                  </span>
                  <span>
                    <CallRoundedIcon />
                  </span>
                </div>
              </div>
            </div>
          </Box>
        </Modal>
      </div>
    </div>
  );
}

export default Profile;
