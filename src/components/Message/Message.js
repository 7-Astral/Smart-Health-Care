import React from "react";
import "./Message.scss";
function Message({own,message,time}) {
  return (
    <div className={own ? "message own" : "message"}>
      <div className="messageTop">
        <img
          className="messageImg"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTYL2WjLzEQQQV8aWcjuLe6E_cctg37q-6fw&usqp=CAU"
          alt=""
        />
        <p className={own ? "messageText":"messageText1"}>{message.text} </p>
      </div>
      <div className="messageBottom">{message.time}</div>
    </div>
  );
}

export default (Message);
