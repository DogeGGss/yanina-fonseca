/*
 * Catálogo de obras de Yanina Fonseca.
 *
 * Para cambiar una foto: reemplazá el archivo en assets/img/ (o cambiá "img").
 * categoria: "retratos" | "argentina" | "murales" | "autor"
 * w/h: ancho y alto de la imagen en px (opcional; si faltan se calculan al cargar).
 * repite: true → la foto ya está en otra sección; se muestra en esta pero no se duplica en la grilla "Todas las obras".
 *
 * Las fotos "ig-*.jpg" salen de su Instagram (@yanina.fonseca.71). Los títulos de esas
 * obras son provisorios (descriptivos): conviene pedirle a Yanina los nombres reales,
 * técnica y medidas.
 */
window.OBRAS = [
  // ── Retratos ─────────────────────────────────────────────
  { id: "r1", w: 480, h: 640, categoria: "retratos", titulo: "Abuela con mate", tecnica: "Pintura", anio: 2026, img: "assets/img/ig-mate.jpg" },
  { id: "r2", w: 640, h: 640, categoria: "retratos", titulo: "Norita, madre de todas las batallas", tecnica: "Homenaje a Nora Cortiñas (1930–2024)", anio: 2026, img: "assets/img/ig-nora.jpg" },
  { id: "r3", w: 640, h: 364, categoria: "retratos", titulo: "Mirada", tecnica: "Pintura", anio: 2026, img: "assets/img/ig-mirada.jpg" },
  { id: "r4", w: 470, h: 600, categoria: "retratos", titulo: "Estela de Carlotto", tecnica: "Detalle del mural «Nudo en la Garganta»", anio: 2026, img: "assets/img/nudo-carlotto.jpg" },
  { id: "r5", w: 540, h: 420, categoria: "retratos", titulo: "Elisa Cayul y Azucena Villaflor", tecnica: "Detalle del mural «Nudo en la Garganta»", anio: 2026, img: "assets/img/nudo-cayul-villaflor.jpg" },
  { id: "r6", w: 356, h: 640, categoria: "retratos", titulo: "En el atril", tecnica: "Retrato en proceso", anio: 2023, img: "assets/img/ig-proceso.jpg" },

  // ── Argentina ────────────────────────────────────────────
  { id: "a1", w: 800, h: 700, categoria: "argentina", titulo: "Las Madres en la Plaza", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", anio: 2026, img: "assets/img/nudo-madres.jpg", texto: "Los pañuelos blancos dando la vuelta a la Pirámide de Mayo. La memoria argentina, pintada en una escuela de Trevelin." },
  { id: "a2", w: 640, h: 640, categoria: "argentina", titulo: "Abrazo de generaciones", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", anio: 2026, img: "assets/img/ig-nudo-abrazo.jpg", texto: "Dos Madres que se sostienen, y detrás el camino de las que siguen. Rostros reales, contados con pincel." },
  { id: "a3", w: 640, h: 640, categoria: "argentina", titulo: "Nunca más", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", anio: 2026, img: "assets/img/ig-nudo-nuncamas.jpg", texto: "Puños en alto, pañuelos y retratos de quienes faltan. La historia que se aprende mirando la pared." },
  { id: "a4", w: 599, h: 369, categoria: "argentina", titulo: "Sembrar memoria", tecnica: "Detalle del mural «Nudo en la Garganta»", lugar: "Escuela N° 705, Trevelin", anio: 2026, img: "assets/img/ig-sembrar.jpg", texto: "“Sembrar memoria para que no crezca el olvido”: la frase que atraviesa todo el mural." },

  // ── Murales ──────────────────────────────────────────────
  { id: "m1", w: 1920, h: 1080, categoria: "murales", titulo: "Nudo en la Garganta", lugar: "Escuela N° 705 “Néstor González Salvatierra”, Trevelin", tecnica: "Mural por el Día de la Memoria", anio: 2026, img: "assets/img/nudo-garganta.jpg" },
  { id: "m2", w: 640, h: 640, categoria: "murales", titulo: "Nudo en la Garganta, vista completa", lugar: "Escuela N° 705, Trevelin", tecnica: "Mural", anio: 2026, img: "assets/img/ig-nudo-completo.jpg" },
  { id: "m3", repite: true, w: 800, h: 700, categoria: "murales", titulo: "Las Madres en la Plaza", lugar: "Escuela N° 705, Trevelin", tecnica: "Detalle del mural «Nudo en la Garganta»", anio: 2026, img: "assets/img/nudo-madres.jpg" },
  { id: "m4", repite: true, w: 640, h: 640, categoria: "murales", titulo: "Nunca más", lugar: "Escuela N° 705, Trevelin", tecnica: "Detalle del mural «Nudo en la Garganta»", anio: 2026, img: "assets/img/ig-nudo-nuncamas.jpg" },

  // ── Obra de autor ────────────────────────────────────────
  { id: "o1", w: 640, h: 640, categoria: "autor", titulo: "Refugio", tecnica: "Pintura", anio: 2026, img: "assets/img/ig-refugio.jpg" },
  { id: "o2", w: 640, h: 374, categoria: "autor", titulo: "Fuego", tecnica: "Pintura", anio: 2026, img: "assets/img/ig-fuego.jpg" },
  { id: "o3", w: 640, h: 640, categoria: "autor", titulo: "Manos que contienen", tecnica: "Pintura y relieve", anio: 2026, img: "assets/img/ig-manos.jpg" },
  { id: "o4", w: 640, h: 343, categoria: "autor", titulo: "Pies en flor", tecnica: "Pintura", anio: 2026, img: "assets/img/ig-pies.jpg" },
];
