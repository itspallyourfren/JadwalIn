// src/data/locales/warta_es_mx.ts — Notas de Actualización (Español México)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ES_MX: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Novedades",
    "mastheadBadge": "Notas Oficiales de Desarrollo",
    "mastheadLine": "Jadwal-In! Notas Claras · Edición V2.5 · Ajuste de Balance, 8 Eventos Nuevos y Contadores",
    "title": "Notas de Versión",
    "activeVersionPill": "VERSIÓN 2.5 ACTIVA",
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
      "label": "Update V2.5",
      "sub": "Balance y 8 Eventos",
      "footerTip": "¡Los multiplicadores siguen sin límite! Mira los nuevos chips de cartas bloqueadas arriba y prueba los 8 eventos nuevos."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Cartas V2.5",
      "sub": "17 Ajustes de Cartas",
      "footerTip": "Filtra por Buff, Ajuste o Rework o usa el buscador para ver el antes, después y razón de cada carta."
    },
    {
      "id": "app",
      "pageLabel": "P. 03",
      "label": "App Jadwal-In",
      "sub": "app.jadwalin.xyz",
      "footerTip": "Entra a app.jadwalin.xyz para usar el gestor real de horario y tareas gratis y sin anuncios."
    }
  ],
  "latest": {
    "badge": "VERSIÓN ACTUAL · V2.5",
    "subtitle": "Reajuste Integral de Balance, 8 Eventos de Campus y Contadores de Cartas",
    "headline": "Gran Parche V2.5: 17 Cartas Ajustadas, 10 Reacciones Parejas y 8 Eventos Nuevos",
    "summary": "La versión 2.5 equilibra todo el juego sin limitar la emoción de apilar multiplicadores: 17 cartas reajustadas, chips de cuenta regresiva para cartas bloqueadas, 10 reacciones de Pia niveladas en 10,000 partidas simuladas, bandas de nota más suaves con bono >100 y 8 eventos nuevos de campus.",
    "pillarHeader": "PILARES DEL PARCHE V2.5",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Cartas",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "17 Cartas Ajustadas y Multiplicadores Libres",
        "desc": "Rule of 85, Ivy Lee, Prime Time, Seinfeld, Feynman, Leitner y Side Hustle niveladas sin poner tope a tus combos."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Barra Superior",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Chips de Espera de Cartas",
        "desc": "Cada carta bloqueada (por Capítulo, ciclo, eco diferido o uso único) muestra su chip con días restantes y desaparece al volver."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Personajes",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Mejoras de Personajes y 10 Reacciones Niveladas",
        "desc": "Bonos para Celyn, Zona de 3 turnos para Sheva, salidas x2 para Raden y las 10 reacciones químicas de Pia igualadas en nivel A."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Eventos",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "8 Eventos Nuevos, Condiciones y Descansos",
        "desc": "Prórroga de plazo (+4 fases), quiz condicional (>=50%), cambio de asesor 50/50 y reajuste de La Zona, Tarde Serena y Carga Mental."
      }
    ],
    "changesHeader": "LISTA DETALLADA DE CAMBIOS V2.5:",
    "filterAllLabel": "Todos",
    "changes": [
      {
        "title": "Contadores de Cartas Bloqueadas Arriba",
        "categoryKey": "UX",
        "categoryLabel": "Interfaz",
        "desc": "Un chip por cada carta en espera con los días restantes (o X permanente), separado de las condiciones."
      },
      {
        "title": "Multiplicadores Sin Límite y 17 Cartas Ajustadas",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cartas",
        "desc": "Rule of 85, Ivy Lee, Prime Time, All-Nighter, Ulysses Pact, SQ3R, Feynman, Seinfeld, Leitner y Side Hustle actualizadas manteniendo combos ilimitados."
      },
      {
        "title": "Corrección de Retorno Diferido en Spaced Echo",
        "categoryKey": "FIX",
        "categoryLabel": "Corrección",
        "desc": "Garantiza que las cartas diferidas regresen tras 2 días completos incluso si se salta la Mañana."
      },
      {
        "title": "Mejoras para Celyn, Sheva, Raden y Regulares",
        "categoryKey": "FEATURE",
        "categoryLabel": "Personajes",
        "desc": "Celyn suma +10% Entendimiento en cartas >=10P y +0.05 GPA en Tesis; Sheva retiene La Zona 3 turnos; Raden duplica salidas; ajustes en Fabian, Nirmala y Divan."
      },
      {
        "title": "10 Reacciones Químicas de Pia Niveladas",
        "categoryKey": "FEATURE",
        "categoryLabel": "Laboratorio",
        "desc": "Probado en 10,000 corridas: Le Chatelier recuperable, Hydroxide solo en Mañana, Fractional bloqueando Noche y ajustes en Fischer/Alkaline/Grignard/Ziegler."
      },
      {
        "title": "Bandas de Calificación Suaves y Bono >100",
        "categoryKey": "UX",
        "categoryLabel": "Notas",
        "desc": "División de bandas 26-90 en 6 rangos progresivos más +50 pts de Puntaje Final por cada 10 sobre 100."
      },
      {
        "title": "Reajuste de La Zona, Tarde Serena y Carga Mental",
        "categoryKey": "FEATURE",
        "categoryLabel": "Condiciones",
        "desc": "La Zona pide Ánimo >= 7 y Estrés <= 4 (+5 Avance); Tarde Serena tiene pausa de 1 día (-3 Estrés, +4 Noche); Carga Mental > 6 resta -10%/pto (tope -40%, Nindya inmune)."
      },
      {
        "title": "Reajuste de Resultados de Descanso",
        "categoryKey": "UX",
        "categoryLabel": "Descanso",
        "desc": "Siesta Tarde (+3 Energía), Sueño Profundo Noche (+1 Ánimo), Doomscrolling (40% +1 Ánimo, Media) y Mal del Puerco (-10% Avance, Media)."
      },
      {
        "title": "8 Eventos de Campus Nuevos Interactivos",
        "categoryKey": "FEATURE",
        "categoryLabel": "Eventos",
        "desc": "Incluye Beca Registrada (-1 Estrés diario), Respetado (+1 Entendimiento/carta), Quiz Sorpresa (>=50%), Prórroga (+4 fases), Webinar y Volado de Asesor 50/50."
      },
      {
        "title": "Corrección de Opción B en 3 Eventos Clásicos",
        "categoryKey": "FIX",
        "categoryLabel": "Eventos",
        "desc": "Se equilibraron las opciones B de Biblioteca, Emergencia Médica y Prácticas Profesionales."
      }
    ]
  },
  "cards": {
    "filterPrefix": "Filtrar:",
    "filterLabels": {
      "ALL": "Todos",
      "NEW": "Nuevas",
      "BUFF": "Mejoras",
      "ADJUST": "Ajustes",
      "REWORK": "Rediseño"
    },
    "typeBadges": {
      "NEW": "NUEVA",
      "BUFF": "MEJORA",
      "ADJUST": "AJUSTE",
      "REWORK": "REDISEÑO"
    },
    "searchPlaceholder": "Buscar carta (ej. Rule of 85, Ivy Lee)...",
    "emptyTemplate": "Sin notas de cartas para \"{query}\".",
    "paramPrefix": "Área:",
    "notes": [
      {
        "name": "Ivy Lee Method",
        "type": "REWORK",
        "param": "Costo, Descuento y Objetivo",
        "before": "0 E · +2 Ánimo · -2 Estrés · -50% E mañana · +10P todo",
        "after": "-2 E · +1 Ánimo · -1 Estrés · -1 E mañana · +6P a tarea elegida",
        "reason": "Evita ciclos infinitos gratis y enfoca el bono matutino en tu tarea clave."
      },
      {
        "name": "Biological Prime Time",
        "type": "REWORK",
        "param": "Límite por Capítulo y 4 Fases",
        "before": "0 Energía ilimitado todo el semestre",
        "after": "1 vez/Capítulo · Rareza Muy Baja · Escalado equilibrado",
        "reason": "Conserva su versatilidad circadiana evitando abusos diarios de costo cero."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "ADJUST",
        "param": "Avance Común y de Tesis",
        "before": "Común +100 · Tesis (<85%) +40",
        "after": "Común +70 · Tesis (<85%) +30 (1 vez/semestre)",
        "reason": "Mantiene su poder de emergencia sin resolver proyectos enormes de un golpe."
      },
      {
        "name": "Ulysses Pact",
        "type": "ADJUST",
        "param": "Multiplicador Nocturno",
        "before": "Todo el Avance Nocturno x2.5",
        "after": "Todo el Avance Nocturno x2.0 (acumulación sin límite)",
        "reason": "Conserva combos sin tope mientras nivela el multiplicador base nocturno."
      },
      {
        "name": "Rule of 85",
        "type": "ADJUST",
        "param": "Nuevo Nombre y Estadísticas",
        "before": "Antes The 85% Rule · +25 Avance · +3 Estrés",
        "after": "Ahora Rule of 85 · +22 Avance · +4 Estrés · 1x/Capítulo",
        "reason": "Aclara su nombre frente a la regla de entrega al 85% y ajusta su pico."
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "Rareza y Avance",
        "before": "Media · +18 Avance base",
        "after": "Baja · +15 Avance base (+8 Entendimiento intacto)",
        "reason": "Ajusta aparición y fuerza en sesiones nocturnas."
      },
      {
        "name": "Study Group",
        "type": "ADJUST",
        "param": "Ganancias y Riesgo de Plática",
        "before": "+7 Entend. · +12 Avance · 20%/35% plática",
        "after": "+6 Entend. · +10 Avance · 25%/40% plática",
        "reason": "Equilibra el estudio compartido frente a técnicas individuales."
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "ADJUST",
        "param": "Costo de Pilas y Estrés",
        "before": "-4 Pilas · 0 Estrés · Entendimiento x2",
        "after": "-5 Pilas · +1 Estrés · Entendimiento x2",
        "reason": "Ajusta el precio por duplicar todo el Entendimiento."
      },
      {
        "name": "Seinfeld Strategy",
        "type": "BUFF",
        "param": "Costo, Ánimo y Racha",
        "before": "-3 Pilas · -2 Ánimo · +2 Estrés",
        "after": "-2 Pilas · 0 Ánimo · +1 Estrés · +2 Avance desde racha 2",
        "reason": "Quita el golpe al Ánimo para facilitar rachas diarias constantes."
      },
      {
        "name": "Metode Feynman",
        "type": "BUFF",
        "param": "Menor Costo y Bono Sereno",
        "before": "-6 Pilas",
        "after": "-5 Pilas · +2 Entendimiento extra si Estrés <= 3",
        "reason": "Más accesible y premia mantener la calma."
      },
      {
        "name": "Zeigarnik Effect",
        "type": "BUFF",
        "param": "Avance Inicial y Estrés",
        "before": "+10 Avance · +4 Estrés",
        "after": "+12 Avance · +3 Estrés",
        "reason": "Mejora el arranque en materias con dominio bajo."
      },
      {
        "name": "Task Chunking",
        "type": "BUFF",
        "param": "Costo de Ánimo",
        "before": "-2 Ánimo al dividir tarea",
        "after": "-1 Ánimo al dividir tarea",
        "reason": "Reduce la fricción emocional al partir entregas grandes."
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "Escala Cajas 1-3",
        "before": "+8/+13/+18 Entendimiento",
        "after": "+11/+16/+21 Entendimiento",
        "reason": "Recompensa mejor la repetición espaciada en todas las cajas."
      },
      {
        "name": "Blurting",
        "type": "BUFF",
        "param": "Impacto de Estrés",
        "before": "+4 Estrés",
        "after": "+3 Estrés",
        "reason": "Suaviza la carga mental al repasar activamente."
      },
      {
        "name": "Premortem",
        "type": "BUFF",
        "param": "Costo de Ánimo",
        "before": "-4 Ánimo",
        "after": "-3 Ánimo",
        "reason": "Hace más viable esta jugada de Estrés alto."
      },
      {
        "name": "Side Hustle",
        "type": "REWORK",
        "param": "Azar y Límite por Capítulo",
        "before": "Solo resultados buenos + rara nota A- gratis",
        "after": "Añade leve -1 Ánimo · Quita A- gratis · 1x/Capítulo",
        "reason": "Elimina atajos raros de calificación y alinea su límite al Capítulo."
      },
      {
        "name": "Spaced Echo",
        "type": "ADJUST",
        "param": "Retorno Diferido Confiable",
        "before": "Podía fallar si se saltaba la Mañana",
        "after": "Regresa exactamente tras 2 días incluso saltando Mañana",
        "reason": "Corrige saltos matutinos y se muestra en el contador superior."
      },
      {
        "name": "The 10-Minute Rule, Eat That Frog!, Interleaving, Leitner, Prime Time, Adapt, Revival y The Devil Himself",
        "type": "ADJUST",
        "param": "Texto en Carta Física (1 Oración)",
        "before": "8 cartas base tenían descripciones de 2 oraciones",
        "after": "Pulidas a una sola oración clara sin fórmulas",
        "reason": "Mantiene las cartas fáciles de leer al vuelo mientras los detalles quedan en el inspector."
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
