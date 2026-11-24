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
        throw new Error("No se pudieron consultar las prendas.");
    }

    return await response.json();
}

// =====================================================
// CONSULTAR UNA PRENDA
// =====================================================

export async function getPrenda(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("No se encontró la prenda.");
    }

    return await response.json();
}

// =====================================================
// REGISTRAR UNA PRENDA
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
        throw new Error("No se pudo registrar la prenda.");
    }

    return await response.json();
}

// =====================================================
// EDITAR UNA PRENDA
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
        throw new Error("No se pudo actualizar la prenda.");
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
        throw new Error("No se pudo eliminar la prenda.");
    }

    return true;
}

// =====================================================
// FORMATO DE PRECIOS COLOMBIANOS
// =====================================================

export function formatCOP(value) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(value);
}