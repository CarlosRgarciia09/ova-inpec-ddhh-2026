/* ════════════════════════════════════════════════════
   SCORM 1.2 ADVANCED API WRAPPER & TRACKING MODULE
   ════════════════════════════════════════════════════ */
'use strict';

let scormAPI = null;
let scormStartTime = new Date();

/**
 * Busca la API SCORM 1.2 en la jerarquía de ventanas (parent / opener)
 */
function getSCORMAPI(win) {
  let attempts = 0;
  while ((win.API == null) && (win.parent != null) && (win.parent != win)) {
    attempts++;
    if (attempts > 7) return null;
    win = win.parent;
  }
  return win.API;
}

/**
 * Inicializa la conexión SCORM 1.2 con el LMS
 */
function initSCORM() {
  scormAPI = getSCORMAPI(window);
  scormStartTime = new Date();

  if (scormAPI) {
    console.log("[SCORM] API SCORM 1.2 detectada.");
    scormAPI.LMSInitialize("");
    
    // Configurar estado inicial si es incompleto
    const status = scormAPI.LMSGetValue("cmi.core.lesson_status");
    if (!status || status === "not attempted") {
      scormAPI.LMSSetValue("cmi.core.lesson_status", "incomplete");
    }

    // Obtener datos del estudiante desde el LMS si están disponibles
    const sName = scormAPI.LMSGetValue("cmi.core.student_name");
    const sId = scormAPI.LMSGetValue("cmi.core.student_id");
    const bookmark = scormAPI.LMSGetValue("cmi.core.lesson_location");

    if (sName && sName !== "null" && sName.trim().length > 0) {
      STATE.user = sName;
      STATE.cedula = sId || "Moodle-INPEC";
      
      try {
        const saved = localStorage.getItem('ova_inpec_progress_' + STATE.cedula);
        if (saved) {
          const parsed = JSON.parse(saved);
          STATE = { ...STATE, ...parsed, user: sName, cedula: STATE.cedula };
        }
      } catch(e) {}

      STATE.isLoggedIn = true;
    }

    if (bookmark && bookmark !== "null" && bookmark.trim().length > 0) {
      STATE.lastScreen = bookmark;
    }

    saveProgress();
  } else {
    console.log("[SCORM] Modo autónomo (Standalone / LocalStorage).");
  }
}

/**
 * Guarda el punto de navegación (bookmark) en SCORM
 */
function saveSCORMBookmark(screenId) {
  if (scormAPI && screenId && screenId !== 'screen-login') {
    try {
      scormAPI.LMSSetValue("cmi.core.lesson_location", screenId);
      scormAPI.LMSCommit("");
    } catch (e) {
      console.warn("[SCORM] Error guardando bookmark:", e);
    }
  }
}

/**
 * Calcula el tiempo de sesión transcurrido y lo envía en formato HHHH:MM:SS
 */
function getSCORMFormattedTime() {
  const now = new Date();
  const diffSecs = Math.floor((now - scormStartTime) / 1000);
  const hours = Math.floor(diffSecs / 3600);
  const mins = Math.floor((diffSecs % 3600) / 60);
  const secs = diffSecs % 60;

  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}

/**
 * Registra y envía el resultado final o parcial del estudiante
 */
function finishSCORM(score, passed) {
  if (scormAPI) {
    try {
      scormAPI.LMSSetValue("cmi.core.score.raw", Math.round(score).toString());
      scormAPI.LMSSetValue("cmi.core.lesson_status", passed ? "passed" : "failed");
      scormAPI.LMSSetValue("cmi.core.session_time", getSCORMFormattedTime());
      scormAPI.LMSCommit("");
      scormAPI.LMSFinish("");
      console.log(`[SCORM] Progreso guardado exitosamente. Puntaje: ${score}%, Aprobado: ${passed}`);
    } catch (e) {
      console.warn("[SCORM] Error al finalizar sesión SCORM:", e);
    }
  }
}

// Guardar sesión antes de cerrar ventana
window.addEventListener("beforeunload", () => {
  if (scormAPI) {
    try {
      scormAPI.LMSSetValue("cmi.core.session_time", getSCORMFormattedTime());
      scormAPI.LMSCommit("");
    } catch (e) {}
  }
});
