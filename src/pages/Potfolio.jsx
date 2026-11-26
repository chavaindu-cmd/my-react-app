
import { useState } from "react";
import ProjectCard from "../Components/Project.jsx";
import Popup from "../Components/popup.jsx";

function Portfolio() {

  const [showProjects, setShowProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [search, setSearch] = useState("");

  const projects = [
    {
      name: "Neon Bar",
      screenshot: "/src/assets/Index-page-photo.png",
      description: "A website for a bar.",
      tech: "HTML, CSS",
      learned: "How to create website layouts.",
      role: "Group project",
      challenges: "Creating responsive navigation.",
      github: "https://github.com/"
    },

    {
      name: "Typing Speed Game",
      screenshot: "/src/assets/typing-game1.png",
      description: "A game where users type words before time runs out.",
      tech: "HTML, CSS, JavaScript",
      learned: "JavaScript functions, timers and DOM manipulation.",
      role: "Individual project",
      challenges: "Checking typed words and managing the timer.",
      github: "https://github.com/"
    },

    {
      name: "Book Library App",
      screenshot: "/src/assets/book-library3.png",
      description: "An app to add books and mark them as read.",
      tech: "HTML, CSS, JavaScript",
      learned: "Arrays, objects, functions and array methods.",
      role: "Individual project",
      challenges: "Adding books and updating their read status.",
      github: "https://github.com/"
    }
  ];

   const filteredProjects = projects.filter((project) => {

    const searchText = search.toLowerCase();

    return (
      project.name.toLowerCase().includes(searchText) ||
      project.tech.toLowerCase().split(", ").some((language) =>
        language.includes(searchText)
      )
    );
  });

  return (
    <div className="portfolio">

      <h1>My Portfolio</h1>

      <button onClick={() => {
        setShowProjects(!showProjects);
        setSelectedProject(null);
        setSearch("");
       }}>
        {showProjects ? "Hide Projects" : "Preview Projects"}
      </button>

     {showProjects && (
        <div>

          <input
            type="text"
            placeholder="Search projects or languages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="projects-container">

            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={index}
                name={project.name}
                screenshot={project.screenshot}
                description={project.description}
                onClick={() => setSelectedProject(project)}
              />
            ))}

          </div>

          {filteredProjects.length === 0 && (
            <p>No projects found!</p>
          )}

        </div>
      )}

      {selectedProject && (
        <Popup
          {...selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

    </div>
  );
}

export default Portfolio;
