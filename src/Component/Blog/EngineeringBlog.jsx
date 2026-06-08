import React, { useState } from 'react';
import { Search, Phone, User, FolderOpen, MessageSquare } from 'lucide-react';
// import './Blog.css';

export default function Blog() {
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        'Metal Industry Process',
        'Agricultural Engineering',
        'Green Energy Process',
        'Chemical Research',
        'Oil Extractions Process',
        'Manufacturing Process'
    ];

    const sidebarPosts = [
        {
            id: 1,
            title: 'All you need to know about Oil',
            date: '08 Feb, 2019',
            image: 'https://preview.colorlib.com/theme/industryinc/img/blog/recent-post/1.jpg'
        },
        {
            id: 2,
            title: 'All you need to know about Oil',
            date: '08 Feb, 2019',
            image: 'https://preview.colorlib.com/theme/industryinc/img/blog/recent-post/2.jpg'
        },
        {
            id: 3,
            title: 'All you need to know about Oil',
            date: '08 Feb, 2019',
            image: 'https://preview.colorlib.com/theme/industryinc/img/blog/recent-post/3.jpg'
        }
    ];

    const mainPosts = [
        {
            id: 1,
            title: 'All you need to know about Engineering',
            date: '08 Feb, 2019',
            author: 'James Smith',
            category: 'Industry',
            comments: 3,
            image: 'https://preview.colorlib.com/theme/industryinc/img/blog/1.jpg',
            excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin eros quis, blandit sollicitudin. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin.'
        },
        {
            id: 2,
            title: 'Green Energy for everyone',
            date: '08 Feb, 2019',
            author: 'James Smith',
            category: 'Industry',
            comments: 3,
            image: 'https://preview.colorlib.com/theme/industryinc/img/blog/2.jpg',
            excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin eros quis, blandit sollicitudin. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin.'
        },
        {
            id: 3,
            title: 'Industrial Equipment & Machinery',
            date: '08 Feb, 2019',
            author: 'James Smith',
            category: 'Industry',
            comments: 3,
            image: 'https://preview.colorlib.com/theme/industryinc/img/blog/3.jpg',
            excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin eros quis, blandit sollicitudin. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque orci purus, sodales in est quis, blandit sollicitudin.'
        }
    ];

    return (
        <div className="blog-container">
            <div className="blog-main-content">
                <div className="blog-grid">
                    {/* Sidebar */}
                    <div className="blog-sidebar">
                        {/* Search */}
                        <div className="blog-card">
                            <div className="search-box">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="search-input"
                                />
                                <button className="search-button">
                                    <Search size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="blog-card">
                            <div className="">
                                <div className="yellow-bar"></div>
                                <h2 className="section-title">Categories</h2>
                            </div>
                            <ul className="category-list">
                                {categories.map((category, index) => (
                                    <li key={index} className="category-item">
                                        <a href="#" className="category-link">{category}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Recent Posts */}
                        <div className="blog-card">
                            <div className="section-header">
                                <div className="yellow-bar"></div>
                                <h2 className="section-title">Recent Posts</h2>
                            </div>
                            <div>
                                {sidebarPosts.map((post) => (
                                    <div key={post.id} className="sidebar-post">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="sidebar-post-image"
                                        />
                                        <div className="sidebar-post-content">
                                            <h3 className="sidebar-post-title">{post.title}</h3>
                                            <span className="date-tag">{post.date}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Card */}
                        <div className="contact-card">
                            <h2 className="contact-title">Contact Us for Help</h2>
                            <p className="contact-text">
                                Quisque orci purus, sodales in est quis, blandit sollicitudin eros. Nam cursus at accumsan suscipit. Donec consequat arcu commodo, interdum.
                            </p>

                            <div className="contact-info">
                                <Phone size={20} color="#fbbf24" />
                                <div>
                                    <div className="contact-detail">+156 89569221 123</div>
                                    <div className="contact-detail">info@industrytech.com</div>
                                </div>
                            </div>

                            <a href="#" className="contact-link">
                                Send us a message
                            </a>
                        </div>

                        {/* Download Brochure */}
                        <button className="download-button">
                            DOWNLOAD BROCHURE
                        </button>
                    </div>

                    {/* Main Content */}
                    <div className="main-area">
                        {mainPosts.map((post) => (
                            <article key={post.id} className="post-card">
                                <div className="post-image-container">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="post-image"
                                    />
                                    <span className="post-date">{post.date}</span>
                                </div>

                                <div className="post-content">
                                    <div className="post-meta">
                                        <span className="meta-item">
                                            <User size={16} color="#fbbf24" />
                                            <span className="meta-text">by {post.author}</span>
                                        </span>
                                        <span className="meta-item">
                                            <FolderOpen size={16} color="#fbbf24" />
                                            <span className="meta-text">in {post.category}</span>
                                        </span>
                                        <span className="meta-item">
                                            <MessageSquare size={16} color="#fbbf24" />
                                            <span className="meta-text">{post.comments} Comments</span>
                                        </span>
                                    </div>

                                    <h2 className="post-title">{post.title}</h2>
                                    <p className="post-excerpt">{post.excerpt}</p>
                                    <button className="read-more-button">READ MORE</button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}