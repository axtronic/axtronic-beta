// Funciones puras de la vista «Vídeos» del panel (sin DOM): panel.js las importa y scripts/factory/videos.test.mjs las prueba.
// Todo sale de lo que ya entrega public.panel(): tareas con `trabajo`/`paso`, sus eventos `paso` y el consumo.
export const TIPO = 'video-3d';
export const META_MIN = 90;
export const CREDITOS_POR_VIDEO = 540;
const MIN = 60000;

export const esVideo = (t) => (t?.trabajo ?? t?.evidencia?.trabajo)?.tipo === TIPO;
export const terminado = (t) => Boolean(t.closed_at) || (t.paso?.paso === 'programar' && t.paso?.estado === 'hecho');

// Eventos `paso` con detalle válido, en orden de fecha.
export function pasosDe(eventos) {
  return (eventos ?? [])
    .filter((e) => e?.tipo === 'paso' && e.detalle && typeof e.detalle === 'object' && Number.isFinite(Date.parse(e.at)))
    .sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
}

/**
 * Minutos de cada paso. Un paso con varios eventos dura de su primer a su último evento; con uno solo,
 * desde el evento `paso` anterior (de cualquier paso). Sin evento anterior o sin cierre, no hay duración (null).
 * @returns {Map<string, {min: number|null, estado: string, nota?: string}>}
 */
export function duraciones(eventos) {
  const lista = pasosDe(eventos);
  const out = new Map();
  lista.forEach((e, i) => {
    const id = e.detalle.paso;
    const at = Date.parse(e.at);
    const prev = out.get(id);
    const inicio = prev ? prev.inicio : i > 0 ? Date.parse(lista[i - 1].at) : at;
    // Un solo evento y ninguno antes: no hay de dónde medir.
    const medible = Boolean(prev) || i > 0;
    const cerrado = ['hecho', 'fallo'].includes(e.detalle.estado);
    out.set(id, { inicio, estado: e.detalle.estado, nota: e.detalle.nota,
      min: cerrado && medible ? Math.max(0, Math.round((at - inicio) / MIN)) : null });
  });
  return new Map([...out].map(([id, v]) => [id, { min: v.min, estado: v.estado, nota: v.nota }]));
}

/** Pasos hechos sobre el total y el paso actual (primero no hecho). */
export function progreso(def, eventos) {
  const d = duraciones(eventos);
  const total = def.pasos.length;
  const hechos = def.pasos.filter((p) => d.get(p.id)?.estado === 'hecho').length;
  const actual = def.pasos.find((p) => d.get(p.id)?.estado !== 'hecho') ?? null;
  return { hechos, total, actual, pct: total ? Math.round((100 * hechos) / total) : 0 };
}

/** Progreso aproximado solo con el último paso (el resumen no trae los eventos). */
export function progresoRapido(def, paso) {
  const i = def.pasos.findIndex((p) => p.id === paso?.paso);
  const total = def.pasos.length;
  if (i < 0) return { hechos: 0, total, actual: null, pct: 0 };
  const hechos = i + (paso.estado === 'hecho' ? 1 : 0);
  return { hechos, total, actual: def.pasos[Math.min(i + (paso.estado === 'hecho' ? 1 : 0), total - 1)], pct: Math.round((100 * hechos) / total) };
}

/** Compuertas del último evento `paso` con id `compuertas` y `detalle.qa`; null si no hay. */
export function compuertas(eventos) {
  const e = pasosDe(eventos).filter((x) => x.detalle.paso === 'compuertas' && Array.isArray(x.detalle.qa)).at(-1);
  if (!e) return null;
  const items = e.detalle.qa.filter((q) => q && typeof q.nombre === 'string').map((q) => ({ nombre: q.nombre, ok: q.ok === true, nota: typeof q.nota === 'string' ? q.nota : '' }));
  return { items, ok: items.filter((q) => q.ok).length, total: items.length };
}

/** Minutos de reloj, del primer al último evento (de cualquier tipo). */
export function minutosReloj(eventos) {
  const t = (eventos ?? []).map((e) => Date.parse(e?.at)).filter(Number.isFinite);
  return t.length > 1 ? Math.round((Math.max(...t) - Math.min(...t)) / MIN) : null;
}

export function mediana(nums) {
  const v = nums.filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
  if (!v.length) return null;
  const m = v.length >> 1;
  return v.length % 2 ? v[m] : Math.round((v[m - 1] + v[m]) / 2);
}

/** Créditos de ElevenLabs gastados por una tarea, de consumo.por_tarea. */
export function creditosDe(consumo, id) {
  const rows = (consumo?.por_tarea ?? []).filter((r) => r.task_id === id && r.proveedor === 'elevenlabs' && r.cantidad != null);
  return rows.length ? rows.reduce((s, r) => s + Number(r.cantidad), 0) : null;
}

/** Créditos de ElevenLabs de apis.saldos: restantes, total del plan y cuántos vídeos caben. */
export function creditos(saldos) {
  const e = saldos?.elevenlabs;
  if (!e || e.saldo == null) return null;
  const limite = e.limite ?? null;
  return { restantes: Number(e.saldo), limite: limite == null ? null : Number(limite), videos: Math.floor(Number(e.saldo) / CREDITOS_POR_VIDEO),
    pct: limite ? Math.max(0, Math.min(100, (100 * Number(e.saldo)) / Number(limite))) : null };
}

/** Un paso que espera la revisión del dueño: guion o borrador. */
export const esperaRevision = (paso) => paso?.estado === 'esperando' && ['guion', 'borrador'].includes(paso.paso);

/** Texto de la tarea que se envía a la fábrica: la idea es la primera línea (título) y el resto, la descripción. */
export function pedido({ idea, formato, ejercicio, revisarGuion, revisarBorrador }) {
  const si = (v) => (v ? 'sí' : 'no');
  return `${String(idea).replace(/\s+/g, ' ').trim()}\n\nFormato: ${formato}\nEjercicio: ${ejercicio}\nRevisar el guion antes del vídeo: ${si(revisarGuion)}\nRevisar el borrador antes del render final: ${si(revisarBorrador)}`;
}
