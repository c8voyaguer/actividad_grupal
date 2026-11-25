
// =========================================
// IMPORTAR FUNCIONES DE LA API
// =========================================

import {
    getPrendas,
    createPrenda,
    updatePrenda,
    deletePrenda,
    formatCOP,
    getAnuncios,
    createAnuncio,
    updateAnuncio,
    deleteAnuncio
} from "./api.js";


// =========================================
// URL DE LA API
// =========================================

const DONATIONS_URL = "http://localhost:3000/donaciones";


// =========================================
// FUNCIONES GENERALES DE SWEETALERT2
// =========================================

function showAlert(icon, title, text) {

    return Swal.fire({
        icon,
        title,
        text,
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#E13ED7",
        allowOutsideClick: false,
        allowEscapeKey: false
    });

}


function showConfirmation(title, text, confirmText = "Sí, continuar") {

    return Swal.fire({

        icon: "warning",
        title,
        text,

        showCancelButton: true,

        confirmButtonText: confirmText,
        cancelButtonText: "Cancelar",

        confirmButtonColor: "#E13ED7",
        cancelButtonColor: "#806F82",

        reverseButtons: true

    });

}


// =========================================
// PROTEGER TEXTO MOSTRADO EN HTML
// =========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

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


// =========================================
// ELEMENTOS DEL CATÁLOGO
// =========================================

const searchInput = document.querySelector("#search-product");
const categoryFilter = document.querySelector("#filter-category");
const statusFilter = document.querySelector("#filter-status");

const productTable = document.querySelector("#product-table");
const productCount = document.querySelector("#product-count");
const emptyMessage = document.querySelector("#empty-message");

let products = [];


// =========================================
// ELEMENTOS DE ESTADÍSTICAS
// =========================================

const totalProducts = document.querySelector("#total-products");
const totalStock = document.querySelector("#total-stock");
const totalValue = document.querySelector("#total-value");
const publishedProducts = document.querySelector("#published-products");


// =========================================
// ELEMENTOS DEL FORMULARIO
// =========================================

const productModal = document.querySelector("#product-modal");
const productForm = document.querySelector("#product-form");

const modalTitle = document.querySelector("#modal-title");
const productId = document.querySelector("#product-id");

const productName = document.querySelector("#product-name");
const productCategory = document.querySelector("#product-category");
const productDescription = document.querySelector("#product-description");
const productSize = document.querySelector("#product-size");
const productCondition = document.querySelector("#product-condition");
const productPrice = document.querySelector("#product-price");
const productQuantity = document.querySelector("#product-quantity");
const productImage = document.querySelector("#product-image");
const productVisible = document.querySelector("#product-visible");

const registerProduct = document.querySelector("#register-product");
const closeModal = document.querySelector("#close-modal");
const cancelProduct = document.querySelector("#cancel-product");


// =========================================
// CARGAR PRENDAS DESDE LA API
// =========================================

async function loadProducts() {

    try {

        products = await getPrendas();

        renderProducts();
        updateStatistics();

        return true;

    } catch (error) {

        console.error("Error al cargar las prendas:", error);

        productTable.innerHTML = `
            <tr>
                <td colspan="9">
                    No se pudieron cargar las prendas.
                    Verifica que JSON Server esté funcionando.
                </td>
            </tr>
        `;

        productCount.textContent = "Error al cargar el catálogo.";

        return false;

    }

}


// =========================================
// MOSTRAR PRENDAS EN LA TABLA
// =========================================

function renderProducts() {

    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const status = statusFilter.value;

    const filteredProducts = products.filter(product => {

        const productInfo = `
            ${product.nombre}
            ${product.descripcion}
            ${product.categoria}
            ${product.talla}
        `.toLowerCase();

        const productStatus = product.visible
            ? "Publicado"
            : "Oculto";

        const matchesSearch = productInfo.includes(search);

        const matchesCategory =
            category === "" || product.categoria === category;

        const matchesStatus =
            status === "" || productStatus === status;

        return matchesSearch && matchesCategory && matchesStatus;

    });


    productTable.innerHTML = "";


    filteredProducts.forEach(product => {

        const row = document.createElement("tr");

        const image = product.imagen
            ? `
                <img
                    src="${escapeHTML(product.imagen)}"
                    alt="${escapeHTML(product.nombre)}"
                    class="w-full h-full object-cover rounded-lg"
                >
            `
            : `<i class="bi bi-image"></i>`;

        const statusClass = product.visible ? "green" : "orange";
        const statusText = product.visible ? "Publicado" : "Oculto";


        row.innerHTML = `

            <td>
                <div class="product-name">

                    <div class="product-image">
                        ${image}
                    </div>

                    <div>
                        <strong>${escapeHTML(product.nombre)}</strong>
                        <span>${escapeHTML(product.descripcion)}</span>
                    </div>

                </div>
            </td>

            <td>${product.id}</td>
            <td>${escapeHTML(product.categoria)}</td>
            <td>${escapeHTML(product.talla)}</td>
            <td>${escapeHTML(product.estado)}</td>
            <td>${formatCOP(Number(product.precio))}</td>
            <td>${product.cantidad}</td>

            <td>
                <span class="badge ${statusClass}">
                    ${statusText}
                </span>
            </td>

            <td>
                <div class="flex gap-2">

                    <button
                        type="button"
                        class="table-action"
                        data-action="edit"
                        data-id="${product.id}"
                        aria-label="Editar prenda"
                        title="Editar"
                    >
                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button
                        type="button"
                        class="table-action"
                        data-action="delete"
                        data-id="${product.id}"
                        aria-label="Eliminar prenda"
                        title="Eliminar"
                    >
                        <i class="bi bi-trash"></i>
                    </button>

                </div>
            </td>

        `;

        productTable.appendChild(row);

    });


    productCount.textContent =
        `Mostrando ${filteredProducts.length} de ${products.length} prendas`;

    emptyMessage.classList.toggle("show", filteredProducts.length === 0);

}


// =========================================
// ACTUALIZAR ESTADÍSTICAS
// =========================================

function updateStatistics() {

    const quantity = products.reduce(
        (total, product) => total + Number(product.cantidad),
        0
    );

    const value = products.reduce(
        (total, product) =>
            total + Number(product.precio) * Number(product.cantidad),
        0
    );

    const published = products.filter(
        product => product.visible
    ).length;


    totalProducts.textContent = products.length;
    totalStock.textContent = quantity;
    totalValue.textContent = formatCOP(value);
    publishedProducts.textContent = published;

}


// =========================================
// BÚSQUEDA Y FILTROS
// =========================================

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
statusFilter.addEventListener("change", renderProducts);


// =========================================
// ABRIR Y CERRAR FORMULARIO DE PRENDAS
// =========================================

function openModal() {

    productModal.classList.remove("hidden");
    productModal.classList.add("flex");

}


function closeProductModal() {

    productModal.classList.add("hidden");
    productModal.classList.remove("flex");

    productForm.reset();
    productId.value = "";

}


registerProduct.addEventListener("click", () => {

    productForm.reset();
    productId.value = "";

    modalTitle.textContent = "Registrar Nueva Prenda";
    productVisible.checked = true;

    openModal();

});


closeModal.addEventListener("click", closeProductModal);
cancelProduct.addEventListener("click", closeProductModal);


// =========================================
// EDITAR PRENDA
// =========================================

function editProduct(id) {

    const product = products.find(
        item => String(item.id) === String(id)
    );

    if (!product) {

        showAlert(
            "error",
            "Prenda no encontrada",
            "No se encontró la prenda seleccionada."
        );

        return;

    }

    productId.value = product.id;

    productName.value = product.nombre;
    productCategory.value = product.categoria;
    productDescription.value = product.descripcion;
    productSize.value = product.talla;
    productCondition.value = product.estado;
    productPrice.value = product.precio;
    productQuantity.value = product.cantidad;
    productImage.value = product.imagen || "";
    productVisible.checked = Boolean(product.visible);

    modalTitle.textContent = "Editar Prenda";

    openModal();

}


// =========================================
// GUARDAR PRENDA
// =========================================

productForm.addEventListener("submit", async event => {

    event.preventDefault();

    const id = productId.value;

    const prenda = {

        nombre: productName.value.trim(),
        descripcion: productDescription.value.trim(),
        categoria: productCategory.value,
        talla: productSize.value.trim(),
        estado: productCondition.value,
        precio: Number(productPrice.value),
        cantidad: Number(productQuantity.value),
        imagen: productImage.value.trim(),
        visible: productVisible.checked

    };


    try {

        if (id) {

            await updatePrenda(id, prenda);

            await showAlert(
                "success",
                "¡Prenda actualizada!",
                "Los cambios se guardaron correctamente."
            );

        } else {

            await createPrenda(prenda);

            await showAlert(
                "success",
                "¡Prenda registrada!",
                "La prenda se guardó correctamente."
            );

        }

        closeProductModal();
        await loadProducts();

    } catch (error) {

        console.error("Error al guardar la prenda:", error);

        await showAlert(
            "error",
            "No se pudo guardar",
            "Ocurrió un error al guardar la prenda. Inténtalo nuevamente."
        );

    }

});


// =========================================
// EDITAR Y ELIMINAR DESDE LA TABLA
// =========================================

productTable.addEventListener("click", async event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;


    if (action === "edit") {

        editProduct(id);

    }


    if (action === "delete") {

        const confirmation = await showConfirmation(
            "¿Eliminar esta prenda?",
            "Esta acción eliminará la prenda del inventario.",
            "Sí, eliminar"
        );

        if (!confirmation.isConfirmed) return;


        try {

            await deletePrenda(id);

            await loadProducts();

            await showAlert(
                "success",
                "¡Prenda eliminada!",
                "La prenda se eliminó correctamente."
            );

        } catch (error) {

            console.error("Error al eliminar la prenda:", error);

            showAlert(
                "error",
                "No se pudo eliminar",
                "Ocurrió un error al eliminar la prenda."
            );

        }

    }

});


// =========================================
// ACTUALIZAR CATÁLOGO
// =========================================

const publishChanges = document.querySelector("#publish-changes");

publishChanges.addEventListener("click", async () => {

    publishChanges.disabled = true;

    try {

        const results = await Promise.all([
            loadProducts(),
            loadAnnouncements(),
            loadDonations()
        ]);

        if (results.every(result => result === true)) {

            await showAlert(
                "success",
                "¡Información actualizada!",
                "El catálogo, los anuncios y las donaciones se actualizaron correctamente."
            );

        } else {

            await showAlert(
                "warning",
                "Actualización incompleta",
                "Algunos datos no pudieron actualizarse. Verifica la conexión con la API."
            );

        }

    } finally {

        publishChanges.disabled = false;

    }

});


// =========================================
// ADMINISTRAR ANUNCIOS
// =========================================

const announcementEditor = document.querySelector("#announcement-editor");
const announcementForm = document.querySelector("#announcement-form");

const addAnnouncement = document.querySelector("#add-announcement");
const closeAnnouncement = document.querySelector("#close-announcement");
const cancelAnnouncement = document.querySelector("#cancel-announcement");

const announcementFormTitle = document.querySelector("#announcement-form-title");

const announcementId = document.querySelector("#announcement-id");
const announcementTitle = document.querySelector("#announcement-title");
const announcementInput = document.querySelector("#announcement-text");
const announcementType = document.querySelector("#announcement-type");
const announcementImage = document.querySelector("#announcement-image");
const announcementButton = document.querySelector("#announcement-button");
const announcementLink = document.querySelector("#announcement-link");
const announcementActive = document.querySelector("#announcement-active");

const announcementPreview = document.querySelector("#announcement-preview");
const announcementList = document.querySelector("#announcement-list");

let announcements = [];


// =========================================
// ABRIR FORMULARIO DE ANUNCIOS
// =========================================

function openAnnouncementForm() {

    announcementEditor.hidden = false;

    announcementEditor.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// =========================================
// CERRAR Y LIMPIAR FORMULARIO
// =========================================

function closeAnnouncementForm() {

    announcementEditor.hidden = true;

    announcementForm.reset();
    announcementId.value = "";

    announcementFormTitle.textContent = "Crear nuevo anuncio";

    announcementPreview.textContent =
        "Completa el formulario para visualizar tu anuncio.";

}


// =========================================
// BOTÓN AÑADIR ANUNCIO
// =========================================

addAnnouncement.addEventListener("click", () => {

    announcementForm.reset();

    announcementId.value = "";

    announcementFormTitle.textContent = "Crear nuevo anuncio";
    announcementActive.value = "true";

    announcementPreview.textContent =
        "Completa el formulario para visualizar tu anuncio.";

    openAnnouncementForm();

});


closeAnnouncement.addEventListener("click", closeAnnouncementForm);
cancelAnnouncement.addEventListener("click", closeAnnouncementForm);


// =========================================
// VISTA PREVIA DEL ANUNCIO
// =========================================

function renderAnnouncementPreview() {

    const title = announcementTitle.value.trim();
    const message = announcementInput.value.trim();
    const typeValue = announcementType.value.toLowerCase();
    const image = announcementImage.value.trim();
    const buttonText = announcementButton.value.trim();
    const link = announcementLink.value.trim();

    let type = "card";

    if (typeValue.includes("banner")) {
        type = "banner";
    } else if (typeValue.includes("franja")) {
        type = "strip";
    }

    const imageHTML = image
        ? `
            <img
                src="${escapeHTML(image)}"
                alt="${escapeHTML(title || "Imagen del anuncio")}"
                class="announcement-image"
            >
        `
        : "";

    const buttonHTML = buttonText && link
        ? `
            <a
                href="${escapeHTML(link)}"
                class="announcement-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                ${escapeHTML(buttonText)}
            </a>
        `
        : "";

    announcementPreview.innerHTML = `

        <article class="announcement-card announcement-card--${type}">

            ${imageHTML}

            <div class="announcement-content">

                <h3>
                    ${escapeHTML(title || "Título del anuncio")}
                </h3>

                <p>
                    ${escapeHTML(message || "Descripción del anuncio")}
                </p>

                ${buttonHTML}

            </div>

        </article>

    `;

}


announcementForm.addEventListener("input", renderAnnouncementPreview);
announcementForm.addEventListener("change", renderAnnouncementPreview);


// =========================================
// CARGAR ANUNCIOS DESDE LA API
// =========================================

async function loadAnnouncements() {

    try {

        announcements = await getAnuncios();

        renderAnnouncements();

        return true;

    } catch (error) {

        console.error("Error al cargar anuncios:", error);

        announcementList.innerHTML =
            "<p>No se pudieron cargar los anuncios.</p>";

        return false;

    }

}


// =========================================
// MOSTRAR ANUNCIOS
// =========================================

function renderAnnouncements() {

    announcementList.innerHTML = "";

    if (announcements.length === 0) {

        announcementList.innerHTML = `
            <p>Todavía no tienes anuncios registrados.</p>
        `;

        return;

    }


    announcements.forEach(anuncio => {

        const card = document.createElement("div");

        card.classList.add("announcement-card");

        card.innerHTML = `

            <h4>${escapeHTML(anuncio.titulo)}</h4>

            <p>${escapeHTML(anuncio.texto)}</p>

            <p>
                Estado:
                ${anuncio.activo ? "Activo" : "Inactivo"}
            </p>

            <div class="announcement-card-actions">

                <button
                    type="button"
                    class="btn btn-light"
                    data-action="edit-announcement"
                    data-id="${anuncio.id}"
                >
                    <i class="bi bi-pencil"></i>
                    Editar
                </button>

                <button
                    type="button"
                    class="btn btn-light"
                    data-action="delete-announcement"
                    data-id="${anuncio.id}"
                >
                    <i class="bi bi-trash"></i>
                    Eliminar
                </button>

            </div>

        `;

        announcementList.appendChild(card);

    });

}


// =========================================
// GUARDAR O ACTUALIZAR ANUNCIO
// =========================================

announcementForm.addEventListener("submit", async event => {

    event.preventDefault();

    const id = announcementId.value;

    const anuncio = {

        titulo: announcementTitle.value.trim(),
        texto: announcementInput.value.trim(),
        tipo: announcementType.value,
        imagen: announcementImage.value.trim(),
        textoBoton: announcementButton.value.trim(),
        enlace: announcementLink.value.trim(),
        activo: announcementActive.value === "true"

    };


    try {

        if (id) {

            await updateAnuncio(id, anuncio);

            closeAnnouncementForm();

            await loadAnnouncements();

            await showAlert(
                "success",
                "¡Anuncio actualizado!",
                "Los cambios del anuncio se guardaron correctamente."
            );

        } else {

            await createAnuncio(anuncio);

            closeAnnouncementForm();

            await loadAnnouncements();

            await showAlert(
                "success",
                "¡Anuncio creado!",
                "El anuncio se registró correctamente."
            );

        }

    } catch (error) {

        console.error("Error al guardar anuncio:", error);

        showAlert(
            "error",
            "No se pudo guardar",
            "Ocurrió un error al guardar el anuncio."
        );

    }

});


// =========================================
// EDITAR Y ELIMINAR ANUNCIOS
// =========================================

announcementList.addEventListener("click", async event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    const anuncio = announcements.find(
        item => String(item.id) === String(id)
    );

    if (!anuncio) {

        showAlert(
            "error",
            "Anuncio no encontrado",
            "No se encontró el anuncio seleccionado."
        );

        return;

    }


    if (action === "edit-announcement") {

        announcementId.value = anuncio.id;
        announcementTitle.value = anuncio.titulo;
        announcementInput.value = anuncio.texto;
        announcementType.value = anuncio.tipo;
        announcementImage.value = anuncio.imagen || "";
        announcementButton.value = anuncio.textoBoton || "";
        announcementLink.value = anuncio.enlace || "";
        announcementActive.value = String(anuncio.activo);

        announcementFormTitle.textContent = "Editar anuncio";

        renderAnnouncementPreview();
        openAnnouncementForm();

    }


    if (action === "delete-announcement") {

        const confirmation = await showConfirmation(
            "¿Eliminar este anuncio?",
            "El anuncio dejará de estar disponible en la tienda.",
            "Sí, eliminar"
        );

        if (!confirmation.isConfirmed) return;


        try {

            await deleteAnuncio(id);

            await loadAnnouncements();

            await showAlert(
                "success",
                "¡Anuncio eliminado!",
                "El anuncio se eliminó correctamente."
            );

        } catch (error) {

            console.error("Error al eliminar anuncio:", error);

            showAlert(
                "error",
                "No se pudo eliminar",
                "Ocurrió un error al eliminar el anuncio."
            );

        }

    }

});


// =========================================
// GESTIÓN DEL PERFIL
// =========================================

const profileToggle = document.querySelector("#profile-toggle");
const profileMenu = document.querySelector("#profile-menu");

const changeName = document.querySelector("#change-name");
const changePassword = document.querySelector("#change-password");

const profileName = document.querySelector("#profile-name");
const profileEmail = document.querySelector("#profile-email");

const userAvatar = document.querySelector(".profile-toggle .user-avatar");
const adminAvatar = document.querySelector(".admin-profile .admin-avatar");
const adminName = document.querySelector(".admin-info strong");


// =========================================
// CARGAR DATOS DEL PERFIL
// =========================================

const savedName = localStorage.getItem("bk_name") || "Administrador";
const savedEmail = "admin@amatista.test";


function updateProfile(name) {

    const initial = name.charAt(0).toUpperCase();

    profileName.textContent = name;
    adminName.textContent = name;

    userAvatar.textContent = initial;
    adminAvatar.textContent = initial;

    profileEmail.textContent = savedEmail;

}


updateProfile(savedName);


// =========================================
// ABRIR Y CERRAR MENÚ
// =========================================

profileToggle.addEventListener("click", () => {

    profileMenu.hidden = !profileMenu.hidden;

});


document.addEventListener("click", event => {

    if (!event.target.closest(".profile-dropdown")) {
        profileMenu.hidden = true;
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        profileMenu.hidden = true;
    }

});


// =========================================
// CAMBIAR NOMBRE
// =========================================

changeName.addEventListener("click", async () => {

    profileMenu.hidden = true;

    const result = await Swal.fire({

        icon: "question",
        title: "Cambiar nombre",

        input: "text",
        inputLabel: "Escribe el nuevo nombre",
        inputPlaceholder: "Nuevo nombre",

        inputValue: profileName.textContent,

        showCancelButton: true,

        confirmButtonText: "Guardar",
        cancelButtonText: "Cancelar",

        confirmButtonColor: "#E13ED7",
        cancelButtonColor: "#806F82",

        inputValidator: value => {

            if (!value || value.trim().length < 3) {
                return "El nombre debe tener al menos 3 caracteres.";
            }

        }

    });


    if (!result.isConfirmed) return;

    const name = result.value.trim();

    localStorage.setItem("bk_name", name);

    updateProfile(name);

    showAlert(
        "success",
        "¡Nombre actualizado!",
        "El nombre del administrador se actualizó correctamente."
    );

});


// =========================================
// CAMBIAR CONTRASEÑA
// =========================================

changePassword.addEventListener("click", async () => {

    profileMenu.hidden = true;

    const savedPassword = localStorage.getItem("bk_password") || "Admin123";


    const currentResult = await Swal.fire({

        icon: "question",
        title: "Contraseña actual",

        input: "password",
        inputLabel: "Escribe tu contraseña actual",
        inputPlaceholder: "Contraseña actual",

        showCancelButton: true,

        confirmButtonText: "Continuar",
        cancelButtonText: "Cancelar",

        confirmButtonColor: "#E13ED7",
        cancelButtonColor: "#806F82"

    });


    if (!currentResult.isConfirmed) return;


    if (currentResult.value !== savedPassword) {

        await showAlert(
            "error",
            "Contraseña incorrecta",
            "La contraseña actual que ingresaste no es correcta."
        );

        return;

    }


    const newResult = await Swal.fire({

        icon: "question",
        title: "Nueva contraseña",

        input: "password",
        inputLabel: "Escribe tu nueva contraseña",
        inputPlaceholder: "Mínimo 8 caracteres",

        showCancelButton: true,

        confirmButtonText: "Continuar",
        cancelButtonText: "Cancelar",

        confirmButtonColor: "#E13ED7",
        cancelButtonColor: "#806F82",

        inputValidator: value => {

            if (!value || value.length < 8) {
                return "La contraseña debe tener al menos 8 caracteres.";
            }

        }

    });


    if (!newResult.isConfirmed) return;


    const confirmResult = await Swal.fire({

        icon: "question",
        title: "Confirmar contraseña",

        input: "password",
        inputLabel: "Vuelve a escribir tu nueva contraseña",

        showCancelButton: true,

        confirmButtonText: "Guardar contraseña",
        cancelButtonText: "Cancelar",

        confirmButtonColor: "#E13ED7",
        cancelButtonColor: "#806F82"

    });


    if (!confirmResult.isConfirmed) return;


    if (newResult.value !== confirmResult.value) {

        await showAlert(
            "error",
            "Las contraseñas no coinciden",
            "Debes escribir la misma contraseña en ambos campos."
        );

        return;

    }


    localStorage.setItem("bk_password", newResult.value);

    showAlert(
        "success",
        "¡Contraseña actualizada!",
        "Tu contraseña se cambió correctamente."
    );

});


// =========================================
// DESCARGAR CATÁLOGO CSV
// =========================================

const downloadReport = document.querySelector("#download-report");

downloadReport.addEventListener("click", async () => {

    const loaded = await loadProducts();

    if (!loaded) {

        showAlert(
            "error",
            "No se pudo generar el reporte",
            "Verifica la conexión con la API e inténtalo nuevamente."
        );

        return;

    }


    const headers = [
        "ID",
        "Prenda",
        "Descripción",
        "Categoría",
        "Talla",
        "Estado físico",
        "Precio",
        "Cantidad",
        "Visible en tienda"
    ];


    const rows = products.map(product => [

        product.id,
        product.nombre,
        product.descripcion,
        product.categoria,
        product.talla,
        product.estado,
        product.precio,
        product.cantidad,
        product.visible ? "Publicado" : "Oculto"

    ]);


    const csv = [headers, ...rows].map(row =>

        row.map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")

    ).join("\n");


    const file = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );


    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = "catalogo_flor_de_amatista.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);


    showAlert(
        "success",
        "¡Reporte descargado!",
        "El reporte del catálogo se generó correctamente."
    );

});


// =========================================
// NAVEGACIÓN LATERAL
// =========================================

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// =========================================
// GESTIÓN DE DONACIONES
// =========================================

const donationsTable = document.querySelector("#donations-table");
const donationsTotal = document.querySelector("#donations-total");
const donationsPending = document.querySelector("#donations-pending");
const donationsConfirmed = document.querySelector("#donations-confirmed");
const donationsCompleted = document.querySelector("#donations-completed");

const searchDonations = document.querySelector("#search-donations");
const filterDonations = document.querySelector("#filter-donations");
const donationsCount = document.querySelector("#donations-count");

let donations = [];


// =========================================
// CONSULTAR DONACIONES
// =========================================

async function loadDonations() {

    try {

        const response = await fetch(DONATIONS_URL);

        if (!response.ok) {
            throw new Error("No se pudieron consultar las donaciones.");
        }

        donations = await response.json();

        renderDonations();
        updateDonationStatistics();

        return true;

    } catch (error) {

        console.error("Error al cargar donaciones:", error);

        donationsTable.innerHTML = `
            <tr>
                <td colspan="10">
                    No se pudieron cargar las solicitudes.
                    Verifica que JSON Server esté funcionando.
                </td>
            </tr>
        `;

        donationsCount.textContent = "Error al cargar las solicitudes.";

        return false;

    }

}


// =========================================
// MOSTRAR DONACIONES
// =========================================

function renderDonations() {

    const search = searchDonations.value.toLowerCase().trim();
    const status = filterDonations.value;

    const filteredDonations = donations.filter(donation => {

        const donorInfo = `
            ${donation.nombre}
            ${donation.telefono}
            ${donation.correo}
        `.toLowerCase();

        const matchesSearch = donorInfo.includes(search);

        const matchesStatus =
            status === "" || donation.estado === status;

        return matchesSearch && matchesStatus;

    });


    donationsTable.innerHTML = "";


    if (filteredDonations.length === 0) {

        donationsTable.innerHTML = `
            <tr>
                <td colspan="10">
                    No hay solicitudes para mostrar.
                </td>
            </tr>
        `;

    }


    filteredDonations.forEach(donation => {

        const row = document.createElement("tr");

        const address = donation.direccion || "No aplica";

        const date = donation.fecha
            ? new Date(`${donation.fecha}T00:00:00`).toLocaleDateString("es-CO")
            : "Sin fecha";

        const statusClass = {
            "Pendiente": "orange",
            "Confirmada": "blue",
            "Completada": "green",
            "Cancelada": "red"
        };


        row.innerHTML = `

            <td>
                <div class="donation-contact">
                    <strong>${escapeHTML(donation.nombre)}</strong>
                </div>
            </td>

            <td>
                <div class="donation-contact">
                    <span>${escapeHTML(donation.telefono)}</span>
                </div>
            </td>

            <td>
                <div class="donation-contact">
                    <span>${escapeHTML(donation.correo)}</span>
                </div>
            </td>

            <td>${date}</td>

            <td>${escapeHTML(donation.hora || "Sin hora")}</td>

            <td>${escapeHTML(donation.modalidad || "No especificada")}</td>

            <td>
                <div class="donation-contact">
                    <span>${escapeHTML(address)}</span>
                </div>
            </td>

            <td>${donation.cantidad ?? 0}</td>

            <td>
                <div class="donation-contact">
                    <span>${escapeHTML(donation.observaciones || "Sin observaciones")}</span>
                </div>
            </td>

            <td>
                <select
                    class="donation-status ${statusClass[donation.estado] || ""}"
                    data-id="${donation.id}"
                    aria-label="Cambiar estado de la donación"
                >
                    <option value="Pendiente"
                        ${donation.estado === "Pendiente" ? "selected" : ""}>
                        Pendiente
                    </option>

                    <option value="Confirmada"
                        ${donation.estado === "Confirmada" ? "selected" : ""}>
                        Confirmada
                    </option>

                    <option value="Completada"
                        ${donation.estado === "Completada" ? "selected" : ""}>
                        Completada
                    </option>

                    <option value="Cancelada"
                        ${donation.estado === "Cancelada" ? "selected" : ""}>
                        Cancelada
                    </option>
                </select>
            </td>

        `;

        donationsTable.appendChild(row);

    });


    donationsCount.textContent =
        `Mostrando ${filteredDonations.length} de ${donations.length} solicitudes`;

}


// =========================================
// ACTUALIZAR ESTADÍSTICAS DE DONACIONES
// =========================================

function updateDonationStatistics() {

    donationsTotal.textContent = donations.length;

    donationsPending.textContent = donations.filter(
        donation => donation.estado === "Pendiente"
    ).length;

    donationsConfirmed.textContent = donations.filter(
        donation => donation.estado === "Confirmada"
    ).length;

    donationsCompleted.textContent = donations.filter(
        donation => donation.estado === "Completada"
    ).length;

}


// =========================================
// CAMBIAR ESTADO DE UNA DONACIÓN
// =========================================

donationsTable.addEventListener("change", async event => {

    const select = event.target.closest(".donation-status");

    if (!select) return;

    const id = select.dataset.id;
    const newStatus = select.value;

    try {

        const response = await fetch(`${DONATIONS_URL}/${id}`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                estado: newStatus
            })

        });


        if (!response.ok) {
            throw new Error("No se pudo actualizar el estado.");
        }


        await loadDonations();

        await showAlert(
            "success",
            "¡Estado actualizado!",
            `La solicitud ahora está ${newStatus.toLowerCase()}.`
        );

    } catch (error) {

        console.error("Error al actualizar donación:", error);

        await loadDonations();

        showAlert(
            "error",
            "No se pudo actualizar",
            "Ocurrió un error al cambiar el estado de la donación."
        );

    }

});


// =========================================
// BÚSQUEDA Y FILTROS DE DONACIONES
// =========================================

searchDonations.addEventListener("input", renderDonations);
filterDonations.addEventListener("change", renderDonations);


// =========================================
// INICIAR ADMINISTRACIÓN
// =========================================

loadProducts();
loadAnnouncements();
loadDonations();
