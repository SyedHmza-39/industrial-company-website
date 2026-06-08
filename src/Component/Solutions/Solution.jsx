import React from 'react'
import PageTopSector from '../PageTopSector'
import Services from './Services'
import Reasearch from './Reasearch'

function Solution() {
    return (
        <section className="solution-section">
            <PageTopSector name={"Our Solutions"} />
            <Services />
            <Reasearch />
            <div className="Testimonials-supply">
                <h2>We produce or supply Goods, Services, or Sources</h2>
                <button>CONTACT US</button>
            </div>
        </section>
    )
}

export default Solution