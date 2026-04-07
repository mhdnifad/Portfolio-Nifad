import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications (BCA)</h4>
                <h5>MG University, Kerala, India</h5>
              </div>
              <h3>2021–2024</h3>
            </div>
            <p>
              Completed Bachelor of Computer Applications degree, building a
              strong foundation in computer science, programming, and software
              development principles.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>Luminar TechnoLab, Cochin, Kerala</h5>
              </div>
              <h3>2024–2025</h3>
            </div>
            <p>
              Developed full-stack web applications using ASP.NET Core MVC and
              MERN Stack technologies. Designed and implemented RESTful APIs,
              built responsive UIs with React.js, Next.js, and Tailwind CSS.
              Implemented authentication, RBAC, and optimized MongoDB and SQL
              Server queries. Collaborated in Agile teams using Git/GitHub.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Full Stack (.NET & MERN Stack)</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Seeking an opportunity to apply my full-stack development skills
              and continue growing as part of a professional development team.
              Based in Dubai, UAE with immediate availability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
