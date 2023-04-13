import React from 'react'
import { Link } from 'react-router-dom';
import Sidebar from "../../components/Sidebar/Sidebar"
import './D2.scss';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea, Divider } from "@mui/material";
import LocationOnIcon from '@mui/icons-material/LocationOn';

function D2() {
    return (
        <div style={{ marginTop: "90px" }}>
            <div className="breadcrumb-bar">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-12 col-12">
                            <nav aria-label="breadcrumb" className="page-breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/home">Home</Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Dashboard
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">My Patient</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="conatiner-fluid">
                <div className='row'>
                    <div className="col-md-6 col-lg-3 col-xl-2.5">
                        <Sidebar />
                    </div>
                    <div className="col-md-6 col-lg-9 col-xl-9.5" style={{ padding: "40px 10px 2px 8px", display: 'flex', flexWrap: 'wrap',gap:"30px" }}>
                       {[1,2,3,4,5,6,7,8].map(e=><Card sx={{ maxWidth: 345 ,maxHeight:350}}>
                            <CardActionArea>
                                <div style={{ display: "flex", justifyContent: "center" }}>
                                    <img src="https://doccure.dreamguystech.com/react/template/bc4e8d916b11472fc8050d8ff94e9a9a.jpg" style={{ objectFit: 'cover', borderRadius: "50%" ,paddingTop:8}} alt="" height="150" />
                                </div>
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div" align="center">
                                        Prince Patel
                                    </Typography>
                                    <div style={{ display: "flex", justifyContent: "center",alignItems:"center" }}>
                                        <LocationOnIcon/>
                                        <span>USA</span>
                                    </div>
                                    <Divider />

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            marginTop: 12,
                                            marginLeft: 30,
                                            marginRight: 30
                                        }}
                                    >
                                        <span style={{ fontWeight: 700 }}>Phone</span>
                                        <span>+9122343233232</span>
                                    </div>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            marginTop: 12,
                                            marginLeft: 30,
                                            marginRight: 30
                                        }}
                                    >
                                        <span style={{ fontWeight: 700 }}>Age</span>
                                        <span>22 Years</span>
                                    </div>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            marginTop: 12,
                                            marginLeft: 30,
                                            marginRight: 30
                                        }}
                                    >
                                        <span style={{ fontWeight: 700 }}>Blood Group</span>
                                        <span>A</span>
                                    </div>
                                </CardContent>
                            </CardActionArea>
                        </Card> )}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default D2