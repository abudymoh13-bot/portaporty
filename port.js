/* ═══════════════════════════════════════════
   ABDULMELIK MOHAMMED — PORTFOLIO SCRIPT
   ═══════════════════════════════════════════ */

/* ── CURSOR ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  ring.style.left   = e.clientX + 'px';
  ring.style.top    = e.clientY + 'px';
});

function attachCursorHover(elements) {
  elements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '20px';
      cursor.style.height = '20px';
      ring.style.width    = '52px';
      ring.style.height   = '52px';
      ring.style.opacity  = '1';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '12px';
      cursor.style.height = '12px';
      ring.style.width    = '36px';
      ring.style.height   = '36px';
      ring.style.opacity  = '.7';
    });
  });
}

attachCursorHover(document.querySelectorAll('a, button, .add-project-card'));

/* ── SCROLL REVEAL ── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));

// Trigger hero reveals immediately on load
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#hero .reveal').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 100);
  });
});

/* ── COUNT UP ANIMATION ── */
function countUp(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.count == 100 ? '%' : '+';
  let cur = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur + suffix;
    if (cur >= target) clearInterval(timer);
  }, 35);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(countUp);
      statsObserver.disconnect();
    }
  });
}, { threshold: .5 });

const firstStat = document.querySelector('.stat-card');
if (firstStat) statsObserver.observe(firstStat);

/* ── PROJECTS DATA ── */
const defaultProjects = [
  {
    title: "Portfolio Website",
    desc:  "A fully custom personal portfolio built with HTML, CSS, and JavaScript — featuring scroll animations, a custom cursor, and dynamic project management.",
    tags:  ["HTML", "CSS", "JavaScript"],
    link:  "#"
  },
  {
    title: "Task Management App",
    desc:  "A productivity web application for organizing tasks with drag-and-drop boards, priority labels, and team collaboration features.",
    tags:  ["React", "Node.js", "MongoDB"],
    link:  "#"
  },
  {
    title: "E-Commerce Dashboard",
    desc:  "A data-rich admin dashboard for an online store with real-time sales analytics, inventory management, and order tracking.",
    tags:  ["React", "Chart.js", "REST API"],
    link:  "#"
  }
];

let projects = JSON.parse(localStorage.getItem('am_projects') || 'null') || defaultProjects;

function saveProjects() {
  localStorage.setItem('am_projects', JSON.stringify(projects));
}

/* ── RENDER PROJECTS ── */
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';

  projects.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';

    const tags = p.tags.map(t => `<span class="project-tag">${t}</span>`).join('');

    card.innerHTML = `
      <div>
        <div class="project-num">${String(i + 1).padStart(2, '0')}</div>
        <div class="project-title">${p.title}</div>
        <div class="project-desc">${p.desc}</div>
        <div class="project-tags">${tags}</div>
      </div>
      <div class="project-arrow">→</div>
    `;

    if (p.link && p.link !== '#') {
      card.onclick = () => window.open(p.link, '_blank');
    }

    attachCursorHover([card]);
    grid.appendChild(card);

    if (i < projects.length - 1) {
      const sep = document.createElement('div');
      sep.className = 'project-separator';
      grid.appendChild(sep);
    }

    // Observe newly created card for reveal animation
    setTimeout(() => revealObserver.observe(card), 50);
  });
}

renderProjects();

/* ── MODAL ── */
function openModal() {
  document.getElementById('modalOverlay').classList.add('active');
  document.getElementById('projTitle').focus();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  ['projTitle', 'projDesc', 'projTags', 'projLink'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('projTitle').style.borderColor = '';
}

function addProject() {
  const title = document.getElementById('projTitle').value.trim();
  const desc  = document.getElementById('projDesc').value.trim();
  const tags  = document.getElementById('projTags').value
                  .split(',').map(t => t.trim()).filter(Boolean);
  const link  = document.getElementById('projLink').value.trim() || '#';

  if (!title) {
    document.getElementById('projTitle').style.borderColor = '#c84b4b';
    return;
  }

  projects.push({ title, desc: desc || 'No description provided.', tags, link });
  saveProjects();
  renderProjects();
  closeModal();
}

// Close modal on overlay click
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── PARALLAX HERO BACKGROUND ── */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const heroBg   = document.querySelector('.hero-bg');
  const heroGrid = document.querySelector('.hero-grid');
  if (heroBg)   heroBg.style.transform   = `translateY(${y * 0.3}px)`;
  if (heroGrid) heroGrid.style.transform = `translateY(${y * 0.15}px)`;
});
