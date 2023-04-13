// import React, { useEffect, useState } from 'react'
// import './Checkout.scss'
// import axios from 'axios';

// function Checkout() {
//   const [message, setMessage] = useState("");

//   const submitHandler = async () => {
//     console.log("Clicked")
//     await axios.post('http://localhost:5003/create-checkout-session', {
//       line_items: {
//         quantity: 1,
//         price_data: {
//           currency: 'usd',
//           unit_amount: 100,
//           product_data: {
//             name: "Appoimnent",
//             description: "AppinmentSchdule",
//             images: ["https://doccure.dreamguystech.com/react/template/210634dca875b5880520c51b4577e6aa.jpg"]
//           }
//         }
//       },
//       customer_email:"qwe123@gmail.com"
//     }).then(res => {
//       console.log("RES", res)
//       //setRoomName(res.data.room.uniqueName);
//     }).catch(error => {
//       console.log(error);
//     })
//   }
//   useEffect(() => {
//     // Check to see if this is a redirect back from Checkout
//     const query = new URLSearchParams(window.location.search);

//     if (query.get("success")) {
//       setMessage("Order placed! You will receive an email confirmation.");
//     }

//     if (query.get("canceled")) {
//       setMessage(
//         "Order canceled -- continue to shop around and checkout when you're ready."
//       );
//     }
//   }, []);

//   return (<div className='checkoutWrapper'>
//     {message ? <Message message={message} /> : 
//     <>
//      <section>
//     <div className="product">
//       <img
//         src="https://i.imgur.com/EHyR2nP.png"
//         alt="The cover of Stubborn Attachments"
//       />
//       <div className="description">
//         <h3>Stubborn Attachments</h3>
//         <h5>$20.00</h5>
//       </div>
//     </div>

   
//       <button  onClick={() => submitHandler()}>
//         Checkout
//       </button>
//   </section>
//     <ProductDisplay vd={()=>submitHandler()}/>
//     </>
//     }
//   </div>)
// }

// export default Checkout

// const submitHandler = async () => {
//   await axios.post('http://localhost:5003/create-checkout-session', {
//     line_items: {
//       quantity: 1,
//       price_data: {
//         currency: 'usd',
//         unit_amount: 100,
//         product_data: {
//           name: "Appoimnent",
//           description: "AppinmentSchdule",
//           images: ["https://doccure.dreamguystech.com/react/template/210634dca875b5880520c51b4577e6aa.jpg"]
//         }
//       }
//     }
//   }).then(res => {
//     console.log("RES", res)
//     //setRoomName(res.data.room.uniqueName);
//   }).catch(error => {
//     console.log(error);
//   })
// }
// const ProductDisplay = ({vd}) => (
//   <section>
//     <div className="product">
//       <img
//         src="https://i.imgur.com/EHyR2nP.png"
//         alt="The cover of Stubborn Attachments"
//       />
//       <div className="description">
//         <h3>Stubborn Attachments</h3>
//         <h5>$20.00</h5>
//       </div>
//     </div>

   
//       <button  onClick={() => vd}>
//         Checkout
//       </button>
//   </section>
// );

// const Message = ({ message }) => (
//   <section>
//     <p>{message}</p>
//   </section>
// );

