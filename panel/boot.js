/* global window, document */
// Arranque del panel sin scripts en línea (la CSP de index.html no los permite).
// Antimarco: GitHub Pages no deja enviar X-Frame-Options ni frame-ancestors, así que el panel se niega a pintarse
// dentro de un iframe ajeno (clickjacking sobre botones como «Ejecutar ahora»).
if (window.top !== window.self) {
  document.documentElement.textContent = '';
  throw new Error('El panel no se abre dentro de un marco.');
}
// Versión por minuto: tras publicar, el navegador no se queda con la hoja y el código viejos (Pages los guarda 10 min).
const v = '?v=' + Math.floor(Date.now() / 60000);
const hoja = document.createElement('link');
hoja.rel = 'stylesheet';
hoja.href = 'panel.css' + v;
document.head.append(hoja);
import('./panel.js' + v);
