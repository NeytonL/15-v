// Floating petals
for (let i = 0; i < 16; i++) {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (10 + Math.random() * 12) + 's';
  petal.style.animationDelay = (-Math.random() * 16) + 's';
  petal.style.opacity = 0.15 + Math.random() * 0.55;
  petal.style.transform = `rotate(${Math.random() * 180}deg) scale(${0.75 + Math.random() * 1.1})`;
  document.body.appendChild(petal);
}

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach((el) => revealObserver.observe(el));

// Countdown
function updateCountdown() {
  const targetDate = new Date('May 30, 2026 16:00:00').getTime();
  const now = new Date().getTime();
  const difference = targetDate - now;

  if (difference <= 0) {
    const container = document.getElementById('countdown-container');
    container.innerHTML = `
      <div class="time-box" style="grid-column:1/-1">
        <span style="font-size:clamp(1.6rem,4vw,2.5rem)">¡Llegó el día!</span>
        <p>Disfruta la celebración</p>
      </div>
    `;
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById('days').innerText = days;
  document.getElementById('hours').innerText = hours;
  document.getElementById('minutes').innerText = minutes;
  document.getElementById('seconds').innerText = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Música con botón
const music = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');

if (musicBtn && music) {
  musicBtn.addEventListener('click', async () => {
    try {
      if (music.paused) {
        await music.play();
        musicBtn.textContent = '⏸ Pausar música';
      } else {
        music.pause();
        musicBtn.textContent = '▶ Reproducir música';
      }
    } catch (error) {
      console.error('No se pudo reproducir el audio:', error);
    }
  });
}


// Bloqueo de clic derecho y teclas
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('keydown', (e) => {
  const blockedKeys = ['F12', 'u', 'I', 'C', 's'];
  const isBlocked = blockedKeys.includes(e.key);
  const isCtrl = e.ctrlKey || e.metaKey;
  const isShift = e.shiftKey;

  if (isBlocked && (isCtrl || e.key === 'F12')) {
    e.preventDefault();
    alert('Acción no permitida');
  }
});

// detectar DevTools
let devtoolsOpen = false;
setInterval(() => {
  const now = new Date();
  if (now - window.performance.timing.navigationStart > 2000) {
    const element = new Image();
    Object.defineProperty(element, 'id', {
      get: () => {
        if (!devtoolsOpen) {
          devtoolsOpen = true;
          document.body.innerHTML = '<h1>Acceso denegado</h1><p>Herramientas de desarrollo detectadas</p>';
        }
      }
    });
    console.log(element);
  }
}, 1000);