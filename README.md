# Landing — Artista plástica

Landing page de Yanina Fonseca, artista plástica de Trevelin (Chubut): retratos, obra inspirada en la cultura
argentina (Maradona, Messi, Mafalda, La Boca) y murales, con formulario de contacto.

Sitio estático (HTML + CSS + JS), sin paso de build. Animaciones con
[GSAP](https://gsap.com) + ScrollTrigger + Flip y scroll suave con [Lenis](https://lenis.darkroom.engineering),
copiados en `js/vendor/` para que funcione sin depender de un CDN.

## Ver en local

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

y abrir http://localhost:5173 (no hace falta Node ni Python).

## Estructura

```
index.html        estructura y textos de la página
css/styles.css    estilos (paleta y fuentes arriba de todo, en :root)
js/obras.js       catálogo de obras  ← acá se cargan/cambian los cuadros
js/main.js        render de las secciones y animaciones
assets/img/       fotos: ig-* y nudo-* son obras de Yanina; el resto son de muestra (ver CREDITOS.md)
```

## Recorrido de la página

1. **Hero** — nombre gigante con obras flotando que siguen al mouse y se dispersan al bajar.
2. **Quién soy** — presentación de Yanina; el texto se va "encendiendo" palabra por palabra.
2b. **¿Qué te puedo pintar?** — 4 servicios (retratos, murales para escuelas, para casas y comercios, ídolos) con botón que deja elegido el tipo en el formulario.
3. **Rostros** — la sección se fija y los retratos pasan en horizontal.
4. **Zoom** — una obra crece hasta ocupar la pantalla ("Del rostro al muro", con su mural real).
5. **Argentina** — fondo celeste, marquesina que acelera con el scroll y cartas que se apilan.
5b. **Obra de autor** — sus cuadros propios (fondo fuego), cada uno se mueve a distinta velocidad.
6. **Murales** — cada mural se revela abriéndose desde el centro.
6b. **Trayectoria** — cita de la Municipalidad y línea de tiempo con sus trabajos reales (2016, 2022, 2026).
7. **Todas las obras** — grilla tipo masonry con filtros animados y visor (lightbox).
8. **Encargos** — los 3 pasos para pedir una obra.
9. **Contacto** — formulario que arma el mensaje y lo abre por email o WhatsApp.

El color de fondo de toda la página cambia según la sección.

## Pendientes para personalizar

- [x] Nombre de la artista: Yanina Fonseca (Trevelin, Chubut).
- [x] Instagram: @yanina.fonseca.71.
- [ ] Email y WhatsApp (en `index.html`: links de contacto y `data-email` / `data-whatsapp` del formulario).
- [ ] Fotos reales de las obras en `assets/img/` y sus datos en `js/obras.js`.
- [ ] Revisar el texto "Quién soy" y los servicios con Yanina.
- [ ] Reemplazar las 5 obras que quedan con `muestra: true` en `js/obras.js` (ídolos y murales grandes: no encontré esos en su Instagram).
- [ ] Pedirle a Yanina las fotos originales en alta (las de Instagram son de 640 px) y los nombres reales de cada obra.
- [ ] Borrar `CREDITOS.md` y las fotos de muestra cuando ya no se usen.
