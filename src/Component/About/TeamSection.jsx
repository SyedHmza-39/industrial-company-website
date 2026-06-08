import React from 'react'
import "../../StylesCSS/About/TeamSection.css"
function TeamSection() {
    return (
        <section className='TeamSection-section'>

            <h2>Our Amazing Team</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor. Donec consequat arcu et commodo interdum. Vivamus posuere lorem lacus.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est.</p>

            <div className="TeamSection-down">
                <div className="TeamSection-con">

                    <img src="https://preview.colorlib.com/theme/industryinc/img/team/1.jpg.webp" alt="" srcset="" />
                    <h3>Michael Smith</h3>
                    <p>Engeneer Chemist</p>
                    <button>SEE C.V</button>
                </div>
                <div className="TeamSection-con">

                    <img src="https://preview.colorlib.com/theme/industryinc/img/team/2.jpg.webp" alt="" srcset="" />
                    <h3>Jessica Steing</h3>
                    <p>Engeneer Chemist</p>
                    <button>SEE C.V</button>
                </div>
                <div className="TeamSection-con">

                    <img src="https://preview.colorlib.com/theme/industryinc/img/team/3.jpg.webp" alt="" srcset="" />
                    <h3>Chris Williams</h3>
                    <p>Engeneer Chemist</p>
                    <button>SEE C.V</button>
                </div>
            </div>

        </section>
    )
}

export default TeamSection