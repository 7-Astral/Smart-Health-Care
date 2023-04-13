import React, { useEffect, useRef, useState } from "react";
import "./Messenger.scss";
import Message from "../../components/Message/Message";
import UserService from "../../services/user/user.service"
import SocketService from "../../services/SocketService/socket.service"
import moment from 'moment';
import SendIcon from '@mui/icons-material/Send';
import { Search } from "@mui/icons-material";
import CloseIcon from '@mui/icons-material/Close';
import { Conversation } from "../../components/Converstion/Conversation";
import DoNotDisturbIcon from '@mui/icons-material/DoNotDisturb';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import MailIcon from '@mui/icons-material/Mail';
import ChatImg from "../../assets/Image/Chat-pana.png";
import AskImg from "../../assets/Image/Ask.jpg";

import { selectSigninStatus } from "../../store/auth/auth.selectors"
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { useSelector } from "react-redux";

function Messenger() {
  //const axios = require("axios");

  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState([{ text: "Hello Hi Iam THere", own: true, time: '19:00' },
  { text: "Dont Give UP", own: !true, time: '19:00' },
  { text: "Hey Bro", own: true, time: '19:00' }]);
  const [currentChat, setCurrentChat] = useState(null);
  const [arrivalMessage, setArrivalMessage] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [logo,setLogo]=useState(false);
  const [friends, setFriends] = useState([]);
  const [query, setQuery] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const location = useLocation();
  const auth = useSelector(state => state.auth)
  const [rname, setRname] = useState("");

  //Listening To Message
  useEffect(() => {
    SocketService.socketAddUser(auth.user?._id);
    SocketService.socketListener((error, msg) => {
      if (error) {
        console.log("SOCKET ERROR", error);
      } else {
        if (msg) {
          console.log(msg)
          setArrivalMessage({ text: msg.message, own: false, time: moment(msg.created_date).format('LT') });
        }
      }
    });
  }, []);

  useEffect(() => {
    console.log(location.state, location)
    const getFriends = async () => {
      try {
        const res = await axios.get(`http://localhost:6004/user/getAllUsers`);
        const res1 = await axios.get(`http://localhost:6004/doctor/getAllDoctors`);

        console.log(res)
        const df = res.data.data.filter(e => e._id !== auth.user?._id)
        const df1 = res1.data.data.filter(e => e._id !== auth.doctor?._id)
        setFriends([...df,...df1]);
      } catch (err) {
        console.log(err);
      }
    };
    getFriends();
  }, []);

  //GET LIST OF ALL CONVERSATION

  const getConversation = async () => {
    try {
      const res = await axios.get("http://localhost:5003/api/chat/" + auth.user?._id);
      console.log("Chat", res.data.data)
      if (res.data) {
        setConversations(res.data.data.map((e) => {
          if (e.recipient === auth.user?._id) {
            return {
              _id: e._id,
              user: e.recipient,
              recipient: e.user,
              created_date: e.created_date,
              is_group: e.is_group,
              is_muted: e.is_muted,
              unread_message: e.unread_message,
            }
          }
          else return e;
        }));
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getConversation();
  }, [auth.user?._id]);


  //GET MESSAGE FROM USER BY ITS ID
  useEffect(() => {
    const getMessage = async () => {
      try {
        const res = await axios.get("http://localhost:5003/api/message/" + currentChat?._id);
        //const res1=await axios.get("http://localhost:6004/user/getUser/"+currentChat?.recipient);
        // if(res1.data.data){
        //   setRname(res1.data.data.name);
        // }
        console.log(res)
        console.log("currentChat", currentChat._id, currentChat)
        setMessages(res.data.map((e) => {
          const message = {
            text: e.message,
            own: (e.sender === auth.user?._id) ? true : false,
            time: moment(e.created_date).format('LT'),
          }
          console.log(message)
          return message
        }));
      } catch (err) {
        console.log(err);
      }
    };
    getMessage();

  }, [currentChat])

  useEffect(() => {
    arrivalMessage && currentChat?.recipent === arrivalMessage.user &&
      setMessages((prev) => [...prev, arrivalMessage]);
  }, [arrivalMessage, currentChat]);
  //SetMessages || To Store DB

  const SendMessage = async () => {
    const recipentId = ""; //Filter For Reciver ID
    const messagePayload = {
      chat_id: currentChat._id,
      sender: auth.user?._id,
      recipient: currentChat.recipient,
      is_attachment: false,
      file: null,
      message: newMessage,
      created_date: new Date().toISOString(),
      is_sent: true,
      sent_date: new Date().toISOString(),
      is_delivered: false,
      delivered_date: null,
      is_read: false,
      read_date: null,
    }
    try {
      console.log("Msend", currentChat)
      await axios.post("http://localhost:5003/api/message/add", messagePayload);
      SocketService.socketMessageSend(messagePayload);
      setMessages([...messages, { text: newMessage, own: true, time: moment(messagePayload.created_date).format('LT') }]);
      setNewMessage("");
    } catch (error) {
      console.log("ERROR", error)
    }
  };

  const enterHandler = (e) => {
    if (e.key === 'Enter') {
      SendMessage();
    }
  }
  const scrollRef = useRef();
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    //scrollRef.current?.
  }, [messages]);

  const handleFilter = (event) => {
    const searchWord = event.target.value;
    setQuery(searchWord);
    const newFilter = friends.filter((value) => {
      return value.name.toLowerCase().includes(searchWord.toLowerCase());
    });
    console.log(newFilter);
    if (searchWord === "") {
      setFilteredData([]);
    } else {
      setFilteredData(newFilter);
    }
  };

  const clearInput = () => {
    setFilteredData([]);
    setQuery("");
  };
  const addChat = async (value1) => {
    try {
      const message = {
        user: auth.user?._id,
        recipient: value1._id,
        unread_message: 0,
        is_group: false,
        is_muted: false,
        created_date: new Date().toISOString(),
      }
      const res = await axios.get(`http://localhost:5003/api/chat/find/${message.user}/${value1._id}`);
      console.log("FG", res)

      const df = res.data ? setLogo(true) : await axios.post("http://localhost:5003/api/chat/add", message);

      getConversation();
      const timerId = setTimeout(() => {
        setLogo(false);
      },1500);
      timerId();
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="messenger">
      <div className="chatMenu">
        <div className="chatMenuWrapper">
          <div className="searchInputContainer" style={{ position: "relative" }}>
            <input placeholder="Search for friends" className="chatMenuInput" value={query} onChange={handleFilter} />
            {filteredData.length === 0 ? (
              <Search className="searchIcon" />
            ) : (
              <CloseIcon className="searchIcon" onClick={clearInput} style={{ cursor: "pointer" }} />
            )}
          </div>
          <div className='rs1'>
            {filteredData.length != 0 && (
              <div className="resultWrapper1">
                <div className="dataResult1">
                  {filteredData.slice(0, 10).map((value1) => {
                    return (

                      <div className="searchResult1" key={value1._id}>
                        <div className='searchResultItem1'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtXJM32IOoubAOObSJmgTbsrgvvf2JlfYy4Q&usqp=CAU" alt="" className="searchImage1"></img>
                          <p>{value1.name} </p>
                        </div>
                        <div onClick={() => {
                          addChat(value1)
                        }}>
                          <PersonAddAlt1Icon className='ConvoIcon' fontSize="large" />
                        </div>

                      </div>

                    );
                  }
                  )}
                </div>
              </div>
            )}
          </div>
          {logo ? <div className='alertText'><h5 style={{ marginRight: "10px" ,color:"#E91E63"}}>User Already There.</h5><DoNotDisturbIcon></DoNotDisturbIcon></div> : <h1></h1>}
          <hr className='hrLine'></hr>
          <div style={{ disply: 'flex' }}>
            <MailIcon fontSize="small" style={{ color: '#03ACF2', marginLeft: '5px' }} />
            <span className='convoText'>All Messages</span>
          </div>
          
          <div className="conversationList">
            {conversations.map((c) => (
              <div onClick={() => setCurrentChat(c)}>
                <Conversation key={c._id} conversation={c} currentUser={auth.user?._id} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="chatBox">
        <div className="chatBoxWrapper">
          {currentChat !== null ? (
            <>

              <div className="chatBoxTop">
                <div style={{ display: 'flex', position: 'sticky', top: "-16px", backgroundColor: "#f7f7f7" }}>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtXJM32IOoubAOObSJmgTbsrgvvf2JlfYy4Q&usqp=CAU" alt="" className="searchImage1"></img>
                  <span>{currentChat !== null && currentChat.recipient}</span>
                </div>
                {messages?.map((m) => (
                  <div ref={scrollRef}>
                    <Message message={m} own={m.own} />
                  </div>
                ))}
              </div>
              <div className="chatBoxBottom">
                <input className="chatMessageInput"
                  placeholder="Ask something..."
                  onChange={(e) => setNewMessage(e.target.value)}
                  value={newMessage}
                  onKeyDown={(e) => enterHandler(e)
                  } />
                <div className="chatSubmitButton" onClick={SendMessage}>
                  <SendIcon />
                </div>

              </div>
            </>
          ) : (
            <span className="noConversation">Open a Conversation to Start</span>
          )}
        </div>
      </div>
      <div className="chatOnline" style={{display:"flex",alignItems:"center"}}>
        {/* <img src={AskImg} style={{ width: "100%" }} alt="" /> */}
        <img src={ChatImg} style={{ width: "100%" ,height:"75%"}} alt="" />

      </div>
    </div>
  );
}

export default Messenger;
