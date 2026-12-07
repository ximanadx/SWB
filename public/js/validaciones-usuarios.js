const formUsuario = document.getElementById('formUsuario');
const formRol = document.getElementById('formRol');

function validarCorreo(correo) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(correo);
}

function mostrarMensaje(contenedor, mensajes, esExito) {
  contenedor.innerHTML = '';

  if (mensajes.length === 0) {
    contenedor.className = '';
    return;
  }

  if (esExito) {
    contenedor.className = 'mensaje-validacion mensaje-exito-js';
  } else {
    contenedor.className = 'mensaje-validacion mensaje-error-js';
  }

  contenedor.innerHTML = mensajes.join('<br>');
}

if (formUsuario) {
  formUsuario.addEventListener('submit', function (event) {
    event.preventDefault();

    const cedula = document.getElementById('cedula').value.trim();
    const nombres = document.getElementById('nombres').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const rol = document.getElementById('rol').value;
    const estado = document.getElementById('estado').value;
    const mensajeCaja = document.getElementById('mensajeUsuario');

    const errores = [];

    if (cedula === '') {
      errores.push('La cédula es obligatoria.');
    } else if (isNaN(cedula) || cedula.length !== 10) {
      errores.push('La cédula debe tener exactamente 10 dígitos numéricos.');
    }

    if (nombres === '') {
      errores.push('Los nombres completos son obligatorios.');
    } else if (nombres.length < 3) {
      errores.push('Los nombres deben tener al menos 3 caracteres.');
    }

    if (correo === '') {
      errores.push('El correo electrónico es obligatorio.');
    } else if (!validarCorreo(correo)) {
      errores.push('Ingrese un correo electrónico válido.');
    }

    if (telefono === '') {
      errores.push('El teléfono es obligatorio.');
    } else if (isNaN(telefono) || telefono.length < 7 || telefono.length > 10) {
      errores.push('Ingrese un teléfono numérico válido (entre 7 y 10 dígitos).');
    }

    if (rol === '') {
      errores.push('Debe seleccionar un rol asignado.');
    }

    if (estado === '') {
      errores.push('Debe seleccionar un estado.');
    }

    if (errores.length > 0) {
      mostrarMensaje(mensajeCaja, errores, false);
      return;
    }

    mostrarMensaje(
      mensajeCaja,
      ['¡Validación correcta! Los datos del usuario cumplen con todas las reglas.'],
      true
    );
  });

  formUsuario.addEventListener('reset', function () {
    const mensajeCaja = document.getElementById('mensajeUsuario');
    mostrarMensaje(mensajeCaja, [], false);
  });
}

if (formRol) {
  formRol.addEventListener('submit', function (event) {
    event.preventDefault();

    const nombreRol = document.getElementById('nombre-rol').value.trim();
    const descripcionRol = document.getElementById('descripcion-rol').value.trim();
    const mensajeCaja = document.getElementById('mensajeRol');

    const errores = [];

    if (nombreRol === '') {
      errores.push('El nombre del rol es obligatorio.');
    } else if (nombreRol.length < 3) {
      errores.push('El nombre del rol debe tener al menos 3 caracteres.');
    }

    if (descripcionRol === '') {
      errores.push('La descripción de permisos es obligatoria.');
    } else if (descripcionRol.length < 6) {
      errores.push('La descripción debe tener al menos 6 caracteres.');
    }

    if (errores.length > 0) {
      mostrarMensaje(mensajeCaja, errores, false);
      return;
    }

    mostrarMensaje(
      mensajeCaja,
      ['¡Validación correcta! Los datos del rol cumplen con todas las reglas.'],
      true
    );
  });

  formRol.addEventListener('reset', function () {
    const mensajeCaja = document.getElementById('mensajeRol');
    mostrarMensaje(mensajeCaja, [], false);
  });
}