function Projects() {
  const projects = [
    {
      title: "Food Ordering Website",
      desc: "Full stack MERN app with authentication and cart system",
      link: "https://github.com/your-link"
    },
    {
      title: "Portfolio Website",
      desc: "Modern personal portfolio using React",
      link: "https://github.com/your-link"
    }
  ];

  return (
    <div>
      <h1>My Projects</h1>

      {projects.map((p, index) => (
        <div className="card" key={index}>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>

          <button onClick={() => window.open(p.link, "_blank")}>
            View Project
          </button>
        </div>
      ))}
    </div>
  );
}

export default Projects;