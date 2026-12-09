
export default function darkMode() {
  const button = document.querySelector(".dark-mode-toggle");
  const page = document.querySelector("body");

  if (!button || !page) return;

  // Recuperar el modo guardado
  const savedMode = localStorage.getItem("darkMode");

  if (savedMode === "enabled") {
    page.classList.add("dark-mode");
  }

  // Actualizar el icono al cargar la página
  button.textContent = page.classList.contains("dark-mode") ? "☀" : "☾";

  button.addEventListener("click", () => {
    page.classList.toggle("dark-mode");

    const darkModeIsActive = page.classList.contains("dark-mode");

    button.textContent = darkModeIsActive ? "☀" : "☾";

    // Guardar la preferencia
    localStorage.setItem(
      "darkMode",
      darkModeIsActive ? "enabled" : "disabled"
    );
  });
}


