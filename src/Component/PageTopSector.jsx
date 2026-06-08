import React from 'react'
import "../StylesCSS/PageTopSector.css"
function PageTopSector({name}) {
  return (
   <section className='PageTopSector-section'>
    <h2>{name}</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin est. Nam ornare ipsum ac accumsan auctor.</p>
    <button>CONTACT US</button>
   </section>
  )
}

export default PageTopSector