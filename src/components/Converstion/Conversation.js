import axios from "axios";
import { useEffect, useState } from "react"
import { useSelector } from "react-redux";
import "./conversation.css"

export const Conversation = ({currentUser,conversation}) => {
  const auth = useSelector(state => state.auth)

  const [user,setUser]=useState();
  useEffect(()=>{
      const FriendId=conversation.recipient
      const getUser=async()=>{
        try{
          //GET USER FROM CONVERSATION
        const res=await axios.get("http://localhost:6004/user/getUser/"+conversation.recipient,{ headers: {"Authorization" : `Bearer ${auth.user?.token}`}});
        setUser(res.data.data);
        console.log("UserData",res.data.data)
        }catch(err)
        {
          console.log(err);
        }
      }
      getUser();
  },[conversation,currentUser]);
 
  return (
    <div className="conversation">
        <img className="convoImg" src="https://media.istockphoto.com/id/1337144146/vector/default-avatar-profile-icon-vector.jpg?s=612x612&w=0&k=20&c=BIbFwuv7FxTWvh5S3vB6bkT0Qv8Vn8N5Ffseq84ClGI=" alt=""></img>
        <span className="convoName">
          
          {user?.name}
          </span>

    </div>
  )
}
