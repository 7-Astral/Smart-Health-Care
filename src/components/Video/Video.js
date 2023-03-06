// // import React, { useEffect, useRef } from 'react'

// // function Video({peer,index}) {
// //     const ref=useRef();
// //     useEffect(()=>{
// //       peer.on("stream",stream=>{
// //         ref.current.srcObject=stream;
// //       })
// //     },[])

// //   return (
// //     <div key={index} style={{height:"100%",display:"flex",justifyContent:"center"}}>
// //         <video playsInline autoPlay ref={ref} />
// //     </div>
// //   )
// // }


// // export default Video
// import React from 'react'
// import { Conversation } from '../../component/Conversation/Conversation'
// import { Message } from '../../component/message/Message'
// import { Navbar } from '../../component/navbar/Navbar'
// import "./mesenger.css"
// import { ChatOnline } from '../../component/chatOnline/chatOnline.js'
// import { useContext, useEffect, useRef, useState } from "react";
// import { AuthContext } from "../../context/AuthContext";
// import CloseIcon from '@mui/icons-material/Close';
// import { Search } from '@mui/icons-material';
// import AddCardIcon from '@mui/icons-material/AddCard';
// import PersonIcon from '@mui/icons-material/Person';
// import DoNotDisturbIcon from '@mui/icons-material/DoNotDisturb';
// import { useSelector } from "react-redux";

// export function Messenger({ socket }) {
//   const axios = require("axios");
//   // const socket=useSelector(state=>state.user.socket);

//   const [conversations, setConversations] = useState([]);
//   const PF = process.env.REACT_APP_PUBLIC_FOLDER;
//   const [currentChat, setCurrentChat] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [arrivalMessage, setArrivalMessage] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [query, setQuery] = useState("");
//   const [filteredData, setFilteredData] = useState([]);
//   const { user } = useContext(AuthContext);
//   const scrollRef = useRef();

//   //Reciving Message From Socket

//   useEffect(() => {
//     socket?.on("getMessage", (data) => {
//       setArrivalMessage({
//         chat_id: data.chat_id,
//         sender: data.sender,
//         recipent: data.recipent,
//         is_attachment: data.is_attachment,
//         file: data.file,
//         message: data.message,
//         created_date: data.created_date,
//         is_sent: data.is_sent,
//         sent_date: data.sent_date,
//         is_delivered: data.is_delivered,
//         delivered_date: Date.now(),
//         is_read: data.is_read,
//         read_date: data.read_date,
//       });
//     });
//   }, [socket]);


//   useEffect(() => {
//     arrivalMessage &&
//       currentChat?.members.includes(arrivalMessage.sender) &&
//       setMessages((prev) => [...prev, arrivalMessage]);
//   }, [arrivalMessage, currentChat]);

//   //Get Online USER LIST

//   // useEffect(() => {

//   //   // socket?.on("getUsers", users => {
//   //   //   setOnlineUsers(
//   //   //     user.followings.filter((f) => users.some((u) => u.userId === f))
//   //   //   );    
//   //   // })
//   // }, [user,socket,messages]);

//   // useEffect(() => {
//   //   socket?.emit("getUser", {
//   //     type: 1
//   //   });
//   //   socket?.on("getUser", users => {
//   //     setOnlineUsers(
//   //       user.followings.filter((f) => users.some((u) => u.userId === f))
//   //     ); 

//   //   })
//   // }, []);


//   //Get Chat List By user ID
//   const getChatList = async () => {
//     try {
//       const res = await axios.get("http://localhost:8800/api/chat/" + user._id);
//       setConversations(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     //Call Chat LIST BY USER ID
//     getChatList();
//   }, [user._id]);



//   //GET ALL Message For Perticular ID
//   useEffect(() => {
//     const getMessage = async () => {
//       try {
//         const res = await axios.get("http://localhost:8800/api/messages/" + currentChat?._id);
//         setMessages(res.data);
//       } catch (err) {
//         console.log(err);
//       }
//     };
//     getMessage();
//   }, [currentChat])

//   useEffect(() => {
//     scrollRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);


//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     const messagePayload = {
//       chat_id: currentChat._id,
//       //Mine IDsender:,
//       recipent: data.recipent,
//       is_attachment: false,
//       file: null,
//       message: newMessage,
//       created_date: Date.now(),
//       is_sent: true,
//       sent_date: Date.now(),
//       is_delivered: false,
//       delivered_date: null,
//       is_read: false,
//       read_date: null,
//     };

//     const receiverId = currentChat.members.find(
//       (member) => member !== user._id
//     );


//     socket?.emit("sendMessage", messagePayload);
//     // socket?.emit("sendNotification", {
//     //   senderId: user._id,
//     //   senderName: user.username,
//     //   receiverId,
//     //   type: 1,
//     //   nId: notificationData.nId,
//     //   picture: user.profilePicture,
//     //   text: newMessage,
//     // });

//     try {
//       const res = await axios.post("http://localhost:8800/api/messages", messagePayload);
//       setMessages([...messages, res.data]);
//       setNewMessage("");
//     } catch (err) {
//       console.log(err);
//     }
//   };


//   const handleFilter = (event) => {
//     const searchWord = event.target.value;
//     setQuery(searchWord);
//     const newFilter = friends.filter((value) => {
//       return value.username.toLowerCase().includes(searchWord.toLowerCase());
//     });
//     console.log(newFilter);
//     if (searchWord === "") {
//       setFilteredData([]);
//     } else {
//       setFilteredData(newFilter);
//     }
//   };

//   const clearInput = () => {
//     setFilteredData([]);
//     setQuery("");
//   };
//   // const convoClick = async (value1) => {
//   //   try {
//   //     const message = {
//   //       senderId: user._id,
//   //       receiverId: value1._id
//   //     }
//   //     const res = await axios.get(`http://localhost:8800/api/conversations/find/${user._id}/${value1._id}`);
//   //     res.data ? setLogo(true) : await axios.post("http://localhost:8800/api/conversations", message);

//   //     getConversation();
//   //   } catch (err) {
//   //     console.log(err);
//   //   }
//   // };
//   return (
//     <>
//       <div className="messenger">
//         <div className="chatMenu">
//           <div className="chatMenuWrapper">
//             <input placeholder="Search for friends" className="chatMenuInput" value={query} onChange={handleFilter} />
//             {filteredData.length === 0 ? (
//               <Search className="searchIcon" />
//             ) : (
//               <CloseIcon onClick={clearInput} />
//             )}
//             <div className='rs1'>
//               {filteredData.length != 0 && (
//                 <div className="resultWrapper1">
//                   <div className="dataResult1">
//                     {filteredData.slice(0, 10).map((value1) => {
//                       return (

//                         <div className="searchResult1" key={value1.username}>
//                           <div className='searchResultItem1'>
//                             <img src={value1.profilePicture ? PF + "/" + value1.profilePicture : "https://listimg.pinclipart.com/picdir/s/73-739007_icon-profile-picture-circle-png-clipart.png"} alt="" className="searchImage1"></img>
//                             <p>{value1.username} </p>
//                           </div>
//                           <div onClick={() => { convoClick(value1) }}>
//                             <AddCardIcon className='ConvoIcon' fontSize="large" />
//                           </div>

//                         </div>

//                       );
//                     }

//                     )}

//                   </div>
//                 </div>
//               )}
//             </div>

//             <hr className='hrLine'></hr>
//             <h3 className='convoText'>Conversation</h3>
//             {logo ? <div className='alertText'><h5 style={{ marginRight: "10px" }}>User Already There.</h5><DoNotDisturbIcon></DoNotDisturbIcon></div> : <h1></h1>}
//             {conversations.map((c) => (
//               <div onClick={() => setCurrentChat(c)}>
//                 <Conversation key={c._id} conversation={c} currentUser={user} />
//               </div>
//             ))}

//           </div>
//         </div>
//         <div className="chatBox">
//           <div className="chatBoxWrapper">

//             {currentChat ? <>
//               <div className="chatBoxTop" >
//                 {

//                   messages.map((m) => (
//                     <div ref={scrollRef}>
//                       <Message message={m} own={m.sender === user._id} />
//                     </div>
//                   ))

//                 }

//               </div>
//               <div className="chatBoxBottom">
//                 <textarea
//                   className="chatMessageInput"
//                   placeholder="write something..."
//                   onChange={(e) => setNewMessage(e.target.value)}
//                   value={newMessage}
//                 ></textarea>
//                 <button className="chatSubmitButton" onClick={handleSubmit}>
//                   Send
//                 </button>
//               </div>
//             </> : <span className='noConversation'>Open a Conversation to Start</span>}

//           </div>
//         </div>
//         <div className="chatOnline">
//           <div className="chatOnlineWrapper">
//             <div className="onlineuser">
//               <h3 className='convoText1'>OnlineUsers</h3>
//               <PersonIcon fontSize="large"></PersonIcon>
//             </div>
//             <ChatOnline
//               onlineUsers={onlineUsers}
//               currentId={user._id}
//               setCurrentChat={setCurrentChat}
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
