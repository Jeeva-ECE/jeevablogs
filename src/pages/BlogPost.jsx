import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { FaArrowLeft, FaCalendarAlt, FaClock, FaShare, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { getBlogPostById, blogPosts } from '../data/blogPosts';
import ReactMarkdown from 'react-markdown';
import './BlogPost.css';

function BlogPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const post = getBlogPostById(id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!post) {
        return (
            <main className="blog-post-page not-found">
                <div className="container">
                    <h1>Post Not Found</h1>
                    <p>The blog post you're looking for doesn't exist.</p>
                    <Link to="/blog" className="btn btn-primary">Back to Blog</Link>
                </div>
            </main>
        );
    }

    const relatedPosts = blogPosts.filter(p => p.id !== id).slice(0, 2);

    const shareUrl = window.location.href;
    const shareText = `Check out "${post.title}" by Jeevanantham M`;

    return (
        <main className="blog-post-page">
            {/* Hero */}
            <section className="post-hero">
                <img src={post.image} alt={post.title} className="post-hero-image" />
                <div className="post-hero-overlay"></div>
                <div className="container">
                    <button onClick={() => navigate(-1)} className="back-btn">
                        <FaArrowLeft /> Back
                    </button>
                    <div className="post-hero-content">
                        <span className="post-category">{post.category}</span>
                        <h1 className="post-title">{post.title}</h1>
                        <div className="post-meta">
                            <span><FaCalendarAlt /> {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                            <span><FaClock /> {post.readTime}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="post-content">
                <div className="container">
                    <article className="post-article">
                        <div className="post-body">
                            <ReactMarkdown
                                components={{
                                    img: ({ node, ...props }) => (
                                        <figure className="post-image">
                                            <img {...props} loading="lazy" />
                                            {props.alt && <figcaption>{props.alt}</figcaption>}
                                        </figure>
                                    ),
                                    code: ({ node, inline, className, children, ...props }) => {
                                        if (inline) {
                                            return <code className="inline-code" {...props}>{children}</code>;
                                        }
                                        return (
                                            <pre className="code-block">
                                                <code className={className} {...props}>{children}</code>
                                            </pre>
                                        );
                                    },
                                    h2: ({ node, ...props }) => <h2 className="post-heading" {...props} />,
                                    h3: ({ node, ...props }) => <h3 className="post-subheading" {...props} />,
                                    p: ({ node, ...props }) => <p className="post-paragraph" {...props} />,
                                    ul: ({ node, ...props }) => <ul className="post-list" {...props} />,
                                    ol: ({ node, ...props }) => <ol className="post-list ordered" {...props} />,
                                    blockquote: ({ node, ...props }) => <blockquote className="post-quote" {...props} />,
                                    table: ({ node, ...props }) => (
                                        <div className="table-wrapper">
                                            <table {...props} />
                                        </div>
                                    )
                                }}
                            >
                                {post.content}
                            </ReactMarkdown>
                        </div>

                        {/* Share */}
                        <div className="post-share">
                            <span className="share-label"><FaShare /> Share this article:</span>
                            <div className="share-buttons">
                                <a
                                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="share-btn linkedin"
                                >
                                    <FaLinkedin /> LinkedIn
                                </a>
                                <a
                                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="share-btn twitter"
                                >
                                    <FaTwitter /> Twitter
                                </a>
                            </div>
                        </div>
                    </article>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <aside className="related-posts">
                            <h3>Related Articles</h3>
                            <div className="related-grid">
                                {relatedPosts.map((relPost) => (
                                    <Link to={`/blog/${relPost.id}`} className="related-card" key={relPost.id}>
                                        <img src={relPost.image} alt={relPost.title} />
                                        <div className="related-content">
                                            <span className="related-category">{relPost.category}</span>
                                            <h4>{relPost.title}</h4>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </aside>
                    )}
                </div>
            </section>
        </main>
    );
}

export default BlogPost;
