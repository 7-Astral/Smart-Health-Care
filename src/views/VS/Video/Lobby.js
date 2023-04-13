import React from "react";

const Lobby = ({
  username,
  handleUsernameChange,
  roomName,
  handleRoomNameChange,
  handleRoomCodeChange,
  roomCode,
  handleSubmit,
  connecting,
}) => {
  return (<>
    <form onSubmit={handleSubmit}>
      <h2>Telemedicine Service </h2>




      <div style={{ width: "100%", height: "50vh", marginTop: "10px", display: "flex", alignItems: 'center', justifyContent: "center" }}>
        <div style={{ minWidth: "30%", border: "2px solid #003087", borderRadius: "8px", padding: "30px" }}>
          <div style={{ width: "100%", display: "flex", justifyContent: "center", marginBottom: "30px" }}>
            <label htmlFor="name" style={{ marginRight: "90px" }}><h4>Name:</h4></label>
            <input
              type="text"
              id="field"
              value={username}
              onChange={handleUsernameChange}
              readOnly={connecting}
              required
              style={{ borderRadius: 4, borderWidth: 1, height: "30px", padding: 6 }}
            />

          </div>
          <div>
            <label htmlFor="room" style={{ marginRight: "30px" }}  ><h4>Room name:</h4></label>
            <input
              type="text"
              id="room"
              value={roomName}
              onChange={handleRoomNameChange}
              readOnly={connecting}
              required
              style={{ borderRadius: 4, borderWidth: 1, height: "30px", padding: 6 }}
            />
          </div>
          <div style={{display:'flex',justifyContent:'end',marginTop:20}}>
            <label htmlFor="rd" style={{ marginRight: "30px" }}  ><h4>Code:</h4></label>
            <input
              type="text"
              id="rd"
              value={roomCode}
              onChange={handleRoomCodeChange}
              required
              style={{ borderRadius: 4, borderWidth: 1, height: "30px", padding: 6 }}
            />
          </div>
          <button type="submit" disabled={connecting} style={{ width: "100%", height: "40px", border: "2px solid #ccc", borderRadius: 8, marginTop: 30, marginBottom: 10, backgroundColor: "#09e5ab", color: "white" }}>
            {connecting ? "Connecting" : "Join"}
          </button>

        </div>
      </div>
    </form>
  </>
  );
};

export default Lobby;
