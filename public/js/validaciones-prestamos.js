// validaciones-prestamos.js - Validación de Nuevo préstamo

// Reglas
const DIAS_POR_DEFECTO = 14;
const DIAS_MAXIMOS = 30;
const MAX_OBSERVACION = 200;

// Letras, números y signos de puntuación
const regexObservacion = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9\s.,;:()¿?¡!\-]*$/;

const formulario = document.getElementById("formPrestamo");

// Fechas por defecto
const hoy = new Date();
document.getElementById("fecha_prestamo").value = fechaATexto(hoy);
document.getElementById("fecha_limite").value = fechaATexto(sumarDias(hoy, DIAS_POR_DEFECTO));

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    // Campos
    const usuario = document.getElementById("usuario");
    const libro = document.getElementById("libro");
    const fechaPrestamo = document.getElementById("fecha_prestamo");
    const fechaLimite = document.getElementById("fecha_limite");
    const observacion = document.getElementById("observacion");

    const errores = [];

    limpiarErrores();

    // 1. Usuario obligatorio
    if (usuario.value === "") {
        errores.push("Seleccione el usuario que se lleva el libro.");
        marcarError(usuario);
    }
    // 2. Usuario activo
    else if (usuario.options[usuario.selectedIndex].getAttribute("data-estado") === "desactivado") {
        errores.push("El usuario seleccionado está desactivado y no puede pedir préstamos.");
        marcarError(usuario);
    }

    // 3. Libro obligatorio
    if (libro.value === "") {
        errores.push("Seleccione el libro que se va a prestar.");
        marcarError(libro);
    }
    // 4. Libro con ejemplares
    else if (parseInt(libro.options[libro.selectedIndex].getAttribute("data-disponibles")) <= 0) {
        errores.push("El libro seleccionado no tiene ejemplares disponibles.");
        marcarError(libro);
    }

    // 5. Fecha de préstamo
    if (fechaPrestamo.value === "") {
        errores.push("Ingrese la fecha de préstamo.");
        marcarError(fechaPrestamo);
    } else if (fechaPrestamo.value < fechaATexto(new Date())) {
        errores.push("La fecha de préstamo no puede ser anterior a hoy.");
        marcarError(fechaPrestamo);
    }

    // 6. Fecha límite
    if (fechaLimite.value === "") {
        errores.push("Ingrese la fecha límite de entrega.");
        marcarError(fechaLimite);
    } else if (fechaPrestamo.value !== "") {
        const dias = diasEntre(fechaPrestamo.value, fechaLimite.value);

        if (dias <= 0) {
            errores.push("La fecha límite debe ser posterior a la fecha de préstamo.");
            marcarError(fechaLimite);
        } else if (dias > DIAS_MAXIMOS) {
            errores.push("El préstamo no puede durar más de " + DIAS_MAXIMOS + " días (son " + dias + ").");
            marcarError(fechaLimite);
        }
    }

    // 7. Observaciones
    const texto = observacion.value.trim();
    if (texto.length > MAX_OBSERVACION) {
        errores.push("Las observaciones no pueden pasar de " + MAX_OBSERVACION + " caracteres (tiene " + texto.length + ").");
        marcarError(observacion);
    } else if (!regexObservacion.test(texto)) {
        errores.push("Las observaciones solo pueden tener letras, números y signos de puntuación.");
        marcarError(observacion);
    }

    // Con errores no se registra
    if (errores.length > 0) {
        mostrarMensaje("<strong>No se puede registrar el préstamo:</strong><ul><li>" + errores.join("</li><li>") + "</li></ul>", "peligro");
        return;
    }

    // Registro correcto
    const nombreUsuario = usuario.options[usuario.selectedIndex].text.split(" · ")[0];
    const nombreLibro = libro.options[libro.selectedIndex].text.split(" · ")[0];

    mostrarMensaje("<strong>Préstamo registrado correctamente.</strong> " + nombreLibro + " para " + nombreUsuario +
        ", hasta el " + formatoFecha(fechaLimite.value) + ". Volviendo al listado...", "exito");

    // Vuelve al listado en 3 segundos
    setTimeout(function () {
        formulario.submit();
    }, 3000);
});

// Muestra el mensaje
function mostrarMensaje(mensaje, tipo) {
    const mensajeDiv = document.getElementById("mensaje");
    mensajeDiv.innerHTML = mensaje;
    mensajeDiv.className = "alerta alerta-" + tipo;
}

// Marca el campo en rojo
function marcarError(campo) {
    campo.classList.add("campo-error");
}

// Limpia los errores
function limpiarErrores() {
    const campos = document.querySelectorAll(".campo-error");
    campos.forEach(function (campo) {
        campo.classList.remove("campo-error");
    });
    document.getElementById("mensaje").className = "";
    document.getElementById("mensaje").innerHTML = "";
}

// Fecha a texto aaaa-mm-dd
function fechaATexto(fecha) {
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return fecha.getFullYear() + "-" + mes + "-" + dia;
}

// Suma días a una fecha
function sumarDias(fecha, dias) {
    const nueva = new Date(fecha);
    nueva.setDate(nueva.getDate() + dias);
    return nueva;
}

// Días entre dos fechas
function diasEntre(inicio, fin) {
    const unDia = 1000 * 60 * 60 * 24;
    return Math.round((new Date(fin) - new Date(inicio)) / unDia);
}

// aaaa-mm-dd a dd/mm/aaaa
function formatoFecha(texto) {
    const partes = texto.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}
