/*
 * Catálogo de obras de Yanina Fonseca.
 *
 * Para cambiar una foto: reemplazá el archivo en assets/img/ (o cambiá "img").
 * categoria: "retratos" | "argentina" | "murales"
 * w/h: ancho y alto de la imagen en px (opcional; si faltan se calculan al cargar).
 * muestra: true → foto provisoria de internet (NO es obra de Yanina). En la página
 *          aparece con la etiqueta "Muestra" hasta que se reemplace por una obra real.
 *          Cuando cargues una obra suya, borrá esa línea o poné muestra: false.
 */
window.OBRAS = [
  // ── Retratos ─────────────────────────────────────────────
  { id: "r0", w: 470, h: 600, categoria: "retratos", titulo: "Estela de Carlotto", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", anio: 2026, img: "assets/img/nudo-carlotto.jpg" },
  { id: "r00", w: 470, h: 600, categoria: "retratos", titulo: "Nora Cortiñas", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", anio: 2026, img: "assets/img/nudo-cortinas.jpg" },
  { id: "r000", w: 540, h: 420, categoria: "retratos", titulo: "Elisa Cayul y Azucena Villaflor", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", anio: 2026, img: "assets/img/nudo-cayul-villaflor.jpg" },
  { id: "r1", muestra: true, w: 978, h: 1400, categoria: "retratos", titulo: "La perla", tecnica: "Retrato", anio: 2024, img: "assets/img/retrato-01.jpg" },
  { id: "r2", muestra: true, w: 1108, h: 1400, categoria: "retratos", titulo: "Autorretrato en azul", tecnica: "Retrato", anio: 2024, img: "assets/img/retrato-02.jpg" },
  { id: "r3", muestra: true, w: 1280, h: 1037, categoria: "retratos", titulo: "Mirada de costado", tecnica: "Retrato", anio: 2023, img: "assets/img/retrato-03.jpg" },
  { id: "r4", muestra: true, w: 1280, h: 1281, categoria: "retratos", titulo: "Oro", tecnica: "Retrato", anio: 2023, img: "assets/img/retrato-04.jpg" },
  { id: "r5", muestra: true, w: 953, h: 1400, categoria: "retratos", titulo: "Silencio", tecnica: "Retrato", anio: 2022, img: "assets/img/retrato-05.jpg" },
  { id: "r8", muestra: true, w: 946, h: 1400, categoria: "retratos", titulo: "Madame", tecnica: "Retrato", anio: 2021, img: "assets/img/retrato-10.jpg" },

  // ── Argentina ────────────────────────────────────────────
  { id: "a0", w: 800, h: 700, categoria: "argentina", titulo: "Las Madres en la Plaza", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", medidas: "Mural", anio: 2026, img: "assets/img/nudo-madres.jpg", texto: "Los pañuelos blancos dando la vuelta a la Pirámide de Mayo. La memoria argentina, pintada en una escuela de Trevelin." },
  { id: "a00", w: 680, h: 620, categoria: "argentina", titulo: "Nunca más", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", medidas: "Mural", anio: 2026, img: "assets/img/nudo-abrazo.jpg", texto: "Un abrazo entre generaciones para que no crezca el olvido. Rostros reales, contados con pincel." },
  { id: "a1", muestra: true, w: 1333, h: 1000, categoria: "argentina", titulo: "D10S", tecnica: "Ídolos", medidas: "Muestra", anio: 2024, img: "assets/img/mural-maradona-boca.jpg", texto: "El barrio, el potrero y la mano de Dios. Así puede quedar tu homenaje a Diego." },
  { id: "a2", muestra: true, w: 1050, h: 1400, categoria: "argentina", titulo: "La Pulga", tecnica: "Ídolos", medidas: "Muestra", anio: 2023, img: "assets/img/mural-messi-bcn.jpg", texto: "La mirada tranquila del 10 que nos devolvió la tercera estrella, en tu pared o en un cuadro." },
  { id: "a3", muestra: true, w: 1050, h: 1400, categoria: "argentina", titulo: "Mafalda", tecnica: "Historieta", medidas: "Muestra", anio: 2024, img: "assets/img/mafalda-estatua.jpg", texto: "La nena más lúcida de la historieta, ideal para la pieza de los chicos o la biblioteca." },
  { id: "a5", muestra: true, w: 1280, h: 853, categoria: "argentina", titulo: "Caminito", tecnica: "Barrio", medidas: "Muestra", anio: 2023, img: "assets/img/caminito.jpg", texto: "Chapa, color y tango. La paleta de La Boca para darle vida a una fachada." },

  // ── Murales ──────────────────────────────────────────────
  { id: "m0", w: 1920, h: 1080, categoria: "murales", titulo: "Nudo en la Garganta", lugar: "Escuela N° 705 “Néstor González Salvatierra”, Trevelin", tecnica: "Mural por el Día de la Memoria", anio: 2026, img: "assets/img/nudo-garganta.jpg" },
  { id: "m1", muestra: true, w: 1050, h: 1400, categoria: "murales", titulo: "Ídolo de barrio", tecnica: "Mural exterior", anio: 2023, img: "assets/img/mural-maradona-napoli.jpg" },
  { id: "m2", muestra: true, w: 1400, h: 930, categoria: "murales", titulo: "Barrilete cósmico", tecnica: "Mural exterior", anio: 2022, img: "assets/img/mural-maradona-munro.jpg" },
  { id: "m4", muestra: true, w: 1050, h: 1400, categoria: "murales", titulo: "Leyendas", tecnica: "Mural en fachada", anio: 2024, img: "assets/img/mural-messi-gruenstadt.jpg" },
  { id: "m5", muestra: true, w: 1400, h: 1050, categoria: "murales", titulo: "Pelusa", tecnica: "Mural exterior", anio: 2022, img: "assets/img/mural-maradona-zaragoza.jpg" },
  { id: "m6", muestra: true, w: 898, h: 1400, categoria: "murales", titulo: "Andamio y rodillo", tecnica: "Proceso de obra", anio: 2024, img: "assets/img/mural-pintando.jpg" },
];
