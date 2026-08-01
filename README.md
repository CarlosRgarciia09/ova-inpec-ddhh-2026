# OVA INPEC · Derechos Humanos y Uso de la Fuerza 2026

Objeto Virtual de Aprendizaje (OVA) desarrollado para la **Escuela Penitenciaria Nacional del INPEC**, orientado a la capacitación del personal en **Derechos Humanos y Uso Adecuado de la Fuerza**.

---

## Descripción

Este OVA es un módulo educativo interactivo con estándar **SCORM 1.2**, compatible con plataformas LMS como **Moodle**. Incluye:

- 🎓 **3 módulos** de aprendizaje con contenido teórico y práctico
- 🎯 **Actividades interactivas** (Drag & Drop, árbol de decisiones, simulación PQRS)
- 📝 **26 preguntas de evaluación** distribuidas en 3 quizzes
- 🏆 **Certificado PDF** descargable con jsPDF
- ♿ **Panel de accesibilidad** completo (tamaño de fuente, alto contraste, reducir movimiento)
- 🔊 **Síntesis de voz (TTS)** con personaje guía "Alejandra"
- 💾 **Persistencia de progreso** vía localStorage + SCORM bookmark

---

## Estructura del proyecto

```
ova/
├── ova_inpec.html          # Archivo principal (entrada SCORM)
├── imsmanifest.xml         # Manifiesto SCORM 1.2
├── css/
│   └── styles.css          # Estilos completos
├── js/
│   ├── scorm.js            # Wrapper SCORM 1.2
│   ├── activities.js       # Actividades y banco de preguntas
│   └── app.js              # Lógica principal y navegación
├── img/                    # Imágenes del OVA
└── lib/
    └── jspdf.umd.min.js    # Librería para generar certificado PDF
```

---

## Uso en Moodle

1. Descarga el archivo `OVA_INPEC_DDHH_2026.zip`
2. En Moodle: **Añadir actividad → SCORM**
3. Sube el ZIP como paquete SCORM
4. Configurar: versión **SCORM 1.2**, puntuación mínima de aprobación: **70%**

## Uso standalone (sin LMS)

Abre `ova_inpec.html` directamente en cualquier navegador moderno. El progreso se guarda en `localStorage`.

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 / CSS3 / JavaScript ES6+ | Desarrollo |
| SCORM 1.2 | Integración LMS |
| jsPDF | Generación de certificado PDF |
| Web Speech API | Síntesis de voz TTS |
| localStorage | Persistencia de progreso offline |

---

## Módulos de contenido

| Módulo | Tema | Horas |
|---|---|---|
| 1 | Derechos Humanos en el Contexto Penitenciario | 12h |
| 2 | Uso Adecuado de la Fuerza | 16h |
| 3 | Procedimientos Institucionales y PQRS | 12h |

---

## Marco normativo

- Constitución Política de Colombia 1991
- Ley 65 de 1993 (Código Penitenciario y Carcelario)
- Ley 1709 de 2014 (Reforma penitenciaria)
- Reglas Mandela ONU (2015)
- PIDCP – Ley 74 de 1968

---

## Licencia

© 2026 **Instituto Nacional Penitenciario y Carcelario (INPEC)** · Escuela Penitenciaria Nacional  
Uso exclusivo institucional. Todos los derechos reservados.
