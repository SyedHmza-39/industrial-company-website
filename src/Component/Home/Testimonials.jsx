import React from 'react'
import "../../StylesCSS/HomeCSS/Testimonials.css"
function Testimonials() {
    return (
        <>
            <section className='Testimonials-section'>

                <div className="Testimonials-left">
                    <img src="https://preview.colorlib.com/theme/industryinc/img/testimonial-bg.jpg" alt="" srcset="" />
                </div>
                <div className="Testimonials-right">
                    <h2>Client’s Testimonials
                    </h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec consequat arcu et commodo interdum. Vivamus posuere lorem lacus.Lorem ipsum dolor sit amet, consecte-tur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est.</p>
                    <div className="Testimonials-profile-con">
                        <img src="https://preview.colorlib.com/theme/industryinc/img/testimonial-thumb.jpg" alt="" srcset="" />
                        <div>
                            <h5>Michael Smith</h5>
                            <span>CEO Industrial INC</span>
                        </div>
                    </div>
                </div>
            </section>
            <div className="Testimonials-supply">
                <h2>We produce or supply Goods, Services, or Sources</h2>
                <button>CONTACT US</button>
            </div>
            <div className="Testimonials-produce-container">
                <div className="Testimonials-produce-left">
                    <h2>We produce or supply Goods, & Services</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec consequat arcu et commodo interdum. Vivamus posuere lorem lacus.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec consequat arcu et commodo interdum. Vivamus posuere lorem lacus.Lorem ipsum dolor sit amet, consectetur.</p>
                    <button>CONTACT US</button>
                </div>
                <div className="Testimonials-produce-right">
                    <img src="https://preview.colorlib.com/theme/industryinc/img/video-box.jpg.webp" alt="" srcset="" />
                </div>
            </div>

        </>
    )
}

export default Testimonials