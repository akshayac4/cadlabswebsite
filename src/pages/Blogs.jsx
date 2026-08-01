import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import './Blogs.css';

const BLOG_POSTS = [
  {
    id: 'why-integrate-crm-erp',
    title: 'Why Integrating Your CRM and ERP is the Key to Scaling Your Business',
    excerpt: "Discover how connecting Salesforce and Odoo can eliminate data silos and accelerate your company's growth.",
    author: 'The Cad Labs Team',
    date: 'May 5, 2026',
  },
  // More blog posts will go here
];

export default function Blogs() {
  return (
    <div className="blogs-page">
      <header className="page-hero section-dark">
        <div className="container hero-inner">
          <div className="brand-badge reveal">
            <img src="/brand-icon.svg" alt="" />
          </div>
          <span className="eyebrow reveal">Insights</span>
          <h1 className="display reveal">Insights &amp; Resources</h1>
          <p className="body-lg text-secondary reveal">
            Read our latest thoughts on digital transformation, cloud architecture, and industry trends.
          </p>
        </div>
      </header>

      <section className="section section-light">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <Link to={`/blogs/${post.id}`} key={post.id} className="card blog-card reveal">
                <span className="blog-card-meta text-secondary">
                  <span><User size={14} /> {post.author}</span>
                  <span><Calendar size={14} /> {post.date}</span>
                </span>
                <h2 className="row-title blog-card-title">{post.title}</h2>
                <p className="row-body text-secondary">{post.excerpt}</p>
                <span className="link-arrow">Read Article <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
