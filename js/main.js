
// Obtener la ruta base del proyecto
const basePath = new URL("../", document.currentScript.src);

// Cargar componentes comunes
async function loadComponent(id, path) {
    const response = await fetch(new URL(path, basePath));

    if (!response.ok) {
        throw new Error(`Error al cargar ${path}`);
    }

    const container = document.getElementById(id);
    container.innerHTML = await response.text();

    // Adaptar las rutas relativas de los componentes
    container.querySelectorAll("[href], [src]").forEach(element => {
        ["href", "src"].forEach(attribute => {
            const value = element.getAttribute(attribute);

            if (value && !/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(value)) {
                element.setAttribute(attribute, new URL(value, basePath).href);
            }
        });
    });
}

async function init() {
    await Promise.all([
        loadComponent("header", "components/header.html"),
        loadComponent("footer", "components/footer.html")
    ]);

    // Detectar la pagina actual
    const relativePath = window.location.pathname.slice(basePath.pathname.length);
    const currentPage = relativePath.startsWith("projects/")
        ? "projects.html"
        : relativePath || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.classList.toggle(
            "active",
            link.href === new URL(currentPage, basePath).href
        );
    });
}

// Ampliacion de imagenes de proyectos
document.addEventListener("DOMContentLoaded", () => {

    const images = document.querySelectorAll(
        ".project-gallery img, .project-cover"
    );

    if (images.length === 0) return;

    // Crear la ventana de ampliacion
    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close"
                aria-label="Cerrar imagen">&times;</button>
        <img src="" alt="">
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");

    // Abrir imagen
    images.forEach(image => {
        image.addEventListener("click", () => {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("active");
            document.body.classList.add("lightbox-open");
            closeButton.focus();
        });
    });

    // Cerrar ventana
    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.classList.remove("lightbox-open");
        lightboxImage.src = "";
    }

    // Cerrar mediante el boton
    closeButton.addEventListener("click", closeLightbox);

    // Cerrar al pulsar fuera de la imagen
    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Cerrar mediante la tecla Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });

});

init().catch(console.error);
