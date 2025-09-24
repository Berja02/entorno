const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const mensaje = document.getElementById('mensaje');

btn1.addEventListener('click', () => {
  mensaje.textContent = '¡Has pulsado el Botón 1!';
  mensaje.classList.add('active');
  cambiarColorBoton(btn1);
  resetearColorBoton(btn2);
});

btn2.addEventListener('click', () => {
  mensaje.textContent = '¡Has pulsado el Botón 2!';
  mensaje.classList.add('active');
  cambiarColorBoton(btn2);
  resetearColorBoton(btn1);
});

function cambiarColorBoton(boton) {
  boton.style.backgroundColor = '#e94e77';  // rosa fuerte
  boton.style.boxShadow = '0 6px 12px rgba(233, 78, 119, 0.7)';
}

function resetearColorBoton(boton) {
  boton.style.backgroundColor = '#4a90e2';
  boton.style.boxShadow = '0 4px 8px rgba(74, 144, 226, 0.4)';
}
