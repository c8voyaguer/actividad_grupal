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

        const statusClass = product.visible
            ? "green"
            : "orange";

        const statusText = product.visible
            ? "Publicado"
            : "Oculto";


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

    emptyMessage.classList.toggle(
        "show",
        filteredProducts.length === 0
    );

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
// ABRIR FORMULARIO
// =========================================

function openModal() {

    productModal.classList.remove("hidden");
    productModal.classList.add("flex");

}


// =========================================
// CERRAR FORMULARIO
// =========================================

function closeProductModal() {

    productModal.classList.add("hidden");
    productModal.classList.remove("flex");

    productForm.reset();
    productId.value = "";

}


// =========================================
// REGISTRAR NUEVA PRENDA
// =========================================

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
        alert("No se encontró la prenda.");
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

            alert("Prenda actualizada correctamente.");

        } else {

            await createPrenda(prenda);

            alert("Prenda registrada correctamente.");

        }

        closeProductModal();

        await loadProducts();

    } catch (error) {

        console.error("Error al guardar la prenda:", error);

        alert("No se pudo guardar la prenda.");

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

        const confirmation = confirm(
            "¿Estás seguro de que deseas eliminar esta prenda?"
        );

        if (!confirmation) return;


        try {

            await deletePrenda(id);

            alert("Prenda eliminada correctamente.");

            await loadProducts();

        } catch (error) {

            console.error("Error al eliminar la prenda:", error);

            alert("No se pudo eliminar la prenda.");

        }

    }

});


// =========================================
// ACTUALIZAR CATÁLOGO
// =========================================

const publishChanges = document.querySelector("#publish-changes");

publishChanges.addEventListener("click", async () => {

    const loaded = await loadProducts();

    if (loaded) {
        alert("Catálogo actualizado correctamente.");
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
    const type = announcementType.value;
    const image = announcementImage.value.trim();
    const buttonText = announcementButton.value.trim();

    announcementPreview.innerHTML = `

        <div>

            <h3>${escapeHTML(title || "Título del anuncio")}</h3>

            <p>${escapeHTML(message || "Descripción del anuncio")}</p>

            <span>${escapeHTML(type)}</span>

            ${
                image
                    ? `<p>${escapeHTML(image)}</p>`
                    : ""
            }

            ${
                buttonText
                    ? `<p>${escapeHTML(buttonText)}</p>`
                    : ""
            }

        </div>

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


// CERRAR AL HACER CLIC FUERA DEL MENÚ

document.addEventListener("click", event => {

    if (!event.target.closest(".profile-dropdown")) {
        profileMenu.hidden = true;
    }

});


// CERRAR CON ESCAPE

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        profileMenu.hidden = true;
    }

});


// =========================================
// CAMBIAR NOMBRE
// =========================================

changeName.addEventListener("click", () => {

    const newName = prompt("Escribe el nuevo nombre:");

    if (newName === null) return;

    const name = newName.trim();

    if (name.length < 3) {

        alert("El nombre debe tener al menos 3 caracteres.");

        return;

    }

    localStorage.setItem("bk_name", name);

    updateProfile(name);

    profileMenu.hidden = true;

    alert("Nombre actualizado correctamente.");

});


// =========================================
// CAMBIAR CONTRASEÑA
// =========================================

changePassword.addEventListener("click", () => {

    const currentPassword = prompt("Escribe tu contraseña actual:");

    if (currentPassword === null) return;

    const savedPassword = localStorage.getItem("bk_password") || "Admin123";

    if (currentPassword !== savedPassword) {

        alert("La contraseña actual es incorrecta.");

        return;

    }


    const newPassword = prompt("Escribe tu nueva contraseña:");

    if (newPassword === null) return;

    if (newPassword.length < 8) {

        alert("La nueva contraseña debe tener al menos 8 caracteres.");

        return;

    }


    const confirmPassword = prompt("Confirma tu nueva contraseña:");

    if (confirmPassword === null) return;

    if (newPassword !== confirmPassword) {

        alert("Las contraseñas no coinciden.");

        return;

    }


    localStorage.setItem("bk_password", newPassword);

    profileMenu.hidden = true;

    alert("Contraseña actualizada correctamente.");

});


// =========================================
// MOSTRAR ANUNCIOS REGISTRADOS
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

            alert("Anuncio actualizado correctamente.");

        } else {

            await createAnuncio(anuncio);

            alert("Anuncio creado correctamente.");

        }

        closeAnnouncementForm();

        await loadAnnouncements();

    } catch (error) {

        console.error("Error al guardar anuncio:", error);

        alert("No se pudo guardar el anuncio.");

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

    if (!anuncio) return;


    // EDITAR ANUNCIO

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


    // ELIMINAR ANUNCIO

    if (action === "delete-announcement") {

        const confirmation = confirm(
            "¿Estás seguro de que deseas eliminar este anuncio?"
        );

        if (!confirmation) return;


        try {

            await deleteAnuncio(id);

            await loadAnnouncements();

            alert("Anuncio eliminado correctamente.");

        } catch (error) {

            console.error("Error al eliminar anuncio:", error);

            alert("No se pudo eliminar el anuncio.");

        }

    }

});


// =========================================
// DESCARGAR CATÁLOGO CSV
// =========================================

const downloadReport = document.querySelector("#download-report");

downloadReport.addEventListener("click", async () => {

    // CONSULTAR LOS DATOS ACTUALIZADOS ANTES DE DESCARGAR

    const loaded = await loadProducts();

    if (!loaded) {

        alert("No se pudo generar el reporte. Verifica la conexión con la API.");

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
// INICIAR ADMINISTRACIÓN
// =========================================

loadProducts();

loadAnnouncements();