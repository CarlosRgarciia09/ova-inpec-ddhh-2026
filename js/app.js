/* ════════════════════════════════════════════════════
   LÓGICA PRINCIPAL DE LA APLICACIÓN, ESTADO Y NAVEGACIÓN
   ════════════════════════════════════════════════════ */
'use strict';

/* ─── ESTADO GLOBAL ─────────────────────────────────── */
let STATE = {
  user: '',
  cedula: '',
  isLoggedIn: false,
  lastScreen: 'screen-dashboard',
  currentModule: 1,
  currentSection: '1-1',
  modules: {
    1: { done: false, score: 0, progress: 0 },
    2: { done: false, score: 0, progress: 0 },
    3: { done: false, score: 0, progress: 0 }
  },
  quizAnswers: [],
  allScores: []
};

// Cargar progreso previo de localStorage
try {
  const saved = localStorage.getItem('ova_inpec_progress');
  if (saved) {
    const parsed = JSON.parse(saved);
    STATE = { ...STATE, ...parsed };
  }
} catch (e) {
  console.warn("Storage bloqueado o no disponible en este navegador.");
}

const saveProgress = () => {
  try {
    localStorage.setItem('ova_inpec_progress', JSON.stringify(STATE));
    if (STATE.cedula) {
      localStorage.setItem('ova_inpec_progress_' + STATE.cedula, JSON.stringify(STATE));
    }
  } catch(e) {}
};

let currentModule = 1;
let currentQuizQ = 0;
let currentQuizAnswers = [];
let quizData = [];

/* ─── SÍNTESIS DE VOZ (TTS) & PERSONAJE ALEJANDRA ──── */
const GUI_MESSAGES = {
  'screen-login': '¡Bienvenido! Soy Alejandra, tu guía en este proceso. Por favor, ingresa con tu nombre y cédula para empezar tu formación en Derechos Humanos.',
  'screen-dashboard': 'Este es tu panel de control. Aquí puedes ver tu progreso general y acceder a los 3 módulos. ¡Empecemos con el Módulo 1!',
  'mod-1-intro': 'En este módulo aprenderemos el marco legal. Es la base de nuestra labor como garantes de derechos. ¡Mira el video de YouTube con atención!',
  'mod-2-intro': 'Hablaremos del Uso de la Fuerza. Recuerda: Legalidad, Necesidad y Proporcionalidad son tus reglas de oro.',
  'mod-3-intro': 'Ya casi terminas. Aquí veremos cómo gestionar PQRS y los protocolos internos del INPEC.',
  'screen-quiz': 'Llegó el momento de demostrar lo aprendido. Lee bien cada pregunta, ¡tú puedes!',
  'screen-cert': '¡Excelente trabajo! Has demostrado un gran compromiso. Aquí tienes tu certificado listo para descargar en PDF.'
};

let ttsUtterance = null;

function speakTextTTS(text) {
  if (!('speechSynthesis' in window)) {
    console.warn("El navegador no soporta Web Speech API.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-CO';
  utterance.rate = 1.0;
  utterance.pitch = 1.05;

  const voices = window.speechSynthesis.getVoices();
  const esVoice = voices.find(v => v.lang.includes('es') && (v.name.includes('Sabina') || v.name.includes('Helena') || v.name.includes('Monica') || v.name.includes('Female') || v.name.includes('Google')));
  if (esVoice) utterance.voice = esVoice;

  window.speechSynthesis.speak(utterance);
}

function hablarAlejandra(key, expression = 'neutral') {
  const container = document.getElementById('alejandra-guia');
  if (!container) return;
  const img = container.querySelector('.alejandra-img');
  const bubble = document.getElementById('alejandra-msg');
  const msg = GUI_MESSAGES[key] || key;

  const sound = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
  sound.volume = 0.2;

  container.classList.remove('active');
  
  setTimeout(() => {
    if (expression === 'success') {
      img.src = 'img/alejandra_feliz.png';
    } else if (expression === 'error') {
      img.src = 'img/alejandra_triste.png';
    } else {
      img.src = 'img/alejandra_guia.png';
    }
    
    bubble.innerHTML = `
      <span>${msg}</span>
      <div class="alejandra-controls">
        <button class="alejandra-btn-tts" onclick="speakTextTTS('${msg.replace(/'/g, "\\'")}')" title="Escuchar mensaje en voz alta">
          🔊 Escuchar
        </button>
      </div>
    `;
    container.classList.add('active');
    sound.play().catch(() => {});
  }, 400);

  setTimeout(() => {
    if (key !== 'screen-login') container.classList.remove('active');
  }, 14000);
}

/* ─── NAVEGACIÓN ENTRE PANTALLAS ────────────────────── */
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    
    if (screenId !== 'screen-login') {
      STATE.lastScreen = screenId;
      saveProgress();
      saveSCORMBookmark(screenId);
    }
    
    if (GUI_MESSAGES[screenId]) {
      hablarAlejandra(screenId);
    }

    target.focus && target.setAttribute('tabindex','-1');
    announceToSR('Pantalla: ' + screenId.replace('screen-','').replace('-',' '));
  }
  
  if (screenId !== 'screen-login' && screenId !== 'screen-cert') {
    const navId = 'nav-' + screenId.replace('screen-','');
    const navEl = document.getElementById(navId);
    if (navEl && !navEl.innerHTML.trim()) {
      const tpl = document.getElementById('tpl-nav');
      if (tpl) navEl.appendChild(tpl.content.cloneNode(true));
    }
  }
  updateGlobalProgress();
}

function announceToSR(msg) {
  const lr = document.getElementById('live-region');
  if (lr) { lr.textContent = ''; setTimeout(()=>{ lr.textContent = msg; }, 100); }
}

/* ─── INICIO DE SESIÓN Y REGISTRO ───────────────────── */
function doLogin() {
  const u = document.getElementById('user-input').value.trim();
  const p = document.getElementById('pass-input').value.trim();
  if (!u || !p) {
    document.getElementById('alert-region').textContent = 'Por favor ingrese su nombre y número de cédula';
    document.getElementById('user-input').focus();
    return;
  }
  
  let userState = null;
  try {
    const saved = localStorage.getItem('ova_inpec_progress_' + p);
    if (saved) {
      userState = JSON.parse(saved);
    }
  } catch(e) {}

  if (userState) {
    STATE = { ...STATE, ...userState, user: u, cedula: p, isLoggedIn: true };
  } else {
    STATE = {
      user: u,
      cedula: p,
      isLoggedIn: true,
      lastScreen: 'screen-dashboard',
      currentModule: 1,
      currentSection: '1-1',
      modules: {
        1: { done: false, score: 0, progress: 0 },
        2: { done: false, score: 0, progress: 0 },
        3: { done: false, score: 0, progress: 0 }
      },
      quizAnswers: [],
      allScores: []
    };
  }
  
  saveProgress();
  syncUIFromState();
  
  goTo('screen-dashboard');
  const nameEl = document.getElementById('dash-username');
  if (nameEl) nameEl.textContent = STATE.user;
}

function doLogout() {
  if (STATE.cedula) {
    try {
      localStorage.setItem('ova_inpec_progress_' + STATE.cedula, JSON.stringify(STATE));
    } catch(e) {}
  }

  STATE = {
    user: '',
    cedula: '',
    isLoggedIn: false,
    lastScreen: 'screen-login',
    currentModule: 1,
    currentSection: '1-1',
    modules: {
      1: { done: false, score: 0, progress: 0 },
      2: { done: false, score: 0, progress: 0 },
      3: { done: false, score: 0, progress: 0 }
    },
    quizAnswers: [],
    allScores: []
  };
  
  try {
    localStorage.setItem('ova_inpec_progress', JSON.stringify(STATE));
  } catch(e) {}

  location.reload();
}

/* ─── ESTRUCTURA DE MÓDULOS ──────────────────────────── */
function startModule(n) {
  if (n === 2 && !STATE.modules[1].done) {
    document.getElementById('alert-region').textContent = 'Debe completar el Módulo 1 primero';
    return;
  }
  if (n === 3 && !STATE.modules[2].done) {
    document.getElementById('alert-region').textContent = 'Debe completar el Módulo 2 primero';
    return;
  }
  currentModule = n;
  STATE.currentModule = n;
  STATE.currentSection = `${n}-1`;
  saveProgress();

  setupModuleSidebar(n);
  hablarAlejandra(`mod-${n}-intro`);
  goTo('screen-module');
  showSection(`${n}-1`);
}

function goToModule(n) {
  currentModule = n;
  STATE.currentModule = n;
  if (!STATE.currentSection || !STATE.currentSection.startsWith(`${n}-`)) {
    STATE.currentSection = `${n}-1`;
  }
  saveProgress();

  setupModuleSidebar(n);
  goTo('screen-module');
  showSection(STATE.currentSection);
}

const SIDEBAR_DATA = {
  1: {
    label: 'MÓDULO 01 · 12h',
    title: 'Derechos Humanos',
    items: [
      {id:'1-1', label:'1.1 Introducción y marco normativo', icon:'📖'},
      {id:'1-2', label:'1.2 Restricciones vs violaciones', icon:'⚖️'},
      {id:'act-1', label:'1.3 Actividad práctica', icon:'🎯', isActivity:true},
      {id:'quiz-1', label:'1.4 Evaluación', icon:'📝', isQuiz:true}
    ]
  },
  2: {
    label: 'MÓDULO 02 · 16h',
    title: 'Uso de la Fuerza',
    items: [
      {id:'2-1', label:'2.1 Principios y escala', icon:'🛡️'},
      {id:'2-2', label:'2.2 Documentación', icon:'📋'},
      {id:'act-2', label:'2.3 Árbol de decisiones', icon:'🎯', isActivity:true},
      {id:'quiz-2', label:'2.4 Evaluación', icon:'📝', isQuiz:true}
    ]
  },
  3: {
    label: 'MÓDULO 03 · 12h',
    title: 'Procedimientos',
    items: [
      {id:'3-1', label:'3.1 Protocolos y PQRS', icon:'📋'},
      {id:'act-3', label:'3.2 Simulación PQRS', icon:'🎯', isActivity:true},
      {id:'quiz-3', label:'3.3 Evaluación final', icon:'📝', isQuiz:true}
    ]
  }
};

function setupModuleSidebar(n) {
  const d = SIDEBAR_DATA[n];
  if (!d) return;
  const sbLabel = document.getElementById('sb-mod-label');
  const sbTitle = document.getElementById('sb-mod-title');
  const sbNav   = document.getElementById('sidebar-nav');
  if (sbLabel) sbLabel.textContent = d.label;
  if (sbTitle) sbTitle.textContent = d.title;
  if (sbNav) {
    sbNav.innerHTML = d.items.map(item => `
      <li class="sidebar-item" role="listitem" tabindex="0"
        data-id="${item.id}"
        onclick="${item.isActivity ? 'goToActivity('+n+')' : item.isQuiz ? 'goToQuiz('+n+')' : 'showSection(\''+item.id+'\')'}"
        aria-label="${item.label}">
        <span class="sidebar-icon" aria-hidden="true">${item.icon}</span>
        ${item.label}
      </li>
    `).join('');
  }
}

function showSection(id) {
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('cs-' + id);
  if (target) {
    target.classList.add('active');
    STATE.currentSection = id;
    saveProgress();

    document.querySelectorAll('.sidebar-item').forEach(i => {
      i.classList.toggle('active', i.dataset.id === id);
    });
    window.scrollTo(0,0);
  }
}

function nextSection(current, next) {
  document.querySelectorAll('.sidebar-item').forEach(i => {
    if (i.dataset.id === current) i.classList.add('done');
  });
  showSection(next);
  updateModuleProgress(currentModule, 30);
}

function prevSection(current, prev) {
  showSection(prev);
}

function goToActivity(n) {
  currentModule = n;
  STATE.currentModule = n;
  STATE.lastScreen = 'screen-activity';
  saveProgress();

  const actSbLabel = document.getElementById('act-sb-label');
  const actSbTitle = document.getElementById('act-sb-title');
  if (actSbLabel) actSbLabel.textContent = `MÓDULO 0${n}`;
  if (actSbTitle) actSbTitle.textContent = 'Actividad Práctica';

  const navEl = document.getElementById('nav-activity');
  if (navEl && !navEl.innerHTML.trim()) {
    const tpl = document.getElementById('tpl-nav');
    if (tpl) navEl.appendChild(tpl.content.cloneNode(true));
  }

  goTo('screen-activity');

  document.getElementById('activity-m1').style.display = 'none';
  document.getElementById('activity-m2').style.display = 'none';
  document.getElementById('activity-m3').style.display = 'none';

  const actEl = document.getElementById('activity-m' + n);
  if (actEl) actEl.style.display = 'block';
  updateModuleProgress(n, 60);
}

/* ─── ACTUALIZACIÓN DE PROGRESO ──────────────────────── */
function updateModuleProgress(n, pct) {
  if (!STATE.modules[n]) return;
  STATE.modules[n].progress = Math.max(STATE.modules[n].progress, pct);
  saveProgress();
  const progEl = document.getElementById(`m${n}-prog`);
  const pctEl  = document.getElementById(`m${n}-pct`);
  if (progEl) progEl.style.width = STATE.modules[n].progress + '%';
  if (pctEl) pctEl.textContent = STATE.modules[n].progress + '%';
  updateGlobalProgress();
}

function updateGlobalProgress() {
  const total = (STATE.modules[1].progress + STATE.modules[2].progress + STATE.modules[3].progress) / 3;
  const pct = Math.round(total);
  document.querySelectorAll('.nav-progress-fill').forEach(el => {
    el.style.width = pct + '%';
  });
  document.querySelectorAll('[id=nav-pct-label]').forEach(el => {
    el.textContent = pct + '%';
  });
}

function unlockModule(n) {
  const card = document.getElementById(`mod${n}-card`);
  const lockEl = card?.querySelector('.mod-lock');
  const statusEl = document.getElementById(`m${n}-status`);
  if (card) card.classList.remove('locked');
  if (lockEl) lockEl.remove();
  if (statusEl) { statusEl.className = 'mod-status active'; statusEl.textContent = 'Iniciar →'; }
  announceToSR(`Módulo ${n} desbloqueado`);
}

/* ─── REPRODUCTOR EMBEBIDO DE YOUTUBE ───────────────── */
function playYouTubeVideo(containerId, youtubeId, title) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:var(--r-xl);box-shadow:var(--sh-lg);background:#000;">
      <iframe src="https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0" 
              title="${title || 'Video Educativo INPEC'}" 
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowfullscreen 
              style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;border-radius:var(--r-xl);">
      </iframe>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.6rem;font-size:0.78rem;color:var(--c-muted);font-family:var(--f-mono);">
      <span>🎬 Reproduciendo: ${title || 'Video YouTube'}</span>
      <a href="https://youtu.be/${youtubeId}" target="_blank" rel="noopener noreferrer" style="color:var(--c-gold);text-decoration:underline;">
        🔗 Abrir directamente en YouTube
      </a>
    </div>
  `;
  announceToSR("Reproduciendo video de YouTube integradamente.");
}

function simulateVideo() {
  playYouTubeVideo('video-container-m1', '3joPxiHLWN0', '¿Qué son los DERECHOS HUMANOS y cuáles son?');
}

/* ─── CERTIFICADO PDF CON JSPDF LOCAL ────────────────── */
function showCertificate() {
  const avgScore = STATE.allScores.length
    ? Math.round(STATE.allScores.reduce((a,b)=>a+b,0)/STATE.allScores.length) : 92;

  // Puntaje — solo el número (el signo % está en cert-stat-u del HTML)
  const certScoreEl = document.getElementById('cert-score-display');
  if (certScoreEl) certScoreEl.textContent = avgScore;

  // Nombre
  const certNomEl = document.getElementById('cert-nombre');
  if (certNomEl && STATE.user) certNomEl.textContent = STATE.user;

  // Cédula
  const certCedEl = document.getElementById('cert-cedula');
  if (certCedEl) certCedEl.textContent = STATE.cedula ? 'C.C. ' + STATE.cedula : '';

  // Fecha — solo el mes abreviado (el año está en cert-stat-u)
  const certDateEl = document.getElementById('cert-date');
  if (certDateEl) {
    const now = new Date();
    certDateEl.textContent = now.toLocaleDateString('es-CO', { month: 'short' }).toUpperCase() + '.';
  }

  // Código de autenticidad único
  const rand = String(Math.floor(Math.random()*99999)).padStart(6,'0');
  const certCodeEl = document.getElementById('cert-code');
  if (certCodeEl) certCodeEl.textContent = 'INPEC-2026-' + rand;

  // Número consecutivo
  const consecEl = document.querySelector('.cert-codigo-consec');
  if (consecEl) consecEl.textContent = 'EPN-DDHH-' + String(Math.floor(Math.random()*9999)).padStart(5,'0');

  // Inyectar navegación si hace falta
  const navEl = document.getElementById('nav-cert');
  if (navEl && !navEl.innerHTML.trim()) {
    const tpl = document.getElementById('tpl-nav');
    if (tpl) navEl.appendChild(tpl.content.cloneNode(true));
  }
  goTo('screen-cert');
}

async function downloadCert() {
  const jsPDFLib = window.jspdf ? window.jspdf.jsPDF : (window.jsPDF || null);
  if (!jsPDFLib) { alert('Librería PDF no disponible. Usa Ctrl+P.'); window.print(); return; }

  const doc = new jsPDFLib({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const W = 297, H = 210, cx = W / 2;

  const score  = STATE.allScores.length
    ? Math.round(STATE.allScores.reduce((a,b)=>a+b,0)/STATE.allScores.length) : 92;
  const now    = new Date();
  const MESES  = ['enero','febrero','marzo','abril','mayo','junio',
                  'julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const mesStr = MESES[now.getMonth()];
  const fechaCompleta = `${now.getDate()} de ${mesStr} de ${now.getFullYear()}`;
  const code   = (document.getElementById('cert-code')||{}).textContent || 'INPEC-2026-000001';
  const nombre = (STATE.user || 'PARTICIPANTE').toUpperCase();
  const cedula = STATE.cedula || '';

  // Paleta de Colores: Pergamino Académico Institucional
  const fill   = (r,g,b) => doc.setFillColor(r,g,b);
  const stroke = (r,g,b) => doc.setDrawColor(r,g,b);
  const color  = (r,g,b) => doc.setTextColor(r,g,b);
  const lw     = w       => doc.setLineWidth(w);
  const font   = (f,s,sz)=> { doc.setFont(f,s); doc.setFontSize(sz); };
  const txt    = (t,x,y,o)=> doc.text(t,x,y,o||{});

  const GOLD  = [184, 134, 11];  // Dorado Metálico
  const LGOLD = [212, 175, 55];  // Dorado Brillante
  const NAVY  = [11, 25, 44];    // Azul Tinta Profundo
  const DARK  = [26, 43, 76];    // Azul Académico
  const SLATE = [80, 95, 115];   // Gris Neutro Institucional
  const BG    = [251, 249, 242]; // Pergamino Marfil Premium

  // 1. FONDO DE PERGAMINO Y VIÑETA DE SEGURIDAD
  fill(...BG); doc.rect(0, 0, W, H, 'F');

  stroke(225, 215, 195); lw(0.15);
  for (let i = 0; i < 3; i++) {
    doc.rect(2.5 + i * 0.4, 2.5 + i * 0.4, W - 5 - i * 0.8, H - 5 - i * 0.8);
  }

  // 2. MARCOS DORADOS Y ORNAMENTOS DE ESQUINA INSTITUCIONALES
  stroke(...GOLD); lw(1.2);
  doc.rect(8, 8, W - 16, H - 16);

  stroke(...NAVY); lw(0.4);
  doc.rect(10.5, 10.5, W - 21, H - 21);

  stroke(...LGOLD); lw(0.2);
  doc.rect(11.8, 11.8, W - 23.6, H - 23.6);

  const drawCorner = (x, y, dx, dy) => {
    stroke(...GOLD); lw(1.2);
    doc.line(x, y, x + dx * 14, y);
    doc.line(x, y, x, y + dy * 14);
    stroke(...NAVY); lw(0.4);
    doc.line(x + dx * 3, y + dy * 3, x + dx * 10, y + dy * 3);
    doc.line(x + dx * 3, y + dy * 3, x + dx * 3, y + dy * 10);
    fill(...GOLD);
    doc.circle(x + dx * 3, y + dy * 3, 0.6, 'F');
  };
  drawCorner(13, 13, 1, 1);
  drawCorner(W - 13, 13, -1, 1);
  drawCorner(13, H - 13, 1, -1);
  drawCorner(W - 13, H - 13, -1, -1);

  // MARCA DE AGUA CENTRAL (Sello Institucional sutil)
  stroke(228, 220, 200); lw(0.3);
  doc.circle(cx, 105, 36, 'S');
  doc.circle(cx, 105, 33, 'S');

  // 3. ENCABEZADO INSTITUCIONAL
  font('times', 'bold', 8); color(...GOLD);
  txt('REPÚBLICA DE COLOMBIA', cx, 20, { align: 'center' });

  font('times', 'bold', 7.5); color(...SLATE);
  txt('MINISTERIO DE JUSTICIA Y DEL DERECHO', cx, 24.5, { align: 'center' });

  font('times', 'bold', 15); color(...NAVY);
  txt('INSTITUTO NACIONAL PENITENCIARIO Y CARCELARIO', cx, 33, { align: 'center' });

  font('times', 'italic', 9); color(...GOLD);
  txt('ESCUELA PENITENCIARIA NACIONAL', cx, 38.5, { align: 'center' });

  // Divisor Ornamental Central
  stroke(...GOLD); lw(0.6);
  doc.line(cx - 65, 42, cx - 6, 42);
  doc.line(cx + 6, 42, cx + 65, 42);
  fill(...GOLD);
  doc.circle(cx, 42, 1.2, 'F');
  doc.circle(cx - 4, 42, 0.6, 'F');
  doc.circle(cx + 4, 42, 0.6, 'F');

  // 4. TÍTULO PRINCIPAL
  font('times', 'bold', 20); color(...NAVY);
  txt('CERTIFICADO DE APROBACIÓN', cx, 52, { align: 'center' });

  font('times', 'italic', 10); color(...SLATE);
  txt('El Director General y la Dirección de la Escuela Penitenciaria Nacional certifican que:', cx, 61, { align: 'center' });

  // 5. NOMBRE DEL PARTICIPANTE
  font('times', 'bold', 24); color(...NAVY);
  txt(nombre, cx, 74, { align: 'center' });

  const nw = Math.min(doc.getTextWidth(nombre) + 20, 180);
  stroke(...GOLD); lw(0.8);
  doc.line(cx - nw / 2, 77.5, cx + nw / 2, 77.5);
  stroke(...LGOLD); lw(0.3);
  doc.line(cx - nw / 2 + 5, 79, cx + nw / 2 - 5, 79);

  if (cedula) {
    font('helvetica', 'normal', 9); color(...SLATE);
    txt('Cédula de Ciudadanía No. ' + cedula, cx, 85, { align: 'center' });
  }

  // 6. CUERPO DE ACREDITACIÓN ACADÉMICA
  font('times', 'normal', 10.5); color(...DARK);
  txt('Ha cursado y aprobado satisfactoriamente el programa de capacitación institucional en:', cx, 92, { align: 'center' });

  font('times', 'bold', 14); color(...GOLD);
  txt('DERECHOS HUMANOS Y USO DE LA FUERZA EN EL ÁMBITO PENITENCIARIO', cx, 101, { align: 'center' });

  font('times', 'italic', 10); color(...SLATE);
  txt('Capacitación orientada al fortalecimiento del servicio público y la protección de las garantías fundamentales.', cx, 108, { align: 'center' });

  // 7. BLOQUE DE CALIFICACIÓN Y REGISTRO (Más amplio y proporcionado)
  stroke(...GOLD); lw(0.4); fill(245, 242, 232);
  doc.roundedRect(cx - 85, 117, 170, 17, 1.5, 1.5, 'FD');

  stroke(...LGOLD); lw(0.2);
  doc.line(cx - 28, 119, cx - 28, 132);
  doc.line(cx + 28, 119, cx + 28, 132);

  font('times', 'bold', 8.5); color(...NAVY);
  txt('INTENSIDAD ACADÉMICA', cx - 56.5, 123.5, { align: 'center' });
  font('helvetica', 'bold', 9.5); color(...GOLD);
  txt('40 HORAS', cx - 56.5, 129.5, { align: 'center' });

  font('times', 'bold', 8.5); color(...NAVY);
  txt('CALIFICACIÓN FINAL', cx, 123.5, { align: 'center' });
  font('helvetica', 'bold', 9.5); color(...GOLD);
  txt(score + '%  (APROBADO)', cx, 129.5, { align: 'center' });

  font('times', 'bold', 8.5); color(...NAVY);
  txt('VIGENCIA / EDICIÓN', cx + 56.5, 123.5, { align: 'center' });
  font('helvetica', 'bold', 9.5); color(...GOLD);
  txt('AÑO 2026', cx + 56.5, 129.5, { align: 'center' });

  // 8. FIRMAS DE AUTORIDADES Y SELLO INSTITUCIONAL
  const sigY = 162; // Bajamos las firmas para dar respiro al diseño
  const f1cx = cx - 58;
  const f2cx = cx + 58;

    // Insertar Firmas de Profesionales (PNG)
  const b64Firma1 = 'data:image/png;base64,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';
  const b64Firma2 = 'data:image/png;base64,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';
  
  // Las imÃ¡genes son 400x150 px. Las dibujaremos con un ancho de 40mm y alto proporcional (15mm)
  doc.addImage(b64Firma1, 'PNG', f1cx - 20, sigY - 13, 40, 15);
  doc.addImage(b64Firma2, 'PNG', f2cx - 20, sigY - 13, 40, 15);

  // Líneas Base para Firmas
  stroke(...GOLD); lw(0.5);
  doc.line(f1cx - 32, sigY + 9, f1cx + 32, sigY + 9);
  doc.line(f2cx - 32, sigY + 9, f2cx + 32, sigY + 9);

  // Cargos Institucionales
  font('times', 'bold', 9); color(...NAVY);
  txt('BG. (R) MANUEL ENRIQUE PÉREZ', f1cx, sigY + 14, { align: 'center' });
  txt('DRA. CAROLINA MENDOZA SILVA', f2cx, sigY + 14, { align: 'center' });

  font('times', 'italic', 7.5); color(...SLATE);
  txt('Director General del INPEC', f1cx, sigY + 18, { align: 'center' });
  txt('Directora Escuela Penitenciaria Nacional', f2cx, sigY + 18, { align: 'center' });

  // Sello Dorado Metálico Exclusivo Centrado (Sin colisión con firmas)
  const sealX = cx;
  const sealY = sigY + 2;

  stroke(...GOLD); lw(0.4);
  for (let a = 0; a < 360; a += 10) {
    const rad = (a * Math.PI) / 180;
    const x1 = sealX + Math.cos(rad) * 12.5;
    const y1 = sealY + Math.sin(rad) * 12.5;
    const x2 = sealX + Math.cos(rad) * 15;
    const y2 = sealY + Math.sin(rad) * 15;
    doc.line(x1, y1, x2, y2);
  }

  fill(250, 244, 220); stroke(...GOLD); lw(1.2);
  doc.circle(sealX, sealY, 13, 'FD');
  stroke(...LGOLD); lw(0.4);
  doc.circle(sealX, sealY, 11.2, 'S');

  font('times', 'bold', 5); color(...GOLD);
  txt('ESCUELA PENITENCIARIA', sealX, sealY - 6, { align: 'center' });
  font('times', 'bold', 6.5); color(...NAVY);
  txt('INPEC', sealX, sealY - 1, { align: 'center' });
  font('times', 'bold', 4.5); color(...GOLD);
  txt('SIGILO OFICIAL', sealX, sealY + 3.5, { align: 'center' });
  font('helvetica', 'normal', 4); color(...SLATE);
  txt('★ 2026 ★', sealX, sealY + 7.5, { align: 'center' });

  // 9. PIE DE PÁGINA DE SEGURIDAD Y CÓDIGO QR
  stroke(...GOLD); lw(0.5);
  doc.line(14, H - 22, W - 14, H - 22);

  font('times', 'italic', 4.5); color(...SLATE);
  txt('Documento Oficial expedido en Bogotá D.C. conforme a la Ley 65 de 1993, Ley 1709 de 2014 y la reglamentación académica del INPEC.', cx, H - 17, { align: 'center' });

  font('helvetica', 'bold', 5); color(...SLATE);
  txt('CÓDIGO DE VERIFICACIÓN:', 14, H - 12);
  font('helvetica', 'bold', 7); color(...NAVY);
  txt(code, 14, H - 7);

  font('helvetica', 'bold', 5); color(...SLATE);
  txt('FECHA DE EXPEDICIÓN:', W - 14, H - 12, { align: 'right' });
  font('helvetica', 'bold', 7); color(...NAVY);
  txt(fechaCompleta, W - 14, H - 7, { align: 'right' });

  // Código QR de Verificación
  const qx = cx - 6, qy = H - 21;
  fill(255, 255, 255); stroke(...GOLD); lw(0.4);
  doc.roundedRect(qx, qy, 12, 12, 0.8, 0.8, 'FD');

  const qBits = [
    [1, 1, 3.5, 3.5], [7.5, 1, 3.5, 3.5], [1, 7.5, 3.5, 3.5],
    [2, 2, 1.5, 1.5], [8.5, 2, 1.5, 1.5], [2, 8.5, 1.5, 1.5],
    [5.5, 1.5, 1, 1], [5.5, 4.5, 1, 1], [1.5, 5.5, 1, 1],
    [7.5, 6.5, 1, 1], [5.5, 8.5, 1, 1], [8.5, 9.5, 1, 1]
  ];
  fill(...NAVY);
  qBits.forEach(b => doc.rect(qx + b[0], qy + b[1], b[2], b[3], 'F'));

  doc.save('Certificado_DDHH_INPEC_' + (STATE.user || 'Participante').replace(/\s+/g, '_') + '_2026.pdf');
  announceToSR('Certificado PDF descargado correctamente.');
}

let a11yOpen = false;

function toggleA11y() {
  a11yOpen = !a11yOpen;
  const panel = document.getElementById('a11y-panel');
  if (panel) {
    panel.classList.toggle('open', a11yOpen);
    const toggleBtn = panel.querySelector('.a11y-toggle');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(a11yOpen));
  }
}

function setFontSize(size, btn) {
  document.body.classList.remove('text-lg','text-xl');
  if (size === 'lg')  document.body.classList.add('text-lg');
  if (size === 'xl')  document.body.classList.add('text-xl');
  document.querySelectorAll('.a11y-btn').forEach(b => {
    if (b.closest('.a11y-section') === btn.closest('.a11y-section')) b.classList.remove('selected');
  });
  btn.classList.add('selected');
}

function toggleSwitch(el, cls) {
  el.classList.toggle('on');
  const isOn = el.classList.contains('on');
  el.setAttribute('aria-checked', String(isOn));
  document.body.classList.toggle(cls, isOn);
}

function toggleUnderline(el) {
  el.classList.toggle('on');
  const isOn = el.classList.contains('on');
  el.setAttribute('aria-checked', String(isOn));
  document.documentElement.style.setProperty('--link-decoration', isOn?'underline':'none');
}

function toggleMotion(el) {
  el.classList.toggle('on');
  const isOn = el.classList.contains('on');
  el.setAttribute('aria-checked', String(isOn));
  const style = document.getElementById('motion-style') || document.createElement('style');
  style.id = 'motion-style';
  style.textContent = isOn ? '*{animation-duration:0.01ms!important;transition-duration:0.01ms!important}' : '';
  document.head.appendChild(style);
}

function setCaptions(val, btn) {
  document.querySelectorAll('.vc-btn[aria-label="Subtítulos activados"]').forEach(b => {
    b.className = val==='on' ? 'vc-btn active-cc' : 'vc-btn';
    b.setAttribute('aria-pressed', String(val==='on'));
  });
  document.querySelectorAll('.a11y-btn').forEach(b => {
    if (b.closest('.a11y-section') === btn.closest('.a11y-section')) b.classList.remove('selected');
  });
  btn.classList.add('selected');
}

function syncUIFromState() {
  const nameEl = document.getElementById('dash-username');
  if (nameEl && STATE.user) nameEl.textContent = STATE.user;
  
  [1, 2, 3].forEach(n => {
    const modData = STATE.modules[n];
    if (!modData) return;
    if (modData.done || (n > 1 && STATE.modules[n - 1]?.done)) {
      unlockModule(n);
    }
    if (modData.done) {
      const statusEl = document.getElementById(`m${n}-status`);
      if (statusEl) {
        statusEl.className = 'mod-status done';
        statusEl.textContent = `Completado (${modData.score}%)`;
      }
      const progEl = document.getElementById(`m${n}-prog`);
      if (progEl) progEl.style.width = '100%';
      const pctEl = document.getElementById(`m${n}-pct`);
      if (pctEl) pctEl.textContent = '100%';
    }
  });

  const allDone = STATE.modules[1]?.done && STATE.modules[2]?.done && STATE.modules[3]?.done;
  if (allDone) {
    const certStatus = document.getElementById('cert-status');
    if (certStatus) certStatus.textContent = '¡Disponible!';
  }
}

/* ─── RESTAURACIÓN COMPLETA DE SESIÓN AL RECARGAR ─────── */
function restoreUserSession() {
  syncUIFromState();

  if (!STATE.isLoggedIn || !STATE.user || !STATE.cedula) {
    goTo('screen-login');
    hablarAlejandra('screen-login');
    return;
  }

  const targetScreen = STATE.lastScreen || 'screen-dashboard';
  const mod = STATE.currentModule || 1;
  const sec = STATE.currentSection || `${mod}-1`;

  console.log(`[SessionRestore] Restaurando pantalla '${targetScreen}', módulo ${mod}, sección '${sec}'`);

  switch (targetScreen) {
    case 'screen-module':
      currentModule = mod;
      setupModuleSidebar(mod);
      goTo('screen-module');
      showSection(sec);
      break;
    case 'screen-activity':
      goToActivity(mod);
      break;
    case 'screen-quiz':
      if (typeof goToQuiz === 'function') {
        goToQuiz(mod);
      } else {
        goTo('screen-dashboard');
      }
      break;
    case 'screen-cert':
      showCertificate();
      break;
    case 'screen-dashboard':
    default:
      goTo('screen-dashboard');
      break;
  }
}

/* ─── INICIALIZACIÓN ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initSCORM();
  if (typeof initDnD === 'function') initDnD();
  
  restoreUserSession();
  
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.classList.contains('sidebar-item')) {
      e.target.click();
    }
    if (e.key === 'Enter' && e.target.classList.contains('login-card')) {
      doLogin();
    }
  });

  document.querySelectorAll('.switch').forEach(sw => {
    sw.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); sw.click(); }
    });
  });
});
