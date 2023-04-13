import React, { useEffect, useRef, useState } from "react";
import "./VideoScreen.scss";
import Video from "../../components/Video/Video";
import Peer from "simple-peer";
import MicIcon from "@mui/icons-material/Mic";
import CallEndIcon from "@mui/icons-material/CallEndRounded";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import { Button } from "@mui/material";
import videoS1 from "../../assets/Image/videoS1.jpg"
function VideoScreen() {
  const io = require("socket.io-client");
  const [stream, setStream] = useState();
  const [peers, setPeers] = useState([]);
  const [vc, setVc] = useState(false);
  const socket = useRef();
  const peersRef = useRef([]);
  const userVideo = useRef();

  useEffect(() => {
    document.addEventListener("visibilitychange", (event) => {
      if (document.visibilityState === "visible") {
        if (document.pictureInPictureElement) {
          document.exitPictureInPicture();
        }
      }
    });
  }, []);
  function requestPictureInPicture() {
    userVideo.current.requestPictureInPicture();
  }

  const roomID = "1";

  useEffect(() => {
    socket.current = io("ws://localhost:8080");
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        setStream(stream);
        if (userVideo.current) {
          userVideo.current.srcObject = stream;
        }
        socket.current.emit("join room", roomID);
        socket.current.on("all users", (users) => {
          const peers = [];
          users.forEach((userID) => {
            const peer = createPeer(userID, socket.current.id, stream);
            peersRef.current.push({
              peerID: userID,
              peer,
            });
            peers.push(peer);
          });
          setPeers(peers);
        });

        socket.current.on("user joined", (payload) => {
          const peer = addPeer(payload.signal, payload.callerID, stream);
          peersRef.current.push({
            peerID: payload.callerID,
            peer,
          });
          setPeers((users) => [...users, peer]);
        });

        socket.current.on("receiving returned signal", (payload) => {
          const item = peersRef.current.find((p) => p.peerID === payload.id);
          item.peer.signal(payload.signal);
        });
      });
  }, []);

  function createPeer(userToSignal, callerID, stream) {
    const peer = new Peer({
      initiator: true,
      trickle: false,
      stream,
    });

    peer.on("signal", (signal) => {
      socket.current.emit("sending signal", { userToSignal, callerID, signal });
    });

    return peer;
  }

  function addPeer(incomingSignal, callerID, stream) {
    const peer = new Peer({
      initiator: false,
      trickle: false,
      stream,
    });

    peer.on("signal", (signal) => {
      socket.current.emit("returning signal", { signal, callerID });
    });

    peer.signal(incomingSignal);

    return peer;
  }
  return (
    <div className="videoContent">
      <div className="container-fluid" style={{ backgroundColor: "#ffffff" }}>
        {/* <div className="videoWrapper">
          <div>
            <button onClick={requestPictureInPicture}>Request PIC Mode</button>
          </div>
          <div className="VideoWrapper">
            <video ref={userVideo} muted autoPlay />
            {peers.map((peer, index) => {
              return <Video key={index} peer={peer} />;
            })}
          </div>
        </div>
      </div>
    </div> */}

        <div className="row">
          <div className="col-md-7 col-lg-8 col-xl-9">

            <div className="container1">

              {peers.map((peer, index) => {
                return <Video key={index} peer={peer} />;
              })}
            </div>
          </div>
          <div className="col-md-5 col-lg-4 col-xl-3">
           <img src={videoS1} alt="" style={{width:"100%",objectFit:'contain'}}/>
            <div className="uVideo">
              <video ref={userVideo} muted autoPlay />
            </div>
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


  );
}

export default VideoScreen;
