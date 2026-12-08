/* ==========================================================================
   MuniVerde - Lógica interactiva (Pantallas 1, 2 y 3)
   Sin dependencias externas, 100% compatible con GitHub Pages.
   ========================================================================== */

// ---------------------- DATOS MUNICIPALES ----------------------
const PLACES = [
  {
    id: "parque-el-bosque",
    name: "Parque Zonal El Bosque",
    category: "parque",
    categoryLabel: "Parque Zonal",
    address: "Av. Central cdra. 14",
    distanceKm: 1.4,
    timeMin: 12,
    transport: "12 min caminando · 5 min en bici",
    cost: "Ingreso gratuito",
    costNum: 0,
    status: "Abierto (6:00 - 20:00)",
    accessibility: "Rampas, bancas con sombra y baños accesibles",
    highlights: "Laguna artificial, circuito de trote, juegos infantiles y zona picnic.",
    coords: { x: 112, y: 74 },
    steps: [
      "Sal por la Av. Principal en dirección norte (400 m).",
      "Cruza en el semáforo de la Calle Los Cedros y continúa 650 m por la alameda.",
      "El ingreso peatonal y de bicicletas está frente al módulo municipal."
    ]
  },
  {
    id: "complejo-norte",
    name: "Complejo Deportivo Municipal Norte",
    category: "deporte",
    categoryLabel: "Espacio Deportivo",
    address: "Jr. Los Deportes 320",
    distanceKm: 2.1,
    timeMin: 9,
    transport: "9 min en transporte · 18 min caminando",
    cost: "S/ 5.00 cancha (pista atlética gratis)",
    costNum: 5,
    status: "3 canchas libres ahora",
    accessibility: "Acceso plano, estacionamiento y bebederos",
    highlights: "Losas de fulbito, básquet, vóley y pista atlética iluminada.",
    coords: { x: 432, y: 78 },
    steps: [
      "Toma la Av. Central hacia el este por 1.2 km.",
      "Gira a la izquierda en Jr. Los Deportes y avanza 3 cuadras.",
      "Presenta tu DNI o reserva rápida en la puerta 2."
    ]
  },
  {
    id: "ciclovia-central",
    name: "Ruta Ciclovía Central Integrada",
    category: "ciclovia",
    categoryLabel: "Ciclovía",
    address: "Corredor Verde Av. Primavera - Malecón",
    distanceKm: 0.9,
    timeMin: 4,
    transport: "4 min en bicicleta · 8 min caminando",
    cost: "Gratis (estación de inflado libre)",
    costNum: 0,
    status: "Activa y señalizada 24h",
    accessibility: "Carril segregado, rampas suaves y estaciones de descanso",
    highlights: "8.5 km continuos de ciclovía arbolada con vigilancia municipal.",
    coords: { x: 345, y: 158 },
    steps: [
      "Dirígete 2 cuadras hacia la Av. Primavera.",
      "Ingresa por la rampa señalizada de color celeste en el cruce peatonal.",
      "Sigue los hitos reflectivos hacia el corredor verde."
    ]
  },
  {
    id: "parque-las-palmeras",
    name: "Parque Comunitario Las Palmeras",
    category: "verde",
    categoryLabel: "Área Verde Comunitaria",
    address: "Calle Las Palmeras y Psje. Sol",
    distanceKm: 2.8,
    timeMin: 14,
    transport: "14 min en bus · 10 min en bici",
    cost: "Gratis",
    costNum: 0,
    status: "Abierto · Afluencia baja",
    accessibility: "Senderos nivelados, bancas cada 30 m y sombra total",
    highlights: "Huerto vecinal, zona pet-friendly cercada y pérgola de lectura.",
    coords: { x: 278, y: 274 },
    steps: [
      "Avanza por la Av. Sur hasta la rotonda del mercado vecinal.",
      "Toma Calle Las Palmeras por 500 m hasta ver el mural comunitario.",
      "Ingreso libre por las 4 esquinas del parque."
    ]
  },
  {
    id: "polideportivo-pinos",
    name: "Polideportivo Los Pinos",
    category: "deporte",
    categoryLabel: "Espacio Deportivo",
    address: "Av. Universitaria cdra. 8",
    distanceKm: 4.8,
    timeMin: 19,
    transport: "19 min en transporte · 16 min en bici",
    cost: "S/ 4.00 ingreso general",
    costNum: 4,
    status: "Abierto (Mantenimiento sector sur hasta 12:00)",
    accessibility: "Rampas de ingreso y estacionamiento de bicicletas",
    highlights: "Canchas multiusos, gimnasio al aire libre y piscina temperada municipal.",
    coords: { x: 96, y: 275 },
    steps: [
      "Sigue por la ciclovía o Av. Principal hacia el oeste.",
      "Dobla hacia el sur en Av. Universitaria hasta la cuadra 8.",
      "Acceso principal junto a la caseta de serenazgo."
    ]
  },
  {
    id: "bosque-mirador",
    name: "Parque Zonal El Mirador Verde",
    category: "parque",
    categoryLabel: "Parque Zonal",
    address: "Malecón Ecológico km 3",
    distanceKm: 6.4,
    timeMin: 24,
    transport: "24 min en transporte · 22 min en bici",
    cost: "S/ 3.00 adultos · Gratis niños y adultos mayores",
    costNum: 3,
    status: "Abierto (6:30 - 19:30)",
    accessibility: "Mirador con rampa panorámica y módulo de primeros auxilios",
    highlights: "Amplias áreas de césped, mirador ecológico y feria de biohuertos los domingos.",
    coords: { x: 486, y: 238 },
    steps: [
      "Conecta con el Corredor Verde en dirección este.",
      "Continúa por el Malecón Ecológico hasta el kilómetro 3.",
      "Estacionamiento municipal y módulo de bicicletas en la puerta principal."
    ]
  }
];

const MUNICIPAL_NEWS = [
  {
    id: "news-1",
    featured: true,
    category: "parques",
    categoryLabel: "Parque Zonal",
    placeId: "parque-el-bosque",
    title: "Lugar Destacado 1: Parque Zonal El Bosque renueva su circuito de caminatas",
    shortSummary: "Ya está habilitado el sendero sombreado de 1.5 km con nuevas bancas, señalización grande y bebederos gratuitos para vecinos de todas las edades.",
    fullText: "La municipalidad culminó la renovación del circuito peatonal del Parque Zonal El Bosque. El recorrido cuenta con piso antideslizante, iluminación LED hasta las 8:00 p.m., rampas sin escalones y 18 bancas nuevas bajo árboles frondosos. Además, los lunes, miércoles y viernes a las 8:00 a.m. se realizan sesiones gratuitas de estiramiento guiado.",
    schedule: "Todos los días de 6:00 a.m. a 8:00 p.m.",
    address: "Av. Central cdra. 14",
    phone: "(01) 555-2040 anexo 102",
    artType: "park"
  },
  {
    id: "news-2",
    featured: true,
    category: "ciclovias",
    categoryLabel: "Ciclovía Recreativa",
    placeId: "ciclovia-central",
    title: "Lugar Destacado 2: Domingos sin autos en la Ciclovía Central",
    shortSummary: "Todos los domingos de 7:00 a.m. a 1:00 p.m. se amplía el carril recreativo con préstamo gratuito de bicicletas y puestos de hidratación.",
    fullText: "El programa 'Domingos Activos' abre 8.5 kilómetros seguros desde Av. Primavera hasta el Malecón Ecológico. Hay asistencia mecánica sin costo, infladores públicos, orientadores viales en cada cruce y préstamo gratuito de bicicletas presentando el documento de identidad en el paradero central.",
    schedule: "Domingos de 7:00 a.m. a 1:00 p.m. (ciclovía permanente toda la semana)",
    address: "Corredor Verde Av. Primavera - Malecón",
    phone: "(01) 555-2040 anexo 118",
    artType: "bike"
  },
  {
    id: "news-3",
    featured: false,
    category: "deporte",
    categoryLabel: "Espacio Deportivo",
    placeId: "complejo-norte",
    title: "Nuevos horarios de talleres gratuitos en el Complejo Deportivo Norte",
    shortSummary: "Inscripciones abiertas sin costo para taichí, baile saludable y vóley vecinal en turnos de mañana y tarde.",
    fullText: "Los vecinos pueden acercarse directamente al módulo de atención del Complejo Deportivo Municipal Norte o inscribirse con su DNI. No se requiere experiencia previa ni registro en aplicaciones complejas. Los talleres de taichí son martes y jueves a las 8:30 a.m.; baile saludable lunes y miércoles a las 5:00 p.m.",
    schedule: "Lunes a sábado de 7:00 a.m. a 9:00 p.m.",
    address: "Jr. Los Deportes 320",
    phone: "(01) 555-2040 anexo 205",
    artType: "sport"
  },
  {
    id: "news-4",
    featured: false,
    category: "avisos",
    categoryLabel: "Aviso Vecinal",
    placeId: "polideportivo-pinos",
    title: "Mantenimiento preventivo de césped en Polideportivo Los Pinos",
    shortSummary: "El sector sur permanecerá cerrado hoy hasta el mediodía por riego y poda; las demás canchas funcionan con normalidad.",
    fullText: "Informamos a los vecinos que las cuadrillas de áreas verdes realizan mantenimiento del césped y poda preventiva en la zona sur del Polideportivo Los Pinos hoy de 7:00 a.m. a 12:00 m. El gimnasio al aire libre y la pista perimetral permanecen abiertos con normalidad durante toda la jornada.",
    schedule: "Hoy de 7:00 a.m. a 12:00 m.",
    address: "Av. Universitaria cdra. 8",
    phone: "(01) 555-2040 anexo 301",
    artType: "garden"
  }
];

const ACTIVITIES = [
  {
    id: "act-1",
    title: "Recorrido guiado en bici por la Ciclovía Central",
    placeId: "ciclovia-central",
    placeName: "Ruta Ciclovía Central Integrada",
    description: "Pedalea a ritmo cómodo por un corredor arbolado y seguro con paradas de descanso y miradores urbanos.",
    aiReason: "Ideal para despejarte al aire libre sin gastar dinero.",
    costLabel: "Gratis",
    durationLabel: "45 min",
    schedule: "Todos los días · 7:00 a 18:00",
    company: ["solo", "amigos", "familia"],
    vibe: ["activo", "relajado"],
    duration: "corta",
    tags: ["gratis", "aire-libre", "ciclovia", "deporte", "corta"],
    artType: "bike"
  },
  {
    id: "act-2",
    title: "Picnic comunitario y caminata en Parque El Bosque",
    placeId: "parque-el-bosque",
    placeName: "Parque Zonal El Bosque",
    description: "Combina una caminata ligera alrededor de la laguna con una tarde relajada bajo sombra en la zona de picnic.",
    aiReason: "Plan versátil y tranquilo, perfecto si buscas desconectar.",
    costLabel: "Gratis",
    durationLabel: "1.5 horas",
    schedule: "Lunes a domingo · 6:00 a 20:00",
    company: ["familia", "amigos", "solo"],
    vibe: ["relajado", "social"],
    duration: "media",
    tags: ["gratis", "aire-libre", "familia"],
    artType: "park"
  },
  {
    id: "act-3",
    title: "Partido rápido de fulbito o básquet en Complejo Norte",
    placeId: "complejo-norte",
    placeName: "Complejo Deportivo Municipal Norte",
    description: "Activa el cuerpo en canchas iluminadas y bien mantenidas con acceso inmediato y bebederos públicos.",
    aiReason: "Excelente opción energética para liberar estrés con amigos.",
    costLabel: "S/ 5.00 cancha",
    durationLabel: "1 hora",
    schedule: "Lunes a sábado · 7:00 a 21:00",
    company: ["amigos", "solo"],
    vibe: ["activo"],
    duration: "corta",
    tags: ["aire-libre", "deporte", "corta"],
    artType: "sport"
  },
  {
    id: "act-4",
    title: "Taller de huerto urbano y tarde pet-friendly",
    placeId: "parque-las-palmeras",
    placeName: "Parque Comunitario Las Palmeras",
    description: "Aprende nociones básicas de compostaje y siembra vecinal mientras tu mascota disfruta del área verde cercada.",
    aiReason: "Gran actividad comunitaria para conocer vecinos y llevar a tu mascota.",
    costLabel: "Gratis",
    durationLabel: "1 hora",
    schedule: "Miércoles, sábado y domingo · 9:00 y 16:00",
    company: ["mascotas", "familia", "solo"],
    vibe: ["social", "relajado"],
    duration: "media",
    tags: ["gratis", "aire-libre", "familia", "mascotas"],
    artType: "garden"
  },
  {
    id: "act-5",
    title: "Circuito de entrenamiento funcional al aire libre",
    placeId: "polideportivo-pinos",
    placeName: "Polideportivo Los Pinos",
    description: "Rutina libre en barras, máquinas biosaludables y pista perimetral para mantenerte en forma sin gimnasio.",
    aiReason: "Rápido, práctico y enfocado en actividad física inmediata.",
    costLabel: "S/ 4.00 ingreso",
    durationLabel: "40 min",
    schedule: "Todos los días · 6:30 a 20:00",
    company: ["solo", "amigos"],
    vibe: ["activo"],
    duration: "corta",
    tags: ["aire-libre", "deporte", "corta"],
    artType: "sport"
  },
  {
    id: "act-6",
    title: "Mañana ecológica en el Mirador Verde y feria vecinal",
    placeId: "bosque-mirador",
    placeName: "Parque Zonal El Mirador Verde",
    description: "Explora senderos amplios, disfruta vistas panorámicas y recorre stands de emprendedores y biohuertos locales.",
    aiReason: "Ideal para medio día completo con mucha variedad en un solo lugar.",
    costLabel: "S/ 3.00 (gratis niños/mayores)",
    durationLabel: "3 horas",
    schedule: "Sábados y domingos · 8:00 a 18:00",
    company: ["familia", "amigos", "mascotas"],
    vibe: ["relajado", "social"],
    duration: "larga",
    tags: ["aire-libre", "familia", "mascotas"],
    artType: "park"
  }
];

// ---------------------- ESTADO GLOBAL ----------------------
const state = {
  activeScreen: "screen-1",
  s1Mode: "ai",
  s1Radius: 4,
  s1Category: "todos",
  s1Search: "",
  s1ShowAllOverride: false,
  selectedPlaceId: "parque-el-bosque",
  mapZoom: 1,

  s2Mode: "assistant",
  s2Category: "todos",
  s2Search: "",

  s3Mode: "ai",
  s3Prefs: { company: "cualquiera", vibe: "cualquiera", duration: "cualquiera" },
  s3CurrentSlots: ["act-1", "act-2", "act-3"],
  s3ManualFilters: [],

  savedPlan: loadSavedPlan()
};

function loadSavedPlan() {
  try {
    const raw = localStorage.getItem("muniverde_plan_v1");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistSavedPlan() {
  try {
    localStorage.setItem("muniverde_plan_v1", JSON.stringify(state.savedPlan));
  } catch {
    // Fallback silencioso si almacenamiento está bloqueado
  }
}

// ---------------------- ILUSTRACIONES SVG ----------------------
function getIllustrationSVG(type, label) {
  const safeLabel = label || "Espacio Municipal";
  const themes = {
    park: `
      <svg viewBox="0 0 420 220" role="img" aria-label="${safeLabel}">
        <rect width="420" height="220" fill="#0B3B2C"/>
        <rect width="420" height="120" fill="#BAE6FD"/>
        <circle cx="345" cy="48" r="24" fill="#38BDF8"/>
        <path d="M0 135 Q110 95 220 125 T420 115 L420 220 L0 220 Z" fill="#124E3B"/>
        <ellipse cx="265" cy="175" rx="95" ry="26" fill="#38BDF8" stroke="#09090B" stroke-width="2.5"/>
        <path d="M20 220 Q120 165 200 220" fill="none" stroke="#E0F2FE" stroke-width="10" stroke-linecap="round"/>
        <g transform="translate(55,70)">
          <rect x="18" y="45" width="10" height="36" fill="#09090B"/>
          <circle cx="23" cy="34" r="24" fill="#0B3B2C" stroke="#09090B" stroke-width="2.5"/>
          <circle cx="15" cy="28" r="8" fill="#38BDF8" fill-opacity="0.3"/>
        </g>
        <g transform="translate(125,84)">
          <rect x="14" y="34" width="8" height="28" fill="#09090B"/>
          <circle cx="18" cy="24" r="18" fill="#18624B" stroke="#09090B" stroke-width="2.5"/>
        </g>
        <rect x="16" y="16" width="155" height="28" rx="8" fill="#09090B"/>
        <text x="28" y="34" fill="#E0F2FE" font-size="12" font-weight="700">Parque Zonal</text>
      </svg>`,
    bike: `
      <svg viewBox="0 0 420 220" role="img" aria-label="${safeLabel}">
        <rect width="420" height="220" fill="#0B3B2C"/>
        <rect width="420" height="115" fill="#E0F2FE"/>
        <path d="M0 155 L420 155 L420 220 L0 220 Z" fill="#09090B"/>
        <line x1="0" y1="186" x2="420" y2="186" stroke="#38BDF8" stroke-width="4" stroke-dasharray="18 12"/>
        <g transform="translate(145,105)">
          <circle cx="28" cy="56" r="24" fill="none" stroke="#38BDF8" stroke-width="5"/>
          <circle cx="106" cy="56" r="24" fill="none" stroke="#38BDF8" stroke-width="5"/>
          <path d="M28 56 L58 24 L94 24 L106 56 M58 24 L68 56 L28 56 M90 12 L106 12" fill="none" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round"/>
        </g>
        <rect x="16" y="16" width="168" height="28" rx="8" fill="#09090B"/>
        <text x="28" y="34" fill="#7DD3FC" font-size="12" font-weight="700">Ciclovía Municipal</text>
      </svg>`,
    sport: `
      <svg viewBox="0 0 420 220" role="img" aria-label="${safeLabel}">
        <rect width="420" height="220" fill="#0B3B2C"/>
        <rect x="26" y="26" width="368" height="168" rx="14" fill="#124E3B" stroke="#E0F2FE" stroke-width="3"/>
        <line x1="210" y1="26" x2="210" y2="194" stroke="#E0F2FE" stroke-width="3"/>
        <circle cx="210" cy="110" r="34" fill="none" stroke="#38BDF8" stroke-width="3.5"/>
        <rect x="26" y="70" width="46" height="80" fill="none" stroke="#E0F2FE" stroke-width="2.5"/>
        <rect x="348" y="70" width="46" height="80" fill="none" stroke="#E0F2FE" stroke-width="2.5"/>
        <circle cx="210" cy="110" r="10" fill="#09090B" stroke="#38BDF8" stroke-width="3"/>
        <rect x="16" y="16" width="165" height="28" rx="8" fill="#09090B"/>
        <text x="28" y="34" fill="#E0F2FE" font-size="12" font-weight="700">Espacio Deportivo</text>
      </svg>`,
    garden: `
      <svg viewBox="0 0 420 220" role="img" aria-label="${safeLabel}">
        <rect width="420" height="220" fill="#0B3B2C"/>
        <rect width="420" height="122" fill="#BAE6FD"/>
        <path d="M0 122 L420 122 L420 220 L0 220 Z" fill="#124E3B"/>
        <rect x="44" y="138" width="145" height="44" rx="10" fill="#09090B" stroke="#38BDF8" stroke-width="2"/>
        <rect x="230" y="138" width="145" height="44" rx="10" fill="#09090B" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="84" cy="134" r="16" fill="#18624B" stroke="#E0F2FE" stroke-width="2"/>
        <circle cx="122" cy="130" r="18" fill="#0B3B2C" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="275" cy="132" r="16" fill="#18624B" stroke="#E0F2FE" stroke-width="2"/>
        <circle cx="318" cy="130" r="18" fill="#0B3B2C" stroke="#38BDF8" stroke-width="2"/>
        <rect x="16" y="16" width="185" height="28" rx="8" fill="#09090B"/>
        <text x="28" y="34" fill="#E0F2FE" font-size="12" font-weight="700">Área Verde Vecinal</text>
      </svg>`
  };
  return themes[type] || themes.park;
}

// ---------------------- UTILIDADES UI ----------------------
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
}

function openModal(title, bodyHTML, footerHTML) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = bodyHTML;
  document.getElementById("modal-footer").innerHTML = footerHTML || `<button class="btn-black" id="modal-ok-btn">Entendido</button>`;
  document.getElementById("app-modal").classList.remove("hidden");
  const okBtn = document.getElementById("modal-ok-btn");
  if (okBtn) okBtn.addEventListener("click", closeModal);
}

function closeModal() {
  document.getElementById("app-modal").classList.add("hidden");
}

function addToPlan(item) {
  const exists = state.savedPlan.some(p => p.uid === item.uid);
  if (exists) {
    showToast("Este elemento ya está guardado en Mi Plan.");
    return;
  }
  state.savedPlan.push(item);
  persistSavedPlan();
  renderPlanDrawer();
  showToast(`⭐ "${item.title}" agregado a Mi Plan.`);
}

function removeFromPlan(uid) {
  state.savedPlan = state.savedPlan.filter(p => p.uid !== uid);
  persistSavedPlan();
  renderPlanDrawer();
}

function renderPlanDrawer() {
  const countEl = document.getElementById("plan-count");
  const listEl = document.getElementById("plan-items-list");
  countEl.textContent = state.savedPlan.length;

  if (!state.savedPlan.length) {
    listEl.innerHTML = `<p class="muted-text">Aún no has guardado parques ni actividades. Usa el botón ⭐ en cualquiera de las 3 pantallas para armar tu plan.</p>`;
    return;
  }

  listEl.innerHTML = state.savedPlan.map(item => `
    <div class="plan-item-card">
      <div>
        <span class="eyebrow">${item.typeLabel}</span>
        <strong>${item.title}</strong>
        <p class="muted-text">${item.subtitle}</p>
      </div>
      <button class="icon-btn" data-remove-plan="${item.uid}" title="Quitar" aria-label="Quitar ${item.title}">✕</button>
    </div>
  `).join("");

  listEl.querySelectorAll("[data-remove-plan]").forEach(btn => {
    btn.addEventListener("click", () => removeFromPlan(btn.dataset.removePlan));
  });
}

function switchScreen(screenId) {
  state.activeScreen = screenId;
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === screenId));
  document.querySelectorAll(".nav-tab").forEach(tab => {
    const active = tab.dataset.screen === screenId;
    tab.classList.toggle("active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================================
// PANTALLA 1: BUSCADOR RÁPIDO (AGENTE IA + MANUAL + MAPA SVG)
// ==========================================================================
function getFilteredPlaces() {
  return PLACES.filter(place => {
    const withinRadius = state.s1ShowAllOverride || place.distanceKm <= state.s1Radius;
    const matchCategory = state.s1Category === "todos" || place.category === state.s1Category;
    const q = state.s1Search.trim().toLowerCase();
    const matchSearch = !q ||
      place.name.toLowerCase().includes(q) ||
      place.address.toLowerCase().includes(q) ||
      place.categoryLabel.toLowerCase().includes(q) ||
      place.highlights.toLowerCase().includes(q);
    return withinRadius && matchCategory && matchSearch;
  }).sort((a, b) => a.distanceKm - b.distanceKm);
}

function renderScreen1() {
  const listEl = document.getElementById("s1-places-list");
  const badgeEl = document.getElementById("s1-results-badge");
  const filtered = getFilteredPlaces();

  badgeEl.textContent = `${filtered.length} ${filtered.length === 1 ? "lugar" : "lugares"}`;

  if (filtered.length && !filtered.some(p => p.id === state.selectedPlaceId)) {
    state.selectedPlaceId = filtered[0].id;
  }

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="place-item">
        <h3>No hay espacios dentro de ${state.s1Radius} km</h3>
        <p class="muted-text">Aumenta el radio de distancia o presiona "Encontrar más lugares".</p>
      </div>`;
  } else {
    listEl.innerHTML = filtered.map(place => `
      <article class="place-item ${place.id === state.selectedPlaceId ? "selected" : ""}"
               role="option"
               aria-selected="${place.id === state.selectedPlaceId}"
               data-place-id="${place.id}">
        <div class="place-item-top">
          <h3>${place.name}</h3>
          <span class="place-tag">${place.categoryLabel}</span>
        </div>
        <div class="place-meta">
          <span>📍 ${place.distanceKm} km</span>
          <span>⏱ ${place.timeMin} min</span>
          <span>🎟 ${place.cost}</span>
        </div>
      </article>
    `).join("");

    listEl.querySelectorAll("[data-place-id]").forEach(card => {
      card.addEventListener("click", () => {
        state.selectedPlaceId = card.dataset.placeId;
        renderScreen1();
      });
    });
  }

  renderMap(filtered);
  renderSelectedPlaceSummary();
}

function renderMap(visiblePlaces) {
  const pinsLayer = document.getElementById("map-pins-layer");
  const radiusCircle = document.getElementById("map-radius-circle");
  const routeLine = document.getElementById("map-route-line");
  const stage = document.getElementById("map-stage");

  // Escala visual del radio (1 km = 26 px aprox.)
  const radiusPx = state.s1ShowAllOverride ? 260 : Math.min(250, Math.max(42, state.s1Radius * 28));
  radiusCircle.setAttribute("r", radiusPx);

  stage.setAttribute(
    "transform",
    `translate(${280 * (1 - state.mapZoom)}, ${180 * (1 - state.mapZoom)}) scale(${state.mapZoom})`
  );

  const selected = PLACES.find(p => p.id === state.selectedPlaceId);
  if (selected && visiblePlaces.some(p => p.id === selected.id)) {
    routeLine.setAttribute("x2", selected.coords.x);
    routeLine.setAttribute("y2", selected.coords.y);
    routeLine.setAttribute("opacity", "1");
  } else {
    routeLine.setAttribute("opacity", "0");
  }

  pinsLayer.innerHTML = visiblePlaces.map(place => {
    const isSel = place.id === state.selectedPlaceId;
    const fill = isSel ? "#E0F2FE" : "#38BDF8";
    const stroke = "#09090B";
    const r = isSel ? 11 : 8;
    const shortName = place.name.replace("Parque Zonal ", "").replace("Complejo Deportivo ", "C.D. ");
    return `
      <g class="map-pin" data-map-place="${place.id}" transform="translate(${place.coords.x}, ${place.coords.y})">
        ${isSel ? `<circle r="18" fill="#38BDF8" fill-opacity="0.3"/>` : ""}
        <circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
        <rect x="-58" y="-32" width="116" height="19" rx="6" fill="#09090B" stroke="${isSel ? "#38BDF8" : "#1F745A"}" stroke-width="1.2"/>
        <text y="-19" text-anchor="middle" fill="#E0F2FE" font-size="9.5" font-weight="700">${shortName.slice(0, 20)}</text>
      </g>
    `;
  }).join("");

  pinsLayer.querySelectorAll("[data-map-place]").forEach(pin => {
    pin.addEventListener("click", () => {
      state.selectedPlaceId = pin.dataset.mapPlace;
      renderScreen1();
    });
  });
}

function renderSelectedPlaceSummary() {
  const place = PLACES.find(p => p.id === state.selectedPlaceId);
  if (!place) return;
  document.getElementById("s1-selected-name").textContent = place.name;
  document.getElementById("s1-selected-meta").textContent = `${place.address} · ${place.highlights}`;
  document.getElementById("s1-metric-distance").textContent = `${place.distanceKm} km`;
  document.getElementById("s1-metric-time").textContent = place.transport;
  document.getElementById("s1-metric-cost").textContent = place.cost;
  document.getElementById("s1-metric-status").textContent = place.status;
}

function runScreen1Agent(promptText) {
  const logsEl = document.getElementById("agent-logs");
  const q = promptText.toLowerCase();

  let targetCat = "todos";
  let targetRadius = 4;
  let onlyFree = false;

  if (q.includes("cancha") || q.includes("deporte") || q.includes("fútbol") || q.includes("fulbito")) {
    targetCat = "deporte";
  } else if (q.includes("ciclov") || q.includes("bici")) {
    targetCat = "ciclovia";
  } else if (q.includes("camin") || q.includes("tranquil") || q.includes("verde")) {
    targetCat = "verde";
  } else if (q.includes("zonal") || q.includes("familia")) {
    targetCat = "parque";
  }

  if (q.includes("gratis") || q.includes("gratuit")) onlyFree = true;
  if (q.includes("15") || q.includes("rápido") || q.includes("rapido") || q.includes("cerca")) targetRadius = 3.5;

  let candidates = PLACES.filter(p => {
    const catOk = targetCat === "todos" || p.category === targetCat;
    const freeOk = !onlyFree || p.costNum === 0;
    return catOk && freeOk;
  }).sort((a, b) => a.timeMin - b.timeMin);

  if (!candidates.length) candidates = [...PLACES].sort((a, b) => a.timeMin - b.timeMin);
  const best = candidates[0];

  logsEl.innerHTML = `<p class="log-tool">▸ [1/3] Ejecutando geolocate_user() → Ubicación detectada en zona céntrica municipal.</p>`;

  setTimeout(() => {
    logsEl.innerHTML += `<p class="log-tool">▸ [2/3] Ejecutando search_municipal_spaces(categoria="${targetCat}", radio_km=${targetRadius}, gratis=${onlyFree}) → ${candidates.length} coincidencia(s).</p>`;
  }, 320);

  setTimeout(() => {
    logsEl.innerHTML += `<p class="log-tool">▸ [3/3] Ejecutando estimate_route_cost(destino="${best.name}") → ${best.distanceKm} km · ${best.timeMin} min · ${best.cost}.</p>`;
    logsEl.innerHTML += `<p class="log-result">✔ Recomendación IA seleccionada: <strong>${best.name}</strong> (${best.status}). Puedes cambiar a "Búsqueda Manual" si deseas ajustar el radio.</p>`;

    state.s1Category = "todos";
    state.s1ShowAllOverride = best.distanceKm > state.s1Radius;
    if (best.distanceKm > state.s1Radius) {
      state.s1Radius = Math.ceil(best.distanceKm);
      document.getElementById("s1-radius-slider").value = state.s1Radius;
      document.getElementById("s1-radius-value").textContent = `${state.s1Radius} km`;
    }
    state.selectedPlaceId = best.id;
    renderScreen1();
  }, 720);
}

function openRouteModal() {
  const place = PLACES.find(p => p.id === state.selectedPlaceId);
  if (!place) return;
  const stepsHTML = place.steps.map(s => `<li>${s}</li>`).join("");
  openModal(
    `Ruta hacia ${place.name}`,
    `
      <p><strong>Dirección:</strong> ${place.address}</p>
      <p><strong>Distancia y tiempo:</strong> ${place.distanceKm} km · ${place.transport}</p>
      <p><strong>Costo aproximado:</strong> ${place.cost}</p>
      <p><strong>Accesibilidad:</strong> ${place.accessibility}</p>
      <h3>Indicaciones paso a paso</h3>
      <ol class="route-steps">${stepsHTML}</ol>
    `,
    `
      <button class="btn-outline-sky" id="modal-save-route">⭐ Guardar en Mi Plan</button>
      <button class="btn-sky" id="modal-ok-btn">Iniciar recorrido</button>
    `
  );
  document.getElementById("modal-save-route").addEventListener("click", () => {
    addToPlan({
      uid: `place-${place.id}`,
      typeLabel: place.categoryLabel,
      title: place.name,
      subtitle: `${place.distanceKm} km · ${place.cost}`
    });
  });
}

// ==========================================================================
// PANTALLA 2: ASISTENTE VECINAL MULTIMODAL Y BÚSQUEDA MANUAL
// ==========================================================================
function speakText(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Tu navegador no soporta lectura por voz en este momento.");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "es-ES";
  utter.rate = 0.94;
  document.getElementById("s2-stop-audio-btn").classList.remove("hidden");
  utter.onend = () => document.getElementById("s2-stop-audio-btn").classList.add("hidden");
  utter.onerror = () => document.getElementById("s2-stop-audio-btn").classList.add("hidden");
  window.speechSynthesis.speak(utter);
  showToast("🔊 Reproduciendo audio municipal...");
}

function stopAudio() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.getElementById("s2-stop-audio-btn").classList.add("hidden");
}

function renderScreen2Featured() {
  const container = document.getElementById("s2-featured-list");
  const featured = MUNICIPAL_NEWS.filter(n => n.featured);

  container.innerHTML = featured.map((item, idx) => `
    <article class="featured-card ${idx % 2 === 1 ? "reverse" : ""}">
      <div>
        <span class="eyebrow-dark">${item.categoryLabel}</span>
        <h2>${item.title}</h2>
        <p>${item.shortSummary}</p>
        <p><strong>Horario:</strong> ${item.schedule}</p>
        <div class="featured-actions">
          <button class="btn-black" data-read-article="${item.id}">📖 Leer información completa</button>
          <button class="btn-sky" data-speak-article="${item.id}">🔊 Escuchar</button>
          <button class="btn-outline-dark" data-jump-place="${item.placeId}">📍 Ver ubicación</button>
        </div>
      </div>
      <div class="featured-visual">
        ${getIllustrationSVG(item.artType, item.title)}
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-read-article]").forEach(btn => {
    btn.addEventListener("click", () => openFullArticleModal(btn.dataset.readArticle));
  });
  container.querySelectorAll("[data-speak-article]").forEach(btn => {
    btn.addEventListener("click", () => {
      const art = MUNICIPAL_NEWS.find(n => n.id === btn.dataset.speakArticle);
      if (art) speakText(`${art.title}. ${art.shortSummary} Horario: ${art.schedule}.`);
    });
  });
  container.querySelectorAll("[data-jump-place]").forEach(btn => {
    btn.addEventListener("click", () => jumpToPlaceOnScreen1(btn.dataset.jumpPlace));
  });
}

function renderScreen2ManualArticles() {
  const grid = document.getElementById("s2-full-articles");
  const q = state.s2Search.trim().toLowerCase();
  const filtered = MUNICIPAL_NEWS.filter(item => {
    const catOk = state.s2Category === "todos" || item.category === state.s2Category;
    const textOk = !q ||
      item.title.toLowerCase().includes(q) ||
      item.fullText.toLowerCase().includes(q) ||
      item.address.toLowerCase().includes(q);
    return catOk && textOk;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="panel-card"><p>No se encontraron noticias con esa búsqueda. Prueba otra palabra o selecciona "Todos".</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="article-card">
      <div>
        <span class="eyebrow-dark">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.fullText}</p>
        <ul class="article-meta-list">
          <li><strong>🕒 Horario:</strong> ${item.schedule}</li>
          <li><strong>📍 Dirección:</strong> ${item.address}</li>
          <li><strong>☎️ Consultas:</strong> ${item.phone}</li>
        </ul>
      </div>
      <div class="featured-actions">
        <button class="btn-sky" data-manual-speak="${item.id}">🔊 Escuchar nota</button>
        <button class="btn-black" data-manual-jump="${item.placeId}">📍 Cómo llegar</button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-manual-speak]").forEach(btn => {
    btn.addEventListener("click", () => {
      const art = MUNICIPAL_NEWS.find(n => n.id === btn.dataset.manualSpeak);
      if (art) speakText(`${art.title}. ${art.fullText}`);
    });
  });
  grid.querySelectorAll("[data-manual-jump]").forEach(btn => {
    btn.addEventListener("click", () => jumpToPlaceOnScreen1(btn.dataset.manualJump));
  });
}

function openFullArticleModal(articleId) {
  const art = MUNICIPAL_NEWS.find(n => n.id === articleId);
  if (!art) return;
  openModal(
    art.title,
    `
      <p>${art.fullText}</p>
      <p><strong>🕒 Horario:</strong> ${art.schedule}</p>
      <p><strong>📍 Dirección:</strong> ${art.address}</p>
      <p><strong>☎️ Teléfono municipal:</strong> ${art.phone}</p>
    `,
    `
      <button class="btn-sky" id="modal-speak-btn">🔊 Escuchar nota</button>
      <button class="btn-black" id="modal-ok-btn">Cerrar</button>
    `
  );
  document.getElementById("modal-speak-btn").addEventListener("click", () => speakText(`${art.title}. ${art.fullText}`));
}

function answerNeighborQuestion(query) {
  const q = query.toLowerCase();
  let answer = "Resumen municipal: Hoy los parques zonales están abiertos de 6:00 a.m. a 8:00 p.m., la Ciclovía Central funciona todo el día sin costo y hay talleres gratuitos de taichí y caminatas vecinales.";

  if (q.includes("horario") || q.includes("abiert") || q.includes("hora")) {
    answer = "Horarios de hoy: Parque Zonal El Bosque y Las Palmeras abren de 6:00 a.m. a 8:00 p.m. El Complejo Deportivo Norte atiende hasta las 9:00 p.m. Nota: el sector sur de Polideportivo Los Pinos tiene mantenimiento hasta el mediodía.";
  } else if (q.includes("gratis") || q.includes("gratuit") || q.includes("costo") || q.includes("precio")) {
    answer = "Actividades gratuitas esta semana: ingreso libre al Parque El Bosque y Parque Las Palmeras, caminatas guiadas lunes, miércoles y viernes a las 8:00 a.m., taichí martes y jueves a las 8:30 a.m., y préstamo de bicicletas los domingos en la Ciclovía Central.";
  } else if (q.includes("ciclov") || q.includes("bici") || q.includes("domingo")) {
    answer = "La Ciclovía Central está habilitada todos los días con carril seguro. Los domingos de 7:00 a.m. a 1:00 p.m. se amplía el tramo recreativo con préstamo gratuito de bicicletas y puntos de agua.";
  } else if (q.includes("banca") || q.includes("sombra") || q.includes("rampa") || q.includes("adulto") || q.includes("accesib")) {
    answer = "Para mayor comodidad recomendamos el Parque Zonal El Bosque (sendero renovado sin escalones y 18 bancas nuevas con sombra) y el Parque Comunitario Las Palmeras (bancas cada 30 metros y piso nivelado).";
  }

  document.getElementById("s2-answer-text").textContent = answer;
  showToast("✔ Boletín IA actualizado con tu consulta.");
}

function startVoiceInput() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    const demoQuestion = "¿Qué parques tienen bancas, sombra y rampas?";
    document.getElementById("s2-ask-input").value = demoQuestion;
    answerNeighborQuestion(demoQuestion);
    speakText(document.getElementById("s2-answer-text").textContent);
    showToast("🎤 Modo demostración de voz activado (navegador sin micrófono Web Speech).");
    return;
  }

  const recognition = new SpeechRec();
  recognition.lang = "es-PE";
  recognition.interimResults = false;
  showToast("🎤 Escuchando... habla claro cerca del micrófono.");

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    document.getElementById("s2-ask-input").value = transcript;
    answerNeighborQuestion(transcript);
    speakText(document.getElementById("s2-answer-text").textContent);
  };
  recognition.onerror = () => {
    showToast("No se pudo escuchar el micrófono. Puedes tocar los botones de preguntas fáciles.");
  };
  recognition.start();
}

// ==========================================================================
// PANTALLA 3: SUGERENCIAS CON IA + FILTROS MANUALES (LAYOUT ALTERNADO)
// ==========================================================================
function scoreActivityForPrefs(act, noteText) {
  let score = 0;
  const { company, vibe, duration } = state.s3Prefs;
  if (company === "cualquiera" || act.company.includes(company)) score += 3;
  if (vibe === "cualquiera" || act.vibe.includes(vibe)) score += 3;
  if (duration === "cualquiera" || act.duration === duration) score += 2;

  const q = noteText.trim().toLowerCase();
  if (q) {
    if (q.includes("gratis") && act.tags.includes("gratis")) score += 4;
    if (q.includes("bici") && act.tags.includes("ciclovia")) score += 4;
    if (q.includes("mascota") && act.tags.includes("mascotas")) score += 4;
    if (act.title.toLowerCase().includes(q) || act.description.toLowerCase().includes(q)) score += 3;
  }
  return score;
}

function generateAISuggestions() {
  const note = document.getElementById("s3-ai-note").value;
  const ranked = [...ACTIVITIES]
    .map(act => ({ act, score: scoreActivityForPrefs(act, note) }))
    .sort((a, b) => b.score - a.score)
    .map(item => item.act);

  state.s3CurrentSlots = ranked.slice(0, 3).map(a => a.id);
  renderScreen3();
  showToast("✨ 3 actividades sugeridas generadas por la IA.");
}

function swapActivitySlot(slotIndex) {
  const unused = ACTIVITIES.filter(a => !state.s3CurrentSlots.includes(a.id));
  if (!unused.length) {
    showToast("Ya estás viendo todas las opciones disponibles.");
    return;
  }
  const replacement = unused[Math.floor(Math.random() * unused.length)];
  state.s3CurrentSlots[slotIndex] = replacement.id;
  renderScreen3();
  showToast(`🔄 Sugerencia ${slotIndex + 1} cambiada por "${replacement.title}".`);
}

function renderScreen3() {
  const container = document.getElementById("s3-activities-container");
  const infoEl = document.getElementById("s3-results-info");

  let itemsToRender = [];
  if (state.s3Mode === "ai") {
    itemsToRender = state.s3CurrentSlots
      .map(id => ACTIVITIES.find(a => a.id === id))
      .filter(Boolean);
    infoEl.textContent = "Mostrando 3 actividades personalizadas por la IA municipal. Puedes reemplazar cualquiera con 'Otra opción'.";
  } else {
    itemsToRender = ACTIVITIES.filter(act =>
      state.s3ManualFilters.every(f => act.tags.includes(f))
    );
    infoEl.textContent = state.s3ManualFilters.length
      ? `Filtros aplicados (${state.s3ManualFilters.join(", ")}): ${itemsToRender.length} actividad(es) encontrada(s).`
      : `Mostrando todo el catálogo municipal (${itemsToRender.length} actividades). Marca casillas y presiona "Aplicar".`;
  }

  if (!itemsToRender.length) {
    container.innerHTML = `
      <div class="panel-card">
        <h3>No hay actividades que cumplan todos esos filtros a la vez</h3>
        <p class="muted-text">Desmarca alguna casilla o presiona "Limpiar" para ver más opciones municipales.</p>
      </div>`;
    return;
  }

  container.innerHTML = itemsToRender.map((act, idx) => `
    <article class="activity-card ${idx % 2 === 1 ? "reverse" : ""}">
      <div>
        <span class="eyebrow">Actividad Sugerida ${idx + 1} · ${act.placeName}</span>
        <h2>${act.title}</h2>
        ${state.s3Mode === "ai" ? `<div class="ai-reason-badge">✨ IA: ${act.aiReason}</div>` : ""}
        <p>${act.description}</p>
        <div class="activity-tags">
          <span class="mini-tag">🎟 ${act.costLabel}</span>
          <span class="mini-tag">⏱ ${act.durationLabel}</span>
          <span class="mini-tag">🕒 ${act.schedule}</span>
        </div>
        <div class="activity-actions">
          <button class="btn-sky" data-act-route="${act.placeId}">📍 Ver ruta en Buscador Rápido</button>
          <button class="btn-black" data-act-save="${act.id}">⭐ Guardar en Mi Plan</button>
          ${state.s3Mode === "ai" ? `<button class="btn-outline-sky" data-act-swap="${idx}">🔄 Otra opción</button>` : ""}
        </div>
      </div>
      <div class="activity-visual">
        ${getIllustrationSVG(act.artType, act.title)}
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-act-route]").forEach(btn => {
    btn.addEventListener("click", () => jumpToPlaceOnScreen1(btn.dataset.actRoute));
  });
  container.querySelectorAll("[data-act-save]").forEach(btn => {
    btn.addEventListener("click", () => {
      const act = ACTIVITIES.find(a => a.id === btn.dataset.actSave);
      if (act) {
        addToPlan({
          uid: `act-${act.id}`,
          typeLabel: "Actividad Sugerida",
          title: act.title,
          subtitle: `${act.placeName} · ${act.costLabel}`
        });
      }
    });
  });
  container.querySelectorAll("[data-act-swap]").forEach(btn => {
    btn.addEventListener("click", () => swapActivitySlot(Number(btn.dataset.actSwap)));
  });
}

function jumpToPlaceOnScreen1(placeId) {
  const place = PLACES.find(p => p.id === placeId);
  if (!place) return;
  state.selectedPlaceId = place.id;
  state.s1Category = "todos";
  state.s1Search = "";
  document.getElementById("s1-address-input").value = "";
  if (place.distanceKm > state.s1Radius) {
    state.s1Radius = Math.ceil(place.distanceKm);
    document.getElementById("s1-radius-slider").value = state.s1Radius;
    document.getElementById("s1-radius-value").textContent = `${state.s1Radius} km`;
  }
  switchScreen("screen-1");
  renderScreen1();
  showToast(`📍 Mostrando "${place.name}" en el Buscador Rápido.`);
}

// ==========================================================================
// INICIALIZACIÓN DE EVENTOS
// ==========================================================================
function initEvents() {
  // Navegación entre pantallas
  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.addEventListener("click", () => switchScreen(tab.dataset.screen));
  });

  // Cajón Mi Plan
  const drawer = document.getElementById("plan-drawer");
  document.getElementById("open-plan-btn").addEventListener("click", () => drawer.classList.remove("hidden"));
  document.getElementById("close-plan-btn").addEventListener("click", () => drawer.classList.add("hidden"));
  document.getElementById("drawer-backdrop").addEventListener("click", () => drawer.classList.add("hidden"));
  document.getElementById("clear-plan-btn").addEventListener("click", () => {
    state.savedPlan = [];
    persistSavedPlan();
    renderPlanDrawer();
    showToast("Mi Plan ha sido vaciado.");
  });

  // Modal cierre
  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeModal);

  // ---- Eventos Pantalla 1 ----
  document.querySelectorAll("[data-s1-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.s1Mode = btn.dataset.s1Mode;
      document.querySelectorAll("[data-s1-mode]").forEach(b => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });
      document.getElementById("s1-ai-panel").classList.toggle("hidden", state.s1Mode !== "ai");
      document.getElementById("s1-manual-panel").classList.toggle("hidden", state.s1Mode !== "manual");
    });
  });

  document.getElementById("s1-ai-run").addEventListener("click", () => {
    const val = document.getElementById("s1-ai-input").value.trim() || "Busco un parque o cancha disponible cerca y rápido";
    runScreen1Agent(val);
  });

  document.querySelectorAll("[data-ai-prompt]").forEach(chip => {
    chip.addEventListener("click", () => {
      document.getElementById("s1-ai-input").value = chip.dataset.aiPrompt;
      runScreen1Agent(chip.dataset.aiPrompt);
    });
  });

  document.getElementById("s1-address-input").addEventListener("input", e => {
    state.s1Search = e.target.value;
    renderScreen1();
  });

  document.getElementById("s1-radius-slider").addEventListener("input", e => {
    state.s1ShowAllOverride = false;
    state.s1Radius = Number(e.target.value);
    document.getElementById("s1-radius-value").textContent = `${state.s1Radius} km`;
    renderScreen1();
  });

  document.getElementById("s1-gps-btn").addEventListener("click", () => {
    document.getElementById("s1-address-input").value = "Mi ubicación actual (Zona Centro)";
    state.s1Search = "";
    state.s1ShowAllOverride = false;
    state.s1Radius = 3;
    document.getElementById("s1-radius-slider").value = 3;
    document.getElementById("s1-radius-value").textContent = "3 km";
    renderScreen1();
    showToast("📍 Ubicación detectada. Mostrando espacios a menos de 3 km.");
  });

  document.getElementById("s1-expand-btn").addEventListener("click", () => {
    state.s1ShowAllOverride = true;
    state.s1Radius = 10;
    document.getElementById("s1-radius-slider").value = 10;
    document.getElementById("s1-radius-value").textContent = "10 km (Todos)";
    renderScreen1();
    showToast("🔎 Radio ampliado: mostrando todos los espacios municipales.");
  });

  document.querySelectorAll("[data-s1-cat]").forEach(pill => {
    pill.addEventListener("click", () => {
      state.s1Category = pill.dataset.s1Cat;
      document.querySelectorAll("[data-s1-cat]").forEach(p => p.classList.toggle("active", p === pill));
      renderScreen1();
    });
  });

  document.getElementById("map-zoom-in").addEventListener("click", () => {
    state.mapZoom = Math.min(1.5, +(state.mapZoom + 0.15).toFixed(2));
    renderScreen1();
  });
  document.getElementById("map-zoom-out").addEventListener("click", () => {
    state.mapZoom = Math.max(0.85, +(state.mapZoom - 0.15).toFixed(2));
    renderScreen1();
  });
  document.getElementById("map-reset").addEventListener("click", () => {
    state.mapZoom = 1;
    renderScreen1();
  });

  document.getElementById("s1-go-btn").addEventListener("click", openRouteModal);
  document.getElementById("s1-save-place-btn").addEventListener("click", () => {
    const place = PLACES.find(p => p.id === state.selectedPlaceId);
    if (!place) return;
    addToPlan({
      uid: `place-${place.id}`,
      typeLabel: place.categoryLabel,
      title: place.name,
      subtitle: `${place.distanceKm} km · ${place.cost}`
    });
  });

  // ---- Eventos Pantalla 2 ----
  document.querySelectorAll("[data-font-scale]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.documentElement.style.setProperty("--s2-scale", btn.dataset.fontScale);
      document.querySelectorAll("[data-font-scale]").forEach(b => b.classList.toggle("active", b === btn));
    });
  });

  document.getElementById("s2-read-page-btn").addEventListener("click", () => {
    const summary = document.getElementById("s2-answer-text").textContent;
    speakText(`Noticias e información actualizada de MuniVerde. ${summary}`);
  });
  document.getElementById("s2-stop-audio-btn").addEventListener("click", stopAudio);
  document.getElementById("s2-help-btn").addEventListener("click", () => {
    openModal(
      "Ayuda paso a paso",
      `
        <ol class="route-steps">
          <li><strong>Agranda la letra:</strong> usa los botones <em>A+ Grande</em> o <em>A++ Muy Grande</em> arriba a la izquierda.</li>
          <li><strong>Escucha sin leer:</strong> presiona cualquier botón celeste que diga <em>🔊 Escuchar</em>.</li>
          <li><strong>Pregunta hablando:</strong> toca <em>🎤 Preguntar por voz</em> o selecciona cualquiera de las 4 preguntas listas.</li>
          <li><strong>Ver todo el detalle:</strong> cambia a <em>📖 Búsqueda Manual</em> para leer las notas completas y horarios.</li>
        </ol>
      `
    );
  });

  document.querySelectorAll("[data-s2-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.s2Mode = btn.dataset.s2Mode;
      document.querySelectorAll("[data-s2-mode]").forEach(b => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });
      document.getElementById("s2-assistant-view").classList.toggle("hidden", state.s2Mode !== "assistant");
      document.getElementById("s2-manual-view").classList.toggle("hidden", state.s2Mode !== "manual");
    });
  });

  document.querySelectorAll(".easy-q-btn").forEach(btn => {
    btn.addEventListener("click", () => answerNeighborQuestion(btn.textContent));
  });

  document.getElementById("s2-ask-send").addEventListener("click", () => {
    const q = document.getElementById("s2-ask-input").value.trim();
    if (!q) {
      showToast("Escribe una pregunta o toca una de las opciones rápidas.");
      return;
    }
    answerNeighborQuestion(q);
  });

  document.getElementById("s2-voice-ask-btn").addEventListener("click", startVoiceInput);
  document.getElementById("s2-speak-answer-btn").addEventListener("click", () => {
    speakText(document.getElementById("s2-answer-text").textContent);
  });

  document.getElementById("s2-go-manual-from-ai").addEventListener("click", () => {
    document.querySelector('[data-s2-mode="manual"]').click();
  });

  document.getElementById("s2-manual-search").addEventListener("input", e => {
    state.s2Search = e.target.value;
    renderScreen2ManualArticles();
  });

  document.querySelectorAll("[data-s2-cat]").forEach(pill => {
    pill.addEventListener("click", () => {
      state.s2Category = pill.dataset.s2Cat;
      document.querySelectorAll("[data-s2-cat]").forEach(p => p.classList.toggle("active", p === pill));
      renderScreen2ManualArticles();
    });
  });

  // ---- Eventos Pantalla 3 ----
  document.querySelectorAll("[data-s3-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.s3Mode = btn.dataset.s3Mode;
      document.querySelectorAll("[data-s3-mode]").forEach(b => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });
      document.getElementById("s3-ai-panel").classList.toggle("hidden", state.s3Mode !== "ai");
      document.getElementById("s3-manual-panel").classList.toggle("hidden", state.s3Mode !== "manual");
      renderScreen3();
    });
  });

  document.querySelectorAll(".pref-chips").forEach(groupEl => {
    const key = groupEl.dataset.prefGroup;
    groupEl.querySelectorAll(".chip").forEach(chip => {
      chip.addEventListener("click", () => {
        state.s3Prefs[key] = chip.dataset.val;
        groupEl.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
      });
    });
  });

  document.getElementById("s3-generate-btn").addEventListener("click", generateAISuggestions);

  document.getElementById("s3-apply-filters").addEventListener("click", () => {
    const checked = Array.from(document.querySelectorAll("#s3-checkbox-group input:checked")).map(i => i.value);
    state.s3ManualFilters = checked;
    renderScreen3();
    showToast("🎛️ Filtros aplicados.");
  });

  document.getElementById("s3-clear-filters").addEventListener("click", () => {
    document.querySelectorAll("#s3-checkbox-group input").forEach(i => (i.checked = false));
    state.s3ManualFilters = [];
    renderScreen3();
    showToast("Filtros limpiados.");
  });
}

// Arranque inicial
document.addEventListener("DOMContentLoaded", () => {
  initEvents();
  renderScreen1();
  renderScreen2Featured();
  renderScreen2ManualArticles();
  renderScreen3();
  renderPlanDrawer();
});
