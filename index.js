// Catálogo base de aplicaciones de NOVA Store
const NOVA_APPS_BASE = [
  {
    id: 'nova-stream',
    name: 'Nova Stream',
    category: 'Entretenimiento',
    version: 'v2.4.0',
    size: '14.2 MB',
    rating: '4.9',
    os: ['Android APK', 'Windows', 'iOS'],
    shortDesc: 'Tu plataforma de series, películas y documentales en alta definición.',
    fullDesc: 'Disfruta de streaming en calidad 4K HDR con múltiples perfiles independientes, Mi Lista sincronizada, caché inteligente y temas personalizables.',
    notes: [
      'Compatibilidad completa con APK de Android sin barra de navegador.',
      'Nuevo selector de color para el menú lateral.',
      'Optimización de velocidad y ahorro de cuota API.'
    ],
    useLogo: true,
    accent: 'from-sky-500 to-purple-600'
  },
  {
    id: 'nova-cloud',
    name: 'Nova Cloud',
    category: 'Productividad',
    version: 'v1.8.2',
    size: '22.8 MB',
    rating: '4.7',
    os: ['Windows', 'Android APK', 'iOS'],
    shortDesc: 'Almacenamiento y sincronización instantánea para tus perfiles NOVA.',
    fullDesc: 'Respalda tus listas, preferencias de apariencia y progreso de reproducción en tiempo real entre todos tus dispositivos.',
    notes: [
      'Cifrado de extremo a extremo para copias de seguridad.',
      'Sincronización en segundo plano con bajo consumo de batería.'
    ],
    useLogo: false,
    iconSvg: '<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>',
    accent: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'nova-player',
    name: 'Nova Player Desktop',
    category: 'Entretenimiento',
    version: 'v3.1.0',
    size: '48.5 MB',
    rating: '4.8',
    os: ['Windows'],
    shortDesc: 'Reproductor optimizado para PC y Smart TV con soporte 4K.',
    fullDesc: 'Reproduce contenido en pantalla grande con aceleración por hardware, controles de teclado y compatibilidad con modo TV.',
    notes: [
      'Soporte nativo para monitores ultrawide y pantallas 4K.',
      'Mejoras en la decodificación de video por GPU.'
    ],
    useLogo: false,
    iconSvg: '<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
    accent: 'from-indigo-500 to-purple-500'
  },
  {
    id: 'nova-auth',
    name: 'Nova Authenticator',
    category: 'Utilidades',
    version: 'v1.5.1',
    size: '9.6 MB',
    rating: '4.9',
    os: ['Android APK', 'iOS'],
    shortDesc: 'Seguridad avanzada y acceso rápido a tus cuentas NOVA.',
    fullDesc: 'Protege tus perfiles con códigos de verificación temporal y alertas de inicio de sesión instantáneas.',
    notes: [
      'Desbloqueo rápido mediante huella o rostro.',
      'Interfaz minimalista con modo oscuro OLED.'
    ],
    useLogo: false,
    iconSvg: '<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',
    accent: 'from-purple-600 to-pink-500'
  }
];

// Cargar aplicaciones publicadas desde el panel admin (localStorage) y adaptarlas al formato de la tienda
function getPublishedApps() {
  const apps = JSON.parse(localStorage.getItem('nova_apps_publicadas') || '[]');
  return apps.map((app, index) => ({
    id: app.id || `pub-${index}-${(app.name || app.nombre || 'app').toLowerCase().replace(/\s+/g, '-')}`,
    name: app.name || app.nombre || 'App sin nombre',
    category: app.category || app.categoria || 'Utilidades',
    version: app.version || 'v1.0.0',
    size: app.size || app.tamano || '494 KB',
    rating: app.rating || '5.0',
    os: Array.isArray(app.os) ? app.os : (app.os ? [app.os] : ['Android APK']),
    shortDesc: app.shortDesc || app.descripcion || 'Aplicación publicada desde NOVA Admin.',
    fullDesc: app.fullDesc || app.descripcion || 'Aplicación disponible en NOVA Store.',
    notes: Array.isArray(app.notes) ? app.notes : ['Publicada recientemente en NOVA Store.'],
    url: app.url || '',
    useLogo: app.useLogo ?? false,
    iconSvg: app.iconSvg || '<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>',
    accent: app.accent || 'from-sky-500 to-indigo-600'
  }));
}

// Lista combinada (base + publicadas en localStorage)
function getAllApps() {
  return [...NOVA_APPS_BASE, ...getPublishedApps()];
}

let currentStoreCategory = 'Todas';
let toastTimer = null;

// Navegación entre vistas (Home <-> Tienda de Apps)
function navigateTo(view, sectionId = null) {
  const homeView = document.getElementById('homeView');
  const storeView = document.getElementById('storeView');

  if (view === 'store') {
    homeView.classList.add('hidden');
    storeView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderStoreApps();
  } else {
    storeView.classList.add('hidden');
    homeView.classList.remove('hidden');
    if (sectionId) {
      setTimeout(() => scrollToSection(sectionId), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('hidden');
}

// Modo Claro / Oscuro
function toggleTheme() {
  const html = document.documentElement;
  html.classList.toggle('dark');
  localStorage.setItem('nova_theme', html.classList.contains('dark') ? 'dark' : 'light');
}

// Filtrar por categoría en la Tienda
function setStoreCategory(cat) {
  currentStoreCategory = cat;
  document.querySelectorAll('.store-cat-btn').forEach(btn => {
    const active = btn.dataset.cat === cat;
    btn.className = active
      ? 'store-cat-btn px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-900 text-white dark:bg-sky-500 transition cursor-pointer whitespace-nowrap'
      : 'store-cat-btn px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer whitespace-nowrap';
  });
  renderStoreApps();
}

// Renderizar tarjetas de NOVA Store
function renderStoreApps() {
  const grid = document.getElementById('storeAppsGrid');
  if (!grid) return;

  const query = (document.getElementById('storeSearchInput')?.value || '').toLowerCase().trim();
  const osFilter = document.getElementById('storeOsFilter')?.value || 'Todos';
  const allApps = getAllApps();

  const filtered = allApps.filter(app => {
    const matchCat = currentStoreCategory === 'Todas' || app.category === currentStoreCategory;
    const matchOs = osFilter === 'Todos' || app.os.includes(osFilter);
    const matchQuery = !query || app.name.toLowerCase().includes(query) || app.shortDesc.toLowerCase().includes(query);
    return matchCat && matchOs && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 text-sm text-slate-500 dark:text-slate-400">No se encontraron aplicaciones con esos filtros.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(app => {
    const iconHtml = app.useLogo
      ? `<img src="NOVA_STREAM.jpg" onerror="this.src='https://placehold.co/96x96/070a14/38bdf8?text=N'" alt="${app.name}" class="w-14 h-14 rounded-2xl object-cover shadow-md" />`
      : `<div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${app.accent} flex items-center justify-center shadow-md">${app.iconSvg}</div>`;

    return `
      <article class="bg-white dark:bg-nova-surface rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 hover:shadow-xl transition">
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            ${iconHtml}
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">★ ${app.rating}</span>
          </div>
          <div>
            <span class="text-[11px] font-semibold text-sky-600 dark:text-sky-400">${app.category}</span>
            <h3 class="text-base font-bold text-slate-900 dark:text-white">${app.name}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${app.shortDesc}</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${app.os.map(o => `<span class="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-nova-dark text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">${o}</span>`).join('')}
          </div>
        </div>
        <button type="button" onclick="openAppModal('${app.id}')"
          class="w-full py-2.5 rounded-xl text-xs font-bold text-white nova-gradient-bg shadow-sm transition cursor-pointer">
          Descargar
        </button>
      </article>
    `;
  }).join('');
}

// Modal de detalles y descarga
function openAppModal(appId) {
  const app = getAllApps().find(a => a.id === appId);
  if (!app) return;

  const iconContainer = document.getElementById('modalAppIcon');
  if (app.useLogo) {
    iconContainer.className = 'w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-lg';
    iconContainer.innerHTML = `<img src="NOVA_STREAM.jpg" onerror="this.src='https://placehold.co/96x96/070a14/38bdf8?text=N'" alt="${app.name}" class="w-full h-full object-cover" />`;
  } else {
    iconContainer.className = `w-16 h-16 rounded-2xl shrink-0 flex items-center justify-center shadow-lg bg-gradient-to-br ${app.accent}`;
    iconContainer.innerHTML = app.iconSvg;
  }

  document.getElementById('modalAppCategory').textContent = app.category;
  document.getElementById('modalAppName').textContent = app.name;
  document.getElementById('modalAppMeta').textContent = `${app.version} • ${app.size} • ★ ${app.rating}`;
  document.getElementById('modalAppDesc').textContent = app.fullDesc;
  document.getElementById('modalAppNotes').innerHTML = app.notes.map(n => `<li>${n}</li>`).join('');

  document.getElementById('modalAppButtons').innerHTML = app.os.map(o => `
    <button type="button" onclick="simulateDownload('${app.name}', '${o}', '${app.url || ''}')"
      class="flex-1 min-w-[130px] py-2.5 px-4 rounded-xl text-xs font-bold text-white nova-gradient-bg shadow transition cursor-pointer">
      Descargar (${o})
    </button>
  `).join('');

  document.getElementById('appDetailModal').classList.remove('hidden');
}

function closeAppModal() {
  document.getElementById('appDetailModal').classList.add('hidden');
}

function simulateDownload(name, os, url = '') {
  if (url) {
    window.open(url, '_blank');
  }
  showToast(`Iniciando descarga de ${name} para ${os}...`);
  closeAppModal();
}

// Búsqueda rápida global
function openSearchModal() {
  document.getElementById('searchModal').classList.remove('hidden');
  document.getElementById('quickSearchInput').focus();
  runQuickSearch('');
}

function closeSearchModal() {
  document.getElementById('searchModal').classList.add('hidden');
}

function runQuickSearch(q) {
  const term = q.toLowerCase().trim();
  const box = document.getElementById('quickSearchResults');
  const matches = getAllApps().filter(a => !term || a.name.toLowerCase().includes(term) || a.category.toLowerCase().includes(term));

  box.innerHTML = matches.map(a => `
    <button type="button" onclick="closeSearchModal(); openAppModal('${a.id}')"
      class="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition cursor-pointer">
      <span class="font-semibold text-slate-900 dark:text-white">${a.name}</span>
      <span class="text-xs text-sky-600 dark:text-sky-400">${a.category}</span>
    </button>
  `).join('') || `<p class="text-xs text-slate-500 px-2 py-2">Sin resultados.</p>`;
}

// Notificación Toast
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

// Inicialización de tema guardado
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('nova_theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
  renderStoreApps();
});
