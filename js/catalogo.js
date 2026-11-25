
// ==========================================
// CONFIGURACIÓN DEL CATÁLOGO
// ==========================================

const API_URL = "http://localhost:3000/prendas";
const ANNOUNCEMENTS_URL = "http://localhost:3000/anuncios";
const DONATIONS_URL = "http://localhost:3000/donaciones";
const PRODUCTS_PER_PAGE = 6;

let products = [];
let filteredProducts = [];
let currentPage = 1;
let announcementIndex = 0;
let announcementTimer = null;


// ==========================================
// ELEMENTOS DEL HTML
// ==========================================

const productsGrid = document.getElementById("products-grid");
const productsCount = document.getElementById("products-count");

const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-products");

const categoryButtons = document.querySelectorAll("[data-category]");
const sizeButtons = document.querySelectorAll("[data-size]");
const conditionInputs = document.querySelectorAll('input[name="condition"]');

const priceFilter = document.getElementById("price-filter");
const priceValue = document.getElementById("price-value");

const clearFiltersButton = document.getElementById("clear-filters");

const previousButton = document.getElementById("previous-page");
const nextButton = document.getElementById("next-page");
const currentPageElement = document.getElementById("current-page");


// ==========================================
// FORMATO DE PRECIOS
// ==========================================

function formatCOP(price) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(price);
}


// ==========================================
// EVITAR INSERTAR HTML NO DESEADO
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

// ==========================================
// CARRUSEL DE ANUNCIOS
// ==========================================

async function loadAnnouncements() {

    const section = document.getElementById("announcements-section");
    const grid = document.getElementById("announcements-grid");

    try {

        const response = await fetch(ANNOUNCEMENTS_URL);

        if (!response.ok) {
            throw new Error("No se pudieron cargar los anuncios.");
        }

        const announcements = await response.json();

        const activeAnnouncements = announcements.filter(
            anuncio => anuncio.activo === true
        );

        if (activeAnnouncements.length === 0) {
            section.hidden = true;
            clearInterval(announcementTimer);
            return;
        }

        section.hidden = false;
        announcementIndex = 0;

        grid.innerHTML = activeAnnouncements.map(anuncio => {

            let type = "card";

            if (String(anuncio.tipo).toLowerCase().includes("banner")) {
                type = "banner";
            }
            else if (String(anuncio.tipo).toLowerCase().includes("franja")) {
                type = "strip";
            }

            const image = anuncio.imagen
                ? `<img src="${escapeHTML(anuncio.imagen)}" alt="${escapeHTML(anuncio.titulo)}" class="announcement-image">`
                : "";

            const button = anuncio.textoBoton && anuncio.enlace
                ? `<a href="${escapeHTML(anuncio.enlace)}" class="announcement-button">${escapeHTML(anuncio.textoBoton)}</a>`
                : "";

            return `
                <article class="announcement-card announcement-card--${type}">

                    ${image}

                    <div class="announcement-content">
                        <h3>${escapeHTML(anuncio.titulo)}</h3>
                        <p>${escapeHTML(anuncio.texto)}</p>
                        ${button}
                    </div>

                </article>
            `;

        }).join("");

        // CREAR CONTROLES
        let controls = section.querySelector(".announcements-controls");

        if (!controls) {
            controls = document.createElement("div");
            controls.className = "announcements-controls";
            section.appendChild(controls);
        }

        controls.innerHTML = `
            <button class="announcement-arrow" id="announcement-prev" aria-label="Anuncio anterior">
                <i class="bi bi-chevron-left"></i>
            </button>

            <div class="announcement-dots" id="announcement-dots">
                ${activeAnnouncements.map((_, index) => `
                    <button class="announcement-dot ${index === 0 ? "active" : ""}"
                        data-index="${index}"
                        aria-label="Ir al anuncio ${index + 1}">
                    </button>
                `).join("")}
            </div>

            <button class="announcement-arrow" id="announcement-next" aria-label="Siguiente anuncio">
                <i class="bi bi-chevron-right"></i>
            </button>
        `;

        const showAnnouncement = function (index) {

            const cards = grid.querySelectorAll(".announcement-card");
            const dots = controls.querySelectorAll(".announcement-dot");

            announcementIndex = (index + cards.length) % cards.length;

            cards.forEach((card, i) => {
                card.classList.toggle("active", i === announcementIndex);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === announcementIndex);
            });

        };

        controls.querySelector("#announcement-prev").addEventListener("click", function () {
            showAnnouncement(announcementIndex - 1);
        });

        controls.querySelector("#announcement-next").addEventListener("click", function () {
            showAnnouncement(announcementIndex + 1);
        });

        controls.querySelectorAll(".announcement-dot").forEach(dot => {
            dot.addEventListener("click", function () {
                showAnnouncement(Number(dot.dataset.index));
            });
        });

        showAnnouncement(0);

        clearInterval(announcementTimer);

        if (activeAnnouncements.length > 1) {
            announcementTimer = setInterval(function () {
                showAnnouncement(announcementIndex + 1);
            }, 5000);
        }

        controls.hidden = activeAnnouncements.length <= 1;

    } catch (error) {

        console.error("Error al cargar anuncios:", error);
        section.hidden = true;

    }

}


// ==========================================
// CONSULTAR PRODUCTOS DE LA API
// ==========================================

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("No se pudieron consultar las prendas.");
        }

        const data = await response.json();

        // Mostrar únicamente prendas visibles
        products = data.filter(function (product) {
            return product.visible === true;
        });

        filteredProducts = [...products];

        applyFilters();

    } catch (error) {
        productsGrid.innerHTML = `
            <p class="catalog-message">
                No fue posible cargar el catálogo.
                Verifica que JSON Server esté funcionando.
            </p>
        `;

        console.error("Error al cargar el catálogo:", error);
    }
}

// ==========================================
// FORMULARIO PARA PROGRAMAR ENTREGAS
// ==========================================

const deliveryModal = document.getElementById("delivery-modal");
const openDeliveryButton = document.getElementById("open-delivery-modal");
const closeDeliveryButton = document.getElementById("close-delivery-modal");
const deliveryForm = document.getElementById("delivery-form");
const deliveryDate = document.getElementById("delivery-date");
const deliveryMessage = document.getElementById("delivery-message");
const deliveryMethod = document.getElementById("delivery-method");
const deliveryAddress = document.getElementById("delivery-address");
const deliveryAddressGroup = document.getElementById("delivery-address-group");


// ==========================================
// MODALIDAD DE DONACIÓN
// ==========================================

deliveryMethod.addEventListener("change", function () {

    const requiresAddress = deliveryMethod.value === "Recogida a domicilio";

    deliveryAddressGroup.hidden = !requiresAddress;
    deliveryAddress.required = requiresAddress;

    if (!requiresAddress) {
        deliveryAddress.value = "";
    }

});

// ==========================================
// REGISTRAR SOLICITUD DE DONACIÓN
// ==========================================

deliveryForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const formData = new FormData(deliveryForm);

    const appointment = {
        nombre: formData.get("nombre").trim(),
        telefono: formData.get("telefono").trim(),
        correo: formData.get("correo").trim(),
        fecha: formData.get("fecha"),
        hora: formData.get("hora"),
        modalidad: formData.get("modalidad"),
        direccion: formData.get("direccion").trim(),
        cantidad: Number(formData.get("cantidad")),
        observaciones: formData.get("observaciones").trim(),
        estado: "Pendiente",
        fechaSolicitud: new Date().toISOString()
    };

    // COMPROBAR QUE LA FECHA NO HAYA PASADO
    if (appointment.fecha < localDate) {
        deliveryMessage.textContent = "Selecciona una fecha válida.";
        return;
    }

    try {

        const response = await fetch(DONATIONS_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(appointment)

        });

        if (!response.ok) {
            throw new Error("No se pudo registrar la donación.");
        }

        deliveryMessage.textContent =
            "¡Solicitud registrada! Gracias por apoyar a Flor de Amatista.";

        deliveryForm.reset();

        deliveryAddressGroup.hidden = true;
        deliveryAddress.required = false;

        deliveryDate.min = localDate;

        setTimeout(function () {
            closeDeliveryModal();
            deliveryMessage.textContent = "";
        }, 2500);

    } catch (error) {

        deliveryMessage.textContent =
            "No fue posible registrar tu solicitud. Intenta nuevamente.";

        console.error("Error al registrar donación:", error);

    }

});


// ==========================================
// FECHA MÍNIMA: DÍA ACTUAL
// ==========================================

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

deliveryDate.min = localDate;


// ==========================================
// ABRIR Y CERRAR EL FORMULARIO
// ==========================================

function openDeliveryModal() {
    deliveryModal.classList.add("show");
    document.body.classList.add("modal-open");
}

function closeDeliveryModal() {
    deliveryModal.classList.remove("show");
    document.body.classList.remove("modal-open");
}

openDeliveryButton.addEventListener("click", openDeliveryModal);

closeDeliveryButton.addEventListener("click", closeDeliveryModal);


// Cerrar al hacer clic fuera del formulario
deliveryModal.addEventListener("click", function (event) {
    if (event.target === deliveryModal) {
        closeDeliveryModal();
    }
});


// Cerrar con la tecla Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && deliveryModal.classList.contains("show")) {
        closeDeliveryModal();
    }
});


// ==========================================
// VALIDAR HORARIOS DE ATENCIÓN
// ==========================================

deliveryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const formData = new FormData(deliveryForm);

    const appointment = {
        id: Date.now(),
        nombre: formData.get("nombre").trim(),
        telefono: formData.get("telefono").trim(),
        correo: formData.get("correo").trim(),
        fecha: formData.get("fecha"),
        hora: formData.get("hora"),
        direccion: formData.get("direccion").trim(),
        cantidad: Number(formData.get("cantidad")),
        observaciones: formData.get("observaciones").trim()
    };

    // Comprobar que la fecha no haya pasado
    if (appointment.fecha < localDate) {
        deliveryMessage.textContent = "Selecciona una fecha válida.";
        return;
    }

    // Guardar las solicitudes en el navegador
    const appointments = JSON.parse(
        localStorage.getItem("bk_deliveries") || "[]"
    );

    appointments.push(appointment);

    localStorage.setItem(
        "bk_deliveries",
        JSON.stringify(appointments)
    );

    deliveryMessage.textContent =
        "¡Solicitud registrada! Gracias por apoyar a Flor de Amatista.";

    deliveryForm.reset();

    deliveryDate.min = localDate;

    setTimeout(function () {
        closeDeliveryModal();
        deliveryMessage.textContent = "";
    }, 2500);

});


// ==========================================
// APLICAR FILTROS
// ==========================================

function applyFilters() {

    const search = searchInput.value.trim().toLowerCase();

    const activeCategory = document.querySelector(
        "[data-category].active"
    );

    const category = activeCategory
        ? activeCategory.dataset.category
        : "Todas";

    const activeSizes = [];

    sizeButtons.forEach(function (button) {
        if (button.classList.contains("active")) {
            activeSizes.push(button.dataset.size);
        }
    });

    const activeConditions = [];

    conditionInputs.forEach(function (input) {
        if (input.checked) {
            activeConditions.push(input.value);
        }
    });

    const maxPrice = Number(priceFilter.value);

    // Filtrar productos
    filteredProducts = products.filter(function (product) {

        const matchesSearch =
            product.nombre.toLowerCase().includes(search) ||
            product.descripcion.toLowerCase().includes(search) ||
            product.categoria.toLowerCase().includes(search);

        const matchesCategory =
            category === "Todas" ||
            product.categoria.toLowerCase() === category.toLowerCase();

        const matchesSize =
            activeSizes.length === 0 ||
            activeSizes.includes(product.talla);

        const matchesCondition =
            activeConditions.length === 0 ||
            activeConditions.some(function (condition) {

                if (condition === "Como nueva") {
                    return product.estado.toLowerCase().startsWith("como nuev");
                }

                return product.estado.toLowerCase() === condition.toLowerCase();
            });

        const matchesPrice = product.precio <= maxPrice;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesSize &&
            matchesCondition &&
            matchesPrice
        );
    });

    applySorting();

    currentPage = 1;
    renderProducts();
}


// ==========================================
// ORDENAR PRODUCTOS
// ==========================================

function applySorting() {

    const sortOption = sortSelect.value;

    if (sortOption === "price-asc") {
        filteredProducts.sort(function (a, b) {
            return a.precio - b.precio;
        });
    }

    else if (sortOption === "price-desc") {
        filteredProducts.sort(function (a, b) {
            return b.precio - a.precio;
        });
    }

    else if (sortOption === "name-asc") {
        filteredProducts.sort(function (a, b) {
            return a.nombre.localeCompare(b.nombre);
        });
    }
}


// ==========================================
// MOSTRAR PRODUCTOS
// ==========================================

function renderProducts() {

    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const end = start + PRODUCTS_PER_PAGE;

    const visibleProducts = filteredProducts.slice(start, end);

    productsCount.textContent =
        `${filteredProducts.length} prendas encontradas`;

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <p class="catalog-message">
                No encontramos prendas con esos filtros.
            </p>
        `;

        updatePagination();
        return;
    }

    productsGrid.innerHTML = visibleProducts.map(function (product) {

        return `
            <article class="product-card">

                <div class="product-image">
                    <img
                        src="${escapeHTML(product.imagen)}"
                        alt="${escapeHTML(product.nombre)}"
                        onerror="this.style.display='none'"
                    >
                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${escapeHTML(product.categoria)}
                    </span>

                    <h3>${escapeHTML(product.nombre)}</h3>

                    <p class="product-description">
                        ${escapeHTML(product.descripcion)}
                    </p>

                    <div class="product-details">
                        <span>Talla: ${escapeHTML(product.talla)}</span>
                        <span>${escapeHTML(product.estado)}</span>
                    </div>

                    <div class="product-bottom">
                        <strong>${formatCOP(product.precio)}</strong>
                        <span>${product.cantidad > 0 ? "Disponible" : "Agotado"}</span>
                    </div>

                </div>

            </article>
        `;

    }).join("");

    updatePagination();
}


// ==========================================
// ACTUALIZAR PAGINACIÓN
// ==========================================

function updatePagination() {

    const totalPages = Math.ceil(
        filteredProducts.length / PRODUCTS_PER_PAGE
    );

    currentPageElement.textContent =
        `${currentPage} / ${totalPages || 1}`;

    previousButton.disabled = currentPage === 1;

    nextButton.disabled =
        currentPage === totalPages || totalPages === 0;
}


// ==========================================
// EVENTOS DE BÚSQUEDA Y ORDENAMIENTO
// ==========================================

searchInput.addEventListener("input", applyFilters);

sortSelect.addEventListener("change", applyFilters);


// ==========================================
// EVENTOS DE CATEGORÍAS
// ==========================================

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        categoryButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        applyFilters();
    });

});


// ==========================================
// EVENTOS DE TALLAS
// ==========================================

sizeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.classList.toggle("active");

        applyFilters();
    });

});


// ==========================================
// EVENTOS DE ESTADO
// ==========================================

conditionInputs.forEach(function (input) {

    input.addEventListener("change", applyFilters);

});


// ==========================================
// FILTRO DE PRECIO
// ==========================================

priceFilter.addEventListener("input", function () {

    priceValue.textContent = formatCOP(priceFilter.value);

    applyFilters();
});


// ==========================================
// LIMPIAR FILTROS
// ==========================================

clearFiltersButton.addEventListener("click", function () {

    searchInput.value = "";

    sortSelect.value = "default";

    categoryButtons.forEach(function (button) {
        button.classList.remove("active");
    });

    document.querySelector('[data-category="Todas"]')
        .classList.add("active");

    sizeButtons.forEach(function (button) {
        button.classList.remove("active");
    });

    conditionInputs.forEach(function (input) {
        input.checked = false;
    });

    priceFilter.value = priceFilter.max;
    priceValue.textContent = formatCOP(priceFilter.value);

    applyFilters();
});


// ==========================================
// EVENTOS DE PAGINACIÓN
// ==========================================

previousButton.addEventListener("click", function () {

    if (currentPage > 1) {
        currentPage--;
        renderProducts();
    }

});

nextButton.addEventListener("click", function () {

    const totalPages = Math.ceil(
        filteredProducts.length / PRODUCTS_PER_PAGE
    );

    if (currentPage < totalPages) {
        currentPage++;
        renderProducts();
    }

});


// ==========================================
// INICIAR CATÁLOGO
// ==========================================

priceValue.textContent = formatCOP(priceFilter.value);

loadProducts();
loadAnnouncements();

setInterval(loadAnnouncements, 60000);