import React, { useEffect, useState } from 'react'
import './Review.scss'
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { Rating, TextField, Typography } from '@mui/material';
import { Button } from 'rsuite';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { setTranslate3d } from 'rsuite/esm/List/helper/utils';

function Review({ doctor }) {
  const [value, setValue] = useState(null);
  const [review, setReview] = useState("");
  const [rList, setRList] = useState([]);
  const select = useSelector(state => state)

  const getData = async () => {
    try {
      const res = await axios.get(`http://localhost:6004/api/rate/${doctor._id}`);
      console.log(res.data)
      setRList(res.data)
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    getData();
  }, [])
  const addReview = async () => {
    const reviewPayload = {
      doctors: doctor._id,
      users: select.auth.user._id,
      review,
      rate: value
    };
    await axios.post(`http://localhost:6004/api/rate/createRate`, reviewPayload);
    // setRList([...rList, reviewPayload])
    setReview("");
    getData();
    setValue(null);
    console.log(review)
  }
  return (
    <>
      <div className='reviewWrapper'>
        <ul>
          {
            rList.length > 0 ? rList?.map(e => {
              return (<li>
                <div>
                  <div style={{ marginBottom: "30px", display: "flex", minWidth: "100%" }}>
                    <img style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', position: 'relative' }} src="https://doccure.dreamguystech.com/react/template/056329162890c39a0ec006fbc2bb9021.jpg" alt="" />
                    <div className='review'>
                      <div style={{ position: "relative", minWFidth: "600px" }}>
                        <span style={{ display: "block", fontSize: "16px" }}>{e.users[0].name}</span>
                        <span style={{ fontSize: "14px", color: "#757575" }}>2 Days Ago</span>
                        <div className="" style={{ position: "absolute", top: 0, right: 0 }}>
                          {
                            [...Array(e.rate).keys()].map((e) => <StarBorderIcon
                              style={{ marginRight: "3px", color: "#f4c150" }}
                            />)
                          }

                        </div>
                      </div>
                      <p>{e.review}</p>
                    </div>
                  </div>
                </div>

              </li>
              )
            }) : <><p style={{ textAlign: 'center', color: "#003087" }}>No Review</p></>
          }

        </ul>
      </div>
      <div>
        <h4 style={{ fontSize: "1.125rem", fontWeight: "500", marginTop: "20px" }}>Write a review <strong>{doctor.name}</strong></h4>
        <Typography component="legend">Review</Typography>
        <Rating
          name="simple-controlled"
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        />

      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>

        <span>Your Review</span>
        <TextField
          id="standard-basic11"
          placeholder="Review"
          variant="outlined"
          multiline
          rows={4}
          onChange={(e) => setReview(e.target.value)}
          sx={{ marginRight: "30px" }}
        />
        <Button variant="contained" style={{ backgroundColor: "#09e5AB", color: 'white', width: "200px", textAlign: "center", marginTop: "20px", disply: "flex", justifyContent: "center" }} onClick={() => addReview()}>Add Review</Button>
      </div>

    </>
  )
}

export default Review