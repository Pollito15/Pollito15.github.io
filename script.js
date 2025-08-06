function mostrarSeccion(id) {
  const secciones = document.querySelectorAll('.seccion');
  secciones.forEach(sec => sec.style.display = 'none');

  document.getElementById(id).style.display = 'block';
}

function enviarFormulario(event) {
  event.preventDefault();
  document.getElementById('formularioContacto').reset();
  document.getElementById('mensajeEnviado').style.display = 'block';

  setTimeout(() => {
    document.getElementById('mensajeEnviado').style.display = 'none';
  }, 3000);
}
