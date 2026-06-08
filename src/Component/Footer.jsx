import React from 'react'
import "../StylesCSS/Footer.css";
function Footer() {
    return (
        <section className='footer-section'>
            <div className="footer-con-top">
                <div className="footer-con">
                    <img src="https://preview.colorlib.com/theme/industryinc/img/logo-light.png.webp" alt="" srcset="" />
                    <p>Lorem ipsum dolor sit amet, consec-tetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec consequat arcu et commodo interdum.</p>
                </div>
                <div className="footer-con">
                    <h2>Useful Resources</h2>
                    <div>
                        <p>Jobs Vacancies</p>
                        <p>Client Testimonials</p>
                        <p>Green  Energy</p>
                        <p>Chemical Research</p>
                        <p>Oil Extractions</p>
                        <p>About our Work</p>
                    </div>
                </div>
                <div className="footer-con">
                    <h2>Our Solutions</h2>
                    <div>
                        <p>Metal Industry</p>
                        <p>Agricultural Engineering</p>
                        <p>Green  Energy</p>
                        <p>Chemical Research</p>
                        <p>Oil Extractions</p>
                        <p>Manufactoring</p>
                    </div>
                </div>
                <div className="footer-con">
                    <h2>
                        Contact Us
                    </h2>
                    <div>
                        <p>Main Str, no 23 NY,
                            <br />
                            New York PK 23589
                        </p>
                        <p>
                            +546 990221 123
                            <br />
                            contact@industryalinc.com
                        </p>
                        <input type="text" placeholder='Search' />
                    </div>

                </div>
            </div>
            <div className="footer-con-down">
                <div className="footer-con-downleft">
                    Copyright © 2025 All rights reserved | This template is made with  by  Colorlib</div>
                <div className="footer-con-downright">
                    <p>Home</p>
                    <p>About us</p>
                    <p> Solutions</p>
                    <p>Blog</p>
                    <p>Contact</p>
                </div>
            </div>
        </section>
    )
}

export default Footer