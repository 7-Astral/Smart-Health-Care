import React, { useEffect, useState } from "react";
import Participant from "./Participant";
import MicIcon from "@mui/icons-material/Mic";
import CallEndIcon from "@mui/icons-material/CallEndRounded";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import { Button } from "@mui/material";
const Room = ({ roomName, room, handleLogout }) => {
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    const participantConnected = (participant) => {
      setParticipants((prevParticipants) => [...prevParticipants, participant]);
    };

    const participantDisconnected = (participant) => {
      setParticipants((prevParticipants) =>
        prevParticipants.filter((p) => p !== participant)
      );
    };

    console.log("Room", room);
    room.on("participantConnected", participantConnected);
    room.on("participantDisconnected", participantDisconnected);
    room.participants.forEach(participantConnected);
    return () => {
      room.off("participantConnected", participantConnected);
      room.off("participantDisconnected", participantDisconnected);
    };

  }, [room]);

  const remoteParticipants = participants.map((participant) => (
    <Participant key={participant.sid} participant={participant} />
  ));

  return (
    <div className="room" style={{width:"100%"}}>
      <h2>Room: {roomName}</h2>
      {/* //<button onClick={handleLogout}>Log out</button> */}
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="local-participant">
              {room ? (
                <Participant
                  key={room.localParticipant.sid}
                  participant={room.localParticipant}
                />
              ) : (
                ""
              )}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="remote-participants">{remoteParticipants}</div>
          </div>
        </div>
        <div className="vfooter" style={{width:"100%"}}>
          <div className="item-content">
            <div className="call-end1">
              <Button variant="contained" disableElevation>
                <MicIcon fontSize="medium" />
              </Button>
            </div>
            <div className="call-end">
              <Button variant="contained" disableElevation onClick={handleLogout}>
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
  );
};

export default Room;
