// =========================================
// ELEMENTOS DEL CATÁLOGO
// =========================================

const searchInput = document.querySelector("#search-product");
const categoryFilter = document.querySelector("#filter-category");
const statusFilter = document.querySelector("#filter-status");

const productTable = document.querySelector("#product-table");
const productCount = document.querySelector("#product-count");
const emptyMessage = document.querySelector("#empty-message");


// =========================================
// BÚSQUEDA Y FILTROS
// =========================================

function filterProducts() {

    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const status = statusFilter.value;

    const rows = productTable.querySelectorAll("tr");

    let visibleProducts = 0;

    rows.forEach(row => {

        const productInfo = row.textContent.toLowerCase();

        const productCategory = row.cells[2].textContent.trim();
        const productStatus = row.cells[7].textContent.trim();

        const matchesSearch = productInfo.includes(search);

        const matchesCategory =
            category === "" || productCategory === category;

        const matchesStatus =
            status === "" || productStatus === status;

        const matches =
            matchesSearch && matchesCategory && matchesStatus;

        row.style.display = matches ? "" : "none";

        if (matches) {
            visibleProducts++;
        }

    });

    productCount.textContent =
        `Mostrando ${visibleProducts} prendas`;

    emptyMessage.classList.toggle(
        "show",
        visibleProducts === 0
    );

}


// =========================================
// EVENTOS DE BÚSQUEDA
// =========================================

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

statusFilter.addEventListener("change", filterProducts);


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
        '<i class="bi bi-circle-fill"></i> Estado: Actualizado';

});


// =========================================
// DESCARGAR CATÁLOGO CSV
// =========================================

const downloadReport = document.querySelector("#download-report");


downloadReport.addEventListener("click", () => {

    const rows = productTable.querySelectorAll("tr");

    let csv = [
        [
            "Prenda",
            "SKU",
            "Categoria",
            "Talla",
            "Estado fisico",
            "Aporte",
            "Stock",
            "Estado web"
        ].join(",")
    ];

    rows.forEach(row => {

        const cells = row.querySelectorAll("td");

        const product = [
            cells[0].innerText.replace(/\n/g, " "),
            cells[1].innerText,
            cells[2].innerText,
            cells[3].innerText,
            cells[4].innerText,
            cells[5].innerText,
            cells[6].innerText,
            cells[7].innerText
        ];

        csv.push(
            product.map(value =>
                `"${value.replace(/"/g, '""')}"`
            ).join(",")
        );

    });

    const file = new Blob(
        ["\uFEFF" + csv.join("\n")],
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
// PUBLICAR CAMBIOS
// =========================================

const publishChanges = document.querySelector("#publish-changes");

publishChanges.addEventListener("click", () => {

    alert(
        "La publicación en la tienda estará disponible cuando conectemos el sistema con el backend."
    );

});


// =========================================
// REGISTRAR NUEVA PRENDA
// =========================================

const registerProduct = document.querySelector("#register-product");

registerProduct.addEventListener("click", () => {

    alert(
        "El formulario para registrar prendas se desarrollará en la siguiente etapa."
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
// FILTROS INICIALES
// =========================================

filterProducts();