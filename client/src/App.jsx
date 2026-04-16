import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const API_URL = import.meta.env.VITE_API_URL;

  // New state variables
  const [profileImage, setProfileImage] = useState("https://via.placeholder.com/150");
  const [imageInput, setImageInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const roles = ["Frontend Developer", "React Expert", "UI Enthusiast", "Creative Coder"];

  useEffect(() => {
    fetch(`${API_URL}/projects`)
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error(err));
  }, []);

  // Typing animation effect
  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setTypedText((prev) => {
        if (isDeleting) {
          return fullText.substring(0, prev.length - 1);
        } else {
          return fullText.substring(0, prev.length + 1);
        }
      });

      const typingSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && typedText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum]);

  // Dark mode effect
  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  // Scroll effect for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${API_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });
    const data = await response.json();
    alert(data.message || data.error);
    if (response.ok) {
      setFormData({ name: "", email: "", message: "" });
    }
  };

  const handleImageUpdate = () => {
    if (imageInput.trim()) {
      setProfileImage(imageInput);
      setImageInput("");
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="nav-logo">My Portfolio</h2>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="profile-container">
          <img src={profileImage} alt="Profile" className="profile-image" />
        </div>
        <h1 className="hero-title">Hello, I am Reduan Islam</h1>
        <p className="hero-subtitle">
          <span className="typing-text">{typedText}</span>
          <span className="cursor">|</span>
        </p>
        <div className="image-input-container">
          <input
            type="text"
            placeholder="Paste image URL here"
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
            className="image-input"
          />
          <button onClick={handleImageUpdate} className="update-image-btn">
            Update Image
          </button>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="file-input"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="file-upload-label">
            📁 Upload from Device
          </label>
        </div>
      </section>

      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <p className="section-content">
          I am a computer science student interested in software development and
          building useful applications.
        </p>
      </section>

      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>
        <ul className="skills-list">
          <li className="skill-tag">JavaScript</li>
          <li className="skill-tag">React</li>
          <li className="skill-tag">Express</li>
          <li className="skill-tag">Node.js</li>
          <li className="skill-tag">HTML</li>
          <li className="skill-tag">CSS</li>
        </ul>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              {project.image && (
                <img src={project.image} alt={project.title} className="project-image" />
              )}
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                  GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2 className="section-title">Contact Me</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder=" "
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
            <label className="form-label">Your name</label>
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
            <label className="form-label">Your email</label>
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder=" "
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="form-input"
              required
            />
            <label className="form-label">Your message</label>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link">
              LinkedIn
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link">
              Twitter
            </a>
          </div>
          <p className="footer-text">© 2024 Yasin. All rights reserved.</p>
        </div>
      </footer>

      {showBackToTop && (
        <button className="back-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
}

export default App;