import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";
import SJR from './SJR.jpeg';

/* -------------------------
  Sample projects (replace images/links later)
--------------------------*/
const projectsData = [
  {
    id: 1,
    title: "Online Food Delivery Website",
    category: "Web",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    summary:
      "Responsive online food ordering system with secure checkout, search & filters, and optimized performance on mobile devices.",
    achievements: [
      "Boosted engagement by 30% via UI improvements",
      "Reduced load time by 22% (image optimization + lazy loading)"
    ],
    live: "#",
    github: "https://github.com/10-JANAKIRAMAN/react_task",
   
  },
  {
    id: 2,
    title: "Scam Detection ML Model",
    category: "ML",
    tech: ["Python", "scikit-learn", "Pandas"],
    summary:
      "End-to-end ML pipeline to detect and classify fraudulent activity using feature engineering and ensemble models.",
    achievements: [
      "Improved detection accuracy by 25% after tuning",
      "Implemented robust confusion-matrix analysis and reporting"
    ],
    live: "#",
    github: "#",
    
  },
  {
    id: 3,
    title: "Interactive React App",
    category: "React",
    tech: ["React", "Hooks", "Context API", "CSS"],
    summary:
      "Component-driven React app containing a calculator, product catalogue, cart and weather finder — built with reusability and testing in mind.",
    achievements: [
      "Created reusable ProfileCard component with props",
      "Implemented client-side routing and modular structure"
    ],
    live: "#",
    github: "#",
    
  }
];

/* -------------------------
  Modal (Project Details)
--------------------------*/
function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-modal="true"
        role="dialog"
      >
        <motion.div
          className="modal-card"
          initial={{ y: 40, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 30, opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h4>{project.title}</h4>
              <small className="secondary-text">{project.category} • {project.tech.join(" · ")}</small>
            </div>
            <button className="btn btn-sm btn-outline-secondary" onClick={onClose} aria-label="Close modal">
              ✕
            </button>
          </div>

          <div className="modal-body mt-3">
            <div className="modal-images mb-3">
              {project.images && project.images.length > 0 ? (
                project.images.map((src, idx) => (
                  <img key={idx} src={src} alt={`${project.title} screenshot ${idx + 1}`} className="modal-img" />
                ))
              ) : (
                <div className="placeholder-img">No preview</div>
              )}
            </div>

            <p>{project.summary}</p>

            <div className="mb-2">
              {project.tech.map((t) => (
                <span className="badge bg-info text-dark me-2 mb-2" key={t}>{t}</span>
              ))}
            </div>

            <ul>
              {project.achievements.map((a, i) => (
                <li key={i} className="small">{a}</li>
              ))}
            </ul>

            <div className="mt-3 d-flex gap-2">
              {project.live && (
                <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">Live Demo</a>
              )}
              {project.github && (
                <a className="btn btn-outline-secondary" href={project.github} target="_blank" rel="noopener noreferrer">Source</a>
              )}
              <button className="btn btn-light" onClick={() => window.print()}>Print</button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* -------------------------
  ProjectCard component (reusable)
--------------------------*/
function ProjectCard({ project, onOpen }) {
  return (
    <motion.div
      className="col-md-4"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* <div className="card project-card h-100 p-3" data-aos="fade-up"> */}
        <div className="d-flex align-items-center mb-3">
          
          <div>
            <h5 className="mb-0">{project.title}</h5>
            <p className="lead secondary-text">{project.category}</p>
          </div>
        </div>

        <p className="small secondary-text">{project.summary}</p>

        <div className="mt-auto">
          <div className="mb-2">
            {project.tech.slice(0, 3).map((t) => (
              <span key={t} className="badge bg-light text-dark me-1">{t}</span>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <button onClick={() => onOpen(project)} className="btn btn-sm btn-outline-info">View</button>
            <div>
              {project.github && <a className="btn btn-sm btn-link" href={project.github} target="_blank" rel="noopener noreferrer">Code</a>}
            </div>
          </div>
        </div>
      {/* </div> */}
    </motion.div>
  );
}

/* -------------------------
  Main App
--------------------------*/
function App() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
    // load theme
    const saved = localStorage.getItem("portfolio-theme");
    setDark(saved === null ? true : saved === "dark");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light-mode", !dark);
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  const filtered = filter === "All" ? projectsData : projectsData.filter(p => p.category === filter);

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top bg-dark shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">MY PORTFOLIO</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto me-2">
              {["Home", "About", "Skills", "Experience", "Projects", "Contact"].map(item => (
                <li className="nav-item" key={item}>
                  <a className="nav-link" href={`#${item.toLowerCase()}`}>{item}</a>
                </li>
              ))}
            </ul>
            <div className="d-flex align-items-center">
              <button
                className="btn btn-sm btn-outline-light me-2"
                onClick={() => setDark(d => !d)}
                aria-label="Toggle theme"
                title="Toggle Dark/Light"
              >
                {dark ? "🌗" : "🌞"}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header id="home" className="hero container" data-aos="fade-down">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="display-5 fw-bold">
              Hi, I'm <span className="text-info">Janakiraman</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lead secondary-text">
              Front-End Developer • Application Developer • Trainer • HR & Project Coordinator
            </motion.p>

            <div className="mt-3">
              <a href="#projects" className="btn btn-primary btn-lg me-2">View Projects</a>
              <a href="/Ram.pdf" className="btn btn-outline-light btn-lg" download>Download Resume</a>
            </div>
          </div>

          <div className="col-lg-5 text-center">
            <div className="profile-card p-3 d-inline-block" data-aos="zoom-in">
               <img src={SJR} alt="Ram" className="rounded-circle profile-img" />

              <h5 className="mt-2 mb-0">Janakiraman S</h5>
              <small className="secondary-text">Chennai, Tamil Nadu</small>
              <div className="d-flex gap-2 justify-content-center mt-3">
                <a href="mailto:janaki10snd@gmail.com" className="btn btn-sm btn-light">Email</a>
                <a href="https://github.com/10-JANAKIRAMAN/react_task" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-light">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="container my-5" data-aos="fade-right">
        <h3>About</h3>
        <p className="lead secondary-text">Versatile professional with hands-on experience in application development, HR coordination and project management. Built healthcare apps, coordinated projects for UNICEF, and trained students across colleges. I focus on building solutions with measurable impact and on mentoring learners to excel.</p>
      </section>

      {/* Skills */}
      <section id="skills" className="container my-5" data-aos="fade-up">
        <h3>Skills</h3>
        <div className="mt-3 d-flex flex-wrap">
          {["HTML5","CSS3","JavaScript","React","Bootstrap","Python","Team Leadership","Project Coordination"].map(s => (
            <div key={s} className="skill-pill me-2 mb-2">{s}</div>
          ))}
        </div>
      </section>

      {/* Experience timeline */}
      <section id="experience" className="container my-5" data-aos="fade-up">
        <h3>Experience</h3>
        <div className="timeline mt-3">
          <div className="timeline-item">
            <h5>Senior Software Engineer — Neural Schema Pvt Ltd</h5>
            <small className="secondary-text">Apr 2025 – Jun 2025</small>
            <p className="small">Worked on scalable features and integrations for edtech platforms.</p>
          </div>
          <div className="timeline-item">
            <h5>HR Coordinator — Guvi Geeks Network</h5>
            <small className="secondary-text">Feb 2024 – Jan 2025</small>
            <p className="small">Managed learner screening, onboarding & placement orientation sessions.</p>
          </div>
          <div className="timeline-item">
            <h5>Application Developer — SIMS Hospital</h5>
            <small className="secondary-text">Aug 2023 – Feb 2024</small>
            <p className="small">Built a multi-hospital management app with real-time metrics and exports.</p>
          </div>
          {/* ... additional items */}
        </div>
      </section>

      {/* Projects with filtering */}
      <section id="projects" className="container my-5" data-aos="fade-up">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Projects & Case Studies</h3>
          <div>
            {["All","Web","ML","React"].map(c => (
              <button key={c}
                className={`btn btn-sm me-2 ${filter === c ? "btn-info" : "btn-outline-info"}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {filtered.map(p => (
            <ProjectCard key={p.id} project={p} onOpen={setSelected} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container my-5" data-aos="fade-up">
        <h3>Contact</h3>
        <form className="row g-3 mt-2" onSubmit={(e) => { e.preventDefault(); alert("Thanks — I will get back to you shortly."); }}>
          <div className="col-md-6"><input className="form-control" placeholder="Name" required /></div>
          <div className="col-md-6"><input type="email" className="form-control" placeholder="Email" required /></div>
          <div className="col-12"><textarea className="form-control" rows="4" placeholder="Message" required /></div>
          <div className="col-12"><button className="btn btn-info">Send Message</button></div>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-3 secondary-text">
        © {new Date().getFullYear()} Janakiraman S — Built with React & Bootstrap
      </footer>

      {/* Floating Download Resume Button (FAB) */}
      <a href="file:///C:/Users/user/Desktop/Ram_Frontend_Resume_Updated.pdf" download className="fab" title="Download Resume">⬇️ CV</a>

      {/* Project Modal */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;

git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/10-JANAKIRAMAN/Portfolio.git
git push -u origin main