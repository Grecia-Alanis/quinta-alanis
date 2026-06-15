// ============================================================
// SLIDESHOW DEL HERO
// 🔧 MODIFICA: Si agregas más fotos, añade más rutas aquí
// ============================================================
const slideImages = [
  'img/Quinta.jpg',
  'img/Quinta1.jpg',
  'img/Quinta2.jpeg'
];

const slides = document.querySelectorAll('.hero-slide');
const dots   = document.querySelectorAll('.hero-dots span');
let current  = 0;
let timer;

function goToSlide(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = n;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
  resetTimer();
}

function nextSlide() {
  goToSlide((current + 1) % slides.length);
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(nextSlide, 5000);
}

// Asignar imágenes a cada slide y arrancar el temporizador
slides.forEach((s, i) => s.style.backgroundImage = `url('${slideImages[i]}')`);
resetTimer();


// ============================================================
// MENÚ HAMBURGUESA (móvil)
// ============================================================
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}


// ============================================================
// SCROLL REVEAL – anima elementos al entrar en pantalla
// ============================================================
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ============================================================
// FORMULARIO → WHATSAPP
// 🔧 MODIFICA: Cambia el número si cambia tu línea
// ============================================================
function enviarWhatsApp() {
  const nombre   = document.getElementById('nombre').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const tipo     = document.getElementById('tipo').value;
  const fecha    = document.getElementById('fecha').value;
  const mensaje  = document.getElementById('mensaje').value.trim();

  if (!nombre || !tipo) {
    alert('Por favor ingresa tu nombre y tipo de evento.');
    return;
  }

  let texto = `¡Hola! Me interesa cotizar un evento en Quinta Alanís.\n\n`;
  texto += `👤 Nombre: ${nombre}\n`;
  if (telefono) texto += `📱 Teléfono: ${telefono}\n`;
  texto += `🎉 Tipo de evento: ${tipo}\n`;
  if (fecha)    texto += `📅 Fecha tentativa: ${fecha}\n`;
  if (mensaje)  texto += `💬 Detalles: ${mensaje}\n`;

  const url = `https://wa.me/528129163851?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
  document.getElementById('formSuccess').style.display = 'block';
}
