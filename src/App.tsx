import './App.css'

const skills = [
  'Python',
  'Django',
  'Django REST Framework',
  'PostgreSQL',
  'SQL',
  'React',
  'TypeScript',
  'AWS',
  'Docker',
  'Git',
  'CI/CD',
  'Microservices',
]

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="brand">
          Nelson Amaya<span>.</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact" className="nav-contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">
            <p className="eyebrow">SOFTWARE ENGINEER · PYTHON BACKEND & INTEGRATIONS</p>

            <h1>
              Building reliable
              <br />
              <span>backend systems</span>
              <br />
              for the modern web.
            </h1>

            <p className="hero-description">
              Hi, I'm Nelson Amaya. Python Backend Developer focused on
              building scalable APIs, microservices, database solutions
              and cloud integrations.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore my work
              </a>

              <a
                href="https://github.com/Javi9011"
                target="_blank"
                rel="noreferrer"
                className="button button-secondary"
              >
                GitHub ↗
              </a>
            </div>

            <div className="hero-location">
              <span className="status-dot"></span>
              Based in Toronto, Canada · Open to opportunities
            </div>
          </div>

          <div className="hero-card">
            <div className="terminal-header">
              <span></span>
              <span></span>
              <span></span>
              <p>backend.py</p>
            </div>

            <div className="terminal-code">
              <p><span className="code-purple">class</span> <span className="code-blue">Developer</span>:</p>
              <p className="indent"><span className="code-purple">def</span> __init__(self):</p>
              <p className="indent-2">self.name = <span className="code-green">"Nelson Amaya"</span></p>
              <p className="indent-2">self.role = <span className="code-green">"Backend Engineer"</span></p>
              <p className="indent-2">self.language = <span className="code-green">"Python"</span></p>
              <p className="indent-2">self.focus = [</p>
              <p className="indent-3"><span className="code-green">"APIs"</span>,</p>
              <p className="indent-3"><span className="code-green">"Microservices"</span>,</p>
              <p className="indent-3"><span className="code-green">"Cloud Architecture"</span></p>
              <p className="indent-2">]</p>
              <p className="code-comment"># Always building something better.</p>
            </div>
          </div>
        </section>

        <section id="about" className="content-section">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>Engineering solutions, not just writing code.</h2>
          <p className="section-description">
            With 7+ years of experience in software development, I specialize
            in backend engineering, REST API development, database design
            and system integrations. I enjoy turning complex requirements
            into reliable and maintainable software.
          </p>
        </section>

        <section id="skills" className="content-section">
          <p className="eyebrow">02 / TECHNICAL SKILLS</p>
          <h2>Technologies I work with.</h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-item" key={skill}>
                <span>✦</span> {skill}
              </div>
            ))}
          </div>
        </section>

        
        <section id="projects" className="content-section">
          <p className="eyebrow">03 / FEATURED PROJECTS</p>
          <h2>Building solutions with real-world impact.</h2>
          <p className="section-description">
            A selection of software solutions and web applications,
            combining backend engineering, scalable architectures
            and modern frontend development.
          </p>

          <article className="project-card">
            <div className="project-number">01</div>

            <div className="project-content">
              <p className="project-type">
                FULL STACK · MICROSERVICES · CLOUD
              </p>

              <h3>PrintControl</h3>

              <p>
                A printer fleet management platform designed to centralize
                customer and contract administration, equipment tracking,
                maintenance operations and automated alerts.
              </p>

              <p>
                Built with a distributed architecture using independent
                Django REST Framework backend services and a React frontend.
                The platform uses PostgreSQL with Neon and is deployed on Render.
              </p>

              <div className="project-screenshot">
                <img
                  src="/images/printcontrol-dashboard.png"
                  alt="PrintControl dashboard showing printer fleet management metrics"
                />
                <p>PrintControl · Main Dashboard</p>
              </div>


              <h4 className="project-subtitle">Key Features</h4>

              <ul className="project-features">
                <li>Customer and contract management</li>
                <li>Printer fleet and equipment tracking</li>
                <li>Monthly counter readings and usage monitoring</li>
                <li>Automated alerts and maintenance management</li>
                <li>Contract validity and quota monitoring</li>
              </ul>

              <h4 className="project-subtitle">Technology Stack</h4>

              <div className="project-tags">
                <span>Python</span>
                <span>Django</span>
                <span>Django REST Framework</span>
                <span>React</span>
                <span>TypeScript</span>
                <span>PostgreSQL</span>
                <span>Neon</span>
                <span>Render</span>
                <span>Git</span>
              </div>

              <div className="project-actions">
                <a
                  href="https://github.com/Javi9011"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  Explore GitHub ↗
                </a>
              </div>
            </div>
          </article>

            <div className="architecture-section">
              <h4 className="project-subtitle">System Architecture</h4>

              <div className="architecture-frontend">
                <span>FRONTEND</span>
                <h3>React + TypeScript</h3>
                <a href="https://github.com/Javi9011/printcontrol-ms-frontend"
                  target="_blank" rel="noreferrer">
                  View repository ↗
                </a>
              </div>

              <div className="architecture-connector">↓</div>

              <div className="architecture-grid">
                <div className="architecture-service">
                  <h3>Clientes</h3>
                  <p>Customers & Contracts</p>
                  <a href="https://github.com/Javi9011/printcontrol-ms-clientes"
                    target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>

                <div className="architecture-service">
                  <h3>Equipos</h3>
                  <p>Printer Fleet Management</p>
                  <a href="https://github.com/Javi9011/printcontrol-ms-equipos"
                    target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>

                <div className="architecture-service">
                  <h3>Alertas</h3>
                  <p>Automated Notifications</p>
                  <a href="https://github.com/Javi9011/printcontrol-ms-alertas"
                    target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>

                <div className="architecture-service">
                  <h3>Mantenimiento</h3>
                  <p>Maintenance Management</p>
                  <a href="https://github.com/Javi9011/printcontrol-ms-mantenimiento"
                    target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>
              </div>

              <div className="architecture-connector">↓</div>

              <div className="architecture-database">
                <span>DATABASE</span>
                <h3>PostgreSQL · Neon</h3>
                <p>Shared database with independent schemas</p>
              </div>
            </div>

        </section>

        <article className="project-card">
          <div className="project-number">02</div>

          <div className="project-content">
            <p className="project-type">
              CORPORATE WEBSITE · FRONTEND DEVELOPMENT
            </p>

            <h3>EITECH SAS</h3>

            <p>
              A modern corporate website developed for EITECH SAS,
              a Colombian technology company specializing in managed
              printing services, equipment leasing, technical support
              and technology solutions.
            </p>

            <p>
              Designed and developed to establish a professional digital
              presence, showcase the company's services and provide
              a responsive browsing experience across desktop and mobile devices.
            </p>

            <h4 className="project-subtitle">Key Features</h4>

            <ul className="project-features">
              <li>Modern corporate design and responsive layouts</li>
              <li>Company profile and business information</li>
              <li>Managed printing and equipment leasing services</li>
              <li>Technical support and technology product sections</li>
              <li>Contact information and business communication channels</li>
            </ul>

            <h4 className="project-subtitle">Technology Stack</h4>

            <div className="project-tags">
              <span>React</span>
              <span>TypeScript</span>
              <span>Vite</span>
              <span>Tailwind CSS</span>
              <span>JavaScript</span>
              <span>Responsive Design</span>
              <span>Git</span>
            </div>

            <div className="project-actions">
              <a
                href="https://www.eitech.com.co/"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Visit Live Website ↗
              </a>

              <a
                href="https://github.com/Javi9011/eitech-web"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Source Code ↗
              </a>
            </div>
          </div>
        </article>



        
        <section id="experience" className="content-section">
          <p className="eyebrow">04 / EXPERIENCE</p>
          <h2>Professional journey.</h2>

          <p className="section-description">
            Building software solutions, developing backend systems and
            delivering technology-driven business applications.
          </p>

          <div className="experience-timeline">

            <article className="experience-card">
              <div className="experience-marker"></div>
              <div className="experience-header">
                <div>
                  <h3>TecnoNorte Solutions</h3>
                  <p className="experience-role">Full Stack / Python Developer</p>
                </div>
                <span className="experience-date">Feb 2026 – Present</span>
              </div>
              <p className="experience-description">
                Developing full stack applications and backend solutions
                using Python, modern web technologies and API integrations.
              </p>
              <div className="experience-tags">
                <span>Python</span>
                <span>Django</span>
                <span>React</span>
                <span>API Integration</span>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-marker"></div>
              <div className="experience-header">
                <div>
                  <h3>Brinks</h3>
                  <p className="experience-role">Backend Python Developer</p>
                </div>
                <span className="experience-date">May 2023 – Jan 2026</span>
              </div>
              <p className="experience-description">
                Backend development focused on Python applications,
                API integrations, database operations and enterprise
                software solutions.
              </p>
              <div className="experience-tags">
                <span>Python</span>
                <span>Django</span>
                <span>REST APIs</span>
                <span>SQL</span>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-marker"></div>
              <div className="experience-header">
                <div>
                  <h3>Spring</h3>
                  <p className="experience-role">Full Stack Developer</p>
                </div>
                <span className="experience-date">Jan 2022 – Apr 2023</span>
              </div>
              <p className="experience-description">
                Full stack application development, combining frontend
                interfaces with backend services and database integration.
              </p>
              <div className="experience-tags">
                <span>Python</span>
                <span>JavaScript</span>
                <span>Web Development</span>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-marker"></div>
              <div className="experience-header">
                <div>
                  <h3>Eitech</h3>
                  <p className="experience-role">Software Developer</p>
                </div>
                <span className="experience-date">Nov 2017 – May 2022</span>
              </div>
              <p className="experience-description">
                Software development and maintenance, contributing to
                business applications and technical solutions.
              </p>
              <div className="experience-tags">
                <span>Python</span>
                <span>SQL</span>
                <span>Software Development</span>
              </div>
            </article>

          </div>
        </section>

        
        <section id="education" className="content-section">
          <p className="eyebrow">05 / EDUCATION & CERTIFICATIONS</p>
          <h2>Learning is part of the journey.</h2>

          <div className="education-grid">
            <div className="education-column">
              <h3 className="education-heading">Academic Background</h3>

              <article className="education-card">
                <span className="education-date">2020 – 2021</span>
                <h4>Specialist in Management Information Systems</h4>
                <p>University of Cundinamarca</p>
              </article>

              <article className="education-card">
                <span className="education-date">2012 – 2020</span>
                <h4>Computer Science Engineer</h4>
                <p>University of Cundinamarca</p>
              </article>

              <article className="education-card">
                <span className="education-date">2022</span>
                <h4>Python Web Application Development</h4>
                <p>National University of Colombia · Diploma</p>
              </article>
            </div>

            <div className="education-column">
              <h3 className="education-heading">Certifications & Professional Training</h3>

              <article className="education-card">
                <span className="education-date">IBM · Coursera</span>
                <h4>IBM Data Analyst Professional Certificate</h4>
                <p>Data analysis, SQL, Python and data visualization</p>
              </article>

              <article className="education-card">
                <span className="education-date">IBM</span>
                <h4>Python for Data Science, AI & Development</h4>
                <p>Python programming and data science fundamentals</p>
              </article>

              <article className="education-card">
                <span className="education-date">IBM</span>
                <h4>Python Project for Data Science</h4>
                <p>Practical Python projects and data analysis</p>
              </article>

              <article className="education-card">
                <span className="education-date">IBM</span>
                <h4>Databases and SQL for Data Science</h4>
                <p>Database querying and SQL fundamentals</p>
              </article>

              <article className="education-card">
                <span className="education-date">IBM</span>
                <h4>Data Analysis with Python</h4>
                <p>Data manipulation and analysis with Python</p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <p className="eyebrow">06 / CONTACT</p>
          <h2>Let's build something great together.</h2>
          <p>
            Interested in working together or discussing a software
            engineering opportunity? Let's connect.
          </p>

          <div className="hero-actions">
            <a
              href="https://www.linkedin.com/in/nelsonamayag/"
              target="_blank"
              rel="noreferrer"
              className="button button-primary"
            >
              Connect on LinkedIn ↗
            </a>

            <a
              href="https://github.com/Javi9011"
              target="_blank"
              rel="noreferrer"
              className="button button-secondary"
            >
              GitHub ↗
            </a>

            <a
              href="/documents/Nelson-Amaya-CV.pdf"
              download="Nelson-Amaya-CV.pdf"
              className="button button-secondary"
            >
              <span>↓</span> Download My CV
            </a>

          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Nelson Amaya. Built with React & TypeScript.</p>
      </footer>
    </div>
  )
}

export default App
