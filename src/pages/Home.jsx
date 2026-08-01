import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, Cloud, Database, Car, CheckCircle, Code, Workflow,
  Shield, Zap, Building2, HeartPulse, ShoppingBag, TrendingUp,
  Award, Layers, FileCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const STATS = [
  { value: 30, suffix: '%', label: 'Faster Processing Time' },
  { value: 20, suffix: '%', label: 'Revenue Growth for Clients' },
  { value: 100, suffix: '%', label: 'Certified Salesforce & Odoo Team' },
  { value: 6, suffix: '', label: 'Industries We Specialize In' },
];

const HERO_WORDS = [
  'Not Your Spreadsheets',
  'Not Your Guesswork',
  'Not Your Manual Work',
  'Not Your Data Silos',
];

function HeroCyclingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_WORDS.length);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="text-gradient hero-cycle-word" key={index}>
      {HERO_WORDS[index]}
    </span>
  );
}

function StatNumber({ value, suffix }) {
  const ref = useRef(null);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [display, setDisplay] = useState(() => (reduceMotion ? value : 0));

  useEffect(() => {
    if (reduceMotion) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    let started = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const duration = 1100;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(value * eased));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, reduceMotion]);

  return (
    <span ref={ref} className="stat-number text-gradient">
      {display}{suffix}
    </span>
  );
}

const WHY_ROWS = [
  {
    icon: Layers,
    title: "We Recommend What's Right for You",
    short: 'Honest guidance on Salesforce vs Odoo — no bias, no upsell, just what fits your business.',
    long: "We're not tied to one platform. We look at your workflows, team size, and budget, then recommend whichever platform actually fits — so you invest in the right tool, not the one that pays us more.",
  },
  {
    icon: TrendingUp,
    title: 'Built Around Your Bottom Line',
    short: "Less busywork, faster sales, happier customers — that's the goal of every system we build.",
    long: "Every system we design is judged by one thing: does it save your team time, help you close deals faster, and keep customers happier. If it doesn't move those numbers, we don't build it.",
  },
  {
    icon: Workflow,
    title: 'Ready to Grow With You',
    short: 'Systems that keep working as you add more staff, products, or locations.',
    long: "We build your CRM and ERP to handle far more data, users, and transactions than you need today — so you won't be stuck rebuilding from scratch as your business grows.",
  },
  {
    icon: Shield,
    title: 'Numbers You Can Actually Trust',
    short: 'Clean, accurate data behind every report and automation — decisions are never a guessing game.',
    long: 'We clean up and safeguard your data from day one, so every dashboard, report, and automated workflow you rely on shows you the truth, not a guess.',
  },
  {
    icon: Zap,
    title: "We Don't Disappear After Launch",
    short: 'Ongoing support, updates, and fixes — your systems keep running smoothly long after go-live.',
    long: "Once you're live, we stay on: fixing issues fast, rolling out updates, and fine-tuning performance so your systems keep running smoothly for years, not just the first month.",
  },
  {
    icon: Award,
    title: 'Real Experts, Not Just Developers',
    short: 'Certified Salesforce and Odoo specialists who understand your business, not just code.',
    long: 'Our team holds official Salesforce and Odoo certifications and has hands-on experience turning messy, real-world business processes into clean, automated systems.',
  },
];

const INDUSTRIES = [
  { icon: Car, title: 'Automotive', body: 'Parts inventory, service bays, appointments, and vehicle coordination for dealerships and repair hubs.' },
  { icon: Building2, title: 'Real Estate', body: 'Listings, lead tracking, and deal closings synced directly into Salesforce pipelines.' },
  { icon: HeartPulse, title: 'Healthcare', body: 'Patient communication portals and coordination dashboards with secure, organized records.' },
  { icon: Database, title: 'Manufacturing', body: 'BOM, production planning, and work centers linked to real-time inventory and supply chain.' },
  { icon: ShoppingBag, title: 'E-Commerce', body: 'Storefront synced with Odoo inventory or Salesforce CRM across every sales channel.' },
  { icon: TrendingUp, title: 'Finance', body: 'Secure pipelines for portfolios, validation checks, and compliant customer records.' },
];

const SALESFORCE_ROWS = [
  { icon: CheckCircle, title: 'Strategic Consulting', body: 'Guidance on selecting clouds and designing processes to optimize Salesforce ROI.' },
  { icon: Code, title: 'Development & Customization', body: 'Tailoring your CRM with custom Apex code, LWC, workflows, and AppExchange integration.' },
  { icon: Workflow, title: 'Cloud Implementation', body: 'End-to-end setup and deployment of Sales, Service, Marketing, and Revenue clouds.' },
];

const ODOO_ROWS = [
  { icon: CheckCircle, title: 'Full-Service Setup', body: 'Seamless rollout of Odoo modules including Sales, CRM, Inventory, and Accounting.' },
  { icon: Code, title: 'Python Customization', body: 'Developing custom Odoo modules and tailoring native workflows to fit your operations.' },
  { icon: Workflow, title: 'System Integrations', body: 'Connecting Odoo with third-party marketplaces, shipping carriers, and payment channels.' },
];

const METHODOLOGY = [
  { step: '01', title: 'Discovery', body: 'We map your current processes and document exact functional requirements.' },
  { step: '02', title: 'Architecture', body: 'We design a scalable data structure and map out API integrations.' },
  { step: '03', title: 'Build & Config', body: 'Certified developers configure modules and build interactive dashboards.' },
  { step: '04', title: 'Testing & QA', body: 'Functional, data validation, and load tests guarantee system reliability.' },
  { step: '05', title: 'Go-Live', body: 'Secure deployment, hands-on training, and staff adoption support.' },
];

const TESTIMONIALS = [
  { quote: 'Cad Labs transformed our digital workflow, delivering a seamless integration that cut processing time by 30%.', name: 'Liam Patel', role: 'Head of Operations, NovaTech Solutions' },
  { quote: 'Their expertise in Salesforce redesign increased our lead conversion rate dramatically, boosting quarterly revenue by 20%.', name: 'Sofia Delgado', role: 'VP of Sales, BrightEdge Solutions' },
  { quote: 'The custom document generator streamlined our reporting process, reducing manual effort by hours each week.', name: 'Aarav Kapoor', role: 'CTO, Pinnacle Infra Group' },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero — dark, full-bleed */}
      <header className="hero-section section-dark">
        <div className="hero-watermark" aria-hidden="true">
          <div className="hero-watermark-drift">
            <img src="/brand-icon.svg" className="hero-watermark-mark" alt="" />
          </div>
        </div>
        <div className="hero-content container">
          <h1 className="hero-title">
            Run Your Business,<br />
            <HeroCyclingWord />
          </h1>
          <p className="hero-subtitle text-secondary">
            We build the CRM and ERP systems — powered by Salesforce and Odoo — that take the
            manual work off your team's plate, so sales close faster, orders don't fall through
            the cracks, and you always know what's happening in your business.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn btn-primary">
              Explore Services <ArrowRight size={18} />
            </Link>
            <Link to="/projects" className="btn btn-ghost-dark">View Projects</Link>
          </div>
        </div>
      </header>

      {/* Industries ticker — its own breathing-room strip, separate from the hero */}
      <div className="industries-ticker section-dark">
        <div className="hero-ticker" aria-hidden="true">
          <div className="hero-ticker-track">
            {[...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES].map(({ title }, i) => (
              <span className="hero-ticker-item" key={`${title}-${i}`}>{title}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Stat bar — light surface strip, numbers count up into view */}
      <section className="stat-bar section-surface">
        <div className="container stat-bar-inner">
          {STATS.map(({ value, suffix, label }) => (
            <div className="stat-item reveal" key={label}>
              <StatNumber value={value} suffix={suffix} />
              <span className="stat-label text-secondary">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Why Cad Labs — light, borderless row list */}
      <section className="section section-light">
        <div className="container">
          <div className="section-heading reveal">
            <h2 className="display">Why Businesses Choose Cad Labs</h2>
            <p className="body-lg text-secondary">No jargon, no vendor bias — just systems that make your day-to-day easier and your business easier to run.</p>
          </div>
          <div className="row-list row-list-grid">
            {WHY_ROWS.map(({ icon: Icon, title, short, long }) => (
              <div className="row-item reveal" key={title}>
                <div className="row-icon"><Icon size={19} /></div>
                <div>
                  <h3 className="row-title">{title}</h3>
                  <p className="row-body text-secondary">
                    <span className="mobile-short">{short}</span>
                    <span className="desktop-copy">{long}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries — dark, compact tiles (visually distinct from the row list above) */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-heading reveal">
            <h2 className="display">Built for Businesses Like Yours</h2>
            <p className="body-lg text-secondary">Whatever you sell or service, we've likely already solved the same problems for a business like yours.</p>
          </div>
          <div className="tile-grid">
            {INDUSTRIES.map(({ icon: Icon, title, body }) => (
              <div className="tile reveal" key={title}>
                <div className="tile-icon"><Icon size={20} /></div>
                <h3 className="row-title">{title}</h3>
                <p className="row-body text-secondary">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Platforms — light surface, side-by-side comparison columns */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-heading reveal">
            <h2 className="display">Our Core Platforms</h2>
            <p className="body-lg text-secondary">We leverage industry-leading platforms to build scalable, efficient, and powerful systems for your enterprise.</p>
          </div>

          <div className="platform-columns">
            <div className="platform-column reveal">
              <div className="platform-header">
                <Cloud size={22} />
                <h3 className="headline">Salesforce CRM</h3>
              </div>
              <div className="row-list">
                {SALESFORCE_ROWS.map(({ icon: Icon, title, body }) => (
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

            <div className="platform-column reveal">
              <div className="platform-header">
                <Database size={22} />
                <h3 className="headline">Odoo ERP</h3>
              </div>
              <div className="row-list">
                {ODOO_ROWS.map(({ icon: Icon, title, body }) => (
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
          </div>

          <div className="text-center platform-cta">
            <Link to="/services" className="btn btn-ghost-light">View All Service Details</Link>
          </div>
        </div>
      </section>

      {/* GST + Odoo highlight strip */}
      <section className="gst-strip section-light">
        <div className="container">
          <div className="gst-strip-inner reveal">
            <div className="tile-icon gst-icon"><FileCheck size={20} /></div>
            <div className="gst-strip-copy">
              <span className="gst-strip-tag">New</span>
              <p>
                <strong>GST Portal, Fully Integrated with Odoo.</strong> File, reconcile, and manage GST
                without ever leaving your ERP.
              </p>
            </div>
            <Link to="/services#gst-odoo-integration" className="link-arrow">
              Learn More <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Methodology — dark, connected step timeline */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-heading reveal">
            <h2 className="display">A Proven Consulting Framework</h2>
            <p className="body-lg text-secondary">From initial business discovery to post-launch optimization, our systematic methodology ensures your project is delivered on schedule and with absolute quality.</p>
          </div>
          <div className="timeline">
            {METHODOLOGY.map(({ step, title, body }) => (
              <div className="timeline-step reveal" key={step}>
                <span className="timeline-dot">{step}</span>
                <h3 className="row-title">{title}</h3>
                <p className="row-body text-secondary">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials — light, plain quotes (no card boxes) */}
      <section className="section section-light">
        <div className="container">
          <div className="section-heading reveal">
            <h2 className="display">What Our Clients Say</h2>
            <p className="body-lg text-secondary">We partner with businesses worldwide to drive technology adoption and success.</p>
          </div>
          <div className="quote-list">
            {TESTIMONIALS.map(({ quote, name, role }) => (
              <div className="quote-item reveal" key={name}>
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                <p className="quote-text">{quote}</p>
                <h4 className="quote-name">{name}</h4>
                <p className="quote-role">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA — dark full-bleed band */}
      <section className="cta-band section-dark">
        <div className="container cta-band-inner reveal">
          <h2 className="display">Ready to Stop Wrestling with Spreadsheets?</h2>
          <p className="body-lg text-secondary">Tell us about your business and we'll show you exactly how a tailored Salesforce or Odoo setup can save your team hours every week.</p>
          <a href="#contact" className="btn btn-primary">
            Get in Touch <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
