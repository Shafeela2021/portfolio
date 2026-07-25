import DigitalTwinChat from './components/DigitalTwinChat';

export default function HomePage() {
  return (
    <main>
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Enterprise QA | Data Reliability | AI-Driven Test Strategy</p>
          <h1>Shafeela B. Rajamohamed</h1>
          <p className="hero-text">
            Senior Software Development Engineer in Test with 15+ years of experience shaping quality strategy for large-scale data, cloud, and software systems. I build automation frameworks, validate data pipelines, and help enterprise teams ship with confidence.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/linkedin.pdf" target="_blank" rel="noreferrer">
              Download LinkedIn Resume
            </a>
            <a className="button button-secondary" href="#contact">
              Connect with Me
            </a>
          </div>
        </div>
        <div className="hero-panel">
          <div className="panel-card">
            <p className="panel-label">Current Focus</p>
            <p>Leading enterprise-grade automation for mission-critical data and cloud platforms with GenAI insights, CI/CD integration, and resilient test design.</p>
          </div>
          <div className="panel-card">
            <p className="panel-label">Industry Impact</p>
            <p>Financial services, analytics, SaaS reliability, and cross-functional data products backed by measurable quality improvement and risk reduction.</p>
          </div>
        </div>
      </header>

      <section className="section section-slate">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2>Quality engineering at the intersection of data, automation, and enterprise scale.</h2>
        </div>
        <div className="grid-3">
          <div className="feature-card">
            <h3>Strategic Quality Leadership</h3>
            <p>
              I translate complex business risks into automation strategy, design reliable test infrastructure, and align teams around measurable quality outcomes.
            </p>
          </div>
          <div className="feature-card">
            <h3>Data-Driven Automation</h3>
            <p>
              From SQL parser frameworks to ETL validation and pipeline observability, I ensure data integrity and end-to-end reliability across cloud workflows.
            </p>
          </div>
          <div className="feature-card">
            <h3>Enterprise-Ready Delivery</h3>
            <p>
              I build maintainable, scalable frameworks that integrate with CI/CD, support offshore collaboration, and drive continuous release confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <span className="section-tag">Career Journey</span>
          <h2>Major milestones across finance, analytics, and enterprise testing.</h2>
        </div>
        <div className="timeline">
          <article className="timeline-card">
            <div className="timeline-meta">
              <p className="timeline-role">Senior Software Developer in Test</p>
              <p className="timeline-company">FINRA — Rockville, MD (Remote)</p>
              <p className="timeline-date">Apr 2024 – Present</p>
            </div>
            <ul>
              <li>Created a Python/PyTest/ PySpark SQL parser framework for schema validation, data quality checks, and transformation verification.</li>
              <li>Built end-to-end automation using Java and Gherkin for complex data workflows and tested AWS EMR migration cutovers.</li>
              <li>Developed a GenAI agent for EKS cluster metrics to pinpoint bottlenecks and drive optimization through automated reporting.</li>
            </ul>
          </article>

          <article className="timeline-card">
            <div className="timeline-meta">
              <p className="timeline-role">Senior Software Developer in Test</p>
              <p className="timeline-company">Branch Metrics Inc — Palo Alto, CA</p>
              <p className="timeline-date">Jun 2021 – Jan 2024</p>
            </div>
            <ul>
              <li>Architected API automation for discovery search, integrating PostgreSQL and custom service validation using Java.</li>
              <li>Led a cross-team SDK emulation framework and operationalized Looker dashboards for debugging 100M+ hourly records.</li>
              <li>Built UI and mobile automation with Cypress, Appium, and TestNG while integrating results into TestRail and Mochawesome.</li>
            </ul>
          </article>

          <article className="timeline-card">
            <div className="timeline-meta">
              <p className="timeline-role">Senior Software Engineer in Test</p>
              <p className="timeline-company">Oportun Inc. — San Carlos, CA</p>
              <p className="timeline-date">Feb 2014 – Jun 2021</p>
            </div>
            <ul>
              <li>Delivered end-to-end UI automation using Selenium, Protractor, and Jenkins for cross-browser enterprise applications.</li>
              <li>Built API automation with Java, REST Assured, and backend reporting tools while leading QA initiatives across integration, regression, and smoke validation.</li>
              <li>Developed a Python/Django PDF extraction tool and QA dashboard tooling to support production release validation and stakeholder visibility.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section section-slate">
        <div className="section-header">
          <span className="section-tag">Future Profile</span>
          <h2>Where I am headed next.</h2>
        </div>
        <div className="future-panel">
          <p>
            I am building a career profile focused on high-impact quality engineering, enterprise automation leadership, and AI-enhanced reliability for data-intensive systems. I enjoy partnering with product, data, and engineering teams to simplify complexity, reduce risk, and ensure every release is confident.
          </p>
          <div className="future-grid">
            <div>
              <h3>Ready for</h3>
              <ul>
                <li>Senior SDET or Quality Engineering Lead</li>
                <li>Automation strategy for cloud data platforms</li>
                <li>GenAI-enabled reliability and observability</li>
              </ul>
            </div>
            <div>
              <h3>Preferred environment</h3>
              <ul>
                <li>Enterprise-grade product teams</li>
                <li>Remote or hybrid work models</li>
                <li>Data, fintech, and AI-enabled workflows</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <DigitalTwinChat />

      <section className="section">
        <div className="section-header">
          <span className="section-tag">Expertise</span>
          <h2>Tools, frameworks, and domains I rely on.</h2>
        </div>
        <div className="skill-grid">
          <div className="skill-card">
            <h3>Automation</h3>
            <p>Java, Python, JavaScript, Selenium, Cypress, Appium, PyTest, TestNG, REST Assured, Cucumber.</p>
          </div>
          <div className="skill-card">
            <h3>Data & Cloud</h3>
            <p>AWS, EMR, EKS, Airflow, PostgreSQL, Hive, Spark, Redshift, data pipeline validation.</p>
          </div>
          <div className="skill-card">
            <h3>CI/CD & DevOps</h3>
            <p>Jenkins, GitHub Actions, Docker, Kubernetes, Sauce Labs, test reporting and orchestration.</p>
          </div>
          <div className="skill-card">
            <h3>Quality Strategy</h3>
            <p>BDD, DDT, regression, smoke, integration, risk analysis, in-test observability, release readiness.</p>
          </div>
        </div>
      </section>

      <section className="section section-cta" id="contact">
        <div>
          <h2>Let’s keep the conversation forward.</h2>
          <p>
            I’m available to support enterprise automation, data reliability, and AI-driven testing initiatives. Review my profile, download the resume, or reach out to explore collaboration.
          </p>
        </div>
        <div className="cta-actions">
          <a className="button button-primary" href="mailto:shafeela.rajamohamed@gmail.com">Email me</a>
          <a className="button button-secondary" href="/linkedin.pdf" target="_blank" rel="noreferrer">View full resume</a>
        </div>
      </section>
    </main>
  );
}
