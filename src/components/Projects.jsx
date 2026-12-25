import "./Projects.css";

const projectsData = [
  {
    id: "analog-clock",
    image: "Analog.png",
    title: "Analog Clock",
    description: "A real-time analog clock with a sleek UI based on standard web time functions.",
    features: ["Real-time", "Responsive UI"],
    githubUrl: "https://github.com/tanisk23/Analog-Clock",
    demoUrl: "https://analog-clock-sigma-brown.vercel.app"
  },
  {
    id: "calculator",
    image: "/Calculator.png",
    title: "Calculator",
    description: "A functional calculator app covering basic arithmetic operations with an intuitive layout.",
    features: ["Math Logic", "Clean UI"],
    githubUrl: "https://github.com/tanisk23/Calculator",
    demoUrl: "https://calculator-6mw6.vercel.app"
  },
  {
    id: "weather",
    image: "Weather.jpeg",
    title: "Weather App",
    description: "A simple weather web application that provides real-time weather updates for any location.",
    features: ["Weather Updates", "Simple UI"],
    githubUrl: "https://github.com/tanisk23/Weather-App",
    demoUrl: "https://weather-app-t24t.vercel.app/"
  },
  {
    id: "currency",
    image: "/Currency.png",
    title: "Currency Converter",
    description: "A web application that converts currencies using real-time exchange rates through an API.",
    features: ["Currency calculation", "API"],
    githubUrl: "https://github.com/tanisk23/Currency-Convertor",
    demoUrl: "https://currency-convertor-nbuo.vercel.app/"
  },
  {
    id: "course",
    image: "course.jpeg",
    title: "Course Registration Management System",
    description: "A menu-driven Java application for registration of students in courses, manage courses, add couses, view courses, etc.",
    features: ["Course management", "OOPs based"],
    githubUrl: "https://github.com/tanisk23/Course-Registration-Management-System",
    demoUrl: "https://github.com/tanisk23/Course-Registration-Management-System"
  }
];

function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>
      <div className="project-container">

        {/* Dynamic rendering of project cards */}
        
        {projectsData.map((project) => (
          <div key={project.id} className="card">
            <img src={project.image} alt={project.title} className="project-card-image" />
            <div className="card-content">
              <h3>{project.title}</h3>
              <p className="about-project">{project.description}</p>
              
              <div className="features">
                {project.features.map((feature, idx) => (
                  <span key={idx}>{feature}</span>
                ))}
              </div>
              
              <div className="card-buttons">
                <a href={project.githubUrl} className="btn primary-btn btn-small" target="_blank" rel="noopener noreferrer">
                  <i className='bx bxl-github'></i> GitHub
                </a>
                <a href={project.demoUrl} className="btn secondary-btn btn-small" target="_blank" rel="noopener noreferrer">
                  <i className='bx bx-link-external'></i> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
