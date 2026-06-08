import React from 'react'
import Construction from './Construction'
import Milestones from './Milestones'
import TeamSection from './TeamSection'
import PageTopSector from '../PageTopSector'

function About() {
  return (
    <section className='about-section'>
      <PageTopSector name={"About"} />
      <Construction />
      <Milestones />
      <TeamSection />
      <div className="Testimonials-supply">
        <h2>We produce or supply Goods, Services, or Sources</h2>
        <button>CONTACT US</button>
      </div>
    </section>
  )
}

export default About