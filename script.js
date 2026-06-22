// Esperar a que el documento cargue por completo
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {
        // Obtener los valores de los campos
        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        // Validación básica con JavaScript por seguridad antes de enviar
        if (nombre === "" || email === "" || mensaje === "") {
            alert("Por favor, completa todos los campos obligatorios.");
            event.preventDefault(); // Detiene el envío si hay campos vacíos
            return;
        }

        // Mensaje de confirmación en pantalla antes de procesar el formulario
        alert("¡Muchas gracias por comunicarte con Skinko, " + nombre + "! Tu consulta está siendo procesada.");
    });
});