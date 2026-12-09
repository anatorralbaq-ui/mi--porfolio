import projects from "../data/projects.js";

export default function projectsList() {
  const container = document.querySelector("#projects-list");

  if (!container) return;

  container.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <h3>${project.name}</h3>

          <p>${project.description}</p>

          <div class="project-tags">
            ${project.technologies
              .map((technology) => `<span>${technology}</span>`)
              .join("")}
          </div>

          <div class="project-links">
            <a href="${project.github}" target="_blank" rel="noopener noreferrer">
              Ver en GitHub
            </a>

            ${
              project.demo
                ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">
                    Demo en Vivo
                  </a>`
                : ""
            }
          </div>
        </article>
      `
    )
    .join("");
}