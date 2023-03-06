import React from "react";
import "./Search.scss";
import DList from "../../components/DList/DList";
import { Button, Checkbox, FormControlLabel, FormGroup } from "@mui/material";
function Search() {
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
                    <FormGroup>
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                          />
                        }
                        label="Male"
                      />
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                          />
                        }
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
                          />
                        }
                        label="Cardiologist"
                      />
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: "#dcdcdc",
                            }}
                          />
                        }
                        label="Orthopedic"
                      />
                    </FormGroup>
                  </div>
                  <div style={{width:"100%",padding:"10px"}}>
                    <Button
                      sx={{ width: "100%",backgroundColor:'#0de0fe',border:'border: 1px solid #0de0fe',borderRadius:'0.25rem',height:'46px' }}
                      variant="contained"
                      disableElevation
                      onClick={(event) => console.log("")}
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
              <DList />
              <DList />
              <DList />
              <DList />
              <DList />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Search;
