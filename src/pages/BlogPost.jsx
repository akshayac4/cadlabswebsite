import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import './Blogs.css';

const POST = {
  id: 'why-integrate-crm-erp',
  title: 'Why Integrating Your CRM and ERP is the Key to Scaling Your Business',
  author: 'The Cad Labs Team',
  date: 'May 5, 2026',
  content: `
    <h2>The Problem of Data Silos</h2>
    <p>As businesses grow, they often adopt different software solutions to handle specific tasks. Your sales team might use Salesforce to manage customer relationships, while your operations team relies on Odoo to handle inventory, accounting, and manufacturing. Over time, these disconnected systems create "data silos."</p>
    <p>When CRM (Customer Relationship Management) and ERP (Enterprise Resource Planning) systems don't talk to each other, employees spend countless hours manually entering data from one system into another. This not only wastes time but also increases the risk of costly errors.</p>

    <h2>Why Integration is the Solution</h2>
    <p>Integrating your CRM and ERP is like building a superhighway between your front-office and back-office operations. Here are the top benefits of a unified system:</p>

    <h3>1. Complete 360-Degree Customer View</h3>
    <p>When sales reps are on a call with a client, they need more than just past email interactions. With integration, they can see the client's entire order history, current account balance, and whether their latest shipment has been dispatched—all without leaving Salesforce.</p>

    <h3>2. Automated Workflows</h3>
    <p>Imagine a world where a closed-won opportunity in Salesforce automatically triggers a sales order and invoice generation in Odoo. Inventory levels are adjusted instantly, and the fulfillment team is notified immediately. This level of automation drastically reduces fulfillment times and improves customer satisfaction.</p>

    <h3>3. Accurate Forecasting and Reporting</h3>
    <p>A unified data model means your executives can finally trust the reports they are reading. Sales forecasts can be matched directly against real-time production capacities and inventory levels, allowing for smarter, data-driven decisions.</p>

    <h2>How The Cad Labs Can Help</h2>
    <p>At The Cad Labs, we specialize in bridging the gap between world-class CRM systems like Salesforce and robust ERPs like Odoo. We don't just connect APIs; we map out your unique business processes to ensure data flows exactly when and where it needs to.</p>
    <p>If you're tired of manual data entry and disjointed reports, it's time to integrate. Contact us today to learn how we can tailor a solution for your enterprise.</p>
  `,
};

export default function BlogPost() {
  const { id } = useParams();

  if (id !== POST.id) {
    return (
      <div className="section section-light">
        <div className="container blog-not-found">
          <h2 className="headline">Blog post not found.</h2>
          <Link to="/blogs" className="link-arrow"><ArrowLeft size={16} /> Back to Blogs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page section section-light">
      <div className="container blog-post-container">
        <Link to="/blogs" className="link-arrow back-link">
          <ArrowLeft size={16} /> Back to Blogs
        </Link>

        <article>
          <h1 className="display">{POST.title}</h1>
          <div className="blog-post-meta text-secondary">
            <span><User size={16} /> {POST.author}</span>
            <span><Calendar size={16} /> {POST.date}</span>
          </div>
          <div className="blog-content-body" dangerouslySetInnerHTML={{ __html: POST.content }} />
        </article>
      </div>
    </div>
  );
}
