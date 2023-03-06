import React, { useEffect, useState } from 'react'
import './Checkout.scss'

function Checkout() {
  const [message, setMessage] = useState("");
  const submitHandler=async()=>{
  //   axios.post('http://localhost:5003/create-checkout-session', { priceID:""}).then(res => {
  //     console.log("RES", res)
  //     //setRoomName(res.data.room.uniqueName);
  // }).catch(error => {
  //     console.log(error);
  // })
  }
  useEffect(() => {
    // Check to see if this is a redirect back from Checkout
    const query = new URLSearchParams(window.location.search);

    if (query.get("success")) {
      setMessage("Order placed! You will receive an email confirmation.");
    }

    if (query.get("canceled")) {
      setMessage(
        "Order canceled -- continue to shop around and checkout when you're ready."
      );
    }
  }, []);

  return (<div className='checkoutWrapper'>
    {message ? <Message message={message} /> : <ProductDisplay />
    }
  </div>)
}

export default Checkout


const ProductDisplay = () => (
  <section>
    <div className="product">
      <img
        src="https://i.imgur.com/EHyR2nP.png"
        alt="The cover of Stubborn Attachments"
      />
      <div className="description">
        <h3>Stubborn Attachments</h3>
        <h5>$20.00</h5>
      </div>
    </div>
    
    <form action="http://localhost:5003/create-checkout-session" method="POST">
      <button type="submit">
        Checkout
      </button>
    </form>
  </section>
);

const Message = ({ message }) => (
  <section>
    <p>{message}</p>
  </section>
);

