/* ════════════════════════════════════════════════════
   ACTIVIDADES INTERACTIVAS Y BANCO DE EVALUACIONES
   ════════════════════════════════════════════════════ */
'use strict';

/* ─── BANCO DE PREGUNTAS COMPLETO ───────────────────── */
const QUESTIONS = {
  1: [
    {
      text: '¿Qué establece el artículo 10 del Pacto Internacional de Derechos Civiles y Políticos respecto a las personas privadas de libertad?',
      opts: [
        'Que pierden todos sus derechos al ser condenadas',
        'Que toda persona privada de libertad será tratada humanamente y con respeto a su dignidad',
        'Que el Estado puede restringir cualquier derecho por razones de seguridad',
        'Que solo tienen derecho a alimentación y techo'
      ],
      correct: 1,
      explain: 'El Art. 10 del PIDCP establece que toda persona privada de libertad debe ser tratada humanamente y con el respeto debido a la dignidad inherente al ser humano. Esto es vinculante para Colombia desde la Ley 74 de 1968.'
    },
    {
      text: '¿Cuál de los siguientes derechos NO puede ser restringido bajo ninguna circunstancia durante la privación de libertad?',
      opts: [
        'Libertad de locomoción',
        'Libertad de asociación irrestricta',
        'Derecho a no ser sometido a torturas ni tratos crueles',
        'Derecho a salir del establecimiento cuando se desee'
      ],
      correct: 2,
      explain: 'La prohibición de tortura y tratos crueles, inhumanos o degradantes (Art. 12 C.P. colombiana y Art. 7 PIDCP) es absoluta. No admite excepción bajo ninguna circunstancia, ni en estado de guerra, emergencia o cualquier otra situación.'
    },
    {
      text: 'Un PPL le solicita hablar con su abogado defensor. Según el marco normativo, usted debe:',
      opts: [
        'Informarle que lo puede hacer solo en el horario de visitas general',
        'Facilitar el acceso de forma razonable, pues es un derecho fundamental al debido proceso',
        'Negar la solicitud si el PPL tiene sanciones disciplinarias vigentes',
        'Reportarlo como actividad sospechosa y negar el acceso'
      ],
      correct: 1,
      explain: 'El acceso al abogado es parte del derecho fundamental al debido proceso (Art. 29 C.P.) y no puede ser restringido arbitrariamente ni como sanción disciplinaria. El INPEC debe facilitar comunicación con defensor.'
    },
    {
      text: '¿Cuál es la diferencia fundamental entre una restricción legítima y una violación de derechos?',
      opts: [
        'La restricción la ordena el director y la violación la hace el guardia',
        'La restricción tiene base legal, es necesaria y proporcional; la violación carece de esos criterios',
        'La restricción es temporal y la violación es permanente',
        'No hay diferencia, ambas son formas de control institucional'
      ],
      correct: 1,
      explain: 'La restricción legítima requiere tres elementos simultáneos: base legal expresa, necesidad real para un fin legítimo, y proporcionalidad. Si alguno falta, se convierte en violación de derechos.'
    },
    {
      text: 'Un funcionario observa que su compañero golpea a un PPL que ya estaba reducido y esposado. ¿Qué debe hacer?',
      opts: [
        'No intervenir para no crear conflictos con el compañero',
        'Comentarlo solo con amigos de confianza',
        'Intervenir para detener el abuso y reportarlo al superior y al ministerio público',
        'Esperar a que el turno termine para ver cómo resulta'
      ],
      correct: 2,
      explain: 'El funcionario tiene obligación legal y ética de intervenir y denunciar. Omitir o encubrir puede constituir complicidad en tortura o tratos crueles (Art. 12 C.P.). La denuncia protege al PPL y también al funcionario que actúa correctamente.'
    },
    {
      text: '¿Cuál de estas leyes constituye el Código Penitenciario y Carcelario de Colombia?',
      opts: ['Ley 906 de 2004','Ley 599 de 2000','Ley 65 de 1993','Ley 1453 de 2011'],
      correct: 2,
      explain: 'La Ley 65 de 1993 es el Código Penitenciario y Carcelario de Colombia. Fue reformada y complementada por la Ley 1709 de 2014 para adaptarse a estándares modernos de DDHH.'
    },
    {
      text: 'Según las Reglas Mínimas de la ONU (Reglas Mandela 2015), la atención médica en centros penitenciarios debe ser:',
      opts: [
        'Optativa y disponible solo si el PPL lo paga',
        'Igual en calidad y cantidad a la disponible en la comunidad libre',
        'Básica, limitada a emergencias',
        'Solo para PPL con sentencia condenatoria'
      ],
      correct: 1,
      explain: 'Las Reglas Mandela (Regla 24) establecen que la atención médica penitenciaria debe ser de la misma calidad que la disponible en la comunidad. No puede ser discriminatoria ni inferior por el hecho de estar privado de libertad.'
    },
    {
      text: '¿Qué herramienta jurídica puede utilizar un PPL para exigir atención médica urgente de forma inmediata?',
      opts: ['Derecho de petición (15 días hábiles)','Tutela (10 días hábiles)','Habeas corpus (36 horas)','Recurso de reposición (5 días)'],
      correct: 1,
      explain: 'La acción de tutela (Art. 86 C.P.) tiene un plazo máximo de 10 días hábiles para ser resuelta y es el mecanismo idóneo para proteger derechos fundamentales como la salud cuando están en peligro inmediato. Para libertad ilegal, el habeas corpus es el mecanismo en 36 horas.'
    }
  ],
  2: [
    {
      text: '¿Cuál es el PRIMER nivel de respuesta en la escala progresiva del uso de la fuerza del INPEC?',
      opts: ['Control físico suave','Gas lacrimógeno OC','Presencia y comunicación verbal','Arma de fuego'],
      correct: 2,
      explain: 'El primer nivel siempre es la presencia del funcionario y la comunicación verbal: contacto visual, voz firme y calmada, negociación. Se deben agotar todas las posibilidades de diálogo antes de escalar al nivel siguiente.'
    },
    {
      text: 'Un PPL presenta resistencia pasiva (no obedece pero tampoco agrede físicamente). ¿Qué nivel de fuerza corresponde?',
      opts: ['Nivel 5 – Arma de fuego','Nivel 3 – Control físico fuerte','Nivel 2 – Control físico suave','Nivel 4 – Armas menos letales'],
      correct: 2,
      explain: 'Ante resistencia pasiva (no agresión física), el nivel correspondiente es el control físico suave (nivel 2): acompañamiento, guía por el brazo, técnicas de control sin lesión. Escalar a niveles superiores sería desproporcional y constituiría violación de derechos.'
    },
    {
      text: 'Después de usar la fuerza, el funcionario INPEC tiene obligación de:',
      opts: [
        'Documentar el incidente en las próximas 48 horas',
        'Reportar solo si hubo lesiones graves',
        'Documentar dentro de las 2 horas siguientes y garantizar valoración médica al PPL',
        'Esperar instrucciones del superior antes de hacer cualquier reporte'
      ],
      correct: 2,
      explain: 'El reporte debe realizarse dentro de las 2 horas siguientes y debe incluir descripción cronológica, nivel de fuerza, justificación, testigos y estado del PPL. La atención médica es obligatoria cuando puede haber habido lesión, sin importar su aparente gravedad.'
    },
    {
      text: 'El principio de proporcionalidad en el uso de la fuerza significa que:',
      opts: [
        'Se puede usar cualquier nivel de fuerza si el superior lo autoriza',
        'La fuerza utilizada debe ser equivalente o inferior a la amenaza real y actual',
        'Siempre se debe usar el nivel máximo de fuerza para intimidar',
        'Solo aplica cuando hay testigos presentes'
      ],
      correct: 1,
      explain: 'La proporcionalidad exige que la intensidad de la fuerza sea equivalente o inferior a la amenaza enfrentada. Usar fuerza excesiva, aunque la amenaza sea real, viola este principio y puede constituir tortura o trato cruel.'
    },
    {
      text: '¿En qué circunstancia está autorizado el uso de armas de fuego contra un PPL?',
      opts: [
        'Cuando el PPL intente escapar por cualquier medio',
        'Cuando un superior lo ordene verbalmente',
        'Solo ante amenaza inminente de muerte o lesión grave para el funcionario u otras personas, y como último recurso',
        'Para dispersar cualquier motín, sin importar su nivel de violencia'
      ],
      correct: 2,
      explain: 'Los Principios Básicos de la ONU (1990) establecen que el uso de armas de fuego es el último recurso absoluto, solo ante amenaza inminente de muerte o lesión grave. El simple intento de fuga no justifica uso de armas letales si no hay amenaza a la vida.'
    },
    {
      text: '¿Cuál de estas acciones constituye uso ILEGAL de la fuerza?',
      opts: [
        'Inmovilizar a un PPL que agrede físicamente a otro con técnicas aprobadas',
        'Aplicar gas OC a un PPL que tiene un arma y amenaza con lesionar a compañeros',
        'Golpear repetidamente a un PPL que ya está esposado y en el suelo',
        'Solicitar apoyo de más compañeros ante una resistencia activa'
      ],
      correct: 2,
      explain: 'Golpear a alguien que ya está inmovilizado y sin capacidad de resistencia es tortura o trato cruel, absolutamente prohibido. Cuando la persona ya está controlada, cesa cualquier justificación para continuar usando fuerza.'
    },
    {
      text: 'En el formulario FUF-001 de reporte de uso de fuerza, el funcionario DEBE incluir:',
      opts: [
        'Solo el nombre del PPL y la fecha',
        'Cronología del incidente, nivel de fuerza, justificación, testigos y estado del PPL',
        'Solo el resultado del incidente (si hubo o no lesiones)',
        'La opinión personal del funcionario sobre el comportamiento del PPL'
      ],
      correct: 1,
      explain: 'El formulario de reporte debe ser completo: cronología detallada minuto a minuto, nivel exacto de fuerza usado, justificación objetiva, nombres de testigos y valoración del estado del PPL post-incidente. La omisión de información puede constituir falta disciplinaria.'
    },
    {
      text: '¿Qué debe hacer el funcionario si recibe una orden verbal de su superior para golpear a un PPL como escarmiento?',
      opts: [
        'Cumplir la orden por respeto a la jerarquía institucional',
        'Cumplir parcialmente, solo si no deja marcas visibles',
        'Negarse a cumplir la orden ilegal y reportar la situación al ministerio público',
        'Consultar primero con compañeros antes de decidir'
      ],
      correct: 2,
      explain: 'Ninguna orden jerárquica puede justificar actos de tortura o tratos crueles. El funcionario tiene el deber legal y ético de negarse a cumplir órdenes manifiestamente ilegales. La obediencia debida no exime de responsabilidad en estos casos (Art. 91 C.P.).'
    }
  ],
  3: [
    {
      text: '¿En qué plazo debe responderse una tutela presentada por un PPL o su familia?',
      opts: ['30 días calendario','15 días hábiles','10 días calendario','5 días hábiles'],
      correct: 2,
      explain: 'La acción de tutela debe resolverse en máximo 10 días calendario (Art. 86 C.P.). Este plazo es improrrogable y su incumplimiento puede generar sanciones disciplinarias y penales para los funcionarios responsables.'
    },
    {
      text: '¿Cuál es la primera acción al recibir a una persona privada de libertad en el centro?',
      opts: [
        'Asignarle celda inmediatamente',
        'Verificar la orden judicial o boleta de detención vigente',
        'Realizar requisa corporal completa',
        'Tomarle fotografía y datos biométricos'
      ],
      correct: 1,
      explain: 'El primer paso obligatorio es verificar que existe una orden judicial válida (captura, detención preventiva o condena). Privar de libertad a alguien sin esta verificación puede constituir privación ilegal de la libertad, delito establecido en el Código Penal.'
    },
    {
      text: 'El ICBF coordina con el INPEC principalmente para:',
      opts: [
        'Supervisar el uso de la fuerza',
        'Atender a los hijos menores de PPL y situaciones de familia',
        'Tramitar las peticiones de los reclusos',
        'Realizar auditorías de infraestructura'
      ],
      correct: 1,
      explain: 'El Instituto Colombiano de Bienestar Familiar coordina con el INPEC para garantizar los derechos de los menores hijos de personas privadas de libertad, situaciones de riesgo familiar y protección de mujeres embarazadas o lactantes recluidas.'
    },
    {
      text: '¿Qué funcionario externo puede realizar visitas de inspección al centro penitenciario sin previo aviso?',
      opts: [
        'Veedores de organizaciones privadas',
        'Periodistas con credenciales',
        'El Defensor del Pueblo y sus delegados',
        'Solo el Ministro de Justicia'
      ],
      correct: 2,
      explain: 'La Defensoría del Pueblo tiene mandato constitucional para realizar visitas de inspección a centros penitenciarios, incluso sin anuncio previo. Los funcionarios tienen obligación de facilitar el acceso y proporcionar información veraz.'
    },
    {
      text: 'Según el Código Disciplinario Único, recibir dádivas o beneficios de PPL o sus familias constituye:',
      opts: [
        'Una falta leve si el monto es pequeño',
        'Una falta gravísima que puede acarrear destitución e inhabilidad',
        'Un error no sancionable si no se acostumbra',
        'Algo solo sancionable si lo descubre un superior'
      ],
      correct: 1,
      explain: 'Recibir dádivas, beneficios o ventajas de PPL, sus familias o abogados es falta gravísima que puede acarrear destitución, inhabilidad para ejercer cargos públicos y en algunos casos responsabilidad penal por cohecho. Ningún monto es permitido.'
    },
    {
      text: 'Un PPL le entrega una nota escrita de queja sobre malos tratos. ¿Qué debe hacer?',
      opts: [
        'Botar la nota para evitar problemas',
        'Guardarla y entregarla al PPL destino si puede',
        'Recibirla, asignar número de radicado, escalarla al director y notificar el plazo de respuesta al PPL',
        'Leerla y decidir si vale la pena tramitarla'
      ],
      correct: 2,
      explain: 'Toda PQRS debe ser recibida formalmente, radicada con número único, escalada al nivel competente y respondida dentro del plazo legal (15 días hábiles para quejas). Suprimir, retener o destruir una PQRS es falta grave.'
    },
    {
      text: '¿Cuándo debe realizarse la valoración médica obligatoria a un PPL recién ingresado?',
      opts: ['En la primera semana','Dentro de las primeras 24 horas','Solo si el PPL lo solicita','Al mes de ingreso'],
      correct: 1,
      explain: 'Las Reglas Mandela (Regla 30) y el protocolo de ingreso INPEC establecen valoración médica dentro de las primeras 24 horas. Esto es esencial para documentar el estado de salud previo al ingreso, protegiendo tanto al PPL como al establecimiento.'
    },
    {
      text: '¿Qué es el habeas corpus y cuándo debe resolverse?',
      opts: [
        'Un recurso para apelar sanciones disciplinarias, en 5 días',
        'Una tutela especial para presos, en 10 días',
        'Una acción para recuperar libertad ante detención ilegal o prolongada, en 36 horas',
        'Un mecanismo para solicitar traslado de centro, en 30 días'
      ],
      correct: 2,
      explain: 'El habeas corpus (Art. 30 C.P., Ley 1095/2006) protege la libertad personal ante capturas ilegales o detenciones prolongadas sin causa. Debe resolverse en máximo 36 horas, es el plazo más corto del sistema jurídico colombiano.'
    },
    {
      text: 'La entrega de la "Cartilla de Derechos y Deberes" al PPL en el momento del ingreso es:',
      opts: [
        'Optativa, solo si el PPL la pide',
        'Obligatoria como parte del proceso de ingreso',
        'Solo para PPL con condena, no para sindicados',
        'Responsabilidad del abogado defensor, no del INPEC'
      ],
      correct: 1,
      explain: 'La entrega de información sobre derechos y deberes al ingreso es obligación del INPEC según la Ley 1709/2014. Garantiza que el PPL conozca sus derechos desde el primer momento, permitiéndole ejercerlos efectivamente.'
    },
    {
      text: 'Ante una emergencia (motín) en el patio, el funcionario debe:',
      opts: [
        'Actuar individualmente y resolver la situación lo más rápido posible',
        'Activar el protocolo de emergencias, notificar al superior, no ingresar sin equipo de apoyo y registrar todo',
        'Esperar que la situación se calme sola',
        'Usar inmediatamente el nivel máximo de fuerza disponible'
      ],
      correct: 1,
      explain: 'Ante una emergencia de orden público, el funcionario debe activar el protocolo institucional, notificar la cadena de mando, esperar el equipo de respuesta adecuado y documentar. La actuación individual sin respaldo y sin protocolo aumenta el riesgo de víctimas.'
    }
  ]
};

/* ─── DRAG & DROP (Módulo 1) ─────────────────────── */
let selectedItem = null; // Soporte táctil en móviles

function initDnD() {
  document.querySelectorAll('.dnd-item').forEach(item => {
    // Ratón
    item.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', item.dataset.id);
      item.style.opacity = '.5';
    });
    item.addEventListener('dragend', () => { item.style.opacity = '1'; });

    // Táctil
    item.addEventListener('click', () => {
      if (window.innerWidth > 1024) return;
      document.querySelectorAll('.dnd-item').forEach(i => i.style.outline = 'none');
      if (selectedItem === item) {
        selectedItem = null;
      } else {
        selectedItem = item;
        item.style.outline = '2px solid var(--c-gold)';
        announceToSR("Elemento seleccionado. Toca una zona de destino.");
      }
    });
  });

  document.querySelectorAll('.dnd-drop-zone').forEach(zone => {
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('over'));
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.classList.remove('over');
      const id = e.dataTransfer.getData('text/plain');
      const item = document.querySelector(`.dnd-item[data-id="${id}"]`);
      if (item) moveItemToZone(item, zone);
    });

    zone.addEventListener('click', () => {
      if (selectedItem) {
        moveItemToZone(selectedItem, zone);
        selectedItem.style.outline = 'none';
        selectedItem = null;
      }
    });
  });
}

function moveItemToZone(item, zone) {
  zone.appendChild(item);
  const ph = zone.querySelector('p');
  if (ph) ph.remove();
}

function checkDnD(moduleNum) {
  let correct = 0, total = 0;
  document.querySelectorAll('.dnd-item').forEach(item => {
    total++;
    const zone = item.closest('.dnd-drop-zone');
    if (zone && zone.dataset.zone === item.dataset.correct) {
      correct++;
      item.style.borderColor = 'var(--c-teal)';
      item.style.background = 'rgba(14,159,122,.1)';
    } else if (zone) {
      item.style.borderColor = 'var(--c-red)';
      item.style.background = 'rgba(214,48,49,.1)';
    }
  });
  const pct = Math.round(correct / total * 100);
  const fb = document.getElementById('dnd-feedback-1');
  if (fb) {
    fb.style.display = 'block';
    fb.innerHTML = `<div class="feedback-box ${pct>=50?'ok':'err'}">
      <div class="feedback-icon">${pct>=50?'✅':'⚠️'}</div>
      <div class="feedback-text">
        <strong>${correct} de ${total} situaciones clasificadas correctamente (${pct}%).</strong><br>
        ${pct>=50
          ? 'Buen trabajo. Recuerda: una restricción legítima requiere siempre base legal, necesidad y proporcionalidad.'
          : 'Revisa el contenido de la unidad 1.2 sobre restricciones vs violaciones y vuelve a intentarlo.'}
      </div>
    </div>`;
    announceToSR(`Resultado: ${correct} de ${total} correctas`);
  }
}

function resetDnD(moduleNum) {
  const sourceList = document.getElementById('dnd-items');
  document.querySelectorAll('.dnd-item').forEach(item => {
    item.style = '';
    sourceList.appendChild(item);
  });
  const fb = document.getElementById('dnd-feedback-1');
  if (fb) fb.style.display = 'none';

  ['zone-restriction','zone-violation'].forEach(id => {
    const z = document.getElementById(id);
    if (z && !z.querySelector('p')) {
      const p = document.createElement('p');
      p.style.cssText = 'font-size:.8rem;color:var(--c-muted);text-align:center;margin:auto';
      p.textContent = id === 'zone-restriction' ? 'Arrastra aquí las restricciones legítimas' : 'Arrastra aquí las violaciones';
      z.appendChild(p);
    }
  });
}

/* ─── ÁRBOL DE DECISIONES (Módulo 2) ────────────────── */
function answerTree(step, choice) {
  const isCorrect = (step === 1 && choice === 'b') || (step === 2 && choice === 'b');
  const btns = document.querySelectorAll(`#tree-step-${step} .tree-opt`);
  btns.forEach((btn, i) => {
    btn.disabled = true;
    const letter = String.fromCharCode(97+i);
    if (letter === choice) btn.classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect && letter === 'b') btn.classList.add('correct');
  });

  const fbId = `tree-fb-${step}`;
  const fbEl = document.getElementById(fbId);
  if (fbEl) {
    fbEl.innerHTML = `<div class="feedback-box ${isCorrect?'ok':'err'}" style="margin-top:1rem">
      <div class="feedback-icon">${isCorrect?'✅':'❌'}</div>
      <div class="feedback-text">
        ${isCorrect
          ? (step===1 ? '<strong>¡Correcto!</strong> Pedir apoyo y continuar la comunicación verbal es la respuesta proporcional ante resistencia verbal sin agresión física. Escalar prematuramente sería desproporcional.'
                      : '<strong>¡Correcto!</strong> Cuando existe amenaza real de lesión grave, el control físico progresivo (nivel 3) y si es necesario armas menos letales (nivel 4) es la respuesta adecuada. Siempre documentar y brindar atención médica.')
          : (step===1 ? '<strong>Incorrecto.</strong> Usar el tonfa (nivel 4) ante resistencia verbal sin agresión física viola el principio de proporcionalidad. Siempre se debe escalar gradualmente, comenzando por comunicación y presencia.'
                      : '<strong>Incorrecto.</strong> El arma de fuego solo está autorizada ante amenaza inminente de muerte. Aunque hay un arma improvisada (palo), la respuesta correcta es control físico progresivo con equipo de apoyo.')}
      </div>
    </div>`;
    announceToSR(isCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta. Se muestra la respuesta correcta.');
  }

  setTimeout(() => {
    if (step === 1) {
      document.getElementById('tree-step-2').style.display = 'block';
      document.getElementById('tree-step-2').scrollIntoView({behavior:'smooth'});
    } else {
      document.getElementById('tree-final').style.display = 'block';
      document.getElementById('tree-final').scrollIntoView({behavior:'smooth'});
    }
  }, isCorrect ? 1500 : 2500);
}

function answerPQRS(choice) {
  const isCorrect = choice === 'b';
  const btns = document.querySelectorAll('#activity-m3 .tree-opt');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    const letter = String.fromCharCode(97+i);
    if (letter === choice) btn.classList.add(isCorrect?'correct':'wrong');
    if (!isCorrect && letter === 'b') btn.classList.add('correct');
  });

  const fb = document.getElementById('pqrs-feedback');
  if (fb) {
    fb.innerHTML = `<div class="feedback-box ${isCorrect?'ok':'err'}" style="margin-top:1rem">
      <div class="feedback-icon">${isCorrect?'✅':'❌'}</div>
      <div class="feedback-text">
        ${isCorrect
          ? '<strong>¡Correcto!</strong> El procedimiento PQRS correcto es: recibir formalmente, radicar, escalar urgentemente (es un asunto de salud), e informar a la solicitante. Los 15 días hábiles aplican como máximo, pero emergencias médicas deben escalarse inmediatamente.'
          : '<strong>Incorrecto.</strong> Todo funcionario tiene la obligación de recibir y tramitar PQRS. Negar la atención o desviarla sin tramitarla formalmente puede constituir falta disciplinaria grave.'}
      </div>
    </div>`;
    announceToSR(isCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta');
  }

  setTimeout(() => {
    const nx = document.getElementById('pqrs-next');
    if (nx) nx.style.display = 'block';
  }, 1500);
}

/* ─── QUIZ ENGINE ────────────────────────────────────── */
function goToQuiz(n) {
  currentModule = n;
  STATE.currentModule = n;
  STATE.lastScreen = 'screen-quiz';
  saveProgress();

  quizData = QUESTIONS[n] || QUESTIONS[1];
  currentQuizQ = 0;
  currentQuizAnswers = [];

  const qSbLabel = document.getElementById('quiz-sb-label');
  const qSbTitle = document.getElementById('quiz-sb-title');
  if (qSbLabel) qSbLabel.textContent = 'EVALUACIÓN';
  if (qSbTitle) qSbTitle.textContent = `Módulo ${n}`;

  const qModLabel = document.getElementById('quiz-module-label');
  if (qModLabel) qModLabel.textContent = `Módulo ${n}`;

  const navEl = document.getElementById('nav-quiz');
  if (navEl && !navEl.innerHTML.trim()) {
    const tpl = document.getElementById('tpl-nav');
    if (tpl) navEl.appendChild(tpl.content.cloneNode(true));
  }

  document.getElementById('quiz-question-area').style.display = 'block';
  document.getElementById('quiz-results').style.display = 'none';
  goTo('screen-quiz');
  renderQuestion();
}

function renderQuestion() {
  if (currentQuizQ >= quizData.length) { showQuizResults(); return; }
  const q = quizData[currentQuizQ];
  const total = quizData.length;
  const pct = (currentQuizQ / total) * 100;

  document.getElementById('quiz-prog-fill').style.width = pct + '%';
  document.getElementById('quiz-prog-fill').closest('[role=progressbar]')?.setAttribute('aria-valuenow', pct);
  document.getElementById('quiz-num').textContent = `Pregunta ${currentQuizQ + 1} de ${total}`;
  document.getElementById('quiz-q-counter').textContent = `Pregunta ${currentQuizQ + 1} de ${total}`;
  document.getElementById('quiz-text').textContent = q.text;
  document.getElementById('quiz-explain').className = 'quiz-explain';
  document.getElementById('quiz-explain').textContent = '';

  const optsEl = document.getElementById('quiz-opts');
  optsEl.innerHTML = q.opts.map((opt, i) => `
    <button class="quiz-opt" role="radio" aria-checked="false"
      data-idx="${i}" onclick="selectOpt(this,${i})"
      aria-label="Opción ${String.fromCharCode(65+i)}: ${opt}">
      <span class="quiz-opt-marker" aria-hidden="true">${String.fromCharCode(65+i)}</span>
      <span>${opt}</span>
    </button>
  `).join('');

  document.getElementById('btn-quiz-confirm').disabled = true;
  document.getElementById('btn-quiz-skip').style.display = 'inline-flex';
  announceToSR(`Pregunta ${currentQuizQ+1} de ${total}`);
}

function selectOpt(el, idx) {
  document.querySelectorAll('.quiz-opt').forEach(b => {
    b.classList.remove('selected');
    b.setAttribute('aria-checked', 'false');
  });
  el.classList.add('selected');
  el.setAttribute('aria-checked', 'true');
  document.getElementById('btn-quiz-confirm').disabled = false;
}

function confirmAnswer() {
  const selected = document.querySelector('.quiz-opt.selected');
  if (!selected) return;
  const idx = parseInt(selected.dataset.idx);
  const q = quizData[currentQuizQ];
  const isCorrect = idx === q.correct;
  currentQuizAnswers.push({ q: currentQuizQ, selected: idx, correct: isCorrect });

  document.querySelectorAll('.quiz-opt').forEach((b,i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add('correct');
    if (i === idx && !isCorrect) b.classList.add('wrong');
  });

  const expEl = document.getElementById('quiz-explain');
  expEl.className = `quiz-explain show ${isCorrect?'ok':'err'}`;
  expEl.innerHTML = `<strong>${isCorrect ? '✅ Correcto.' : '❌ Incorrecto.'}</strong> ${q.explain}`;

  document.getElementById('btn-quiz-confirm').disabled = true;
  document.getElementById('btn-quiz-skip').textContent = 'Siguiente →';
  document.getElementById('btn-quiz-skip').onclick = nextQuestion;
  announceToSR(isCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta. ' + q.explain);
}

function skipQuestion() {
  currentQuizAnswers.push({ q: currentQuizQ, selected: -1, correct: false });
  nextQuestion();
}

function nextQuestion() {
  currentQuizQ++;
  document.getElementById('btn-quiz-skip').textContent = 'Omitir';
  document.getElementById('btn-quiz-skip').onclick = skipQuestion;
  renderQuestion();
}

function showQuizResults() {
  const correct = currentQuizAnswers.filter(a => a.correct).length;
  const total = quizData.length;
  const pct = Math.round(correct / total * 100);
  const passed = pct >= 70;
  finishSCORM(pct, passed);

  STATE.modules[currentModule].done = passed;
  STATE.modules[currentModule].score = pct;
  STATE.allScores.push(pct);

  if (passed) {
    updateModuleProgress(currentModule, 100);
    if (currentModule === 1) unlockModule(2);
    if (currentModule === 2) unlockModule(3);
    if (currentModule === 3) {
      const cSt = document.getElementById('cert-status');
      if (cSt) cSt.textContent = '¡Disponible!';
    }
  }

  const done = Object.values(STATE.modules).filter(m => m.done).length;
  const statC = document.getElementById('stat-completed');
  if (statC) statC.textContent = done;
  const avgScore = STATE.allScores.length ? Math.round(STATE.allScores.reduce((a,b)=>a+b,0)/STATE.allScores.length) : 0;
  const statS = document.getElementById('stat-score');
  if (statS) statS.textContent = avgScore + '%';
  updateGlobalProgress();

  document.getElementById('quiz-question-area').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'block';

  document.getElementById('result-score').textContent = pct + '%';
  document.getElementById('result-score').className = 'result-score ' + (passed?'pass':'fail');
  document.getElementById('result-badge').textContent = passed ? '🏆' : '🔍';
  document.getElementById('result-badge').className = 'result-badge ' + (passed ? 'pass' : 'fail');
  document.getElementById('result-label').textContent = 'Puntaje obtenido · Módulo ' + currentModule;
  document.getElementById('result-title').textContent = passed ? '¡Módulo aprobado!' : 'Necesitas repasar';
  document.getElementById('result-msg').textContent = passed
    ? `Felicitaciones. Has demostrado dominio de los contenidos del Módulo ${currentModule}.`
    : `Has obtenido un ${pct}%. Se requiere al menos un 70% para aprobar. Revisa los puntos clave de este módulo y vuelve a intentarlo para continuar con tu formación.`;

  document.getElementById('res-correct').textContent = correct;
  document.getElementById('res-wrong').textContent = total - correct;
  document.getElementById('res-pct').textContent = pct + '%';

  if (passed) hablarAlejandra('¡Excelente puntaje! Has demostrado un gran compromiso con los Derechos Humanos.', 'success');
  else hablarAlejandra('No te preocupes, el aprendizaje es un proceso. Revisa el contenido y vuelve a intentarlo, ¡tú puedes!', 'error');

  const btnNext = document.getElementById('btn-next-module');
  if (passed && currentModule === 3) {
    btnNext.textContent = '🏆 Ver certificado';
    btnNext.onclick = showCertificate;
  } else if (passed) {
    btnNext.textContent = 'Módulo ' + (currentModule+1) + ' →';
  } else {
    btnNext.style.display = 'none';
  }
  announceToSR(`Resultado: ${pct}%. ${passed?'Aprobado':'No aprobado'}.`);
}

function retryQuiz() {
  currentQuizQ = 0;
  currentQuizAnswers = [];
  document.getElementById('quiz-question-area').style.display = 'block';
  document.getElementById('quiz-results').style.display = 'none';
  document.getElementById('btn-quiz-skip').style.display = 'inline-flex';
  renderQuestion();
}

function goNextModule() {
  if (currentModule < 3) startModule(currentModule + 1);
}
