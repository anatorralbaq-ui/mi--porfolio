
import cheatsheets from "../data/cheatsheets.js";

const renderCheatsheets = () => {
  const container = document.getElementById("cheatsheets-list");

  if (!container) return;

  container.innerHTML = cheatsheets
    .map(
      (cheatsheet) => `
        <a href="${cheatsheet.link}" class="skill-card cheatsheet-card">
          <div class="cheatsheet-icon">
            <img
              src="${
                cheatsheet.icon === "css3"
                  ? "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
                  : `https://cdn.simpleicons.org/${cheatsheet.icon}/${cheatsheet.color}`
              }"
              alt="Icono de ${cheatsheet.name}"
              width="48"
              height="48"
            >
          </div>

          <h3>${cheatsheet.name}</h3>
          <p>Consulta la guía de ${cheatsheet.name}</p>
        </a>
      `
    )
    .join("");
};

export default renderCheatsheets;

