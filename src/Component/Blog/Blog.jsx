import React from 'react'
import EngineeringBlog from './EngineeringBlog'
import PageTopSector from '../PageTopSector'
import "../../StylesCSS/BlogCSS/Blog.css"
function Blog() {
    return (
        <section className='section-blog'>
            <PageTopSector name={"Blog"} />
            <EngineeringBlog />
            <div className="Testimonials-supply">
                <h2>We produce or supply Goods, Services, or Sources</h2>
                <button>CONTACT US</button>
            </div>

        </section>
    )
}

export default Blog