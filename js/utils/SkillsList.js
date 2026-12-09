import skills from "../data/skills.js";

export default function skillsList() {
  const container = document.querySelector("#skills-list");

  // En contacto.html y about.html no existe esta lista.
  // Por eso, si no la encuentra, termina sin hacer nada.
  if (!container) return;

  const skillsDominadas = skills.filter(
    (skill) => skill.state === "dominada"
  );

  container.innerHTML = skillsDominadas
    .map(
      (skill) => `
        <article class="skill-card">
          <img src="${skill.icon}" alt="" width="48" height="48">
          <h3>${skill.name}</h3>
          <p><strong>Nivel:</strong> ${skill.level}</p>
          <p>${skill.description}</p>
          <ul>
            ${skill.tags.map((tag) => `<li>${tag}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}
