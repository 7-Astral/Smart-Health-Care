import React, { useState, useCallback, useEffect } from "react";
import Video from "twilio-video";
import Lobby from "./Lobby";
import Room from "./Room";
import axios from 'axios'
import { useSelector } from "react-redux";
import { NotificationManager } from "react-notifications";

const VideoChat = () => {
  const [username, setUsername] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomCode, setRoomCode] = useState(null);
  const [room, setRoom] = useState(null);
  const [golive, setGolive] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [valid, setValid] = useState(null);
  const select = useSelector(state => state.auth)

  const handleUsernameChange = useCallback((event) => {
    setUsername(event.target.value);
  }, []);

  const handleRoomNameChange = useCallback((event) => {
    setRoomName(event.target.value);
  }, []);

  const handleRoomCodeChange = useCallback((event) => {
    setRoomCode(event.target.value);
  });

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      const res = axios.post('http://localhost:6004/appoinment/apt', {
        "userId": localStorage.getItem('user') !== null && JSON.parse(localStorage.getItem('user'))._id,
        "doctorId": localStorage.getItem('doctor') !== null && JSON.parse(localStorage.getItem('doctor'))._id,
        "code": roomCode,
      }).then(res => {
        
        if (res.data.data === 1) {
          setValid(true);
        } else {
          setValid(false);
        }
      });
      console.log(res);

      console.log(valid);
      if (valid === false) {
        NotificationManager.error("", "Can't Join Meet", 3000);
      }
      if (valid===null) {
        NotificationManager.error("", "Network Error", 3000);
      }
      if (valid || localStorage.getItem('doctor') !== null) {
        setConnecting(true);
        const url = "http://localhost:5003/api/video/token"
        const data = await fetch(`${url}`, {
          method: "POST",
          body: JSON.stringify({
            identity: username,
            roomName: roomName,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        }).then((res) => {
          console.log("RES", res)
          return res.json()
        });
        Video.connect(data.token, {
          name: roomName,
        })
          .then((room) => {
            setConnecting(false);
            setRoom(room);
          })
          .catch((err) => {
            console.error(err);
            setConnecting(false);
          });
      }
    },
    [roomName, username]
  );

  const handleLogout = useCallback(() => {
    setRoom((prevRoom) => {
      if (prevRoom) {
        prevRoom.localParticipant.tracks.forEach((trackPub) => {
          trackPub.track.stop();
        });
        prevRoom.disconnect();
      }
      return null;
    });

  }, []);

  useEffect(() => {
    if (room) {
      const tidyUp = (event) => {
        if (event.persisted) {
          return;
        }
        if (room) {
          handleLogout();
        }
      };
      window.addEventListener("pagehide", tidyUp);
      window.addEventListener("beforeunload", tidyUp);
      return () => {
        window.removeEventListener("pagehide", tidyUp);
        window.removeEventListener("beforeunload", tidyUp);
      };
    }
  }, [room, handleLogout]);

  let render;
  if (room) {
    render = (
      <>
        <Room roomName={roomName} room={room} handleLogout={handleLogout} />
      </>
    );
  } else {
    render = (
      <Lobby
        username={username}
        roomName={roomName}
        roomCode={roomCode}
        handleRoomCodeChange={handleRoomCodeChange}
        handleUsernameChange={handleUsernameChange}
        handleRoomNameChange={handleRoomNameChange}
        handleSubmit={handleSubmit}
        connecting={connecting}
      />
    );
  }
  return render;
};

export default VideoChat;
