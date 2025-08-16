const menu = document.getElementById('menu');
const panel = menu.querySelector('.menu__panel');
const aura = menu.querySelector('.menu__aura');
const inputSearch = menu.querySelector('input[type="text"]');

const sliderHue = document.getElementById('hue');
const sliderAccent = document.getElementById('accent');

function openMenu(x, y) {
  positionMenu(x, y);
  menu.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => inputSearch.focus({ preventScroll: true }));
}

function closeMenu() {
  if (menu.getAttribute('aria-hidden') === 'true') return;
  menu.setAttribute('aria-hidden', 'true');
}

function positionMenu(mouseX, mouseY) {
  const { innerWidth: vw, innerHeight: vh } = window;
  const rect = { width: 460, height: panel.offsetHeight || 280 };
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const x = clamp(mouseX, rect.width / 2 + 8, vw - rect.width / 2 - 8);
  const y = clamp(mouseY, rect.height / 2 + 8, vh - rect.height / 2 - 8);

  panel.style.left = `${x}px`;
  panel.style.top = `${y}px`;
  aura.style.left = `${mouseX}px`;
  aura.style.top = `${mouseY}px`;
}

// Open on right click
window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  openMenu(e.clientX, e.clientY);
});

// Close on click outside
window.addEventListener('pointerdown', (e) => {
  if (!panel.contains(e.target)) {
    closeMenu();
  }
});

// Close on Escape
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// Reposition on resize
window.addEventListener('resize', () => {
  if (menu.getAttribute('aria-hidden') === 'false') {
    const rect = panel.getBoundingClientRect();
    positionMenu(rect.left, rect.top);
  }
});

// Hover parallax effect for aura
window.addEventListener('pointermove', (e) => {
  if (menu.getAttribute('aria-hidden') === 'false') {
    aura.style.left = `${e.clientX}px`;
    aura.style.top = `${e.clientY}px`;
  }
});

// Live color controls
function syncVars() {
  document.documentElement.style.setProperty('--hue', sliderHue.value);
  document.documentElement.style.setProperty('--accent', `${sliderAccent.value}%`);
}
sliderHue.addEventListener('input', syncVars);
sliderAccent.addEventListener('input', syncVars);
syncVars();


