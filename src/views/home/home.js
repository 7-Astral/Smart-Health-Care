import React, { useState } from 'react'
import './Home.scss'
import { Carousel } from 'rsuite';
import DoctorCard from "../../components/DoctorCard/DoctorCard";
import HeroSlider, { Overlay, Slide, MenuNav } from "hero-slider";
import AnimatedSlider from "../../components/AnimatedSlider/AnimatedSlider";
import { Button, TextField } from '@mui/material';
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import doc from "../../assets/Image/doc.png"
import doc2 from "../../assets/Image/doc2.png"
import i1 from "../../assets/Image/i1.jpg"

import AnimatedLCard from '../../components/AnimatedLCard/AnimatedLCard';
import { width } from '@mui/system';
import { Link } from 'react-router-dom';
const bogliasco = "https://i.imgur.com/Gu5Cznz.jpg";
const countyClare = "https://i.imgur.com/idjXzVQ.jpg";
const craterRock = "https://i.imgur.com/8DYumaY.jpg";
const giauPass = "https://i.imgur.com/8IuucQZ.jpg";

function Home() {
  const [loc, setLoc] = useState("");
  const [gender, setGender] = useState("");
  const [dept, setDept] = useState("");
  return (
    <div className='homeContainer'>


      <HeroSlider
        height={"70vh"}
        autoplay
        controller={{
          initialSlide: 1,
          slidingDuration: 400,
          slidingDelay: 80,
          onSliding: (nextSlide) =>
            console.debug("onSliding(nextSlide): ", nextSlide),
          onBeforeSliding: (previousSlide, nextSlide) =>
            console.debug(
              "onBeforeSliding(previousSlide, nextSlide): ",
              previousSlide,
              nextSlide
            ),
          onAfterSliding: (nextSlide) =>
            console.debug("onAfterSliding(nextSlide): ", nextSlide)
        }}
      >
        <Overlay>
          <div className="HeroWrapper">
            <h1 className='HeroTitle'>Smart Health Solution</h1>
            <h2 className='HeroSubTitle'>
              Every day we bring hope to millions of children in the world's hardest places as a sign of God's unconditional love.
            </h2>

          </div>
        </Overlay>

        <Slide
          label="Giau Pass - Italy"
          background={{
            backgroundImageSrc: i1
          }}
        />

        <Slide
          shouldRenderMask
          label="Bogliasco - Italy"
          background={{
            backgroundImageSrc: bogliasco
          }}
        />

        <Slide
          shouldRenderMask
          label="County Clare - Ireland"
          background={{
            backgroundImageSrc: countyClare
          }}
        />

        <Slide
          shouldRenderMask
          label="Crater Rock, OR - United States"
          background={{
            backgroundImageSrc: craterRock
          }}
        />

        {/* <MenuNav /> */}
      </HeroSlider>

        <AnimatedLCard/>
      {/* <div className="conatainer">
        <Carousel autoplay className="custom-slider">
          <img src="https://via.placeholder.com/600x250/8f8e94/FFFFFF?text=1" height="650" />
          <img src="https://via.placeholder.com/600x250/8f8e94/FFFFFF?text=2" height="650" />
          <img src="https://via.placeholder.com/600x250/8f8e94/FFFFFF?text=3" height="650" />
          <img src="https://via.placeholder.com/600x250/8f8e94/FFFFFF?text=4" height="650" />
          <img src="https://via.placeholder.com/600x250/8f8e94/FFFFFF?text=5" height="650" />
        </Carousel>
      </div> */}

      <div className='specialities-section' style={{ backgroundColor: "#1B5D92" }}>
        <div style={{ position: 'absolute', width: "100%" }}>
          <img src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678034823/shc/shape1_wt7yjg.png" alt="" style={{ position: 'absolute', top: "-110px", left: "0px", maxWidth: "100%" }} />
          <img src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678034823/shc/shape2_xccalh.png" alt="" style={{ position: 'absolute', top: "-110px", right: "0px", maxWidth: "100%", zIndex: 1 }} />
        </div>
        <div className='container'>
          <div className='row'>
            <div className='col-md-6' style={{ marginBottom: "30px" }}>
              <h2 style={{ color: "#fff", fontWeight: "700", fontSize: "26px" }}>
                Browse by Specialities
              </h2>
              <p style={{ color: "#fff" }}>Find experienced doctors across all specialties</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>UroLogy</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>UroLogy</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>

            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>UroLogy</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>UroLogy</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>Cardiologist</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>Neurology</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>Dentist</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6'>
              <div className='specialist-card hvr-bounce-to-right'>
                <div className='specialist-img'>
                  <img style={{ maxWidth: "100%" }} src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678035989/shc/image_iwwp6m.png" alt="" />
                </div>
                <div className='specialist-info'>
                  <h4>Orthopedic</h4>
                  <p>21 Doctor</p>
                </div>
                <div className='specialist-nav'>
                  <div className='l'>
                    <ArrowCircleRightIcon />
                  </div>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>

      <h2 style={{ textAlign: 'center', marginTop: "20px" }}> <span style={{ color: "#0071DC" }}>::::::</span> Book Our Best Doctor <span style={{ color: "#0071DC" }}>::::::</span></h2>
      {/* <DoctorCard /> */}

      <AnimatedSlider />
      <div style={{ backgroundColor: "#F8FCFF", padding: "60px" }}>
        <div className='container'>
          <div className='row sd1c'>
            <div className='col-md-6 col-lg-6'>
              <div className='doctor-detail' style={{ position: 'relative' }}>
                <h4>ARE YOU A DOCTOR?</h4>
                <p>The service allows you to get maximum visibility online and to manage appointments and contacts coming from the site, in a simple and fast way.</p>
                <Button className='btn1'>Book Now</Button>
                <img src={doc} alt="" style={{ position: 'absolute', bottom: 0, right: 0, height: 250 }} />
              </div>
            </div>
            <div className='col-md-6 col-lg-6'>
              <div className='doctor-detail' style={{ backgroundColor: "rgba(6, 59, 111, 1)",position:'relative' }}>
                <h4>ARE YOU A PATIENT?</h4>
                <p>The service allows you to get maximum visibility online and to manage appointments and contacts coming from the site, in a simple and fast way.</p>
                <Button className='btn1'>Book Now</Button>
                <img src={doc2} alt="" style={{ position: 'absolute', bottom: 0, right: 0, height: 250 }} />

              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ----------------------------------------- */}
    </div>
  )
}

export default (Home)