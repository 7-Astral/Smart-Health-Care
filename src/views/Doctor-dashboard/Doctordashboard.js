import React, { useEffect, useState } from 'react'
import './Doctor-dashboard.scss';
import { Link } from 'react-router-dom';
import ProgressBar from "react-customizable-progressbar";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocalHotelIcon from '@mui/icons-material/LocalHotel';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import { Table } from 'rsuite';
import Sidebar from "../../components/Sidebar/Sidebar"
import { Form, Table as Table1, Pagination, OverlayTrigger, Tooltip, Card, Overlay } from 'react-bootstrap';
import moment from 'moment';

const { Column, HeaderCell, Cell } = Table;

function Doctordashboard() {

  const data1 = [{ id: 2, name: "Prince", gender: 'male', Date: new Date(), purpose: "General" }, { id: 3, name: "Prince3", gender: 'male', Date: new Date(), purpose: "General" }, { id: 1, name: "Prince2", gender: 'female', Date: new Date(), purpose: "General" },{ id: 3, name: "Prince3", gender: 'male', Date: new Date(), purpose: "General" },{ id: 3, name: "Prince3", gender: 'male', Date: new Date(), purpose: "General" }, { id: 3, name: "Prince3", gender: 'male', Date: new Date(), purpose: "General" },  ]

  const [sortColumn, setSortColumn] = React.useState();
  const [sortType, setSortType] = React.useState();
  const [loading, setLoading] = React.useState(false);

  const getData = () => {
    if (sortColumn && sortType) {
      return data1.sort((a, b) => {
        let x = a[sortColumn];
        let y = b[sortColumn];
        if (typeof x === 'string') {
          x = x.charCodeAt();
        }
        if (typeof y === 'string') {
          y = y.charCodeAt();
        }
        if (sortType === 'asc') {
          return x - y;
        } else {
          return y - x;
        }
      });
    }
    return data1;
  };

  const handleSortColumn = (sortColumn, sortType) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };
  return (
    <>
      <div className='docdashContainer'>
        <div className="breadcrumb-bar">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-md-12 col-12">
                <nav aria-label="breadcrumb" className="page-breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                      <Link to="/">Home</Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      Dashboard
                    </li>
                  </ol>
                </nav>
                <h2 className="breadcrumb-title">Dashboard</h2>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-5 col-lg-3 col-xl-2.5">
              <Sidebar />
            </div>
            <div className="col-md-7 col-lg-9 col-xl-9.5" style={{ padding: "40px 10px 2px 8px" }}>
              <div className="card dash-card">
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-12 col-lg-4">
                      <div className="dash-widget dct-border-rht">
                        <ProgressBar
                          width={10}
                          radius={100}
                          progress={50}
                          rotate={-210}
                          strokeWidth={16}
                          strokeColor="#da3f81"
                          strokeLinecap="square"
                          trackStrokeWidth={8}
                          trackStrokeColor="#e6e6e6"
                          trackStrokeLinecap="square"
                          pointerRadius={0}
                          initialAnimation={true}
                          transition="1.5s ease 0.5s"
                          trackTransition="0s ease"
                        >
                          <div className="indicator-volume">
                            <VaccinesIcon style={{ height: 28, width: 28 }} />
                          </div>
                        </ProgressBar>
                        <div className="dash-widget-info">
                          <h6>Total Patient</h6>
                          <h3>1500</h3>
                          <p className="text-muted">Till Today</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12 col-lg-4">
                      <div className="dash-widget dct-border-rht">
                        <ProgressBar
                          width={20}
                          radius={100}
                          progress={60}
                          rotate={-210}
                          strokeWidth={16}
                          strokeColor="#68dda9"
                          strokeLinecap="square"
                          trackStrokeWidth={8}
                          trackStrokeColor="#e6e6e6"
                          trackStrokeLinecap="square"
                          pointerRadius={0}
                          initialAnimation={true}
                          transition="1.5s ease 0.5s"
                          trackTransition="0s ease"
                        >
                          <div className="indicator-volume">
                            <LocalHotelIcon style={{ height: 28, width: 28 }} />
                          </div>
                        </ProgressBar>
                        <div className="dash-widget-info">
                          <h6>Today Patient</h6>
                          <h3>160</h3>
                          <p className="text-muted">06, Nov 2019</p>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-12 col-lg-4">
                      <div className="dash-widget">
                        <ProgressBar
                          width={20}
                          radius={100}
                          progress={70}
                          rotate={-210}
                          strokeWidth={16}
                          strokeColor="#1b5a90"
                          strokeLinecap="square"
                          trackStrokeWidth={8}
                          trackStrokeColor="#e6e6e6"
                          trackStrokeLinecap="square"
                          pointerRadius={0}
                          initialAnimation={true}
                          transition="1.5s ease 0.5s"
                          trackTransition="0s ease"
                        >
                          <div className="indicator-volume">
                            <CalendarMonthIcon style={{ height: 28, width: 28 }} />
                          </div>
                        </ProgressBar>
                        <div className="dash-widget-info">
                          <h6>Appoinments</h6>
                          <h3>85</h3>
                          <p className="text-muted">06, Apr 2019</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{ textAlign: 'center', fontWeight: 500,marginBottom:20,color:"#003087" }}>Patient Appointment</h3>
                {/* <Table
                  height={420}
                  data={getData()}
                  sortColumn={sortColumn}
                  sortType={sortType}
                  onSortColumn={handleSortColumn}
                  loading={loading}
                  bordered={true}
                  autoHeight={true}
                  minHeight={500}
                >
                  <Column width={70} align="center" fixed sortable>
                    <HeaderCell>Patient Name</HeaderCell>
                    <Cell dataKey="name" />
                  </Column>

                  <Column width={130} fixed sortable >
                    <HeaderCell>Appoinment Date</HeaderCell>
                    <Cell dataKey="Date" />
                  </Column>

                  <Column width={100} sortable>
                    <HeaderCell>Gender</HeaderCell>
                    <Cell dataKey="gender" />
                  </Column>
                  <Column width={100} sortable>
                    <HeaderCell>Purpose</HeaderCell>
                    <Cell dataKey="purpose" />
                  </Column>
                </Table> */}
                <Table1 striped bordered hover responsive="md">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Patient Name </th>
                      <th>Appointment Date</th>
                      <th>Gender</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data1.map((e, index) => {
                      return (<tr>
                        <td>{index + 1}</td>
                        <td>{e.name}</td>
                        <td>{moment(e.Date).format('LL')}</td>
                        <td>{e.gender}</td>
                        <td>{e.purpose}</td>
                      </tr>)
                    })}
                  </tbody>
                </Table1>
                
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default Doctordashboard