
// Seleccionar los filtros y los proyectos
const filters = document.querySelectorAll(".filter-button");
const projects = document.querySelectorAll(".project-card");

// Filtrar proyectos por categoria
filters.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filters.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        projects.forEach(project => {
            const categories = project.dataset.category.split(" ");
            project.hidden = filter !== "all" && !categories.includes(filter);
        });
    });
});
