import React, { useState } from 'react'
import "../StylesCSS/Header.css"
import { FaSearch } from "react-icons/fa";
import { NavLink } from 'react-router';
function Header() {
   const [active, Setactive]= useState("")
    function Handlerbutton(){
Setactive((prev)=>!prev)
    }
    return (
        <section className='section-header'>
            <div className="header-left">
                <div className="header-left-left">
                    <img src="https://preview.colorlib.com/theme/industryinc/img/logo.png.webp" alt="" />

                </div>
                <div className={`header-left-right ${active?"active":""}`}>
                    <NavLink to={"/"} className={({isActive}) =>isActive?"active":""}>Home</NavLink>
                    <NavLink to={"About"} className={({isActive}) =>isActive?"active":"" 
                    }>About us</NavLink>
                    <NavLink to={"Solutions"} className={({isActive}) =>isActive?"active":"" 
                    }>Solutions</NavLink>
                    <NavLink to={"Blog"} className={({isActive}) =>isActive?"active":"" 
                    }>Blog</NavLink>
                    {/* <NavLink to={"/"}></NavLink> */}
                </div>
            </div>
            <div className="header-right">
                <div>
                    <img src="https://preview.colorlib.com/theme/industryinc/img/icons/phone.png" alt="" srcset="" />
                    <div className="header-h6-p">
                        <h6>+546 990221 123</h6>
                        <p>contact@industryalinc.com</p>

                    </div>
                </div>

                <div>
                    <img src="https://preview.colorlib.com/theme/industryinc/img/icons/map-marker.png" alt="" srcset="" />
                    <div className="header-h6-p">

                        <h6>Main Str, no 23</h6>
                        <p>NY, New York PK 23589</p>

                    </div>

                </div>
                <div className="svg">
                    <FaSearch style={{ color: "white", fontSize: "30px" }} />

                </div>

            </div>
            <button className='menu-button' onClick={Handlerbutton}>MENU</button>

        </section>
    )
}

export default Header