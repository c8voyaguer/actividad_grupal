
// ==========================================
// REGISTRO DE DONACIONES
// ==========================================

const DONATIONS_URL = "http://localhost:3000/donaciones";

// ==========================================
// ELEMENTOS DEL FORMULARIO
// ==========================================

const donationForm = document.querySelector("#donation-form-element");

const donorName = document.querySelector("#donor-name");
const donorPhone = document.querySelector("#donor-phone");
const donorEmail = document.querySelector("#donor-email");
const donationQuantity = document.querySelector("#donation-quantity");
const donationMode = document.querySelector("#donation-mode");
const donationDate = document.querySelector("#donation-date");
const donationTime = document.querySelector("#donation-time");
const donorAddress = document.querySelector("#donor-address");
const donationComments = document.querySelector("#donation-comments");

// ==========================================
// CONFIGURAR FECHA MÍNIMA
// ==========================================

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

donationDate.min = localToday;

// ==========================================
// VALIDAR DIRECCIÓN SEGÚN LA MODALIDAD
// ==========================================

function updateAddressRequirement() {

    const needsAddress = donationMode.value === "Recogida a domicilio";

    donorAddress.required = needsAddress;

    donorAddress.placeholder = needsAddress
        ? "Ingresa tu dirección de recogida"
        : "No es necesario si entregas en tienda";
}

donationMode.addEventListener("change", updateAddressRequirement);

// ==========================================
// REGISTRAR DONACIÓN
// ==========================================

donationForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    updateAddressRequirement();

    if (!donationForm.checkValidity()) {
        donationForm.reportValidity();
        return;
    }

    const donation = {

        nombre: donorName.value.trim(),

        telefono: donorPhone.value.trim(),

        correo: donorEmail.value.trim(),

        fecha: donationDate.value,

        hora: donationTime.value,

        modalidad: donationMode.value,

        direccion: donorAddress.value.trim(),

        cantidad: Number(donationQuantity.value),

        observaciones: donationComments.value.trim(),

        estado: "Pendiente",

        fechaSolicitud: new Date().toISOString()

    };

    try {

        const response = await fetch(DONATIONS_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(donation)

        });

        if (!response.ok) {
            throw new Error("No fue posible registrar la donación.");
        }

        await Swal.fire({

            icon: "success",

            title: "¡Donación registrada!",

            text: "Gracias por tu generosidad. Tu solicitud fue enviada correctamente.",

            confirmButtonText: "Aceptar",

            confirmButtonColor: "#C4005E",

            allowOutsideClick: false,

            allowEscapeKey: false

        });

        donationForm.reset();

        updateAddressRequirement();

    } catch (error) {

        console.error("Error al registrar la donación:", error);

        Swal.fire({

            icon: "error",

            title: "Error al registrar",

            text: "No pudimos guardar tu donación. Verifica que el servidor esté funcionando e inténtalo nuevamente.",

            confirmButtonText: "Entendido",

            confirmButtonColor: "#C4005E"

        });

    }

});

// ==========================================
// CONFIGURACIÓN INICIAL
// ==========================================

updateAddressRequirement();
