import React, { useState, useRef, useEffect } from 'react';
import {
  X, Check, ShoppingCart, BarChart2, Package, FileText, CreditCard, PieChart,
  Users, Building, Cpu, ArrowRight, ShoppingBag, MessageCircle
} from 'lucide-react';
import './Projects.css';

const PROJECTS = [
  {
    id: 'valance-international',
    title: 'Valance International',
    subtitle: 'Digital Transformation with Odoo ERP',
    client: 'Valance International',
    industry: 'Auto Parts Distribution',
    usersCount: '10+',
    technology: 'Odoo Enterprise',
    description: 'Implemented a complete Odoo ERP solution covering Sales, Purchase, Inventory, Accounting, E-Invoicing, Reporting, and WhatsApp workflows.',
    technologies: ['Odoo Enterprise', 'ERP Implementation', 'Inventory Management'],
    keyResult: '50% Reduction in Operational Processing Time',
    summary: 'Valance International partnered with Cad Labs to modernize operations, streamline workflows, and create a scalable ERP foundation for future growth.',
    challengeIntro: 'As Valance International expanded, manual paperwork, duplicate data entry, inventory visibility challenges, and delayed operational workflows began limiting efficiency. The business required a centralized platform capable of supporting growth while improving operational accuracy and visibility.',
    challenges: ['Manual paperwork', 'Duplicate data entry', 'Inventory inaccuracies', 'Limited stock visibility', 'Delayed order processing'],
    solutions: [
      { title: 'Sales', icon: 'ShoppingCart' },
      { title: 'Purchase', icon: 'ShoppingBag' },
      { title: 'Inventory', icon: 'Package' },
      { title: 'Accounting', icon: 'CreditCard' },
      { title: 'Reporting', icon: 'PieChart' },
      { title: 'WhatsApp Integration', icon: 'MessageCircle' },
    ],
    architecture: {
      title: 'Beyond Software Implementation',
      description: 'Cad Labs analyzed years of operational data, redesigned product categorization structures, standardized inventory data, and migrated legacy information into a scalable ERP-ready architecture. Rather than simply transferring records, the project focused on improving how business data would be organized, maintained, and utilized for future reporting, automation, and operational growth.',
      workflow: ['Legacy System', 'Data Analysis', 'Data Cleansing', 'Category Optimization', 'Odoo ERP', 'Reporting & Insights'],
    },
    metrics: [
      { label: 'Reduction in Operational Processing Time', value: '50%' },
      { label: 'Paper Documents Per Transaction', value: '6 → 0' },
      { label: 'Business Users Enabled', value: '10+' },
      { label: 'Inventory Visibility', value: 'Real-Time' },
    ],
    resultsList: ['Faster order processing', 'Better inventory accuracy', 'Reduced human errors', 'Improved reporting', 'Faster invoice generation'],
    screenshots: ['Sales Orders', 'Inventory Dashboard', 'Product Catalog', 'Purchase Orders', 'Invoice Generation', 'Reports & Analytics'],
    testimonial: 'Client testimonial will be added soon.',
  },
];

const ICONS = {
  ShoppingCart, ShoppingBag, Package, CreditCard, PieChart, MessageCircle, BarChart2, FileText,
};

function ProjectIcon({ name, size = 20 }) {
  const Icon = ICONS[name] || Package;
  return <Icon size={size} />;
}

export default function Projects() {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const detailRef = useRef(null);

  useEffect(() => {
    if (selectedProjectId && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedProjectId]);

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId);

  return (
    <div className="projects-page">
      <header className="page-hero section-dark">
        <div className="container hero-inner">
          <div className="brand-badge reveal">
            <img src="/brand-icon.svg" alt="" />
          </div>
          <span className="eyebrow reveal">Case Studies</span>
          <h1 className="display reveal">Completed Projects &amp; Case Studies</h1>
          <p className="body-lg text-secondary reveal">
            Explore how we've helped businesses across various industries transform their
            operations through intelligent CRM and ERP solutions.
          </p>
        </div>
      </header>

      <section className="section section-light">
        <div className="container">
          <div className="project-list">
            {PROJECTS.map((project) => {
              const isSelected = selectedProjectId === project.id;
              return (
                <button
                  type="button"
                  key={project.id}
                  className={`project-summary-card reveal${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setSelectedProjectId(isSelected ? null : project.id)}
                >
                  <div className="project-summary-head">
                    <span className="section-label">{project.industry}</span>
                    <h2 className="headline">{project.client}</h2>
                    <p className="project-summary-subtitle text-secondary">{project.subtitle}</p>
                  </div>

                  <p className="row-body text-secondary">{project.description}</p>

                  <div className="tech-tags-list">
                    {project.technologies.map((tech) => (
                      <span className="tech-tag-pill" key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-meta-row">
                    <span><Building size={15} /> {project.industry}</span>
                    <span><Users size={15} /> {project.usersCount} users</span>
                    <span><Cpu size={15} /> {project.technology}</span>
                  </div>

                  <span className="link-arrow">
                    {isSelected ? 'Close Case Study' : 'View Case Study'} <ArrowRight size={16} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {activeProject && (
        <div ref={detailRef} className="case-study-detail section-surface">
          <div className="container">
            <button
              className="case-study-close"
              onClick={() => setSelectedProjectId(null)}
              aria-label="Close case study"
              type="button"
            >
              <X size={18} />
            </button>

            {/* Overview */}
            <div className="case-study-section case-study-overview">
              <span className="section-label">Case Study Overview</span>
              <h2 className="display">{activeProject.client}</h2>
              <h3 className="headline overview-subtitle">{activeProject.subtitle}</h3>

              <div className="overview-meta">
                <div><span className="meta-label">Industry</span><span className="meta-value">{activeProject.industry}</span></div>
                <div><span className="meta-label">Technology</span><span className="meta-value">{activeProject.technology}</span></div>
              </div>

              <div className="overview-summary-row">
                <p className="body-lg text-secondary">{activeProject.summary}</p>
                <div className="overview-key-result">
                  <span className="key-result-value text-gradient">{activeProject.keyResult.split(' ')[0]}</span>
                  <span className="key-result-label">{activeProject.keyResult.split(' ').slice(1).join(' ')}</span>
                </div>
              </div>
            </div>

            {/* Challenge */}
            <div className="case-study-section">
              <span className="section-label">The Challenge</span>
              <div className="challenge-grid">
                <p className="body-lg text-secondary">{activeProject.challengeIntro}</p>
                <ul className="plain-list">
                  {activeProject.challenges.map((challenge) => (
                    <li key={challenge}><span className="bullet-dot" />{challenge}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Solution */}
            <div className="case-study-section">
              <span className="section-label">The Solution</span>
              <h3 className="headline">Implementation Overview</h3>
              <div className="solution-grid">
                {activeProject.solutions.map((sol) => (
                  <div className="solution-item" key={sol.title}>
                    <div className="tile-icon"><ProjectIcon name={sol.icon} size={22} /></div>
                    <span className="row-title">{sol.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture */}
            {activeProject.architecture && (
              <div className="case-study-section">
                <span className="section-label">Consulting &amp; Architecture</span>
                <h3 className="headline">{activeProject.architecture.title}</h3>
                <p className="body-lg text-secondary architecture-desc">{activeProject.architecture.description}</p>
                <div className="workflow-row">
                  {activeProject.architecture.workflow.map((step, idx) => (
                    <React.Fragment key={step}>
                      <span className="workflow-step">{step}</span>
                      {idx < activeProject.architecture.workflow.length - 1 && (
                        <ArrowRight size={16} className="workflow-arrow" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Results */}
            <div className="case-study-section">
              <span className="section-label">The Results</span>
              <h3 className="headline">Business Impact</h3>
              <div className="metrics-row">
                {activeProject.metrics.map((metric) => (
                  <div key={metric.label}>
                    <span className="metric-value">{metric.value}</span>
                    <span className="metric-label text-secondary">{metric.label}</span>
                  </div>
                ))}
              </div>
              <ul className="results-list">
                {activeProject.resultsList.map((res) => (
                  <li key={res}><Check size={16} /> {res}</li>
                ))}
              </ul>
            </div>

            {/* System view */}
            <div className="case-study-section">
              <span className="section-label">System View</span>
              <h3 className="headline">Implementation Showcase</h3>
              <div className="screenshot-tags">
                {activeProject.screenshots.map((label) => (
                  <span className="screenshot-tag" key={label}>{label}</span>
                ))}
              </div>
            </div>

            {/* Feedback */}
            <div className="case-study-section case-study-feedback">
              <span className="section-label">Feedback</span>
              <p className="feedback-quote">&ldquo;{activeProject.testimonial}&rdquo;</p>
            </div>

            <div className="case-study-return">
              <button
                type="button"
                className="btn btn-ghost-light"
                onClick={() => {
                  setSelectedProjectId(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Close Case Study &amp; Return to Top
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
