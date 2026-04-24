const projectLinks = document.querySelectorAll(".project-link");
const previews = document.querySelectorAll(".preview");

function activateProject(project) {
  projectLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.project === project);
  });

  previews.forEach((preview) => {
    preview.classList.toggle("is-active", preview.dataset.preview === project);
  });
}

projectLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => activateProject(link.dataset.project));
  link.addEventListener("focus", () => activateProject(link.dataset.project));
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activateProject(link.dataset.project);
  });
});
