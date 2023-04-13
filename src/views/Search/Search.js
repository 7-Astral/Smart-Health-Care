import React, { useEffect, useState } from "react";
import "./Search.scss";
import DList from "../../components/DList/DList";
import { Button, Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import axios from "axios";

function Search() {
  const select = useSelector(state => state.auth)
  const navigate = useNavigate();
  const [doctorList, setDoctorList] = useState();
  const [data, setData] = useState();
  const [filtered, setFiltered] = useState({
    n1: false, n2: false, n3: false, n4: false, n5: false, n6: false,
  })
  const getDoctorList = async () => {
    const res = await axios.get('http://localhost:6004/doctor/getAllDoctors');
    if (res) {
      setDoctorList(res.data.data);
      setData(res.data.data);
    }
  }
  useEffect(() => {
    try {
      getDoctorList();
    } catch (err) {
      console.log(err)
    }
  }, [])

  const filterhandler = (e) => {
    console.log(e.target.name, e.target.checked)
    setFiltered({ ...filtered, [e.target.name]: e.target.checked })
  }
  const submitHandler = (e) => {
    e.preventDefault();
    let filterList = [];
    console.log(filtered)
    if (!filtered.n5 && filtered.n6) {
      filterList = data.filter(e => e.gender == "Female")
    }
    if (filtered.n5 && !filtered.n6) {
      filterList = data.filter(e => e.gender == "Male")
    }
    if (filtered.n5 && filtered.n6) {
      filterList = data
    }

    setDoctorList(filterList)
  }
  return (
    <div className="searchWrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xl-3 col-lg-4 col-md-12">
            <div style={{ position: "sticky", top: "20px" }}>
              <div className="filter">
                <div className="card-top">
                  <h4>Search Filter</h4>
                </div>
                <div className="card-bottom">
                  <div className="filter-widget">
                    <div style={{ padding: "10px" }}>
                      <h4>Gender</h4>
                    </div>
                    <FormGroup onChange={(e) => {

                    }}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                            name="n5"
                            checked={filtered.n5}
                            onChange={(e) => filterhandler(e)}
                            value="Male" />
                        }
                        label="Male"
                      />
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                            onChange={(e) => filterhandler(e)}
                            name="n6"
                            checked={filtered.n6} />}
                        label="Female"
                      />
                    </FormGroup>
                  </div>
                  <div className="filter-widget">
                    <div style={{ padding: "10px" }}>
                      <h4>Select Specialalist</h4>
                    </div>
                    <FormGroup>
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                            name="n1"
                            checked={filtered.n1}
                            onChange={(e) => filterhandler(e)}
                          />
                        }
                        label="Neurology"
                      />
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                            name="n2"
                            checked={filtered.n2}
                            onChange={(e) => filterhandler(e)}
                          />
                        }
                        label="Dentist"
                      />
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                            name="n3"
                            checked={filtered.n3}
                            onChange={(e) => filterhandler(e)}
                          />
                        }
                        label="Cardiologist"
                      />
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={filtered.n4}
                            onChange={(e) => filterhandler(e)}
                            sx={{
                              color: "#dcdcdc",
                            }}
                            name="n4"
                          />
                        }
                        label="Orthopedic"
                      />
                    </FormGroup>
                  </div>
                  <div style={{ width: "100%", padding: "10px" }}>
                    <Button
                      sx={{ width: "100%", backgroundColor: '#0de0fe', border: 'border: 1px solid #0de0fe', borderRadius: '0.25rem', height: '46px' }}
                      variant="contained"
                      disableElevation
                      onClick={(event) => {
                        submitHandler(event);
                      }}
                    >
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-9 col-lg-8 col-md-12">
            <div>
              {
                doctorList?.map(e => {
                  return <DList key={e._id} address={e.contact} service={e.service} name={e.name} file={e.file} doctor={e} />
                })
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Search;
