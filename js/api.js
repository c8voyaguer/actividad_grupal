// =====================================================
// CONFIGURACIÓN DE LA API
// =====================================================

const API_URL = "http://localhost:3000/prendas";

const ANNOUNCEMENTS_URL = "http://localhost:3000/anuncios";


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


// =====================================================
// CONSULTAR TODOS LOS ANUNCIOS
// =====================================================

export async function getAnuncios() {

    const response = await fetch(ANNOUNCEMENTS_URL);

    if (!response.ok) {
        throw new Error("No se pudieron consultar los anuncios");
    }

    return await response.json();

}


// =====================================================
// CREAR UN ANUNCIO
// =====================================================

export async function createAnuncio(anuncio) {

    const response = await fetch(ANNOUNCEMENTS_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(anuncio)

    });

    if (!response.ok) {
        throw new Error("No se pudo registrar el anuncio");
    }

    return await response.json();

}


// =====================================================
// ACTUALIZAR UN ANUNCIO
// =====================================================

export async function updateAnuncio(id, anuncio) {

    const response = await fetch(`${ANNOUNCEMENTS_URL}/${id}`, {

        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(anuncio)

    });

    if (!response.ok) {
        throw new Error("No se pudo actualizar el anuncio");
    }

    return await response.json();

}


// =====================================================
// ELIMINAR UN ANUNCIO
// =====================================================

export async function deleteAnuncio(id) {

    const response = await fetch(`${ANNOUNCEMENTS_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("No se pudo eliminar el anuncio");
    }

    return true;

}