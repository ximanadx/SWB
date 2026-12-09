const contenedor = document.querySelector(".contenedor");
const btnSignin = document.getElementById("btn-signin");
const btnSignup = document.getElementById("btn-signup");

btnSignin.addEventListener("click", () => {
    contenedor.classList.remove("toggle");
});

btnSignup.addEventListener("click", () => {
    contenedor.classList.add("toggle");
}); 

const formLogin = document.getElementById("formLogin");
const formSignup = document.getElementById("formSignup");

const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;
const regexClave = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

function marcarError(input) {
    input.parentElement.classList.add("campo-error");
}

// Limpia los mensajes del formulario
function limpiarErrores(formulario, mensajeDiv) {
    formulario.querySelectorAll(".campo-error").forEach(function (campo) {
        campo.classList.remove("campo-error");
    });
    mensajeDiv.className = "";
    mensajeDiv.innerHTML = "";
}

// Muestra un mensaje
function mostrarMensaje(mensajeDiv, texto, tipo) {
    mensajeDiv.innerHTML = texto;
    mensajeDiv.className = "mensaje-" + tipo;
}

// ---------- Iniciar sesión ----------
formLogin.addEventListener("submit", function (event) {
    const correo = document.getElementById("loginCorreo");
    const clave = document.getElementById("loginClave");
    const mensaje = document.getElementById("mensajeLogin");
    const errores = [];

    limpiarErrores(formLogin, mensaje);

    if (correo.value.trim() === "") {
        errores.push("El correo es obligatorio.");
        marcarError(correo);
    } else if (!regexCorreo.test(correo.value.trim())) {
        errores.push("Ingrese un correo válido.");
        marcarError(correo);
    }

    if (clave.value === "") {
        errores.push("La contraseña es obligatoria.");
        marcarError(clave);
    } else if (clave.value.length < 6) {
        errores.push("La contraseña debe tener al menos 6 caracteres.");
        marcarError(clave);
    }

    if (errores.length > 0) {
        event.preventDefault();
        mostrarMensaje(mensaje, errores[0], "error");
    }
});

// ---------- Registrarse ----------
formSignup.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("regNombre");
    const correo = document.getElementById("regCorreo");
    const clave = document.getElementById("regClave");
    const clave2 = document.getElementById("regClave2");
    const mensaje = document.getElementById("mensajeRegistro");
    const errores = [];

    limpiarErrores(formSignup, mensaje);

    if (nombre.value.trim() === "") {
        errores.push("El nombre es obligatorio.");
        marcarError(nombre);
    } else if (nombre.value.trim().length < 3) {
        errores.push("El nombre debe tener al menos 3 caracteres.");
        marcarError(nombre);
    } else if (!regexNombre.test(nombre.value.trim())) {
        errores.push("El nombre solo puede tener letras y espacios.");
        marcarError(nombre);
    }

    if (correo.value.trim() === "") {
        errores.push("El correo es obligatorio.");
        marcarError(correo);
    } else if (!regexCorreo.test(correo.value.trim())) {
        errores.push("Ingrese un correo válido.");
        marcarError(correo);
    }

    if (clave.value === "") {
        errores.push("La contraseña es obligatoria.");
        marcarError(clave);
    } else if (!regexClave.test(clave.value)) {
        errores.push("La contraseña debe tener mínimo 8 caracteres, con letras y números.");
        marcarError(clave);
    }

    if (clave2.value !== clave.value) {
        errores.push("Las contraseñas no coinciden.");
        marcarError(clave2);
    }

    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores[0], "error");
        return;
    }

    // Registro correcto: avisa y vuelve al login a los 3 segundos
    mostrarMensaje(mensaje, "Registro correcto. Ahora inicie sesión.", "exito");
    setTimeout(function () {
        formSignup.reset();
        limpiarErrores(formSignup, mensaje);
        contenedor.classList.remove("toggle");
    }, 3000);
});