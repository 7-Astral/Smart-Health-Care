import React from 'react'
import './Footer.scss'
import Oval from "../../assets/Image/Oval.png"
import Oval2 from "../../assets/Image/Oval_2.png"
function Footer() {
  return (
    <div className='FooterContainer'>
        <div className='FooterWrapper'>
            Footer
        </div>
        <img  className="Oval1" src={Oval} alt=""/>
        <img  className="Oval2" src={Oval2} alt=""/>
    </div>
  )
}

export default (Footer)