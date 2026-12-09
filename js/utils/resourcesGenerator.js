
import resources from "../data/resources.js";

const resourcesGenerator = () => {
  const tabsContainer = document.getElementById("resources-tabs");
  const contentContainer = document.getElementById("resources-content");

  if (!tabsContainer || !contentContainer) return;

  tabsContainer.innerHTML = resources
    .map(
      (resource, index) => `
        <button
          class="resource-tab ${index === 0 ? "active" : ""}"
          data-index="${index}"
          type="button"
        >
          ${resource.category}
        </button>
      `
    )
    .join("");

  const renderContent = (index) => {
    const resource = resources[index];

    contentContainer.innerHTML = `
      <div class="resource-panel">
        <h2>${resource.category}</h2>
        <div class="resources-grid">
          ${resource.items
            .map(
              (item) => `
                <article class="resource-card">
                  <h3>
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer">
                      ${item.title}
                    </a>
                  </h3>
                  <p>${item.note}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  };

  renderContent(0);

  tabsContainer.addEventListener("click", (event) => {
    const tab = event.target.closest(".resource-tab");

    if (!tab) return;

    const index = Number(tab.dataset.index);

    tabsContainer.querySelectorAll(".resource-tab").forEach((button) => {
      button.classList.remove("active");
    });

    tab.classList.add("active");
    renderContent(index);
  });
};

export default resourcesGenerator;
