import ProjectCard from "../components/ProjectCard";
 
export default function Projects() {
  const projects = [
    {
      title: "Deluxe Room",
      desc: "Elegant room with modern interiors and extra comfort for relaxing stays.",
    },
 
    {
      title: "Family Suite",
      desc: "Large and comfortable suite designed for families and group stays.",
    },
 
    {
      title: "Executive Room:",
      desc: "Perfect for business travelers with premium workspace and luxury facilities.",
    },
  ];
 
  return (
    <section className="section">
      <h1>Projects</h1>
 
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            desc={project.desc}
          />
        ))}
      </div>
    </section>
  );
}
 
 