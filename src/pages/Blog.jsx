import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarAlt, FaClock } from 'react-icons/fa';
import { blogPosts } from '../data/blogPosts';
import './Blog.css';

function Blog() {
    return (
        <main className="blog-page">
            <section className="blog-header">
                <div className="container">
                    <h1 className="blog-title">Blog & Case Studies</h1>
                    <p className="blog-subtitle">
                        Deep dives into my projects, technical explorations, and lessons learned
                    </p>
                </div>
            </section>

            <section className="blog-content">
                <div className="container">
                    <div className="blog-grid">
                        {blogPosts.map((post) => (
                            <article className="blog-card" key={post.id}>
                                <Link to={`/blog/${post.id}`} className="blog-card-image">
                                    <img src={post.image} alt={post.title} loading="lazy" />
                                    <span className="blog-category">{post.category}</span>
                                </Link>
                                <div className="blog-card-content">
                                    <div className="blog-meta">
                                        <span><FaCalendarAlt /> {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                        <span><FaClock /> {post.readTime}</span>
                                    </div>
                                    <h2 className="blog-card-title">
                                        <Link to={`/blog/${post.id}`}>{post.title}</Link>
                                    </h2>
                                    <p className="blog-excerpt">{post.excerpt}</p>
                                    <Link to={`/blog/${post.id}`} className="blog-read-more">
                                        Read Article <FaArrowRight />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Blog;
