// =========================================
// IMPORTAR FUNCIONES DE LA API
// =========================================

import {
    getPrendas,
    createPrenda,
    updatePrenda,
    deletePrenda,
    formatCOP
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

        alert("No se pudo conectar con la API.");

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
            ? `<img src="${escapeHTML(product.imagen)}"
                    alt="${escapeHTML(product.nombre)}"
                    class="w-12 h-12 rounded-lg object-cover">`
            : `<i class="bi bi-image text-2xl"></i>`;

        const statusClass = product.visible
            ? "Publicado"
            : "Oculto";

        row.innerHTML = `

            <td>
                <div class="flex items-center gap-3">
                    ${image}

                    <div>
                        <strong>${escapeHTML(product.nombre)}</strong>
                        <p>${escapeHTML(product.descripcion)}</p>
                    </div>
                </div>
            </td>

            <td>${product.id}</td>

            <td>${escapeHTML(product.categoria)}</td>

            <td>${escapeHTML(product.talla)}</td>

            <td>${escapeHTML(product.estado)}</td>

            <td>${formatCOP(Number(product.precio))}</td>

            <td>${product.cantidad}</td>

            <td>${statusClass}</td>

            <td>
                <div class="flex gap-2">

                    <button
                        type="button"
                        data-action="edit"
                        data-id="${product.id}"
                        aria-label="Editar prenda"
                        title="Editar"
                    >
                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button
                        type="button"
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

    await loadProducts();

    alert("Catálogo actualizado correctamente.");

});


// =========================================
// ACTUALIZAR ANUNCIO
// =========================================

const announcementInput = document.querySelector("#announcement-text");
const announcementType = document.querySelector("#announcement-type");

const updateAnnouncement = document.querySelector("#update-announcement");

const announcementPreview = document.querySelector("#announcement-preview");

const announcementStatus = document.querySelector("#announcement-status");


updateAnnouncement.addEventListener("click", () => {

    const message = announcementInput.value.trim();

    if (message === "") {

        alert("Escribe un anuncio antes de actualizar.");

        return;

    }

    announcementPreview.textContent =
        `Vista previa: ${message} | Tipo: ${announcementType.value}`;

    announcementPreview.classList.add("show");

    announcementStatus.innerHTML =
        '<i class="bi bi-circle-fill"></i> Estado: Vista previa actualizada';

    alert(
        "Vista previa actualizada. Este anuncio todavía no se guarda en la API."
    );

});


// =========================================
// DESCARGAR CATÁLOGO CSV
// =========================================

const downloadReport = document.querySelector("#download-report");

downloadReport.addEventListener("click", () => {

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