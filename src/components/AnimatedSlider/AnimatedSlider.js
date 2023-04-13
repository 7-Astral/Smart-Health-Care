import React from 'react'
import './AnimatedSlider.scss'
function AnimatedSlider() {
    return (<>
        <div className='container'>
            <section class="carousel1">

                <div class="carousel__container1">
                    <div class="carousel-item1">
                        <img
                            class="carousel-item__img"
                            src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678020897/shc/4c4edf4d3fc07e7acd8f249becdbcc04_wn9xpi.jpg"
                            alt="people"
                            style={{objectFit:"cover"}}
                        />
                        <div class="carousel-item__details">
                            <div class="controls">
                                <h5 class="carousel-item__details--title">Dr. Ruby Perrin</h5>
                            </div>
                            <h6 class="carousel-item__details--subtitle">Dentist</h6>
                        </div>
                    </div>
                    <div class="carousel-item1">
                        <img
                            class="carousel-item__img"
                            src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678442976/shc/9cdf0ed08dfc33e5e94b79128b127c36_ap7zil.jpg"
                            alt="people"
                            style={{objectFit:"cover"}}
                        />
                        <div class="carousel-item__details">
                            <div class="controls">
                                <h5 class="carousel-item__details--title">Dr. Deborah Angel</h5>
                            </div>
                            <h6 class="carousel-item__details--subtitle">Cardiology</h6>
                        </div>
                    </div>
                    <div class="carousel-item1">
                        <img
                            class="carousel-item__img"
                            src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678443228/shc/a08add3e3d4c4089e0c75101701927d1_zhsjji.jpg"
                            alt="people"
                            style={{objectFit:"cover"}}
                        />
                        <div class="carousel-item__details">
                            <div class="controls">
                                <h5 class="carousel-item__details--title">Dr. Sofia Brient</h5>
                            </div>
                            <h6 class="carousel-item__details--subtitle">Urology</h6>
                        </div>
                    </div>
                    <div class="carousel-item1">
                        <img
                            class="carousel-item__img"
                            src="https://res.cloudinary.com/dgk5l5osb/image/upload/v1678443264/shc/210634dca875b5880520c51b4577e6aa_yyilba.jpg"
                            alt="people"
                            style={{objectFit:"cover"}}
                        />
                        <div class="carousel-item__details">
                            <div class="controls">
                                <h5 class="carousel-item__details--title">Dr. Katharine Berthold</h5>
                            </div>
                            <h6 class="carousel-item__details--subtitle">Orthpedics</h6>
                        </div>
                    </div>
                    <div class="carousel-item1">
                        <img
                            class="carousel-item__img"
                            src="https://www.mclaren.org/Uploads/Public/Images/smiling-doctor.jpg"
                            alt="people"
                            style={{objectFit:"cover"}}
                        />
                        <div class="carousel-item__details">
                            <div class="controls">
                                <h5 class="carousel-item__details--title">Deborah Dam</h5>
                            </div>
                            <h6 class="carousel-item__details--subtitle">Neurology</h6>
                        </div>
                    </div>
                    <div class="carousel-item1">
                        <img
                            class="carousel-item__img"
                            src="https://t4.ftcdn.net/jpg/03/20/52/31/360_F_320523164_tx7Rdd7I2XDTvvKfz2oRuRpKOPE5z0ni.jpg"
                            alt="people"
                            style={{objectFit:"cover"}}
                        />
                        <div class="carousel-item__details">
                            <div class="controls">
                                <h5 class="carousel-item__details--title">John David</h5>
                            </div>
                            <h6 class="carousel-item__details--subtitle">Neurology</h6>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </>
    )
}

export default AnimatedSlider