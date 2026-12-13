// Vista «Producto»: analítica de uso de la app (RPC public.panel_producto). Sin DOM: panel.js la importa y la pinta.
// Todo texto que viene de la base (pantallas, comentarios, modelos…) pasa por esc(); nada va a innerHTML sin escapar.
export const META_VERIFICADORES = 12;
export const PERIODOS = [7, 28, 90];
export const CANALES = [['play', 'Play'], ['beta', 'Beta antigua']];
const PASOS = { instalada: 'Instaló la app', onboarding: 'Terminó la bienvenida', primera_sesion: 'Empezó un entrenamiento', sesion_completa: 'Terminó un entrenamiento', dos_sesiones: 'Terminó dos o más', volvio_otro_dia: 'Volvió otro día' };
const MODOS = { camera: 'Con cámara', manual: 'Manual', circuit: 'Circuito', routine: 'Rutina' };
// Lista cerrada de feature_used y de encuestas (migración 20261213000100).
const FUNCIONES = { routines: 'Rutinas', program: 'Programa', circuit: 'Circuitos', manual: 'Registro manual', watch: 'Reloj', health: 'Health Connect', share: 'Compartir', voice: 'Voz', customExercise: 'Ejercicio propio', favorites: 'Favoritos', coach: 'Coach', missions: 'Misiones', badges: 'Medallas', community: 'Comunidad', body: 'Cuerpo', strictness: 'Exigencia', notifications: 'Recordatorios' };
const ENCUESTAS = { expect3: 'Qué esperas (3.ª sesión)', pmf14: 'Si dejara de existir (14 días)', return7: 'Por qué no volviste (7 días)' };
const day = (iso) => String(iso).slice(0, 10);
const short = (iso) => { const [, m, d] = day(iso).split('-'); return `${d}/${m}`; };
const n1 = (v) => (v == null || !Number.isFinite(Number(v)) ? '—' : String(Math.round(Number(v) * 10) / 10));
const pct = (a, b) => (b > 0 ? Math.round((100 * a) / b) + ' %' : '—');

// Cifras de las tarjetas: activos del día de `ahora` y media diaria de los 7 días que terminan en él (los días sin fila cuentan 0).
export function resumen(d) {
  const hoy = day(d.ahora);
  const t0 = Date.parse(hoy);
  const filas = (d.activos_dia ?? []).filter((r) => { const k = (t0 - Date.parse(day(r.dia))) / 864e5; return k >= 0 && k < 7; });
  return { hoy: Number((d.activos_dia ?? []).find((r) => day(r.dia) === hoy)?.activos ?? 0), media7: filas.reduce((s, r) => s + Number(r.activos), 0) / 7 };
}

export function demoProducto(dias, canal, ahora = new Date().toISOString()) {
  const t0 = Date.parse(day(ahora));
  const dd = (k) => new Date(t0 - k * 864e5).toISOString().slice(0, 10);
  const lista = Array.from({ length: dias }, (_, i) => dias - 1 - i);
  if (canal === 'beta') return { canal, dias, ahora, activos_dia: [], retencion: [], embudo: [], pantallas: [], funciones: [], entreno_dia: [], modos: {}, rutinas: { creadas: 0, personas_que_crean: 0, iniciadas: 0, terminadas: 0, abandonadas: 0 }, errores: [], fallos: [], valoraciones: [], encuestas: [], comentarios: [], telefonos: [] };
  const act = (k) => 3 + ((k * 7) % 9) + (k < 3 ? 2 : 0);
  return {
    canal, dias, ahora,
    activos_dia: lista.map((k) => ({ dia: dd(k), activos: act(k) })),
    retencion: [{ cohorte: dd(35), n: 14, d1: 8, d7: 5, d30: 3 }, { cohorte: dd(28), n: 11, d1: 6, d7: 4, d30: null }, { cohorte: dd(14), n: 9, d1: 5, d7: null, d30: null }, { cohorte: dd(5), n: 6, d1: null, d7: null, d30: null }],
    embudo: [['instalada', 40], ['onboarding', 31], ['primera_sesion', 26], ['sesion_completa', 19], ['dos_sesiones', 12], ['volvio_otro_dia', 15]].map(([paso, n]) => ({ paso, n })),
    pantallas: [{ pantalla: 'home', visitas: 212, seg_medios: 14.2 }, { pantalla: 'training', visitas: 96, seg_medios: 61.5 }, { pantalla: 'routines', visitas: 58, seg_medios: 22.8 }, { pantalla: 'progress', visitas: 31, seg_medios: 18 }],
    funciones: [{ funcion: 'routines', usuarios: 22, usos: 71 }, { funcion: 'watch', usuarios: 9, usos: 14 }],
    entreno_dia: lista.map((k) => ({ dia: dd(k), sesiones: Math.ceil(act(k) / 2), minutos: act(k) * 4.5, personas: Math.ceil(act(k) / 2) })),
    modos: { camera: 61, manual: 9, circuit: 12, routine: 20 },
    rutinas: { creadas: 14, personas_que_crean: 9, iniciadas: 33, terminadas: 21, abandonadas: 12 },
    errores: [{ build: 21, area: 'camera', code: 'permission_denied', n: 7, instalaciones: 5 }, { build: 21, area: 'sync', code: 'timeout', n: 3, instalaciones: 2 }],
    fallos: [{ build: 21, kind: 'js', n: 2, instalaciones: 2 }],
    valoraciones: [{ ejercicio: 'sentadilla', up: 14, down: 3, motivo_top: 'conteo' }, { ejercicio: 'lagartija', up: 9, down: 5, motivo_top: 'cámara' }],
    encuestas: [{ survey: 'pmf14', option: 'very', n: 11 }, { survey: 'return7', option: 'noTime', n: 7 }],
    comentarios: [{ fecha: ahora, categoria: 'idea', texto: 'Me gustaría ver mi progreso por semana. <b>Texto de ejemplo</b>', build: 21 }],
    telefonos: [{ modelo: 'samsung SM-S921B', n: 9 }, { modelo: 'Google Pixel 8', n: 6 }],
  };
}

const tabla = (cap, cols, filas, vacio = 'Sin datos en este periodo.') => filas.length
  ? `<table><caption>${cap}</caption><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  : `<p>${vacio}</p>`;

// Barras CSS por día; el detalle de cada día va en title y en el resumen de texto para lectores de pantalla.
function barras(titulo, filas, clave, unidad, esc) {
  if (!filas.length) return '';
  const max = Math.max(1, ...filas.map((r) => Number(r[clave]) || 0));
  const total = filas.reduce((s, r) => s + (Number(r[clave]) || 0), 0);
  return `<h3>${esc(titulo)}</h3><div class="pr-bars" role="img" aria-label="${esc(titulo)}: ${filas.length} días, ${n1(total)} ${esc(unidad)} en total">${filas.map((r) => `<i style="--h:${(100 * (Number(r[clave]) || 0)) / max}%" title="${esc(short(r.dia))}: ${esc(n1(r[clave]))} ${esc(unidad)}"></i>`).join('')}</div><div class="pr-axis"><span>${esc(short(filas[0].dia))}</span><span>${esc(short(filas.at(-1).dia))}</span></div>`;
}

/**
 * @param d respuesta de panel_producto (o demoProducto), o null si aún no cargó
 * @param st {dias, canal, demo, error}
 * @param h {esc, panel, chip, ayuda, stamp}
 */
export function productoHtml(d, st, h) {
  const { esc, panel, chip } = h;
  const sel = `<div class="pr-controls"><div class="flow-tabs" role="group" aria-label="Periodo">${PERIODOS.map((p) => `<button data-prod-dias="${p}" aria-pressed="${st.dias === p}">${p} días</button>`).join('')}</div><div class="flow-tabs" role="group" aria-label="Canal">${CANALES.map(([k, l]) => `<button data-prod-canal="${k}" aria-pressed="${st.canal === k}">${l}</button>`).join('')}</div></div>`;
  const demo = st.demo ? '<div>' + chip('Datos de demostración', 'accent') + '</div>' : '';
  if (st.error) return `<div class="apis">${demo}${sel}${panel('Producto', `<p>No se pudo leer la analítica: ${esc(st.error)}</p>`)}</div>`;
  if (!d) return `<div class="apis">${demo}${sel}<p>Cargando…</p></div>`;
  const nombreCanal = st.canal === 'play' ? 'Play' : 'Beta antigua';
  const sinDatos = !(d.activos_dia?.length || d.embudo?.some((e) => Number(e.n) > 0) || d.pantallas?.length || d.comentarios?.length);
  if (sinDatos) {
    const msg = st.canal === 'play' ? 'Aún no hay datos del canal Play: llegan con el primer build con analítica.' : 'Aún no hay datos del canal Beta antigua en este periodo.';
    return `<div class="apis">${demo}${sel}${panel('Producto', `<p>${esc(msg)}</p>`)}</div>`;
  }
  const r = resumen(d);
  const kpi = (nombre, valor, pie) => `<div class="kpi"><span class="metric-name">${esc(nombre)}</span><strong>${esc(valor)}</strong><small>${esc(pie)}</small></div>`;
  const tarjetas = `<section class="kpis">${kpi('Activos hoy', r.hoy, 'Personas distintas con la app abierta hoy')}${kpi('Media diaria · 7 días', n1(r.media7), 'Promedio de activos por día')}${kpi('Verificadores activos hoy', `${r.hoy} de ${META_VERIFICADORES}`, `Meta de Google para producción: ${META_VERIFICADORES}`)}${kpi('Entrenamientos', (d.entreno_dia ?? []).reduce((s, x) => s + Number(x.sesiones), 0), `Últimos ${d.dias} días · ${nombreCanal}`)}</section>`;
  const dias = panel('Por día' + h.ayuda, barras('Personas activas', d.activos_dia ?? [], 'activos', 'activos', esc) + barras('Minutos de entrenamiento', d.entreno_dia ?? [], 'minutos', 'min', esc) + `<small class="fin-source">Fuente: eventos de la app, canal ${esc(nombreCanal)} · últimos ${esc(d.dias)} días · corte ${esc(h.stamp(d.ahora))} · se excluyen las instalaciones internas.</small>`);
  const base = Number(d.embudo?.find((e) => e.paso === 'instalada')?.n) || 0;
  // Con menos de 10 instalaciones no hay porcentajes: solo conteos.
  const emb = panel('Embudo', (d.embudo ?? []).length ? `<div>${d.embudo.map((e) => `<div class="api-bar"><span>${esc(PASOS[e.paso] ?? e.paso)}</span><b>${esc(e.n)}${base >= 10 ? ' · ' + pct(Number(e.n), base) : ''}</b><i style="--width:${base > 0 ? Math.min(100, (100 * Number(e.n)) / base) : 0}%"></i></div>`).join('')}</div><p class="note">${base >= 10 ? 'El porcentaje es sobre quienes instalaron.' : 'Con menos de 10 instalaciones se muestran conteos, no porcentajes.'} Cada paso sale de eventos distintos, así que uno puede superar al anterior.</p>` : '<p>Sin datos en este periodo.</p>');
  const celda = (v, n) => v == null ? '—' : `${esc(v)}${n >= 10 ? ' · ' + pct(Number(v), n) : ''}`;
  const ret = panel('Retención por semana de instalación', tabla('Cuántos volvieron al día 1, a la semana 1 y al mes (— si la cohorte aún no llega)', ['Semana', 'Instalaron', 'Día 1', 'Semana 1', 'Mes 1'], (d.retencion ?? []).map((x) => [esc(day(x.cohorte)), esc(x.n), celda(x.d1, x.n), celda(x.d7, x.n), celda(x.d30, x.n)])));
  const m = d.modos ?? {};
  const modos = Object.keys(m).length ? `<h3>Modos de entrenamiento</h3><ul class="fin-list">${Object.entries(m).map(([k, v]) => `<li>${esc(MODOS[k] ?? k)}: ${esc(v)}</li>`).join('')}</ul>` : '';
  const ru = d.rutinas ?? {};
  const rut = panel('Rutinas y modos', `<dl class="api-facts"><dt>Rutinas creadas</dt><dd>${esc(ru.creadas ?? 0)} (${esc(ru.personas_que_crean ?? 0)} personas)</dd><dt>Iniciadas</dt><dd>${esc(ru.iniciadas ?? 0)}</dd><dt>Terminadas</dt><dd>${esc(ru.terminadas ?? 0)}</dd><dt>Abandonadas</dt><dd>${esc(ru.abandonadas ?? 0)}</dd></dl>${modos}`);
  const pan = panel('Pantallas', tabla('Visitas y segundos medios en pantalla', ['Pantalla', 'Visitas', 'Seg. medios'], (d.pantallas ?? []).map((x) => [esc(x.pantalla), esc(x.visitas), esc(n1(x.seg_medios))])));
  const fun = panel('Funciones usadas', tabla('Personas y usos', ['Función', 'Personas', 'Usos'], (d.funciones ?? []).map((x) => [esc(FUNCIONES[x.funcion] ?? x.funcion), esc(x.usuarios), esc(x.usos)])));
  const err = panel('Errores controlados', tabla('Por versión y zona', ['Versión', 'Zona', 'Código', 'Veces', 'Instalaciones'], (d.errores ?? []).map((x) => [esc(x.build), esc(x.area), esc(x.code), esc(x.n), esc(x.instalaciones)]), 'Sin errores en este periodo.'));
  const fal = panel('Cierres inesperados', tabla('Por versión', ['Versión', 'Tipo', 'Veces', 'Instalaciones'], (d.fallos ?? []).map((x) => [esc(x.build), esc(x.kind), esc(x.n), esc(x.instalaciones)]), 'Sin cierres inesperados en este periodo.'));
  const val = panel('Valoración de ejercicios', tabla('Pulgares y motivo más repetido', ['Ejercicio', '👍', '👎', 'Motivo'], (d.valoraciones ?? []).map((x) => [esc(x.ejercicio), esc(x.up), esc(x.down), esc(x.motivo_top ?? '—')])));
  const enc = panel('Encuestas', tabla('Respuestas por pregunta', ['Pregunta', 'Opción', 'Respuestas'], (d.encuestas ?? []).map((x) => [esc(ENCUESTAS[x.survey] ?? x.survey), esc(x.option), esc(x.n)])));
  const tel = panel('Teléfonos', tabla('Modelos con la app', ['Modelo', 'Instalaciones'], (d.telefonos ?? []).map((x) => [esc(x.modelo), esc(x.n)])));
  // Los comentarios los escribe la gente: esc() convierte cualquier etiqueta en texto.
  const com = panel('Comentarios', (d.comentarios ?? []).length ? `<ul class="fin-list">${d.comentarios.map((x) => `<li><small>${esc(day(x.fecha))} · ${esc(x.categoria ?? 'sin categoría')} · versión ${esc(x.build ?? '?')}</small><br>${esc(x.texto)}</li>`).join('')}</ul>` : '<p>Sin comentarios en este periodo.</p>');
  return `<div class="apis">${demo}${sel}${tarjetas}<div class="grid">${dias}${emb}${ret}${rut}${pan}${fun}${val}${enc}${err}${fal}${tel}${com}</div></div>`;
}
