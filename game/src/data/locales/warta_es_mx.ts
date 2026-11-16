// src/data/locales/warta_es_mx.ts — Notas de Actualización del Desarrollador (Español MX)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ES_MX: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Novedades",
    "mastheadBadge": "Notas Oficiales del Desarrollador",
    "mastheadLine": "Jadwal-In! Registro Transparente · Edición V2.4 · Sistema de Tareas V2, Opcionales y Fase de Cierre",
    "title": "Notas de Actualización",
    "activeVersionPill": "VERSIÓN 2.4 ACTIVA",
    "prevPageTitle": "Página Anterior",
    "nextPageTitle": "Página Siguiente",
    "closeTitle": "Cerrar Notas",
    "footerBadge": "NOTA DEV",
    "closeButton": "Cerrar Notas"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "P. 01",
      "label": "Update V2.4",
      "sub": "Tareas V2 y Cierre",
      "footerTip": "Completa todas las tareas obligatorias para Terminar Antes (+850 pts/fase) o Seguir en la Fase de Cierre."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Ajustes y Cartas",
      "sub": "2 Nuevas y 2 Rework",
      "footerTip": "Usa los filtros Nueva, Mejora, Ajuste o Rediseño y el buscador para ver cada cambio y su razón."
    },
    {
      "id": "app",
      "pageLabel": "P. 03",
      "label": "App Jadwal-In",
      "sub": "app.jadwalin.xyz",
      "footerTip": "Visita app.jadwalin.xyz para organizar tus tareas y horarios reales — gratis y sin anuncios."
    }
  ],
  "latest": {
    "badge": "ÚLTIMA VERSIÓN · V2.4",
    "subtitle": "Sistema de Tareas y Materias V2, Tareas Opcionales y Fase de Cierre",
    "headline": "¡Gran Renovación V2.4: Materias Activas/Pasivas, Opcionales y Fase de Cierre!",
    "summary": "La versión 2.4 alinea las tareas con el horario real de cada personaje: materias sin clase derivan calificación promedio, las tareas obligatorias usan ventanas con hitos garantizados, llegan 3 rutas de Tareas Opcionales y terminar antes desbloquea +850 pts/fase o la Fase de Cierre con 2 cartas nuevas!",
    "pillarHeader": "PILARES PRINCIPALES V2.4",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Tareas V2",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Materias Activas/Pasivas e Hitos Garantizados",
        "desc": "Las tareas obligatorias salen solo en materias con clase activa, con hitos clave garantizados sobre el tope suave."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Opcionales",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "3 Rutas Universales de Tareas Opcionales",
        "desc": "Elige Organización (+2 Ánimo, -2 Estrés), Investigación (+20 Entendimiento y +15 Avance a obligatorias) o Competencias (+0.03 a +0.15 promedio)."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Fase Cierre",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Cierre Anticipado (+850/fase) o Continuar",
        "desc": "Al terminar tus obligatorias: reclama 850 pts y +2 Entendimiento por fase restante, o continúa con cartas a mitad de costo."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "UI y Registro",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Homecoming Break, Me Time y Materias Plegables",
        "desc": "Dos cartas de calidad de vida entran al mazo al continuar, las Materias se pliegan en cajón y cada elección queda guardada en Historial."
      }
    ],
    "changesHeader": "DETALLES Y REBALANCE V2.4:",
    "filterAllLabel": "Todas",
    "changes": [
      {
        "title": "Psicología MBTI, Espejo de Estilo y Micro-Afinidades",
        "categoryKey": "FEATURE",
        "categoryLabel": "MBTI",
        "desc": "La orientación ahora detalla la energía y trampa de postergación MBTI, el reporte final compara tu estilo real contra el personaje, y se activan micro-bonos E/I al descansar y J/P al entregar."
      },
      {
        "title": "Sincronización de Clases y Promedio Pasivo",
        "categoryKey": "FEATURE",
        "categoryLabel": "Tareas V2",
        "desc": "Las materias sin sesión activa no generan tareas obligatorias y heredan automáticamente el promedio de tus materias activas."
      },
      {
        "title": "Aparición por Ventanas con Hitos Garantizados",
        "categoryKey": "FEATURE",
        "categoryLabel": "Tareas V2",
        "desc": "Las tareas iniciales, medias y Tesis siguen ventanas claras con tope suave de 4 activas, congelación aleatoria en Día 14 y rescates garantizados."
      },
      {
        "title": "Tareas Opcionales de Organización e Investigación",
        "categoryKey": "FEATURE",
        "categoryLabel": "Opcionales",
        "desc": "Organización da +2 Ánimo y -2 Estrés directos; Investigación reparte +20 Entendimiento y +15 Avance a tus tareas obligatorias (o +10 Entendimiento a tu materia más baja si no quedan)."
      },
      {
        "title": "Competencias de 5 Niveles con Bono de Promedio",
        "categoryKey": "FEATURE",
        "categoryLabel": "Opcionales",
        "desc": "Escala de Universitaria (+0.03) hasta Internacional (+0.15); fallar o abandonar añade +1 Estrés temporal por 8 fases."
      },
      {
        "title": "Elección de Ruta Final: Cierre Anticipado (+850/Fase)",
        "categoryKey": "UX",
        "categoryLabel": "Fase Cierre",
        "desc": "Completar todas las obligatorias te permite cerrar el semestre al instante con 850 puntos y +2 Entendimiento azar por fase restante."
      },
      {
        "title": "Modo Repaso en Fase de Cierre",
        "categoryKey": "UX",
        "categoryLabel": "Fase Cierre",
        "desc": "Al continuar surgen metas de Repaso sin límite de entrega (tope 120), costo de Pilas al 50%, Entendimiento x0.7 y descansos seguros."
      },
      {
        "title": "2 Nuevas Cartas de Calidad de Vida",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cartas Nuevas",
        "desc": "Homecoming Break (salta 2 días sin falta y recupera todo) y Me Time (+4 Pilas, +4 Ánimo, -4 Estrés, +1 Cambio) llegan con arte nuevo al continuar."
      },
      {
        "title": "Cajón de Materias Plegable, Mesa de 3 Espacios y Registro",
        "categoryKey": "FIX",
        "categoryLabel": "UI y Registro",
        "desc": "Las Materias se pliegan con proyección de nota a mitad de partida, la mesa mantiene 3 espacios fijos y cada decisión opcional, de torneo y cierre se guarda en Historial."
      }
    ]
  },
  "cards": {
    "filterPrefix": "Filtrar:",
    "filterLabels": {
      "ALL": "Todas",
      "NEW": "Nueva",
      "BUFF": "Mejoras",
      "ADJUST": "Ajustes",
      "REWORK": "Rework"
    },
    "typeBadges": {
      "NEW": "CARTA NUEVA",
      "BUFF": "MEJORA",
      "ADJUST": "AJUSTE",
      "REWORK": "REWORK"
    },
    "searchPlaceholder": "Buscar carta (ej. Pomodoro, Cramming)...",
    "emptyTemplate": "No se encontraron notas para \"{query}\".",
    "paramPrefix": "Aspecto:",
    "notes": [
      {
        "name": "Homecoming Break",
        "type": "NEW",
        "param": "Salud y Recuperación · Libre · Maestro (Fase de Cierre)",
        "after": "+8⚡ · +5 Ánimo · -6 Estrés · Salta 2 Días",
        "reason": "Carta exclusiva de calidad de vida al seguir en la Fase de Cierre: ve a casa 2 días completos sin falta ni penalización, recarga energía al máximo, limpia cargas temporales y se agota tras usarla."
      },
      {
        "name": "Me Time",
        "type": "NEW",
        "param": "Autorregulación y Psicología · Libre · Maestro (Fase de Cierre)",
        "after": "+4⚡ · +4 Ánimo · -4 Estrés · +1 Cambio",
        "reason": "Carta exclusiva de calidad de vida al seguir en la Fase de Cierre: descansa sin saltar días, quita 1 carga negativa temporal, da +1 cambio de mano y se agota al jugarla."
      },
      {
        "name": "The 85% Rule",
        "type": "REWORK",
        "param": "Estadísticas y Efecto de Cierre",
        "before": "+14 Progreso (-4 Energía) · Cierre instantáneo en tareas ≥ 85%",
        "after": "+25 Progreso (-5 Energía) · Baja a +1 si la tarea ≥ 85% o es Tesis Final · 1x/Capítulo (no se agota)",
        "reason": "Pasó de carta rematadora a impulsor principal antes del 85%, premiando entregar a tiempo en lugar de pulir de más."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "Objetivo, Estadísticas y Pool",
        "before": "+39 Progreso (-6 Alegría, +6 Estrés) · Fijo en Día 16",
        "after": "Normal +100 / Tesis (<85%) +40 (-8 Alegría, +7 Estrés) · Draft General (1 uso)",
        "reason": "Ahora aparece en el draft general como carta de emergencia de un solo uso para cerrar tareas normales o empujar la Tesis al umbral del 85%."
      }
    ]
  },
  "app": {
    "leftBadge": "HERRAMIENTA EN LA VIDA REAL",
    "leftTag": "GRATIS · SIN ANUNCIOS · DATOS LOCALES",
    "leftHeadline": "¡Lleva tus Hábitos Anti-Procrastinación a la Vida Real con Jadwal-In App!",
    "leftSummary": "Además del juego, ofrecemos una aplicación web gratuita y sin anuncios que guarda tus datos localmente en tu dispositivo para organizar tus clases y entregas reales.",
    "features": [
      {
        "title": "01 · HORARIO DE CLASES Y ENTREGAS",
        "badge": "ORDENADO",
        "desc": "Registra horarios de clase, salones y fechas límite en una vista diaria clara."
      },
      {
        "title": "02 · DIVISIÓN ANTI-PÁNICO DE TAREAS",
        "badge": "SIN BLOQUEOS",
        "desc": "Divide tesis o proyectos grandes en pasos pequeños, igual que Task Chunking en el juego."
      },
      {
        "title": "03 · LIGERA, PRIVADA Y ABIERTA A OPINIONES",
        "badge": "PRIVACIDAD LOCAL",
        "desc": "Funciona rápido en celular o computadora sin rastreadores ni anuncios, mejorando con tu retroalimentación."
      }
    ],
    "rightBadge": "APLICACIÓN OFICIAL",
    "rightHeadline": "Jadwal-In Web App",
    "rightSubheadline": "Asistente de Tiempo Estudiantil",
    "rightQuote": "“Organiza tus clases reales y avanza en tus tareas pesadas a tiempo usando los mismos hábitos.”",
    "rightTipLabel": "TRANSPARENCIA Y ACCESO",
    "rightTipText": "100% Gratis · Sin Anuncios · Funciona directo en tu navegador sin instalaciones.",
    "rightCta": "ABRIR JADWAL-IN WEB APP",
    "rightUrlLabel": "app.jadwalin.xyz"
  }
};
