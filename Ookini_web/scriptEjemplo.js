/* =========================================================
   OOKINI · Reserva de tazas
   JavaScript puro (vanilla): sin librerías ni frameworks.
   ========================================================= */

/* ---------- 1. Datos de ejemplo ----------
   En una app real, los cupos vendrían de un servidor.
   Aquí los simulamos con un objeto: cada fecha tiene
   las tazas que quedan ese día. */
const cuposPorFecha = {
  '2026-12-25': 49, // queda 1 taza de las 50 diarias
  '2026-12-26': 10,
};

const CUPOS_MAXIMOS = 50; // tazas que servimos por día

/* ---------- 2. Elementos del formulario ----------
   Los buscamos por su atributo id (en el HTML). */
const formulario = document.getElementById('reservaForm');
const campoFecha = document.getElementById('reservaFecha');
const campoMetodo = document.getElementById('metodoSeleccionado');
const campoCantidad = document.getElementById('cantidadTazas');
const etiquetaCantidad = document.getElementById('etiquetaCantidad');
const ayudaCantidad = document.getElementById('ayudaCantidad');
const cajaMensaje = document.getElementById('messageContainer');

/* ---------- 3. Funciones ---------- */

// Devuelve la fecha de hoy en formato "aaaa-mm-dd".
// La usamos para no permitir reservar en el pasado.
function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

// Muestra un mensaje dentro del formulario.
// El tipo es "error" (fondo rojo) o "exito" (fondo verde).
function mostrarMensaje(texto, tipo) {
  cajaMensaje.textContent = texto;
  cajaMensaje.className = `mensaje mensaje-${tipo}`;
  cajaMensaje.hidden = false;
}

// Cambia el límite de cantidad según el método elegido:
// la cata es grupal (hasta 8 personas) y los demás son de a 1 o 2 tazas.
function cambiarCantidadPorMetodo(metodo) {
  if (metodo === 'cata') {
    campoCantidad.max = 8;
    etiquetaCantidad.textContent = 'Cantidad de Cupos (Máx. 8)';
    ayudaCantidad.textContent = 'Las catas son sesiones grupales limitadas.';
  } else {
    campoCantidad.max = 2;
    etiquetaCantidad.textContent = 'Cantidad de Tazas (Máx. 2 por persona)';
    ayudaCantidad.textContent =
      'Ayúdanos a cuidar nuestra cuota de 50 tazas diarias.';
  }
}

/* ---------- 4. Eventos ---------- */

// Cuando el usuario elige otro método, cambiamos el límite.
campoMetodo.addEventListener('change', function () {
  cambiarCantidadPorMetodo(campoMetodo.value);
});

// Cuando se envía el formulario, validamos y mostramos el resultado.
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault(); // evitamos que la página se recargue

  const fecha = campoFecha.value;
  const metodo = campoMetodo.value;
  const cantidad = parseInt(campoCantidad.value, 10); // texto → número

  // Las catas no comprueban cupos: se reserva por sesión.
  if (metodo !== 'cata') {
    const cuposActuales = cuposPorFecha[fecha] || 0; // 0 si la fecha no tiene datos

    if (cuposActuales + cantidad > CUPOS_MAXIMOS) {
      const disponibles = CUPOS_MAXIMOS - cuposActuales;
      mostrarMensaje(
        `Lo sentimos, solo quedan ${disponibles} tazas disponibles para este día.`,
        'error',
      );
      return;
    }

    if (cantidad > 2) {
      mostrarMensaje(
        'El límite es de 2 tazas por persona para métodos especiales.',
        'error',
      );
      return;
    }
  }

  // Si todo está bien, mostramos el mensaje de éxito y vaciamos el formulario.
  mostrarMensaje(
    '¡Reserva solicitada con éxito! Revisa tu correo para la confirmación. Ookini.',
    'exito',
  );
  formulario.reset();
});

// La fecha mínima del calendario es hoy.
campoFecha.min = fechaDeHoy();
