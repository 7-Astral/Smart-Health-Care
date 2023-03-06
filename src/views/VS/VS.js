import React, { useState } from 'react'
import './VS.scss'
import MicIcon from "@mui/icons-material/Mic";
import CallEndIcon from "@mui/icons-material/CallEndRounded";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import { Button } from "@mui/material";
//import { join } from 'path';
import axios from 'axios'
import VideoChat from "./Video/VideoChat"
const { connect, createLocalTracks } = require('twilio-video');

function VS() {
    const [identiy, setIdentiy] = useState("");
    const [counter, setCounter] = useState(false);
    const [token, setToken] = useState();
    const [roomName, setRoomName] = useState("");
    const [room, setRoom] = useState(null);
    const [newRoomName, setNewRoomName] = useState("");
    const [localMedia, setLocalMedia] = useState({
        localVideoPublication: null,
        localAudionPulication: null,
        displayLocalVideo: false,
        addLocalAudio: false
    });
    const [remoteMedia, setRemoteMedia] = useState({
        remoteVideoPublication: null,
    });
    const [roomJoinedSuccessfull, setRoomJoinedSuccessfull] = useState(null);
    const [remoteMediaAvailable, setRemoteMediaAvailable] = useState(false);


    const JoinRoom = () => {
        connect(token, {
            name: roomName, video: { width: 640 }
        }).then(room => {
            console.log(`Successfully joined a Room: ${room}`);
            room.on('participantConnected', participant => {
                console.log(`A remote Participant connected: ${participant}`);
            });
        }, error => {
            console.error(`Unable to connect to Room: ${error.message}`);
        });
    }

    const createRoom = () => {
        axios.post('http://localhost:5003/api/video/room', { roomName: JSON.stringify(roomName) }).then(res => {
            setRoom(res);
            console.log("RES", res)
            //setRoomName(res.data.room.uniqueName);
        }).catch(error => {
            console.log(error);
        })
    }

    const getToken = async () => {
        try {
            const response = await fetch("http://localhost:5003/api/video/token", {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ roomName: roomName }),
            });
            setToken(response.token);

        } catch (err) {
            console.log(err);
        }
    }

    return (
        <div className='vsWrapper'>
            <div className='container'>
                <div className="row">
                    <div className="col-md-7 col-lg-8 col-xl-9">
                        <VideoChat counter={counter} />
                    </div>
                    <div className="vfooter">
                        <div className="item-content">
                            <div className="call-end1">
                                <Button variant="contained" disableElevation>
                                    <MicIcon fontSize="medium" />
                                </Button>
                            </div>
                            <div className="call-end">
                                <Button variant="contained" disableElevation>
                                    <CallEndIcon fontSize="medium" />
                                </Button>
                            </div>
                            <div className="call-end1">
                                <Button variant="contained" disableElevation>
                                    <VideocamOffIcon fontSize="medium" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

    )
}

export default VS