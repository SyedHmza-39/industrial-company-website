import React from 'react'
import "../../StylesCSS/HomeCSS/Slider.css"

import { Navigation, Pagination, Scrollbar, A11y, Autoplay, EffectFade } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade'; // ✅ Fade CSS import




function Slider() {
    return (

        <section className='slider-section'>
            <Swiper
                // install Swiper modules
                modules={[Navigation, Pagination, Autoplay, EffectFade]}

                slidesPerView={1}
                navigation
                loop={true}  // ✅ Loop enable - slider rukegi nahi

                effect="fade" // ✅ Fade effect enable
                fadeEffect={{
                    crossFade: true // ✅ Smooth fade transition
                }}
                autoplay={{
                    delay: 3000,  // ✅ 3 seconds me slide change (time change yahan)
                    disableOnInteraction: false,  // User click kare to bhi autoplay chalta rahe
                }}
                speed={800}  // Slide transition speed (optional)




            >
                <SwiperSlide> <div className="slider1">
                    <div className="silder-text-con">

                        <h2>
                            <span>Power</span>
                            <span> & Energy</span> <br />
                            <span>Industry</span>

                        </h2>
                        <div>
                            <button className='btn read'>READ MORE</button>
                            <button className="btn services">OUR SERVICES</button>
                        </div>
                    </div>

                </div>
                </SwiperSlide>
                <SwiperSlide> <div className="slider2">
                    <div className="silder-text-con">

                        <h2>
                            <span>Power</span>
                            <span> & Energy</span> <br />
                            <span>Industry</span>

                        </h2>
                        <div>
                            <button className='btn read'>READ MORE</button>
                            <button className="btn services">OUR SERVICES</button>
                        </div>
                    </div>

                </div>
                </SwiperSlide>


            </Swiper>



            <div className="engineering-types-container">
                <div className="engineering-con">
                    <div className="engineering-top">
                        <img src="https://preview.colorlib.com/theme/industryinc/img/icons/cogwheel.png" alt="" srcset="" />
                        <h5>Mechanical Engineering</h5>
                    </div>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est.</p>
                </div>
                <div className="engineering-con">
                    <div className="engineering-top">
                        <img src="https://preview.colorlib.com/theme/industryinc/img/icons/helmet.png" alt="" srcset="" />
                        <h5>Profesional Workers</h5>
                    </div>
                    <p>Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec consequat arcu.</p>
                </div>
                <div className="engineering-con">
                    <div className="engineering-top">
                        <img src="	https://preview.colorlib.com/theme/industryinc/img/icons/wind-engine.png" alt="" srcset="" />
                        <h5>Green Energy</h5>
                    </div>
                    <p>Sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec con-sequat arcu et commodo interdum.</p>
                </div>
                <div className="engineering-con">
                    <div className="engineering-top">
                        <img src="https://preview.colorlib.com/theme/industryinc/img/icons/pollution.png" alt="" srcset="" />
                        <h5>
                            Power Engineering</h5>
                    </div>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est.</p>
                </div>
                <div className="engineering-con">
                    <div className="engineering-top">
                        <img src="	https://preview.colorlib.com/theme/industryinc/img/icons/pumpjack.png" alt="" srcset="" />
                        <h5>Oil & Lubricants</h5>
                    </div>
                    <p>Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec consequat arcu.</p>
                </div>
                <div className="engineering-con">
                    <div className="engineering-top">
                        <img src="https://preview.colorlib.com/theme/industryinc/img/icons/light-bulb.png" alt="" srcset="" />
                        <h5>Power & Energy</h5>
                    </div>
                    <p>Sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec con-sequat arcu et commodo interdum.</p>
                </div>
            </div>
        </section>
    )
}

export default Slider