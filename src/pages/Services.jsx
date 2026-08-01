import { useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Cloud, Database, Code, Layers, Settings, CheckCircle,
  ArrowRight, Award, Users, ShieldCheck, Zap, Workflow, RefreshCw, TrendingUp,
  Receipt
} from 'lucide-react';
import './Services.css';

const SALESFORCE_SUPPORTING = [
  { icon: Users, title: 'Salesforce Consulting', body: 'Strategic guidance on cloud selection, mapping business processes, and blueprinting roadmaps to optimize Salesforce ROI.' },
  { icon: Code, title: 'Development & Customization', body: 'Tailoring your CRM with custom Apex code, Lightning Web Components (LWC), custom objects, validation rules, and automation flows.' },
  { icon: Layers, title: 'AppExchange Development', body: 'Designing, engineering, and publishing custom packages on the AppExchange marketplace, ensuring strict security review compliance.' },
  { icon: Database, title: 'Data Migration Services', body: 'Secure extraction, mapping, cleansing, validation, and migration of legacy database records to Salesforce with zero business downtime.' },
  { icon: Settings, title: 'Support & Maintenance', body: 'Proactive system monitoring, security audits, release updates, custom enhancements, and SLA-backed administrative support.' },
];

const ODOO_SUPPORTING = [
  { icon: Code, title: 'Module Customization', body: 'Custom Python development to build specialized Odoo apps and modify standard workflows to fit specific company procedures.' },
  { icon: Layers, title: 'Integration Services', body: 'Connecting Odoo seamlessly with third-party systems, e-commerce stores, payment gateways, and shipping carrier APIs.' },
  { icon: Zap, title: 'Theme Development', body: 'Designing beautiful, fully responsive website themes and optimizing backend Odoo admin UI/UX configurations.' },
  { icon: RefreshCw, title: 'Upgrade & Migration', body: 'Upgrading legacy Odoo databases and custom scripts to the latest Odoo Enterprise version, preserving data integrity.' },
  { icon: TrendingUp, title: 'Support & Tuning', body: 'Post-launch employee training, PostgreSQL server query tuning, troubleshooting, and continuous optimization support.' },
];

export default function Services() {
  const location = useLocation();
  const scrolledHashRef = useRef(null);

  useEffect(() => {
    document.title = 'Salesforce & Odoo Services | GST Odoo Integration | Cad Labs Technology LLP';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Salesforce and Odoo consulting from Cad Labs, including our GST Odoo integration for GSTR filing, e-invoicing, and GST automation software — all handled inside Odoo, without the GST portal.'
      );
    }
  }, []);

  useEffect(() => {
    if (location.hash && scrolledHashRef.current !== location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        scrolledHashRef.current = location.hash;
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location]);

  return (
    <div className="services-page">
      <header className="services-hero section-dark">
        <div className="container hero-inner">
          <div className="brand-badge reveal">
            <img src="/brand-icon.svg" alt="" />
          </div>
          <span className="eyebrow reveal">Our Services</span>
          <h1 className="display reveal">Salesforce &amp; Odoo Solutions That Drive Real Business Impact</h1>
          <p className="body-lg text-secondary reveal">
            From strategy to support, we help businesses streamline operations,
            improve customer experiences, and accelerate growth through Salesforce and Odoo.
          </p>

          <div className="trust-row reveal">
            <div className="trust-item"><span className="trust-val">8+</span><span className="trust-label text-secondary">Years Experience</span></div>
            <div className="trust-item"><span className="trust-val">50+</span><span className="trust-label text-secondary">Successful Projects</span></div>
            <div className="trust-item"><span className="trust-val">End-to-End</span><span className="trust-label text-secondary">Delivery Guarantee</span></div>
            <div className="trust-item"><span className="trust-val">Client-First</span><span className="trust-label text-secondary">Dedicated Solutions</span></div>
          </div>
        </div>
      </header>

      {/* Salesforce CRM Services */}
      <section className="section section-light platform-theme salesforce-theme">
        <div className="container">
          <div className="services-section-header reveal">
            <div>
              <div className="section-label">Salesforce CRM Services</div>
              <h2 className="headline">Build stronger customer relationships and streamline operations with the world's #1 CRM platform</h2>
            </div>
            <a href="#contact" className="btn btn-theme">
              Book a Salesforce Consultation <ArrowRight size={18} />
            </a>
          </div>

          <div className="services-layout-grid">
            <div className="feature-card reveal">
              <div className="featured-badge">Most Requested</div>
              <div className="tile-icon"><Cloud size={26} /></div>
              <h3 className="feature-card-title">Cloud Implementation</h3>
              <p className="row-body text-secondary">
                End-to-end setup, data models, configuration, and user adoption plans.
                We tailor deployment strategies that guarantee clean rollouts and high long-term utilization.
              </p>
              <div className="tech-tags-list">
                {['Sales Cloud', 'Service Cloud', 'Marketing Cloud', 'Data Cloud', 'CPQ'].map((tag) => (
                  <span className="tech-tag-pill" key={tag}>{tag}</span>
                ))}
              </div>
              <a href="#contact" className="learn-more-link">Learn More <ArrowRight size={16} /></a>
            </div>

            <div className="row-list">
              {SALESFORCE_SUPPORTING.map(({ icon: Icon, title, body }) => (
                <div className="row-item" key={title}>
                  <div className="row-icon"><Icon size={18} /></div>
                  <div>
                    <h4 className="row-title">{title}</h4>
                    <p className="row-body text-secondary">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="highlight-strip reveal">
            <div className="tile-icon highlight-icon"><Award size={20} /></div>
            <div className="highlight-copy">
              <span className="highlight-label">Success Snapshot</span>
              <p>&ldquo;Helped a manufacturing company automate sales processes and improve visibility, resulting in significantly faster operations and better reporting.&rdquo;</p>
            </div>
            <Link to="/projects" className="link-arrow">View Case Study <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Odoo ERP Services */}
      <section className="section section-dark platform-theme odoo-theme">
        <div className="container">
          <div className="services-section-header reveal">
            <div>
              <div className="section-label">Odoo ERP Services</div>
              <h2 className="headline">Comprehensive Odoo solutions to automate operations, reduce costs, and scale business efficiency</h2>
            </div>
            <a href="#contact" className="btn btn-theme">
              Talk to an Odoo Expert <ArrowRight size={18} />
            </a>
          </div>

          <div className="services-layout-grid">
            <div className="feature-card reveal">
              <div className="featured-badge">Most Requested</div>
              <div className="tile-icon"><Workflow size={26} /></div>
              <h3 className="feature-card-title">Odoo Implementation</h3>
              <p className="row-body text-secondary">
                Seamless mapping and setup of Odoo modules. We construct customized system
                architectures that streamline operational tasks and enable clear visibility.
              </p>
              <div className="tech-tags-list">
                {['Sales', 'CRM', 'Inventory', 'Purchase', 'Manufacturing', 'Accounting'].map((tag) => (
                  <span className="tech-tag-pill" key={tag}>{tag}</span>
                ))}
              </div>
              <a href="#contact" className="learn-more-link">Learn More <ArrowRight size={16} /></a>
            </div>

            <div className="row-list">
              {ODOO_SUPPORTING.map(({ icon: Icon, title, body }) => (
                <div className="row-item" key={title}>
                  <div className="row-icon"><Icon size={18} /></div>
                  <div>
                    <h4 className="row-title">{title}</h4>
                    <p className="row-body text-secondary">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="highlight-strip reveal">
            <div className="tile-icon highlight-icon"><ShieldCheck size={20} /></div>
            <div className="highlight-copy">
              <span className="highlight-label">Success Snapshot</span>
              <p>&ldquo;Implemented Odoo for an auto-parts distributor, automating operations and reducing operational effort by nearly 50%.&rdquo;</p>
            </div>
            <Link to="/projects" className="link-arrow">View Case Study <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* GST + Odoo Integration */}
      <section className="section section-surface" id="gst-odoo-integration">
        <div className="container">
          <div className="services-section-header reveal">
            <div>
              <div className="section-label">GST + Odoo Integration</div>
              <h2 className="headline">GST Compliance, Without Leaving Odoo</h2>
              <p className="row-body text-secondary">
                Most businesses juggle two systems — their ERP and the GST portal.
                We eliminate the second one entirely.
              </p>
            </div>
            <a href="#contact" className="btn btn-primary">
              See How This Works For Your Business <ArrowRight size={18} />
            </a>
          </div>

          <div className="gst-content-grid">
            <div className="reveal">
              <div className="gst-copy-row">
                <h4 className="gst-copy-label">The Problem</h4>
                <p className="row-body text-secondary">
                  Filing GSTR-1, reconciling GSTR-2B, generating e-way bills, downloading JSON files,
                  uploading them back — most finance teams do this manually, switching between their
                  books and the government portal every single time. It's slow, error-prone, and easy
                  to get wrong.
                </p>
              </div>
              <div className="gst-copy-row">
                <h4 className="gst-copy-label">What We Built</h4>
                <p className="row-body text-secondary">
                  We've built a direct integration between the GST portal and Odoo, so your entire GST
                  workflow — return filing, reconciliation, e-invoicing, and compliance tracking —
                  happens from inside Odoo. No separate logins. No manual downloads or uploads.
                  No switching tabs.
                </p>
              </div>
              <ul className="gst-feature-list">
                <li><CheckCircle size={18} /> GSTR-1 / GSTR-3B filing directly from Odoo</li>
                <li><CheckCircle size={18} /> Automated GSTR-2B reconciliation against purchase records</li>
                <li><CheckCircle size={18} /> E-invoice and e-way bill generation without portal access</li>
                <li><CheckCircle size={18} /> Real-time GST liability visibility inside your dashboard</li>
                <li><CheckCircle size={18} /> Reduced manual data entry and reconciliation errors</li>
              </ul>
            </div>

            <div className="gst-proof-callout reveal">
              <Receipt size={28} />
              <p>"Our clients no longer need to log into the GST portal at all — everything happens inside Odoo."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final conversion CTA */}
      <section className="cta-band section-dark">
        <div className="container cta-band-inner reveal">
          <h2 className="display">Ready to Transform Your Business?</h2>
          <p className="body-lg text-secondary">Let's discuss how Salesforce or Odoo can help your organization achieve its goals.</p>
          <div className="cta-band-actions">
            <a href="#contact" className="btn btn-primary">Schedule a Call</a>
            <a href="#contact" className="btn btn-ghost-dark">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
