const formDevolucion = document.getElementById("form-devolucion");
const selectPrestamo = document.getElementById("prestamo");
const inputFecha = document.getElementById("fecha_devolucion");
const inputDias = document.getElementById("dias_retraso");
const inputMulta = document.getElementById("monto_multa");
const inputObservaciones = document.getElementById("observaciones");
const mensajeConfirmacion = document.getElementById("mensaje-confirmacion");

const errores = {
  prestamo: { campo: selectPrestamo, msg: document.getElementById("error-prestamo") },
  fecha: { campo: inputFecha, msg: document.getElementById("error-fecha") },
  dias: { campo: inputDias, msg: document.getElementById("error-dias") },
  multa: { campo: inputMulta, msg: document.getElementById("error-multa") },
  observaciones: { campo: inputObservaciones, msg: document.getElementById("error-observaciones") }
};

const regexEntero = /^\d+$/;
const regexMonto = /^\d+(\.\d{1,2})?$/;
const regexTexto = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s.,-]+$/;

function cargarOpcionesPrestamo() {
  if (!selectPrestamo || selectPrestamo.options.length > 1) return;

  ["PR-001", "PR-002"].forEach((codigo) => {
    const option = document.createElement("option");
    option.value = codigo;
    option.textContent = codigo;
    selectPrestamo.appendChild(option);
  });
}

function setEstadoCampo(ref, mensajeError = "") {
  const hayError = mensajeError !== "";
  ref.campo.classList.toggle("campo-invalido", hayError);
  ref.msg.textContent = mensajeError;
  return !hayError;
}

function setConfirmacion(texto = "") {
  mensajeConfirmacion.textContent = texto;
  mensajeConfirmacion.style.display = texto ? "block" : "none";
}

function validarPrestamo() {
  if (selectPrestamo.value.trim() === "") {
    return setEstadoCampo(errores.prestamo, "Debe seleccionar un préstamo.");
  }
  return setEstadoCampo(errores.prestamo);
}

function validarFechaDevolucion() {
  const valor = inputFecha.value.trim();
  if (!valor) {
    return setEstadoCampo(errores.fecha, "Debe ingresar la fecha de devolución.");
  }

  const fechaIngresada = new Date(`${valor}T00:00:00`);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (Number.isNaN(fechaIngresada.getTime())) {
    return setEstadoCampo(errores.fecha, "Ingrese una fecha válida.");
  }

  if (fechaIngresada > hoy) {
    return setEstadoCampo(errores.fecha, "La fecha de devolución no puede ser futura.");
  }

  return setEstadoCampo(errores.fecha);
}

function validarDiasRetraso() {
  const valor = inputDias.value.trim();
  if (!valor) {
    return setEstadoCampo(errores.dias, "Ingrese los días de retraso (0 si no hay retraso).");
  }
  if (!regexEntero.test(valor)) {
    return setEstadoCampo(errores.dias, "Los días de retraso deben ser un número entero mayor o igual a 0.");
  }
  return setEstadoCampo(errores.dias);
}

function validarMontoMulta() {
  const valor = inputMulta.value.trim();
  if (!valor) {
    return setEstadoCampo(errores.multa, "Ingrese el monto de la multa (0 si no aplica).");
  }
  if (!regexMonto.test(valor)) {
    return setEstadoCampo(errores.multa, "Ingrese un monto válido mayor o igual a 0 (máximo 2 decimales).");
  }

  const diasTexto = inputDias.value.trim();
  const diasNumericos = regexEntero.test(diasTexto) ? parseInt(diasTexto, 10) : 0;
  const montoNumerico = parseFloat(valor);

  if (diasNumericos > 0 && montoNumerico <= 0) {
    return setEstadoCampo(errores.multa, "Si existen días de retraso, el monto de multa debe ser mayor a 0.");
  }

  return setEstadoCampo(errores.multa);
}

function validarObservaciones() {
  const valor = inputObservaciones.value.trim();
  if (!valor) return setEstadoCampo(errores.observaciones);

  if (valor.length > 150) {
    return setEstadoCampo(errores.observaciones, "Las observaciones no deben superar los 150 caracteres.");
  }
  if (!regexTexto.test(valor)) {
    return setEstadoCampo(errores.observaciones, "Las observaciones contienen caracteres no permitidos.");
  }

  return setEstadoCampo(errores.observaciones);
}

function validarTodo() {
  const resultados = [
    validarPrestamo(),
    validarFechaDevolucion(),
    validarDiasRetraso(),
    validarMontoMulta(),
    validarObservaciones()
  ];
  return resultados.every(Boolean);
}

cargarOpcionesPrestamo();

selectPrestamo.addEventListener("change", () => {
  setConfirmacion();
  validarPrestamo();
});

inputFecha.addEventListener("change", () => {
  setConfirmacion();
  validarFechaDevolucion();
});

inputDias.addEventListener("input", () => {
  setConfirmacion();
  validarDiasRetraso();
  if (inputMulta.value.trim() !== "") validarMontoMulta();
});

inputMulta.addEventListener("input", () => {
  setConfirmacion();
  validarMontoMulta();
});

inputObservaciones.addEventListener("input", () => {
  setConfirmacion();
  validarObservaciones();
});

formDevolucion.addEventListener("submit", (e) => {
  e.preventDefault();
  setConfirmacion();

  if (!validarTodo()) return;

  const montoFormateado = parseFloat(inputMulta.value.trim()).toFixed(2);
  setConfirmacion(
    `Devolución validada correctamente para el préstamo ${selectPrestamo.value} con multa de $${montoFormateado}.`
  );
});

formDevolucion.addEventListener("reset", () => {
  setTimeout(() => {
    Object.values(errores).forEach((ref) => setEstadoCampo(ref));
    setConfirmacion();
  }, 0);
});
