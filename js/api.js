// =====================================================
// CONFIGURACIÓN DE LA API
// =====================================================

const API_URL = "http://localhost:3000/prendas";

// =====================================================
// CONSULTAR TODAS LAS PRENDAS
// =====================================================

export async function getPrendas() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("No se pudieron consultar las prendas");
    }

    return await response.json();
}

// =====================================================
// CONSULTAR UNA PRENDA POR SU ID
// =====================================================

export async function getPrenda(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("No se pudo encontrar la prenda");
    }

    return await response.json();
}

// =====================================================
// REGISTRAR UNA NUEVA PRENDA
// =====================================================

export async function createPrenda(prenda) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(prenda)
    });

    if (!response.ok) {
        throw new Error("No se pudo registrar la prenda");
    }

    return await response.json();
}

// =====================================================
// ACTUALIZAR UNA PRENDA
// =====================================================

export async function updatePrenda(id, prenda) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(prenda)
    });

    if (!response.ok) {
        throw new Error("No se pudo actualizar la prenda");
    }

    return await response.json();
}

// =====================================================
// ELIMINAR UNA PRENDA
// =====================================================

export async function deletePrenda(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("No se pudo eliminar la prenda");
    }

    return true;
}

// =====================================================
// FORMATEAR PRECIOS EN PESOS COLOMBIANOS
// =====================================================

export function formatCOP(price) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(price);
}