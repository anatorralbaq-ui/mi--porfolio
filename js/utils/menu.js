export default function menu() {
  const button = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");

  if (!button || !links) return;

  button.addEventListener("click", () => {
    button.classList.toggle("active");
    links.classList.toggle("active");

    const isOpen = links.classList.contains("active");
    button.setAttribute("aria-expanded", isOpen);
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      button.classList.remove("active");
      links.classList.remove("active");
      button.setAttribute("aria-expanded", "false");
    });
  });
}
