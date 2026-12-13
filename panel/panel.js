/* global window, navigator, URL, URLSearchParams, location, document, matchMedia, clearTimeout, setTimeout, performance, requestAnimationFrame, fetch, history, scrollTo, setInterval */
const URL_SB = 'https://eqdjmaarjfsdfomkducz.supabase.co';
const CLAVE = 'sb_publishable_ctpCybT7Bxan6aEJhiKjPw_hyapptwg';
const DEMO = new URLSearchParams(location.search).has('demo');
// Funciones puras de la vista Vídeos; lleva la misma ?v= que panel.js para no mezclar versiones en caché.
const V = await import('./videos.js' + new URL(import.meta.url).search);
const P = await import('./producto.js' + new URL(import.meta.url).search);
const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const views = { hoy:'Hoy', decisiones:'Decidir', fabrica:'Fábrica', flujos:'Flujos', sesiones:'Sesiones', equipo:'Equipo', acceso:'Acceso', redes:'Redes', videos:'Vídeos', bugs:'Bugs', conteo:'Conteo', versiones:'Versiones', tienda:'Tienda', producto:'Producto', finanzas:'Finanzas', apis:'APIs', tareas:'Tareas' };
const primaryViews = ['hoy','decisiones','fabrica','flujos','sesiones'];
const moreViews = Object.keys(views).filter(key=>!primaryViews.includes(key));
const paths = {
  finanzas:'M3 5h18v14H3z M3 9h18 M7 15h4',
  conteo:'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  tareas:'M12 3a9 9 0 1 0 .01 0z M12 7v5l3 2',
  apis:'M8 4H5v16h3 M16 4h3v16h-3 M10 9l-2 3 2 3 M14 9l2 3-2 3',
  sesiones:'M2 12h5l3-8 4 16 3-8h5',
  equipo:'M9 3h6v5H9z M12 8v5 M5 16v-3h14v3 M2 16h6v5H2z M16 16h6v5h-6z',
  acceso:'M4 21a8 8 0 0 1 16 0 M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  hoy:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  decisiones:'M8 5H4v16h16V5h-4 M8 3h8v4H8z M8 14l3 3 5-6',
  fabrica:'M3 4h5v12H3z M10 4h5v16h-5z M17 4h4v8h-4z',
  flujos:'M2 3h6v6H2z M16 9h6v6h-6z M2 15h6v6H2z M8 6h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h2 M8 18h2a2 2 0 0 0 2-2v-2a2 2 0 0 1 2-2',
  agente:'M5 7h14v13H5z M12 7V3 M3 11v5 M21 11v5 M9 12v1 M15 12v1 M9 17h6',
  puerta:'M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6z M8 12l3 3 5-6',
  dispositivo:'M8 6h8v12H8z M9 6l1-4h4l1 4 M9 18l1 4h4l1-4 M12 10v3l2 1',
  salida:'M3 5h18v14H3z M7 12l3 3 7-7',
  bugs:'M7 9h10v7a5 5 0 0 1-10 0z M9 9V7a3 3 0 0 1 6 0v2 M3 10l4 2 M21 10l-4 2 M3 16h4 M17 16h4 M5 21l3-3 M19 21l-3-3',
  producto:'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  tienda:'M5 9h14l1 12H4z M8 10V7a4 4 0 0 1 8 0v3',
  instalacion:'M12 2v13 M7 10l5 5 5-5 M4 16v5h16v-5',
  solicitudes:'M3 5h18v14H3z M3 6l9 7 9-7',
  cuentas:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21a8 8 0 0 1 16 0',
  ejercicio:'M2 13h5l3-8 4 14 3-8 2 2h3',
  reporte:'M3 4h18v13H9l-6 4z M7 9h10 M7 13h6',
  crash:'M12 3l10 18H2z M12 9v5 M12 17v1',
  redes:'M3 9l14-5v16L3 15z M5 16l2 5h3l-2-5 M20 8l2-1 M20 14l2 1',
  versiones:'M3 7l9-5 9 5-9 5z M3 12l9 5 9-5 M3 17l9 5 9-5',
  videos:'M3 5h18v14H3z M10 9l5 3-5 3z',
  mas:'M4 12h2 M11 12h2 M18 12h2',
  instagram:'M3 7h4l2-3h6l2 3h4v13H3z M15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  facebook:'M3 6h12v8H8l-4 3v-3H3z M16 10h5v9h-2v2l-4-2h-5v-3',
  youtube:'M3 4h18v15H3z M10 8l6 4-6 3z',
  tiktok:'M4 12v2 M8 8v10 M12 4v16 M16 7v10 M20 10v4',
  x:'M4 18h15 M4 13h11 M4 8h16',
  flecha:'M4 12h15 M13 6l6 6-6 6'
};
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${Object.hasOwn(paths,name)?paths[name]:paths.redes}"/></svg>`;
const steps = [
  ['acceso.respuestas_enviadas','Respuestas a «ACCESO»'],
  ['acceso.solicitudes','Solicitudes'], ['beta.instalaciones','Beta por GitHub'],
  ['app.cuentas','Cuentas'], ['app.sesiones_7d','Sesiones en 7 días']
];
const stations = [
  ['Entrada', [], 'muted', 'La fábrica', 'Un bug, una petición o una mejora entra como propuesta y pasa a tu aprobación.'],
  ['Tu aprobación', ['propuesta','needs_human'], 'warn', 'Tú', 'Decide qué propuestas entran a la cola y atiende las tareas que necesitan intervención.'],
  ['Cola', ['aprobada'], 'accent', 'La fábrica', 'Las tareas aprobadas esperan su rama de trabajo.'],
  ['Agente en la nube', ['en_curso'], 'deep', 'La fábrica', 'La rutina implementa el cambio en su rama y prepara la revisión.'],
  ['Puerta', [], 'muted', 'GitHub', 'GitHub ejecuta verify y clasifica el riesgo. Este paso no tiene un estado propio en el registro.'],
  ['Tu revisión', ['revision'], 'warn', 'Tú', 'Hay un PR esperando tu revisión. Abre el cambio y registra tu decisión.'],
  ['Integrada', ['integrada'], 'ok', 'GitHub', 'El cambio ya quedó integrado y la tarea se cerró.'],
  ['Descartes', ['descartada','rechazada'], 'bad', 'Tú', 'Aquí se reúnen las propuestas descartadas y los cambios rechazados.']
];
const stateMarks = {propuesta:'?',needs_human:'!',aprobada:'→',en_curso:'▶',revision:'◎',integrada:'✓',descartada:'×',rechazada:'−'};
const rowsAt = i => data.tareas.filter(t=>stations[i][1].includes(t.estado));
const stateColors={propuesta:'warn',needs_human:'bad',aprobada:'accent',en_curso:'deep',revision:'warn',integrada:'ok',descartada:'muted',rechazada:'bad'};
const stageOf = state => stations.findIndex(s=>s[1].includes(state));
const stale = t => {
  const days = (Date.parse(data.ahora)-Date.parse(t.updated_at))/86400000;
  return !t.closed_at && !['integrada','descartada','rechazada'].includes(t.estado) && days>2 ? 'Detenida '+Math.floor(days)+' días' : '';
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const date = value => new Date(value).toLocaleDateString('es-MX',{day:'numeric',month:'short',timeZone:'UTC'});
const num = value => value == null ? 'Sin dato' : esc(value);
const count = value => value == null ? 'Sin dato' : `<span data-count="${esc(value)}">${esc(value)}</span>`;
const go = (view,label) => `<button class="link" data-ir="${view}">${label} ${icon('flecha')}</button>`;
const chip = (label,tone='muted') => `<span class="chip ${tone}">${esc(label)}</span>`;
// Título legible: los encargos del panel llegan con su prompt entero («Tarea del panel: X Eres la sesión…»).
const cleanTitle=text=>{ const t=String(text??'').replace(/^Tarea del panel:\s*/i,'').split(/\s+Eres la sesi[oó]n\b/)[0].trim(); return t.length>90?t.slice(0,88).replace(/\s+\S*$/,'')+'…':t; };
const panel = (title,body,cls='') => `<section class="module ${cls}"><h2>${title}</h2>${body}</section>`;
let dataPainted=false;
let sb, data, histories, busy = false, request = 0, toastTimer;
let view = Object.hasOwn(views,location.hash.slice(1)) ? location.hash.slice(1) : 'hoy';
function notice(message) {
  ($('#detalle').open ? $('#detalle-aviso') : $('#aviso')).textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#aviso').textContent = '', 3500);
}
function indexMetrics(rows) {
  const byKey = new Map();
  for (const [day,key,value] of rows) {
    if (value == null || !Number.isFinite(Number(value))) continue;
    if (!byKey.has(key)) byKey.set(key,new Map());
    byKey.get(key).set(day,Number(value));
  }
  return new Map(Array.from(byKey, ([key,days]) => [key,[...days].sort(([a],[b]) => a.localeCompare(b))]));
}
const series = key => key==='beta.build'
  ? [...new Map(releases().slice().reverse().filter(v=>v.publicada).map(v=>[v.publicada.slice(0,10),v.build])).entries()]
  : histories.get(key) ?? [];
const latest = key => series(key).at(-1)?.[1] ?? null;
const pending = () => data.decisiones.filter(d => d.estado === 'pendiente');
// Respondida y sin cerrar: el dueño ya contestó y ninguna sesión lo ha aplicado. Se dice en pantalla para que no se quede así.
const answeredHours = d => Math.max(0, Math.floor((Date.parse(data.ahora)-Date.parse(d.updated_at))/3600000));
const unapplied = () => data.decisiones.filter(d => d.estado === 'respondida' && answeredHours(d) >= 24);
const answeredNote = d => { const h=answeredHours(d); return `<small class="${h>=24?'warn':''}">Respondida hace ${h>=48?Math.floor(h/24)+' días':h+' h'} · falta que una sesión la aplique y la cierre</small>`; };
const free = () => data.bugs.filter(b => !b.tarea_id);
const waiting = () => data.tareas.filter(t => !t.closed_at && ['propuesta','needs_human','revision'].includes(t.estado));
function attention() {
  const parts = [[pending().length,'Decisiones','decisiones','accent'],[waiting().length,'Tareas','fabrica','warn'],[free().length,'Bugs sin tarea','bugs','bad']];
  const total = parts.reduce((sum,[n]) => sum+n,0);
  let offset = 0;
  const marks = parts.map(([n,label,target,tone]) => {
    if (!n) return '';
    const link = shapes => `<a href="#${target}" aria-label="${label}, ${n}">${shapes}</a>`;
    if (total < 10) return link(Array.from({length:n},() => {
      const angle = (offset++ / 10 * 2 - .5) * Math.PI;
      return `<circle class="${tone} mark" cx="${60+48*Math.cos(angle)}" cy="${60+48*Math.sin(angle)}" r="4"/>`;
    }).join(''));
    const length = 100*n/total;
    const point=p=>[60+48*Math.sin(p*Math.PI/50),60-48*Math.cos(p*Math.PI/50)].join(' ');
    const segment=length===100 ? `<circle class="arc ${tone}" cx="60" cy="60" r="48"/>` :
      `<path class="arc ${tone}" d="M${point(offset)} A48 48 0 ${length>50?1:0} 1 ${point(offset+length)}"/>`;
    offset += length;
    return link(segment);
  }).join('');
  return `<section class="hero"><div class="hero-copy"><div class="kicker">Hoy</div><h2>Esperan tu decisión</h2>
    <div class="attention"><div class="dial"><svg viewBox="0 0 120 120" aria-label="Pendientes por atender">${marks}</svg><strong>${count(total)}</strong></div>
    <div class="legend">${parts.map(([n,label,target,tone]) => `<button data-ir="${target}"><i class="${tone}"></i>${label}<b>${n}</b></button>`).join('')}</div></div>
    ${total ? `<button class="primary" data-ir="${parts.find(([n])=>n)[2]}">Resolver ahora ${icon('flecha')}</button>` : '<p>Todo atendido.</p>'}</div></section>`;
}
function metricHistory(key) {
  const all = series(key);
  if (!all.length) return '<small>Sin mediciones</small>';
  if (all.length < 7) return `<small>Historia desde ${esc(date(all[0][0]))}</small>`;
  const days = all.slice(-14), max = Math.max(1,...days.map(([,v])=>v));
  const bars = days.map(([day,v],i) => {
    const h = 25*v/max;
    return `<g><title>${esc(date(day))} · ${num(v)}</title><rect x="${i*7}" y="${26-h}" width="4" height="${h || 1}"/></g>`;
  }).join('');
  return `<svg class="spark" role="img" aria-label="Mediciones diarias: ${days.map(([day,v])=>esc(date(day))+' '+num(v)).join(', ')}" viewBox="0 0 ${days.length*7} 28" preserveAspectRatio="none">${bars}</svg><small>${esc(date(days[0][0]))} – ${esc(date(days.at(-1)[0]))}</small>`;
}
function freshness(value) {
  if(!value) return '<small class="fresh">Sin fecha del recolector</small>';
  const dayOnly=/^\d{4}-\d{2}-\d{2}$/.test(value);
  const hours=dayOnly?(Date.parse(dayKey(data.ahora))-Date.parse(value))/3600000:(Date.parse(data.ahora)-Date.parse(value))/3600000;
  const days=Math.floor(hours/24);
  const age=days>=1?`hace ${days} ${days===1?'día':'días'}`:hours>=1?`hace ${Math.floor(hours)} h`:'hoy';
  return `<small class="fresh ${hours>48?'bad':''}" title="Corte: ${esc(stamp(value))}">Dato de ${age}</small>`;
}
const metricFresh=key=>key.startsWith('redes.')||key.startsWith('play.')?freshness(series(key).at(-1)?.[0]):'';
function metricCard(key,label,symbol,period,value=latest(key)) {
  return `<button class="kpi" data-detail="metric" data-key="${key}"><span class="metric-name">${icon(symbol)}${label}</span><strong>${count(value)}</strong><small>${period}</small>${testingCounts(key)}${metricHistory(key)}${metricFresh(key)}</button>`;
}
function kpis() {
  return '<section class="kpis">'+[[2,'instalacion'],[1,'solicitudes'],[3,'cuentas'],[4,'ejercicio']].map(([i,symbol])=>
    metricCard(steps[i][0],i===4?'Sesiones':steps[i][1],symbol,i===4?'Últimos 7 días':'Acumuladas')).join('')+'</section>';
}
const PLAY='https://play.google.com/console/developers/6516826902763385354/app/4974626724056146255';
// Cada paso: clave de la métrica, qué cuenta, de dónde sale y a dónde lleva (página externa o vista del panel).
const journey = () => [
  ['acceso.respuestas_enviadas','Comentaron «ACCESO»','Les respondimos con el enlace en Instagram, Facebook o YouTube.','Respuesta automática',null,'redes','Ver redes'],
  ['acceso.solicitudes','Pidieron acceso','Dejaron su correo en la página de acceso anticipado.','Formulario',null,'acceso','Ver quiénes son'],
  ['acceso.grupo_miembros','Entraron al grupo','Miembros del Grupo de Google de verificadores. Te incluye a ti.','Grupo de Google',groupUrl,null,'Abrir el grupo'],
  ['play.verificadores_inscritos','Aceptaron ser verificadores','Activaron la prueba cerrada en Google Play. Se necesitan 12.','Google Play Console',PLAY+'/app-dashboard',null,'Abrir Play Console'],
  ['play.instalaciones_28d','Instalaron la app','Instalaciones desde Google Play en los últimos 28 días.','Google Play Console',PLAY+'/statistics',null,'Ver estadísticas en Play'],
  ['app.cuentas','Crearon su cuenta','Cuentas registradas dentro de la app.','Servidor de AXTRONIC',null,'acceso','Ver recorrido por persona'],
  ['app.sesiones_7d','Entrenaron esta semana','Sesiones de ejercicio en los últimos 7 días.','Servidor de AXTRONIC',null,null,'']
];
function funnel() {
  const rows = journey();
  const max = Math.max(1,...rows.map(([k])=>latest(k) ?? 0));
  let prev = null;
  const items = rows.map(([key,label,what,source,url,target,action],i)=>{
    const value = latest(key);
    const bars = value==null ? '' : value < 13 ? Array.from({length:value},(_,j)=>`<rect x="${j*100/Math.max(max,12)}" width="${86/Math.max(max,12)}" height="6" rx="1"/>`).join('') : `<rect width="${100*value/max}" height="6" rx="1"/>`;
    // Si un paso tiene más que el anterior, no es un error: son fuentes distintas y hay gente que entró por otra vía.
    const more = value!=null && prev!=null && value>prev ? '<small class="warn">Más que en el paso anterior: incluye personas que entraron por otra vía.</small>' : '';
    if (value!=null) prev = value;
    const link = url ? external(url,action) : target ? go(target,action) : '';
    return `<li><span class="step-n" aria-hidden="true">${i+1}</span><div class="step-body"><span class="spread"><b>${label}</b><strong>${num(value)}</strong></span>
      <small>${what} <span class="chip">${source}</span> ${metricFresh(key)}</small>${testingCounts(key)}${more}
      <svg aria-hidden="true" viewBox="0 0 100 6" preserveAspectRatio="none">${bars}</svg>${link}</div></li>`;
  }).join('');
  return panel('Del comentario al uso',`<p class="note">Siete pasos, de quien comenta en redes a quien ya entrena. Cada número viene de su propia fuente (se indica en cada paso), así que no son siempre las mismas personas. El recorrido de cada persona está en Acceso.</p><ol class="journey">${items}</ol>`,'captacion');
}
function testingCounts(key) {
  if(key!=='play.verificadores_inscritos') return '';
  const group=latest('acceso.grupo_miembros'), accepted=latest(key);
  return `<span class="testing-counts">${num(group)} en el grupo (te incluye) → ${num(accepted)} aceptaron la prueba en Google Play → ${accepted==null?'faltantes para 12 sin dato':'faltan '+num(Math.max(0,12-accepted))+' para 12'}</span><small>Estar en el grupo no basta: cada persona debe abrir el enlace de la prueba y aceptar.</small>`;
}
function storePath() {
  const n = latest('play.verificadores_inscritos');
  const milestones = [['Prueba cerrada','Activa'],['12 verificadores',n==null?'Sin dato':n>=12?'Meta alcanzada':n+' aceptaron'],['14 días seguidos','Empieza al llegar a 12'],['Pedir producción','Después de los 14 días']];
  return panel('Camino a la tienda',`<div>${testingCounts('play.verificadores_inscritos')}${metricFresh('play.verificadores_inscritos')}</div>
    <a class="points" href="${PLAY}/app-dashboard" target="_blank" rel="noopener noreferrer" aria-label="Abrir Play Console: ${n==null?'sin dato':n} de 12 verificadores">${Array.from({length:12},(_,i)=>`<i class="${n!=null && i<n?'filled':''}">${i+1}</i>`).join('')}</a>
    <p class="note">Google pide que los verificadores sigan inscritos durante 14 días seguidos.</p>
    <ol class="timeline">${milestones.map(([label,status],i)=>`<li class="${i===0 || (i===1 && n>=12)?'done':''}"><button class="plain" data-detail="milestone" data-key="${i}"><b>${label}</b><small>${esc(status)}</small></button></li>`).join('')}</ol>
    <div class="actions">${external(PLAY+'/app-dashboard','Abrir Play Console')}${external(PLAY+'/closed-testing','Ver la prueba cerrada')}${external(groupUrl,'Ver miembros del grupo')}${external(playUrl,'Enlace para invitar verificadores')}</div>`,'store');
}
const external = (url,label) => typeof url==='string' && url.startsWith('https://')
  ? `<a class="action-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : '';
const accessSteps = [['solicito','Pidieron acceso'],['correo','Correo enviado'],['grupo','En el grupo'],['cuenta','Cuenta creada'],['primera_sesion','Primera sesión']];
const people = () => data.accesos ?? [];
const lastStep = p => accessSteps.findLastIndex(([field])=>p[field]);
const dayMs = 86400000;
const isStuck = p => {
  const stage=lastStep(p);
  return stage>=0 && stage<4 && Date.parse(data.ahora)-Date.parse(p[accessSteps[stage][0]])>2*dayMs;
};
let accessFilter='all';
const groupUrl='https://groups.google.com/g/axtronic-acceso/members';
const playUrl='https://play.google.com/apps/testing/com.axtronic.app';
function personCard(p,detail=false) {
  const stage=lastStep(p);
  const next=['Falta enviarle el primer correo.','Ya se envió el correo. Comprueba si entró al grupo.','Ya confirmaste el grupo. Falta registrar una cuenta con este correo.','Ya tiene cuenta. Falta su primera sesión registrada.','Ya hizo su primera sesión. No requiere seguimiento para empezar a entrenar.'];
  const stepsHtml=accessSteps.map(([field,label])=>`<li class="${p[field]?'done':''}"><b>${label}</b><small>${p[field]?esc(stamp(p[field])):field==='grupo'||field==='solicito'?'No se sabe':'Pendiente'}</small></li>`).join('');
  return `<article class="item person"><h3>${detail?esc(p.email):detailButton('person',p.id,p.email)}</h3><small>Origen · ${esc(p.origen || 'Directo')} · Correos enviados: ${num(p.correos)}</small><ol class="stepper">${stepsHtml}</ol><p>${next[stage] ?? 'Sin avance registrado.'}</p><div class="actions">${external(groupUrl,'Abrir miembros del grupo')}<button data-op="grupo" data-id="${esc(p.id)}" data-en="${!p.grupo}">${p.grupo?'Quitar la marca':'Marcar que ya está en el grupo'}</button><a class="action-link" href="mailto:${esc(encodeURIComponent(p.email))}?subject=${esc(encodeURIComponent('Tu acceso anticipado a AXTRONIC'))}">Escribirle</a><button data-copy="${esc(p.email)}">Copiar correo</button>${external(playUrl,'Ver la prueba en Google Play')}</div></article>`;
}
function accessView() {
  const rows=people();
  const filterButton=(key,label,n)=>`<button data-filter="${key}" aria-pressed="${key===accessFilter}">${label} <b>${n}</b></button>`;
  const filtered=rows.filter(p=>accessFilter==='all'||(accessFilter==='stuck'?isStuck(p):String(lastStep(p))===accessFilter));
  return panel('Recorrido de acceso',`<div class="access-stages">${accessSteps.map(([field,label],i)=>filterButton(String(i),label,rows.filter(p=>p[field]).length)).join('')}</div><p>Los totales cuentan cada paso registrado. Toca un paso para ver a quienes llegaron hasta ahí.</p><p>El grupo es abierto. Nadie necesita tu aprobación para entrar. Dale seguimiento a quien se atoró y marca su ingreso cuando lo compruebes.</p><p class="note">El servidor desconoce si instalaron la app o activaron la prueba en Google Play. Si usan otra cuenta de Google en la app, no podemos enlazarla con su solicitud. Solo sabemos que entraron al grupo cuando tú lo marcas.</p>`)+
    panel('Personas',`<div class="actions">${filterButton('all','Todas',rows.length)}${filterButton('stuck','Atoradas',rows.filter(isStuck).length)}</div><div class="people">${filtered.map(p=>personCard(p)).join('') || (rows.length?'<p>Nadie en este paso.</p>':'<p>Cuando llegue la primera solicitud, aquí podrás seguir su recorrido.</p>')}</div>`);
}
function stuckCard() {
  const n=people().filter(isStuck).length;
  return panel('Personas atoradas',`<strong class="big">${n}</strong><p>Con más de dos días desde su último paso registrado y sin primera sesión.</p><button data-ir="acceso" data-access="stuck">Ver seguimiento</button>`);
}
function recItem(r) {
  const a=r.accion;
  let action='';
  switch(a.op) {
    case 'ver_decision': action=detailButton('decision',a.id,'Atender decisión',''); break;
    case 'ver_tarea': action=detailButton('task',a.id,'Revisar tarea',''); break;
    case 'proponer': action=`<button data-op="proponer" data-huella="${esc(a.huella)}">Mandar a la fábrica</button>`; break;
    case 'ver_play': action=external(playUrl,'Abrir la prueba en Google Play')+go('acceso','Dar seguimiento'); break;
    case 'ver_fabrica': action='<button data-ir="fabrica" data-compose>Proponer tarea</button>'; break;
  }
  return `<article class="item">${priority(r.prioridad)}<h3>${detailButton('rec',data.recomendaciones.indexOf(r),r.titulo)}</h3><p>${esc(r.evidencia)}</p>${a.op==='ver_play'?metricFresh('play.verificadores_inscritos'):''}<div class="actions">${action}</div></article>`;
}
const priority = p => p===1 ? chip('Urgente','bad') : p===2 ? chip('Conviene','warn') : chip('Prioridad baja');
function recommendations() {
  const groups = new Map();
  for (const r of data.recomendaciones) {
    if (!groups.has(r.regla)) groups.set(r.regla,[]);
    groups.get(r.regla).push(r);
  }
  const labels = {aplicando_atascada:'respuestas tuyas sin terminar de aplicar',bug_sin_tarea:'bugs sin tarea',revision_esperando:'tareas por revisar'};
  return panel('Recomendaciones',[...groups].map(([key,rows])=>rows.length===1 ? recItem(rows[0]) :
    `<details data-group="${esc(key)}"><summary>${priority(Math.min(...rows.map(r=>r.prioridad)))} ${rows.length} ${Object.hasOwn(labels,key)?labels[key]:'recomendaciones del mismo tipo'}</summary>${rows.map(recItem).join('')}</details>`).join('') || '<p>Todo atendido.</p>','recs');
}
// Todas las medidas físicas están en celdas. El origen de pantalla es el del viewBox.
const narrowPlant = matchMedia('(max-width: 700px)');
function iso(gx, gy, gz=0) {
  return [20*(gx-gy), 10*(gx+gy)-20*gz];
}
const desktopDeck = {
  view:'-525 -282 1050 580',
  floor:[[-13,-13],[13,-13],[13,13],[-13,13]],
  ports:[[-11,4],[-7,0],[-2.5,-4.5],[2,-9],[12.5,.5],[7.5,5.5],[1.5,11.5],[0,2.5]],
  // Puntos de giro intermedios entre dos estaciones consecutivas.
  turns:{3:[[4,-11],[12.5,-2.5]]},
  ramps:{1:[[-4,0]],5:[[6,5.5]]}, direction:[1,1,1,1,-1,-1,-1,1]
};
const mobileDeck = {
  view:'-176 -84 380 688',
  floor:[[-7.9,.5],[1.5,-7.9],[32.8,24.5],[24.5,32.8]],
  ports:[[-2,2],[2,-2],[9,5],[5,9],[17,21],[21,17],[28.5,24.5],[15,9]],
  turns:{1:[[3,-3],[10,4]],3:[[4,10],[16,22]],5:[[22,16],[29.5,23.5]]},
  ramps:{1:[[4,-4],[16,8]],5:[[23,15],[16,8]]}, direction:[1,1,-1,-1,1,1,-1,-1]
};
const plantDeck = () => narrowPlant.matches ? mobileDeck : desktopDeck;
const shift = ([x,y],dx,dy) => [x+dx,y+dy];
const lerp = (a,b,t) => a.map((n,i)=>n+(b[i]-n)*t);
const path2 = points => 'M'+points.map(p=>p.map(n=>+n.toFixed(2)).join(',')).join(' L');
const outline = (pts,z=0) => path2(pts.map(([x,y])=>iso(x,y,z)));
const face = (cls,points) => `<path class="${cls}" d="${path2(points.map(p=>iso(...p)))} Z"/>`;
function prism(x,y,z,w,d,h) {
  const r=x+w, f=y+d, t=z+h;
  return face('iso-left',[[x,f,z],[r,f,z],[r,f,t],[x,f,t]])+
    face('iso-right',[[r,f,z],[r,y,z],[r,y,t],[r,f,t]])+
    face('iso-top',[[x,y,t],[r,y,t],[r,f,t],[x,f,t]]);
}
function stripe(points,cls='machine-trim') {
  return `<path class="${cls}" d="${path2(points.map(p=>iso(...p)))}"/>`;
}
function loadingDock() {
  return prism(-1,-1,0,1.8,1.6,.52)+prism(-1,-1,.52,.32,1.6,.5)+
    face('iso-top',[[.8,-.8,.52],[1.6,-.8,.05],[1.6,.52,.05],[.8,.52,.52]]);
}
function checkpoint() {
  return prism(-1,-.7,0,1.9,1.45,.23)+prism(-.9,-.5,.23,.54,.65,1)+
    prism(-.85,-.43,1.23,2.05,.32,.24)+stripe([[.05,-.1,1.26],[.2,-.1,1.46]]);
}
function shelving() {
  return prism(-1,-.85,0,.23,1.55,1.65)+prism(.65,-.85,0,.23,1.55,1.65)+
    [0,.72,1.48].map(z=>prism(-1,-.85,z,1.9,1.55,.15)).join('');
}
function agentTower(working) {
  const [x,y]=iso(.76,.04,1.5);
  return prism(-1,-.9,0,1.95,1.8,.23)+prism(-.74,-.73,.23,1.5,1.4,1.75)+
    prism(-.8,-.78,1.98,1.62,1.52,.19)+stripe([[-.5,.68,1.45],[.4,.68,1.45]])+
    stripe([[-.5,.68,1.15],[.4,.68,1.15]])+`<circle class="pilot ${working?'lit':''}" cx="${x}" cy="${y}" r="3.3"/>`;
}
function gantry() {
  // Los pilares flanquean la banda en profundidad; la traviesa cruza sobre ella.
  return prism(-1.45,-.22,0,.38,.48,1.95)+prism(1.08,-.22,0,.38,.48,1.95)+
    prism(-1.45,-.22,1.95,2.91,.48,.32);
}
function inspectionBench() {
  return prism(-.6,-.5,0,1.15,.85,.72)+prism(-1,-.75,.72,2,1.55,.22)+
    stripe([[-.72,-.48,.94],[-.72,-.48,1.7],[.05,-.42,1.98]],'lamp-arm')+
    prism(-.1,-.63,1.8,.58,.46,.2);
}
function shippingDock() {
  return prism(-1,-.8,0,2,1.65,.38)+prism(-.9,-.8,.38,1.6,.3,1.38)+
    stripe([[-.62,-.49,1.09],[-.24,-.49,.85],[.38,-.49,1.6]],'verified');
}
function openBin() {
  return prism(-.96,-.86,0,1.92,1.72,.68)+
    face('bin-mouth',[[-.96,-.86,.69],[.96,-.86,.69],[.96,.86,.69],[-.96,.86,.69]])+
    stripe([[-.85,.87,.3],[.83,.87,.3]]);
}
const machines=[loadingDock,checkpoint,shelving,agentTower,gantry,inspectionBench,shippingDock,openBin];
function machine(i,working) { return machines[i](working); }

function deckFloor(corners) {
  // Intersección de cada línea de la retícula con los bordes de la losa.
  const grid=[];
  for(const axis of [0,1]) {
    const values=corners.map(p=>p[axis]);
    for(let n=Math.ceil(Math.min(...values));n<Math.max(...values);n++) {
      const ends=[];
      corners.forEach((a,i)=>{
        const b=corners[(i+1)%4];
        if((a[axis]<=n && n<b[axis])||(b[axis]<=n && n<a[axis]))
          ends.push(lerp(a,b,(n-a[axis])/(b[axis]-a[axis])));
      });
      if(ends.length===2) grid.push(outline(ends));
    }
  }
  return `<path class="slab-edge" d="${outline(corners,-.33)} Z"/><path class="slab" d="${outline(corners)} Z"/><path class="floor-grid" d="${grid.join(' ')}"/>`;
}
// Muestrear las curvas en el suelo permite reutilizar el eje exacto en travel().
function roundedRoute(points) {
  const out=[points[0]];
  for(let i=1;i<points.length-1;i++) {
    const a=points[i-1],b=points[i],c=points[i+1],before=lerp(b,a,.22),after=lerp(b,c,.22);
    for(let j=0;j<=10;j++) {
      const t=j/10;
      out.push(lerp(lerp(before,b,t),lerp(b,after,t),t));
    }
  }
  return [...out,points.at(-1)];
}
function route(deck,from,to) {
  const bend=to===7?deck.ramps[from]:deck.turns[from];
  return roundedRoute([deck.ports[from],...(bend??[]),deck.ports[to]]);
}
const beltHeight=.32;
function conveyor(points,branch) {
  const left=[],right=[];
  points.forEach(([x,y],i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(i+1,points.length-1)];
    const dx=b[0]-a[0],dy=b[1]-a[1],k=(branch ? .38 : .68)/Math.hypot(dx,dy);
    left.push([x-dy*k,y+dx*k]);right.push([x+dy*k,y-dx*k]);
  });
  const rim=left.concat(right.reverse());
  const mid=Math.floor((points.length-1)/2),a=points[mid],b=points[mid+1];
  const [cx,cy]=iso(...lerp(a,b,.5),beltHeight),[dx,dy]=iso(b[0]-a[0],b[1]-a[1]);
  return `<g class="conveyor${branch?' branch':''}"><path class="belt-edge" d="${outline(rim)} Z"/><path class="belt-surface" d="${outline(rim,beltHeight)} Z"/><path class="rollers" d="${outline(points,beltHeight)}"/><path class="direction" transform="translate(${cx} ${cy}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" d="M-4 -3 L2 0 L-4 3"/></g>`;
}
const stateNames={propuesta:'Propuesta',needs_human:'Necesita intervención',aprobada:'Aprobada',en_curso:'En curso',revision:'En revisión',integrada:'Integrada',descartada:'Descartada',rechazada:'Rechazada'};
function stationCaption(i,rows) {
  if(i===0) return 'Origen de propuestas';
  if(i===4) return 'Verificación';
  if(i===1 && rows.length) return 'Aprueba '+rows.length;
  if(i===5 && rows.length) return 'Revisa '+rows.length;
  return rows.length+' '+(rows.length===1?'tarea':'tareas');
}
function control(kind,key,label) {
  return `role="button" tabindex="0" data-detail="${kind}" data-key="${esc(key)}" aria-label="${esc(label)}"`;
}
function badge(y,label,cls) {
  const w=Math.max(26,label.length*8.2+14);
  return `<g class="badge ${cls}" transform="translate(0 ${y})"><rect x="${-w/2}" y="-12" width="${w}" height="20" rx="6"/><text y="3">${esc(label)}</text></g>`;
}
function slot(deck,i,j,n) {
  const offset=n>6?0:((j%3)-(Math.min(n,3)-1)/2)*.64*deck.direction[i];
  return iso(...shift(deck.ports[i],offset,-offset),beltHeight+(n>6?2:Math.floor(j/3))*.59);
}
function cube(mark) {
  return prism(-.32,-.32,0,.64,.64,.59)+`<text class="crate-mark" y="-8.3">${esc(mark)}</text>`;
}
function box(deck,i,t,j,rows) {
  const pile=rows.length>6,[x,y]=slot(deck,i,j,rows.length);
  const delay=stale(t), label=pile?`${rows.length} tareas en ${stations[i][0]}`:[t.titulo,stateNames[t.estado],delay].filter(Boolean).join(' · ');
  const layers=pile?[2,1].map(n=>`<g transform="translate(0 ${n*11.8})">${cube(stateMarks[t.estado])}</g>`).join(''):'';
  return `<g class="crate-anchor ${stateColors[t.estado]} ${(pile?!rows.some(taskMatches):!taskMatches(t))?'dimmed':''}" transform="translate(${x} ${y})" ${control(pile?'station':'task',pile?i:t.id,label)}><title>${esc(label)}</title><g class="crate-slide">${delay?'<ellipse class="held-ring" cy="-3" rx="16" ry="10"/>':''}${layers}${cube(stateMarks[t.estado])}${pile?badge(-27,String(rows.length),'total'):''}</g></g>`;
}
function plantStation(deck,i,compact) {
  const [name,,tone]=stations[i], rows=rowsAt(i), caption=stationCaption(i,rows);
  const port=deck.ports[i],[px,py]=iso(...port);
  const [x,y]=iso(...(i===4?port:shift(port,-1.08,-1.08)));
  const action=(i===1||i===5)&&rows.length>0;
  const halo=action?face('station-halo',[[-1.4,-1.4],[1.4,-1.4],[1.4,1.4],[-1.4,1.4]]):'';
  const captionSvg=action?badge(40,caption,'action'):`<text class="station-caption" y="44">${esc(caption)}</text>`;
  const delayed=rows.filter(stale);
  const boxes=rows.length>6?(delayed.length?delayed:rows).slice(0,1):rows;
  const holds=[...new Set((rows.length>6?boxes:delayed).map(stale).filter(Boolean))];
  const label=compact?badge(19,String(rows.length),'total'):
    `<g transform="translate(0 ${holds.length*16})"><text class="station-name" y="22">${esc(name)}</text>${captionSvg}</g>`;
  return `<g style="--arrival:${i*38}ms;--slide:${-15*deck.direction[i]}px" class="${tone}"><g class="plant-station" ${compact?'':control('station',i,name+' · '+caption)}>
    <g transform="translate(${x} ${y})">${compact?'':halo}<g class="equipment"><g class="landing">${machine(i,i===3&&rows.length>0)}</g></g></g>
    <g transform="translate(${px} ${py})">${label}</g></g>
    ${compact?'':boxes.map((t,j)=>box(deck,i,t,j,rows)).join('')}
    ${compact?'':holds.map((s,j)=>`<text class="held-label" x="${px}" y="${py+15+j*16}">${esc(s)}</text>`).join('')}</g>`;
}
function plantScene(compact) {
  const deck=plantDeck();
  const belts=Array.from({length:6},(_,i)=>conveyor(route(deck,i,i+1),false)).join('');
  const ramps=[1,5].map(i=>conveyor(route(deck,i,7),true)).join('');
  const terminals=[6,7].map(i=>{
    const port=deck.ports[i], d=deck.direction[i];
    return conveyor([shift(port,-d,d),shift(port,d,-d)],i===7);
  }).join('');
  return `<svg class="factory-scene" viewBox="${deck.view}" ${compact?'aria-hidden="true"':'role="group" aria-label="Recorrido de las tareas por la fábrica"'}>${deckFloor(deck.floor)}${ramps}${belts}${terminals}${stations.map((_,i)=>plantStation(deck,i,compact)).join('')}</svg>`;
}
function plant(compact=false) {
  const alt=stations.map(([name],i)=>{
    const rows=rowsAt(i);
    const delays=rows.filter(stale).map(t=>t.titulo+' · '+stale(t));
    return [name,stationCaption(i,rows),...delays].join(' · ');
  }).join('. ')+'.';
  if(compact) return panel('Flujo de la fábrica',`<button class="mini-plant" data-ir="fabrica" aria-label="Abrir fábrica. ${esc(alt)}">${plantScene(true)}</button>`,'flow');
  const keys=Object.entries(stateNames).map(([state,name])=>`<span><b class="${stateColors[state]}">${esc(stateMarks[state])}</b>${esc(name)}</span>`).join('');
  return panel('Planta de la fábrica',plantScene(false)+`<div class="plant-legend" aria-label="Estados de las tareas">${keys}</div><p class="note">${esc(alt)}</p>`);
}
narrowPlant.addEventListener('change',()=>{
  const scene=$('.factory-scene');
  if(!scene) return;
  const focused=document.activeElement;
  const restoreFocus=scene.contains(focused) && focused.dataset.detail;
  scene.outerHTML=plantScene(Boolean(scene.closest('.mini-plant')));
  if(restoreFocus) [...document.querySelectorAll('.factory-scene [data-detail]')].find(el=>el.dataset.detail===focused.dataset.detail&&el.dataset.key===focused.dataset.key)?.focus({preventScroll:true});
});
const taskNext={propuesta:'Aprueba la propuesta o descártala.',needs_human:'Revisa por qué se detuvo y decide si puede continuar.',aprobada:'Espera la pasada de las 03:30 o las 05:30 de la mañana, hora de México, o pide que se ejecute ya: con la PC encendida arranca una sesión en uno o dos minutos.',en_curso:'La fábrica está trabajando. Por ahora no necesitas intervenir.',revision:'Abre el cambio y, después de revisarlo, márcalo como fusionado o recházalo.',integrada:'El cambio ya se integró. No hay acciones pendientes.',rechazada:'El cambio se rechazó. La tarea está cerrada.',descartada:'La propuesta se descartó. La tarea está cerrada.'};
// Trabajos de la app (trabajos.json): una escalera de pasos por tipo; el estado de cada paso es el último evento «paso» con su id.
let jobs=null;
const jobOf=tipo=>{ const d=jobs && typeof tipo==='string' && Object.hasOwn(jobs,tipo) ? jobs[tipo] : null; return d && Array.isArray(d.pasos) ? d : null; };
const stepMarks={pendiente:'○',en_curso:'▶',hecho:'✓',fallo:'×',esperando:'…'};
const stepNames={pendiente:'Pendiente',en_curso:'En curso',hecho:'Hecho',fallo:'Falló',esperando:'Esperando'};
const stepTones={pendiente:'muted',en_curso:'accent',hecho:'ok',fallo:'bad',esperando:'warn'};
function jobLine(t) {
  const def=jobOf(t.trabajo?.tipo);
  if(!def) return '';
  const i=def.pasos.findIndex(p=>p.id===t.paso?.paso);
  const where=i>=0?`paso ${i+1} de ${def.pasos.length} · ${def.pasos[i].nombre}`:t.paso?.paso==='sesion'?(t.paso.estado==='esperando'?'esperando':t.paso.estado)+(t.paso.nota?' · '+t.paso.nota:''):'sin pasos registrados todavía';
  return `<small class="job-line">${esc(def.nombre)} · ${esc(where)}${i>=0&&t.paso?.estado==='esperando'?' · esperando':''}</small>`;
}
function jobLadder(trabajo,events) {
  const def=jobOf(trabajo?.tipo);
  if(!def) return '';
  const last=new Map();
  for(const e of events) if(e.tipo==='paso' && e.detalle && typeof e.detalle==='object') last.set(e.detalle.paso,e.detalle);
  const rows=def.pasos.map(p=>{
    const d=last.get(p.id), st=Object.hasOwn(stepNames,d?.estado)?d.estado:'pendiente';
    return `<li class="step ${stepTones[st]}"><b aria-hidden="true">${stepMarks[st]}</b><span>${esc(p.nombre)}</span> ${chip(stepNames[st],stepTones[st])}${d?.nota?`<small>${esc(d.nota)}</small>`:''}</li>`;
  }).join('');
  // Un paso fuera del catálogo (p. ej. «sesion», del lanzador) se muestra como nota del trabajo.
  const extra=[...last].filter(([id])=>!def.pasos.some(p=>p.id===id)).map(([id,d])=>`<p class="note">${esc(id)} · ${esc(d.estado)}${d.nota?' · '+esc(d.nota):''}</p>`).join('');
  return `<h3>Pasos · ${esc(def.nombre)}${trabajo.ejercicio?' · '+esc(trabajo.ejercicio):''}${trabajo.pieza?' · '+esc(trabajo.pieza):''}${trabajo.rutina?' · '+esc(trabajo.rutina):''}</h3><ol class="ladder">${rows}</ol>${extra}`;
}
const qty=(n,o)=>n==null?'sin dato':Number(n).toLocaleString('es-MX',o);
const usage=r=>r.cantidad==null?'sin dato':r.unidad==='usd'?'USD '+qty(r.cantidad,{maximumFractionDigits:4}):`${qty(r.cantidad)} ${r.unidad}${r.usd==null?'':' · USD '+qty(r.usd,{maximumFractionDigits:4})}`;
function taskUsage(rows) {
  if(!rows?.length) return '<h3>Consumo de esta tarea</h3><p>Sin consumo registrado.</p>';
  return `<h3>Consumo de esta tarea</h3><ul class="fin-list">${rows.map(r=>`<li>${esc(r.proveedor)}${r.cuenta?' · '+esc(r.cuenta):''} · ${esc(usage(r))} · ${esc(stamp(r.at))}</li>`).join('')}</ul>`;
}
function taskActions(t) {
  const move = (state,label,primary=false)=>`<button class="${primary?'primary':''}" data-op="mover" data-id="${esc(t.id)}" data-a="${state}">${label}</button>`;
  if (['propuesta','needs_human'].includes(t.estado)) return ['Aprobar',move('aprobada','Aprobar',true),move('descartada','Descartar')];
  // «Ejecutar ahora» (D43): deja el pedido; la PC lo recoge y arranca una sesión para la tarea.
  if (t.estado==='aprobada' || (t.estado==='en_curso' && t.trabajo && (!t.paso || t.paso.estado==='esperando'))) {
    const label=t.estado==='aprobada'?'Ejecutar ahora':'Relanzar';
    const sinGemini=jobOf(t.trabajo?.tipo)?.gemini==='video' && Array.isArray(data.consumo?.gemini_libres) && !data.consumo.gemini_libres.length;
    const secondary=t.estado==='aprobada'?move('descartada','Descartar'):'';
    if(t.ejecutar) return ['', '', chip(sinGemini?'Pedida · espera una cuenta de Gemini libre':'Pedida · la PC la arranca en uno o dos minutos','accent')+secondary];
    return [label,`<button class="primary" data-op="ejecutar" data-id="${esc(t.id)}">${label}</button>`,secondary];
  }
  if (t.estado==='revision') return ['Marcar fusionada',move('integrada','Marcar fusionada',true),move('rechazada','Rechazar')];
  return ['','',''];
}
function taskCard(t,detail=false,expanded=false) {
  const [,primary,secondary]=taskActions(t);
  const state = {needs_human:'Te necesita',descartada:'Descartada',rechazada:'Rechazada'};
  return `<article class="item" tabindex="-1" ${detail===true?'':`id="item-${esc(t.id)}"`}>${chip(segmentName(t.segmento),'accent')} ${chip(t.linea)} ${t.severidad?chip(t.severidad,'warn'):''} ${Object.hasOwn(state,t.estado)?chip(state[t.estado],'warn'):''}
    <h3>${expanded?esc(t.titulo):detailButton('task',t.id,cleanTitle(t.titulo))}</h3><small>${esc(date(t.updated_at))} · ${esc(t.estado)} ${esc(stale(t))}</small>${jobLine(t)}
    ${expanded && t.spec?`<h4>Pedido completo</h4><p class="lines">${esc(t.spec)}</p>`:''}${expanded?segmentSelector(t):''}<h4>Qué puedes hacer</h4><p>${esc(Object.hasOwn(taskNext,t.estado)?taskNext[t.estado]:'Consulta el historial de la tarea.')}</p><div class="actions">${/^factory\/[a-z0-9-]{1,60}$/.test(t.rama)?external('https://github.com/axtronic/axtronic/tree/'+t.rama,'Ver la rama'):''}${external(t.pr,'Ver el cambio')}${primary}${secondary}</div></article>`;
}
const segmentKeys=['app','diseno','reloj','datos','seguridad','redes','publicacion','finanzas','legal','fabrica'];
let team=null, factorySegment='', openTasksOnly=false, sessionSegment='', sessionFilter='';
const segmentInfo=key=>team?.segmentos.find(s=>s.clave===key);
const segmentName=key=>segmentInfo(key)?.nombre || key || 'Sin segmento';
const openTask=t=>!t.closed_at && !['integrada','rechazada','descartada'].includes(t.estado);
const flowTypes={
  entrada:['Entrada','muted','solicitudes'], agente:['Agente','accent','agente'],
  humano:['Te toca','warn','cuentas'], puerta:['Verificación automática','deep','puerta'],
  dispositivo:['Prueba en dispositivo','deep','dispositivo'], salida:['Salida','ok','salida']
};
const flowActions={
  aprobar:'Aprueba la propuesta o descártala.', ejecutar:'La tarea aprobada está lista para ejecutarse. Puedes pedir que arranque ahora.',
  revisar:'Revisa el cambio y registra tu decisión.', decidir:'Revisa lo pendiente y decide si el trabajo puede continuar.',
  ninguna:'Consulta las tareas de esta etapa.'
};
const flowTypeActions={
  entrada:'Registra la solicitud con su contexto.', agente:'El responsable realiza el trabajo de esta etapa.',
  humano:'Revisa las tareas que esperan tu intervención.', puerta:'Comprueba que las verificaciones pasen antes de continuar.',
  dispositivo:'Prueba el cambio en el dispositivo indicado y registra el resultado.', salida:'Las tareas integradas en los últimos siete días aparecen aquí.'
};
const flowType=n=>Object.hasOwn(flowTypes,n.tipo)?flowTypes[n.tipo]:flowTypes.entrada;
let flows=[], flowSegment='', flowSort='stage', flowDescending=false;
const flowColor=f=>/^#[0-9a-f]{6}$/i.test(f.color)?esc(f.color):'var(--muted)';
const flowLink=(f,body,cls)=>`<button class="${cls}" data-ir="flujos" data-segment="${esc(f.segmento)}" style="--segment-color:${flowColor(f)}">${body}</button>`;
const flowName=f=>`<i class="segment-dot" aria-hidden="true"></i><span>${esc(f.nombre || segmentName(f.segmento))}</span>`;
const closedTime=t=>Date.parse(t.closed_at || t.updated_at);
function flowNode(f,t) {
  if(openTask(t)) return f.nodos.find(n=>n.pasos?.includes(t.paso?.paso)) ?? f.nodos.find(n=>n.estados?.includes(t.estado));
  const age=Date.parse(data.ahora)-closedTime(t);
  if(t.estado==='integrada' && age>=0 && age<=7*dayMs) return f.nodos.find(n=>n.tipo==='salida');
}
function flowSnapshot(f) {
  const rows=data.tareas.filter(t=>t.segmento===f.segmento).map(t=>({t,node:flowNode(f,t)}));
  const opened=rows.filter(({t})=>openTask(t));
  const at=new Map(f.nodos.map(n=>[n,[]]));
  for(const {t,node} of rows) if(node) at.get(node).push(t);
  return {opened,at,attention:opened.filter(({node})=>node?.tipo==='humano').length};
}
function flowOrphans() {
  const segments=new Set(flows.map(f=>f.segmento));
  const n=data.tareas.filter(t=>openTask(t) && !segments.has(t.segmento)).length;
  return n?`<div class="flow-orphans"><span>${n} ${n===1?'tarea sin flujo':'tareas sin flujo'}</span><a href="#fabrica">Ver en Fábrica</a></div>`:'';
}
function todayFlows() {
  const rows=flows.map(f=>{
    const {opened,at,attention}=flowSnapshot(f);
    if(!opened.length) return '';
    const stages=f.nodos.map(n=>{
      const total=at.get(n).length;
      return `<i class="${total?'filled':''}" title="${esc(n.nombre)} · ${total}"></i>`;
    }).join('');
    const occupied=f.nodos.filter(n=>at.get(n).length).map(n=>n.nombre);
    return flowLink(f,`<span class="flow-link-name">${flowName(f)}</span><span class="flow-mini" role="img" aria-label="${esc(occupied.length?'Etapas con tareas: '+occupied.join(', '):'Sin tareas asignadas a etapas')}">${stages}</span><b class="${attention?'warn':'muted'}">Te toca ${attention}</b>`,'today-flow-row');
  }).join('');
  return panel('Flujos',rows || `<p>${flows.length?'Sin tareas abiertas en los flujos.':'Catálogo de flujos no disponible.'}</p>`,'today-flows');
}
function flowLayout(f,mobile) {
  const edges=f.aristas.filter(([a,b])=>f.nodos.some(n=>n.id===a) && f.nodos.some(n=>n.id===b));
  const main=[...new Set(edges.filter(edge=>!edge[2]).flatMap(([a,b])=>[a,b]))];
  if(!main.length && f.nodos.length) main.push(f.nodos[0].id);
  const branches=f.nodos.filter(n=>!main.includes(n.id));
  const returns=edges.filter(edge=>edge[2]);
  const along=mobile?76:180, across=mobile?180:76, stride=along+(mobile?42:48);
  const pad=16, laneStart=pad+across+24, laneGap=25;
  const anchors=new Map(main.map((id,i)=>[id,[pad+i*stride,pad]]));
  const occupied=new Set();
  for(const n of branches) {
    const link=returns.find(([a,b])=>(a===n.id && main.includes(b)) || (b===n.id && main.includes(a)));
    let i=link?main.indexOf(link[0]===n.id?link[1]:link[0]):0;
    while(occupied.has(i)) i++;
    occupied.add(i);
    anchors.set(n.id,[pad+i*stride,laneStart+returns.length*laneGap+12]);
  }
  const span=Math.max(main.length,...Array.from(occupied,i=>i+1),1);
  const length=2*pad+(span-1)*stride+along;
  const depth=branches.length?laneStart+returns.length*laneGap+12+across+pad:
    returns.length?laneStart+returns.length*laneGap+8:2*pad+across;
  const point=(u,v)=>mobile?[v,u]:[u,v];
  const pair=(u,v)=>point(u,v).join(' ');
  const positions=new Map([...anchors].map(([id,[u,v]])=>[id,point(u,v)]));
  let returnIndex=0;
  const wires=edges.map(([a,b,label])=>{
    const [u1,v1]=anchors.get(a),[u2,v2]=anchors.get(b);
    if(!label) {
      const start=u1+along, mid=(start+u2)/2;
      return {a,b,d:`M${pair(start,v1+across/2)} C${pair(mid,v1+across*.72)} ${pair(mid,v2+across*.28)} ${pair(u2,v2+across/2)}`};
    }
    const lane=laneStart+returnIndex*laneGap;
    const offset=(returnIndex++-(returns.length-1)/2)*10;
    const aligned=u1===u2;
    const start=u1+along/2+offset-(aligned?12:0), end=u2+along/2+offset+(aligned?12:0);
    const from=v1===pad?v1+across:v1, to=v2===pad?v2+across:v2;
    const direction=Math.sign(end-start);
    const bend=Math.min(20,Math.abs(end-start)/3);
    const d=`M${pair(start,from)} Q${pair(start,lane)} ${pair(start+direction*bend,lane)} L${pair(end-direction*bend,lane)} Q${pair(end,lane)} ${pair(end,to)}`;
    return {a,b,label,d,at:point((start+end)/2+(aligned?26:0),lane-5)};
  });
  const [width,height]=point(length,depth);
  return {positions,wires,width,height,mobile};
}
function flowCanvas(f,at) {
  const wide=flowLayout(f,false), narrow=flowLayout(f,true);
  const active=new Set(f.nodos.filter(n=>n.tipo==='agente' && at.get(n).some(t=>t.estado==='en_curso')).map(n=>n.id));
  function lines(layout) {
    const id=layout.mobile?'flow-arrow-narrow':'flow-arrow-wide';
    const paths=layout.wires.map(w=>`<path d="${w.d}" class="flow-wire ${w.label?'return':''}" marker-end="url(#${id})"/>${active.has(w.b)?`<path d="${w.d}" class="flow-wire running"/>`:''}`).join('');
    const labels=layout.wires.filter(w=>w.label).map(({at:[x,y],label})=>
      `<text transform="translate(${x} ${y})${layout.mobile?' rotate(90)':''}">${esc(label)}</text>`).join('');
    return `<svg class="flow-lines ${layout.mobile?'narrow':'wide'}" aria-hidden="true" width="${layout.width}" height="${layout.height}"><defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z"/></marker></defs>${paths}${labels}</svg>`;
  }
  const ordered=[...wide.positions.keys()].map(id=>f.nodos.find(n=>n.id===id));
  const nodes=ordered.map(n=>{
    const [label,tone,symbol]=flowType(n);
    const [x,y]=wide.positions.get(n.id), [mx,my]=narrow.positions.get(n.id);
    const total=at.get(n).length;
    const attention=n.tipo==='humano' && total>0;
    return `<button class="flow-node ${tone} ${active.has(n.id)?'working':''} ${attention?'needed':''}" style="--x:${x}px;--y:${y}px;--mx:${mx}px;--my:${my}px" data-detail="flow-node" data-key="${esc(n.id)}" aria-label="${esc([n.nombre,label,n.quien,total+' tareas'].filter(Boolean).join(' · '))}"><span class="flow-node-icon">${icon(symbol)}</span><span class="flow-node-copy"><b title="${esc(n.nombre)}">${esc(n.nombre)}</b><small title="${esc(n.quien)}">${esc(n.quien)}</small></span><span class="flow-node-count">${attention?'Te toca · ':''}${total}</span></button>`;
  }).join('');
  return `<div id="flow-canvas" class="flow-canvas" data-flow-canvas="${esc(f.segmento)}" role="region" tabindex="0" aria-label="Diagrama de ${esc(f.nombre)}"><div class="flow-sheet" style="--w:${wide.width}px;--h:${wide.height}px;--mw:${narrow.width}px;--mh:${narrow.height}px">${lines(wide)}${lines(narrow)}${nodes}</div></div>`;
}
function flowTable(rows) {
  const columns=[['stage','Etapa'],['title','Tarea'],['state','Estado'],['age','Antigüedad'],['action','Acción']];
  const list=rows.map(({t,node})=>{
    const [label,button]=taskActions(t);
    return {t,stage:node?.nombre ?? 'Sin etapa',title:cleanTitle(t.titulo),state:Object.hasOwn(stateNames,t.estado)?stateNames[t.estado]:t.estado,age:Date.parse(t.updated_at)||0,action:label || 'Abrir',button};
  });
  const collator=new Intl.Collator('es-MX',{numeric:true});
  const dir=flowDescending?-1:1;
  list.sort((a,b)=>dir*(flowSort==='age'?b.age-a.age:collator.compare(a[flowSort],b[flowSort])) || collator.compare(a.title,b.title));
  const cells=list.map(r=>{
    const tone=Object.hasOwn(stateColors,r.t.estado)?stateColors[r.t.estado]:'muted';
    const values=[esc(r.stage),detailButton('task',r.t.id,r.title),chip(r.state,tone),esc(sessionAge(r.t.updated_at)),r.button || detailButton('task',r.t.id,r.action,'')];
    return `<tr role="row">${values.map((value,i)=>`<td role="cell"><span class="flow-cell-label" aria-hidden="true">${columns[i][1]}</span><span>${value}</span></td>`).join('')}</tr>`;
  }).join('');
  return panel('Tareas abiertas de este flujo',list.length?`<table class="flow-table" role="table" aria-label="Tareas abiertas de este flujo"><thead role="rowgroup"><tr role="row">${columns.map(([key,label])=>{
    const selected=flowSort===key;
    const ascending=!flowDescending;
    return `<th role="columnheader" scope="col" ${selected?`aria-sort="${ascending?'ascending':'descending'}"`:''}><button data-flow-sort="${key}">${label} <span aria-hidden="true">${selected?(ascending?'↑':'↓'):'↕'}</span></button></th>`;
  }).join('')}</tr></thead><tbody role="rowgroup">${cells}</tbody></table>`:'<p>Sin tareas abiertas en este flujo.</p>','flow-task-list');
}
function flowsView() {
  const f=flows.find(row=>row.segmento===flowSegment) ?? flows[0];
  const orphans=flowOrphans();
  if(!f) return panel('Flujos','<p>Catálogo de flujos no disponible.</p>'+orphans);
  flowSegment=f.segmento;
  const {opened,at}=flowSnapshot(f);
  const tabs=flows.map(row=>{
    const snap=flowSnapshot(row);
    return `<button data-flow-tab="${esc(row.segmento)}" aria-pressed="${row===f}" style="--segment-color:${flowColor(row)}"><span class="flow-link-name">${flowName(row)}</span><small>${snap.opened.length} abiertas <span class="${snap.attention?'warn':''}">· Te toca ${snap.attention}</span></small></button>`;
  }).join('');
  const legend=Object.values(flowTypes).map(([label,tone,symbol])=>`<span>${icon(symbol).replace('class="icon"',`class="icon ${tone}"`)}${label}</span>`).join('');
  return `<div class="flow-tabs" role="group" aria-label="Segmentos de Flujos">${tabs}</div>${orphans}`+
    panel(esc(f.nombre),flowCanvas(f,at)+`<div class="flow-legend" aria-label="Tipos de etapa">${legend}</div>`,'flow-diagram')+flowTable(opened);
}
function flowDetail(key) {
  const f=flows.find(row=>row.segmento===flowSegment);
  const n=f?.nodos.find(node=>node.id===key);
  if(!n) return;
  const [label,tone]=flowType(n);
  const rows=flowSnapshot(f).at.get(n);
  const action=Object.hasOwn(flowActions,n.accion)?flowActions[n.accion]:Object.hasOwn(flowTypeActions,n.tipo)?flowTypeActions[n.tipo]:flowActions.ninguna;
  showDetail(n.nombre,chip(label,tone)+`<p><b>Quién</b> · ${esc(n.quien || 'Sin responsable registrado')}</p><h3>Qué se espera aquí</h3><p>${esc(action)}</p><h3>Tareas · ${rows.length}</h3>${rows.map(t=>taskCard(t,true)).join('') || '<p>Sin tareas en esta etapa.</p>'}`);
}
const chartStates=[['propuesta','var(--warn)'],['aprobada','var(--accent)'],['en_curso','var(--deep)'],['revision','#A78BFA'],['needs_human','var(--bad)']];
const chartSvg=(width,height,title,description,marks)=>`<svg class="factory-chart" role="img" aria-label="${esc(title)}" viewBox="0 0 ${width} ${height}"><title>${esc(title)}</title><desc>${esc(description)}</desc>${marks}</svg>`;
function factoryDonut(groups) {
  const rows=groups.filter(g=>g.tasks.length), total=rows.reduce((n,g)=>n+g.tasks.length,0);
  let offset=0;
  const slices=rows.map(g=>{
    const size=100*g.tasks.length/total;
    const mark=`<circle cx="86" cy="84" r="62" transform="rotate(-90 86 84)" pathLength="100" stroke="${flowColor(g)}" stroke-dasharray="${size} 100" stroke-dashoffset="${-offset}"><title>${esc(g.nombre)} · ${g.tasks.length} abiertas</title></circle>`;
    offset+=size;
    return mark;
  }).join('');
  const legend=rows.map(g=>{
    const text=`<span class="flow-link-name">${flowName(g)}</span><b>${g.tasks.length}</b>`;
    return g.hasFlow?flowLink(g,text,'chart-legend-link'):`<span class="chart-legend-link" style="--segment-color:${flowColor(g)}">${text}</span>`;
  }).join('');
  const mark=`<g class="chart-donut"><circle cx="86" cy="84" r="62" stroke="var(--border)"/>${slices}</g><text class="chart-total" x="86" y="86" text-anchor="middle">${total}</text><text x="86" y="105" text-anchor="middle">abiertas</text>`;
  return panel('Abiertas por segmento',`<div class="chart-donut-layout">${chartSvg(172,168,'Tareas abiertas por segmento',rows.map(g=>g.nombre+': '+g.tasks.length).join('; ') || 'Cero tareas abiertas.',mark)}<div class="chart-legend">${legend || '<small>Sin tareas abiertas.</small>'}</div></div>`,'chart-module');
}
const chartTicks=max=>{
  const step=Math.ceil(Math.max(1,max)/4);
  return Array.from({length:Math.ceil(max/step)+1},(_,i)=>i*step);
};
function factoryDaily() {
  const today=Date.parse(dayKey(data.ahora));
  const days=new Map(Array.from({length:14},(_,i)=>[new Date(today-(13-i)*dayMs).toISOString().slice(0,10),0]));
  for(const t of data.tareas) {
    if(t.estado!=='integrada' || !Number.isFinite(closedTime(t))) continue;
    const day=dayKey(t.closed_at || t.updated_at);
    if(days.has(day)) days.set(day,days.get(day)+1);
  }
  const values=[...days];
  const total=values.reduce((n,[,v])=>n+v,0);
  const ticks=chartTicks(Math.max(1,...days.values())), max=ticks.at(-1);
  const base=119, height=91, x0=30, stride=21;
  const axis=ticks.map(v=>{
    const y=base-height*v/max;
    return `<path class="chart-grid" d="M${x0} ${y}H326"/><text x="24" y="${y+4}" text-anchor="end">${v}</text>`;
  }).join('');
  const bars=values.map(([day,v],i)=>{
    const x=x0+i*stride+stride/2,h=height*v/max;
    return `<rect x="${x-6}" y="${base-(h||2)}" width="12" height="${h||2}" rx="2" fill="${v?'var(--ok)':'var(--border)'}"><title>${esc(date(day))} · ${v} integradas</title></rect>${total<10 && v?`<text x="${x}" y="${base-h-5}" text-anchor="middle">${v}</text>`:''}<text x="${x}" y="138" text-anchor="middle">${esc(day.slice(-2))}</text>`;
  }).join('');
  const period=esc(date(values[0][0])+' – '+date(values.at(-1)[0]));
  return panel('Integradas en los últimos 14 días',chartSvg(338,147,'Tareas integradas por día',values.map(([day,v])=>date(day)+': '+v).join('; '),axis+bars)+`<small>${period} · ${total} ${total===1?'integrada':'integradas'}</small>`,'chart-module');
}
function factoryStack(groups) {
  const rows=groups.map(g=>({...g,counts:chartStates.map(([state])=>g.tasks.filter(t=>t.estado===state).length)}));
  const summed=row=>row.counts.reduce((a,b)=>a+b,0);
  const total=rows.reduce((n,row)=>n+summed(row),0);
  const ticks=chartTicks(Math.max(1,...rows.map(summed))),max=ticks.at(-1);
  const x0=124, width=187, height=rows.length*22+14;
  const axis=ticks.map(v=>{
    const x=x0+width*v/max;
    return `<path class="chart-grid" d="M${x} 5V${height-9}"/><text x="${x}" y="${height+5}" text-anchor="middle">${v}</text>`;
  }).join('');
  const bars=rows.map((r,i)=>{
    const y=i*22+8;
    let x=x0;
    const marks=r.counts.map((n,j)=>{
      if(!n) return '';
      const [state,color]=chartStates[j],w=width*n/max;
      const bar=`<rect x="${x}" y="${y}" width="${w}" height="13" fill="${color}"><title>${esc(r.nombre)} · ${esc(stateNames[state])} · ${n}</title></rect>`;
      x+=w;
      return bar;
    }).join('');
    const name=r.nombre.length>20?r.nombre.slice(0,19)+'…':r.nombre;
    return `<text x="0" y="${y+11}"><title>${esc(r.nombre)}</title>${esc(name)}</text>${marks}${total<10?`<text x="${x+5}" y="${y+11}">${summed(r)}</text>`:''}`;
  }).join('');
  const description=rows.map(r=>r.nombre+': '+r.counts.map((n,i)=>stateNames[chartStates[i][0]]+' '+n).join(', ')).join('; ');
  const legend=`<div class="flow-legend">${chartStates.map(([state,color])=>`<span><i class="segment-dot" style="--segment-color:${color}" aria-hidden="true"></i>${esc(stateNames[state])}</span>`).join('')}</div>`;
  return panel('Estados abiertos por segmento',rows.length?chartSvg(338,height+12,'Estados abiertos por segmento',description,axis+bars)+legend:'<p>Sin tareas abiertas.</p>','chart-module');
}
function factoryCharts() {
  const groups=new Map(flows.map(f=>[f.segmento,{...f,nombre:f.nombre || segmentName(f.segmento),hasFlow:true,tasks:[]}]));
  for(const t of data.tareas.filter(openTask)) {
    if(!groups.has(t.segmento)) groups.set(t.segmento,{nombre:segmentName(t.segmento),tasks:[]});
    groups.get(t.segmento).tasks.push(t);
  }
  const rows=[...groups.values()];
  return '<section class="factory-charts" aria-label="Actividad de la fábrica">'+factoryDonut(rows)+factoryDaily()+factoryStack(rows)+'</section>';
}
const taskMatches=t=>(!factorySegment || t.segmento===factorySegment) && (!openTasksOnly || openTask(t));
function segmentSelector(t) {
  const options=segmentKeys.map(key=>`<option value="${esc(key)}" ${key===t.segmento?'selected':''}>${esc(segmentName(key))}</option>`).join('');
  return `<p>La atiende: ${esc(segmentInfo(t.segmento)?.agente || 'Sin agente registrado')}</p><label for="segmento-tarea">Cambiar segmento</label><div class="actions"><select id="segmento-tarea">${t.segmento?'':'<option selected disabled>Elige un segmento</option>'}${options}</select><button data-op="segmentar" data-id="${esc(t.id)}">Guardar segmento</button></div>`;
}
const autoOn=()=>data.ajustes?.['fabrica.auto']?.activa===true;
function autoSwitch() {
  return panel('Trabajos automáticos'+info('fabrica.auto'),`<div class="actions"><button role="switch" class="switch" aria-checked="${autoOn()}" data-op="auto" data-activa="${!autoOn()}"><i aria-hidden="true"></i>${autoOn()?'Encendidos':'Apagados'}</button></div><small>Encendidos: la fábrica hace sola los trabajos aprobados. Apagados, esperan a que pulses «Ejecutar ahora».</small>`);
}
function jobPicker() {
  if(!jobs) return '';
  const options=Object.entries(jobs).map(([k,j])=>`<option value="${esc(k)}">${esc(j.nombre)}</option>`).join('');
  return `<label for="tipo-trabajo">Tipo de trabajo</label><select id="tipo-trabajo"><option value="">Ninguno (tarea normal)</option>${options}</select><small>Un trabajo pedido aquí queda aprobado; la fábrica lo hace sola si "Trabajos automáticos" está encendido</small><div id="campo-ejercicio" hidden><label for="ejercicio-trabajo">Ejercicio o rutina (minúsculas, números y guiones)</label><input id="ejercicio-trabajo" maxlength="60" autocomplete="off" placeholder="sentadilla-bulgara"></div>`;
}
function factory() {
  const lanes=stations.map(([name,states,tone],i)=>{
    if(!states.length) return '';
    const rows=rowsAt(i).filter(taskMatches);
    return `<section class="lane"><h2><button class="plain spread" data-detail="station" data-key="${i}"><i class="${tone}"></i>${name}<b>${rows.length}</b></button></h2>${rows.map(t=>taskCard(t)).join('') || '<small>Sin tareas</small>'}</section>`;
  }).join('');
  const others=data.tareas.filter(t=>stageOf(t.estado)<0 && taskMatches(t));
  const filters=['',...segmentKeys].map(k=>`<button data-factory-segment="${esc(k)}" aria-pressed="${factorySegment===k}">${esc(k?segmentName(k):'Todos')}</button>`).join('');
  const ready=data.tareas.filter(t=>t.estado==='aprobada' && !t.ejecutar).length;
  return plant()+factoryCharts()+(ready?`<div class="actions"><button class="primary" data-op="ejecutar">${ready===1?'Ejecutar ahora la tarea aprobada':'Ejecutar ahora las '+ready+' aprobadas'}</button><small>Con la PC encendida, arranca una sesión por tarea, de una en una.</small></div>`:'')+`<h2>Vista de lista</h2><div class="actions" role="group" aria-label="Filtrar tareas por segmento">${filters}</div><button class="scope" data-open-tasks aria-pressed="${openTasksOnly}">Solo tareas abiertas</button>`+'<section class="board" aria-label="Tablero de tareas">'+lanes+(others.length?panel('Otros estados',others.map(t=>taskCard(t)).join('')):'')+'</section>'+
    autoSwitch()+panel('Pedir algo nuevo','<label for="nueva">¿Qué quieres cambiar y dónde?</label><textarea id="nueva" rows="3" maxlength="20000"></textarea><small>Puede ser largo: la primera línea queda como título y el resto se guarda entero.</small>'+jobPicker()+'<button class="primary" data-op="nueva">Proponer tarea</button>');
}
function decision(d,detail=false) {
  const age = Math.max(0, Math.floor((new Date(data.ahora)-new Date(d.created_at))/86400000));
  const options = d.opciones ?? [];
  const prefix=detail===true?'detalle-':'';
  const wait = d.estado==='pendiente';
  return `<article class="module decision" tabindex="-1" id="${prefix}item-${esc(d.id)}">${wait?`<small>${num(age)} ${age===1?'día':'días'} esperando</small><div class="age"><i class="${age>=7?'bad':age>=3?'warn':'accent'}" style="width:${100*(age+1)/(age+7)}%"></i></div>`:d.estado==='respondida'?answeredNote(d):chip(d.estado)}
    <h3>${detail===true?esc(d.titulo):detailButton('decision',d.id,d.titulo)}</h3><p>${esc(d.contexto)}</p>${wait?`<label for="${prefix}c-${esc(d.id)}">Comentario opcional</label><textarea id="${prefix}c-${esc(d.id)}" data-comment rows="2"></textarea>
    <div class="actions">${options.map((o,i)=>`<button class="${i?'':'primary'}" data-op="decidir" data-id="${esc(d.id)}" data-opcion="${esc(o)}">${esc(o)}</button>`).join('')}</div>`:d.respuesta?`<p>Elegiste: ${esc(d.respuesta.opcion)}</p>`:''}
    ${d.resolucion?`<p>Qué se hizo · ${esc(d.resolucion)}</p>`:''}
    <div class="actions">${(d.enlaces??[]).map(e=>e.doc?detailButton('documento',e.doc,e.texto,''):external(e.url,e.texto)).join('')}</div>
    ${d.estado!=='resuelta'?`<label for="${prefix}r-${esc(d.id)}">Qué se hizo (opcional)</label><textarea id="${prefix}r-${esc(d.id)}" data-resolution maxlength="2000" rows="2"></textarea>`:''}
    <div class="actions">${d.estado!=='resuelta'?`<button data-op="resolver_decision" data-id="${esc(d.id)}">${wait?'Ya está resuelta':'Marcar resuelta'}</button>`:''}${wait?'':`<button data-op="reabrir_decision" data-id="${esc(d.id)}">Reabrir</button>`}</div></article>`;
}
const sessions=()=>data.sesiones ?? [];
const sessionTitle=s=>cleanTitle(s.tema) || 'Sin instrucción todavía';
const elapsed=s=>Math.max(0,Date.parse(data.ahora)-Date.parse(s.ultima));
const lostSignal=s=>s.estado==='trabajando' && (!Number.isFinite(elapsed(s)) || elapsed(s)>30*60000);
const working=s=>s.estado==='trabajando' && !lostSignal(s);
const activeSession=s=>working(s) || s.estado==='esperando';
// La revisión del borrador se contesta a la sesión del trabajo (rama factory/<id>): «Decidir» no la muestra.
function videoReviewActions(task) {
  const s=sessions().find(x=>x.rama===`factory/${task.id}` && x.estado==='esperando');
  if(!s) return go('sesiones','Ir a la sesión');
  if(sentAnswer(s)) return `<small class="accent">Respuesta enviada · «${esc(sentAnswer(s).texto)}». Con la PC encendida, la sesión la recibe en uno o dos minutos.</small>`;
  return `<span data-session="${esc(s.id)}"><button class="primary" data-op="ordenar" data-text="Apruebo el borrador: sigue con el render final, el sonido, la portada y las 6 redes.">Apruebo el borrador</button></span>${sessionLink(s.segmento,'Pedir cambios','esperando',s.id)}`;
}
function sessionLink(segment,label,filter='',id='') {
  return `<button data-ir="sesiones" data-segment="${esc(segment)}" data-session-state="${esc(filter)}" data-target="${esc(id)}">${esc(label)}</button>`;
}
function taskLink(segment,label,open=false) {
  return `<button data-ir="fabrica" data-segment="${esc(segment)}" ${open?'data-only-open':''}>${esc(label)}</button>`;
}
function sessionSummary() {
  const rows=sessions();
  const silent=rows.filter(lostSignal).length;
  return panel('Sesiones',`<p><b>${rows.filter(working).length}</b> trabajando ahora · <b>${rows.filter(s=>s.estado==='esperando').length}</b> esperándote${silent?' · '+num(silent)+' sin señal':''}</p>${go('sesiones','Ver sesiones')}`);
}
function sessionAge(time) {
  const minutes=Math.max(0,Math.floor((Date.parse(data.ahora)-Date.parse(time))/60000));
  return !Number.isFinite(minutes)?'Sin fecha':minutes<1?'hace menos de 1 min':minutes<60?`hace ${minutes} min`:minutes<1440?`hace ${Math.floor(minutes/60)} h`:`hace ${Math.floor(minutes/1440)} ${minutes<2880?'día':'días'}`;
}
function sessionStatus(s) {
  let status=chip('Terminada');
  if(working(s)) status=chip('Trabajando','ok signal');
  if(lostSignal(s)) status=chip('Sin señal','bad');
  if(s.estado==='esperando') status=chip('Esperándote','warn');
  return status;
}
const queued=s=>(s.ordenes ?? []).filter(o=>o.estado==='pendiente').length;
// Las respuestas que la sesión dejó junto a su pregunta: cada botón la manda como instrucción. Llega cuando la sesión vuelve a moverse.
// Con una respuesta ya en cola no se ofrecen más botones: sin esto el dueño pulsó tres veces la misma (2026-11-22).
const sentAnswer=s=>(s.ordenes ?? []).find(o=>o.estado==='pendiente');
const sessionAnswers=s=>s.estado==='esperando' && sentAnswer(s)?`<small class="accent">Respuesta enviada · «${esc(sentAnswer(s).texto)}». Con la PC encendida, la sesión la recibe en uno o dos minutos.</small>`:s.estado==='esperando' && s.opciones?.length?`<div class="actions session-answers" data-session="${esc(s.id)}" role="group" aria-label="Responder a la sesión">${s.opciones.map((o,i)=>`<button class="${i?'':'primary'}" data-op="ordenar" data-text="${esc(o)}">${esc(o)}</button>`).join('')}</div><small>Con la PC encendida, tu respuesta despierta a la sesión en uno o dos minutos.</small>`:'';
const sessionQuestion=s=>s.pregunta?`<p class="session-question"><small>La sesión te pregunta</small>${esc(s.pregunta)}</p>${sessionAnswers(s)}`:'';
function sessionCard(s) {
  const plan=s.plan ?? [], done=plan.filter(p=>p.e==='hecha').length;
  const step=plan.find(p=>p.e==='en_curso');
  return `<article class="module session-card" data-session-card tabindex="-1" id="item-${esc(s.id)}">
    <div class="spread"><span>${sessionStatus(s)} ${chip(segmentName(s.segmento))}</span>${chip(queued(s)+' en cola',queued(s)?'accent':'muted')}</div>
    <h3>${detailButton('session',s.id,sessionTitle(s))}</h3><small>Rama · ${esc(s.rama || 'Sin rama')}</small><small>Carpeta · ${esc(s.carpeta || 'Sin carpeta')}</small>
    <small>Última actividad ${esc(sessionAge(s.ultima))} · ${num(s.turnos)} turnos</small>
    ${lostSignal(s)?'<p>La sesión pudo haberse cerrado sin avisar.</p>':''}
    <div class="plan-progress">${plan.length?`<small>Plan · ${done}/${plan.length} pasos completados</small><progress aria-label="Avance del plan" value="${done}" max="${plan.length}"></progress>${step?'<p>En curso · '+esc(step.t)+'</p>':''}`:'<small>Sin plan registrado</small>'}</div>
    ${sessionQuestion(s)}<div class="actions">${detailButton('session',s.id,s.estado==='terminada'?'Ver contexto':'Abrir sesión','')}${s.segmento?taskLink(s.segmento,'Ver tareas de este segmento'):''}</div></article>`;
}
const sessionSections={plan:'Pendiente',context:'Contexto',conversation:'Conversación'};
function sessionPlan(s) {
  const labels={pendiente:'Pendiente',en_curso:'En curso',hecha:'Hecha'};
  const steps=(s.plan ?? []).map(p=>`<li>${chip(labels[p.e],p.e==='hecha'?'ok':p.e==='en_curso'?'accent':'muted')} <span>${esc(p.t)}</span></li>`);
  return sessionQuestion(s)+(steps.length?`<ol class="session-plan">${steps.join('')}</ol>`:'<p>Sin plan registrado.</p>');
}
function sessionContext(s) {
  return `<h3>Último turno</h3>${documentBody(s.recap || 'Sin recapitulación registrada.')}<h3>Último mensaje de la sesión</h3>${documentBody(s.resumen || 'Sin mensaje registrado.')}`;
}
function orderThread(s) {
  const rows=(s.ordenes ?? []).slice().reverse().map(o=>{
    const pending=o.estado==='pendiente';
    const status=pending?'En cola':o.estado==='entregada'?'Entregada · '+sessionAge(o.entregada):'Cancelada';
    return `<li><small>${o.tipo==='finalizar'?'Finalizar trabajo':'Tu instrucción'} · ${esc(stamp(o.creada))}</small><p class="lines">${esc(o.texto)}</p>${chip(status,pending?'warn':o.estado==='entregada'?'ok':'muted')}
      ${pending?`<button class="plain" data-op="cancelar_orden" data-id="${esc(o.id)}">Cancelar orden</button>`:''}</li>`;
  });
  return rows.length?`<ol class="order-thread">${rows.join('')}</ol>`:'<p>Aún no has enviado órdenes a esta sesión.</p>';
}
function sessionDelivery(s) {
  return s.estado==='esperando'?'La recibirá cuando vuelvas a abrir la sesión o le escribas en Claude Code.':'La recibirá cuando termine su turno actual.';
}
function sessionConversation(s) {
  return `<div id="session-thread">${orderThread(s)}</div><div class="session-compose"><label for="instruction">Tu instrucción</label>
    <small id="session-delivery">${sessionDelivery(s)} Si pasan 24 h sin entregarse, se cancela.</small>
    <textarea id="instruction" maxlength="2000" rows="3" aria-describedby="session-delivery instruction-count"></textarea>
    <div class="spread"><small id="instruction-count">0/2000</small><button class="primary" data-op="ordenar" id="send-instruction" aria-keyshortcuts="Control+Enter">Enviar instrucción</button></div>
    <small>Ctrl+Enter para enviar</small><div class="actions">${['Continúa','Resume qué falta'].map(t=>`<button data-op="ordenar" data-text="${t}">${t}</button>`).join('')}<button data-op="ordenar" data-type="finalizar">Finalizar trabajo</button></div></div>`;
}
function sessionDetail(s) {
  const active=s.estado!=='terminada';
  const sections=active?Object.keys(sessionSections):['context'];
  const bodies={plan:sessionPlan,context:sessionContext,conversation:sessionConversation};
  return `<div class="session-detail" data-session="${esc(s.id)}"><div id="session-status">${sessionStatus(s)} ${chip(segmentName(s.segmento))}</div>
    ${active?`<div class="actions section-switch" role="group" aria-label="Secciones de la sesión">${sections.map((k,i)=>`<button data-section="${k}" aria-controls="section-${k}" aria-pressed="${i===0}">${sessionSections[k]}</button>`).join('')}</div>`:''}
    ${sections.map((k,i)=>`<section id="section-${k}" aria-label="${sessionSections[k]}" ${i?'hidden':''}>${bodies[k](s)}</section>`).join('')}
    <footer><button data-op="archivar_sesion" data-id="${esc(s.id)}">Quitar del panel</button></footer></div>`;
}
function refreshSessionDetail(id) {
  const s=sessions().find(row=>row.id===id);
  if(!s) return closeDetail();
  if((s.estado!=='terminada')!==Boolean($('#instruction'))) return showDetail(sessionTitle(s),sessionDetail(s));
  $('#detalle-titulo').textContent=sessionTitle(s);
  $('#session-status').innerHTML=sessionStatus(s)+' '+chip(segmentName(s.segmento));
  $('#section-context').innerHTML=sessionContext(s);
  if(!$('#instruction')) return;
  $('#section-plan').innerHTML=sessionPlan(s);
  $('#session-delivery').textContent=sessionDelivery(s)+' Si pasan 24 h sin entregarse, se cancela.';
  const thread=$('#session-thread');
  const focusedOrder=thread.contains(document.activeElement)?document.activeElement.dataset.id:null;
  thread.innerHTML=orderThread(s);
  if(focusedOrder) {
    const replacement=[...thread.querySelectorAll('button')].find(button=>button.dataset.id===focusedOrder);
    (replacement || $('#instruction')).focus({preventScroll:true});
  }
}
function sessionsView() {
  const rows=sessions().filter(s=>(!sessionSegment || s.segmento===sessionSegment) && (s.estado!=='terminada' || elapsed(s)<=3*dayMs));
  const filters=[['trabajando','Trabajando ahora',working],['esperando','Te esperan',s=>s.estado==='esperando'],['terminada','Terminadas (3 días)',s=>s.estado==='terminada']];
  const controls=filters.map(([key,label,test])=>`<button data-session-filter="${key}" aria-pressed="${sessionFilter===key}"><strong>${rows.filter(test).length}</strong>${label}</button>`).join('');
  const test=sessionFilter==='activas'?activeSession:filters.find(([key])=>key===sessionFilter)?.[2];
  const list=rows.filter(s=>!test || test(s)).sort((a,b)=>Date.parse(b.ultima)-Date.parse(a.ultima));
  const head=`<div class="session-counts">${controls}</div><div>${sessionSegment?chip(segmentName(sessionSegment)):''} ${sessionFilter==='activas'?chip('Sesiones activas'):''} ${sessionFilter || sessionSegment?go('sesiones','Ver todas las sesiones'):''}</div>`;
  // Sin filtro, las terminadas van plegadas: eran 42 tarjetas que tapaban las que esperan.
  if(!sessionFilter) { const done=list.filter(s=>s.estado==='terminada'), live=list.filter(s=>s.estado!=='terminada');
    return head+`<div class="grid">${live.map(sessionCard).join('') || '<p>No hay sesiones activas.</p>'}</div>${done.length?`<details class="module done-sessions"><summary>Terminadas en 3 días · ${done.length}</summary><div class="grid">${done.map(sessionCard).join('')}</div></details>`:''}`; }
  return head+`<div class="grid">${list.map(sessionCard).join('') || '<p>No hay sesiones para esta selección.</p>'}</div>`;
}
function teamDiagram(columns) {
  const segments=team.segmentos, width=columns*240, center=width/2;
  const rows=Math.ceil(segments.length/columns), base=174+rows*74;
  function node(key,label,x,y) {
    return `<g role="button" tabindex="0" aria-label="${esc(label)}" data-team-node="${esc(key)}" transform="translate(${x} ${y})"><path class="org-edge" d="M-94 4l8-6h179l-7 6z"/><rect x="-94" y="4" width="188" height="44" rx="4"/><text y="31" text-anchor="middle">${esc(label)}</text></g>`;
  }
  let wires=`M${center} 51v25 M${center} 124v14`;
  const nodes=segments.map((s,i)=>{
    const x=120+240*(i%columns), y=154+74*Math.floor(i/columns);
    wires+=` M${center} 138H${x-110}V${y+26}h16 M${x+94} ${y+26}h16V${base-14}H${center}V${base}`;
    return node(s.clave,s.nombre,x,y);
  }).join('');
  return `<svg class="org-chart cols-${columns}" viewBox="0 0 ${width} ${base+55}" role="group" aria-label="Organización de AXTRONIC"><path class="org-wire" d="${wires}"/>${node('dueno','Dueño',center,3)}${node('director',team.director.nombre,center,76)}${nodes}${node('compartido',team.compartido.nombre,center,base)}</svg>`;
}
function focusTeamCard(node) {
  const card=document.getElementById('equipo-'+node.dataset.teamNode);
  card.focus({preventScroll:true});
  card.scrollIntoView({block:'start'});
}
function teamView() {
  if(!team) return panel('Equipo','<p>No se pudo cargar la organización del equipo.</p>');
  const {director,compartido,segmentos}=team;
  const card=(key,title,body)=>`<article class="module" data-team-card tabindex="-1" id="equipo-${esc(key)}"><h2>${esc(title)}</h2>${body}</article>`;
  const cards=segmentos.map(s=>{
    const tasks=data.tareas.filter(t=>t.segmento===s.clave && openTask(t)).length;
    const active=sessions().filter(row=>row.segmento===s.clave && activeSession(row)).length;
    return card(s.clave,s.nombre,`<p>${esc(s.hace)}</p><p>La atiende: <b>${esc(s.agente)}</b></p><h3>Cerebro del segmento</h3><code>${esc(s.cerebro)}</code><h3>Skills</h3>${s.skills.map(x=>chip(x)).join(' ') || '<small>Sin skills registradas.</small>'}<h3>Flujo de trabajo</h3><ol class="team-steps">${s.pasos.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Lo que te toca a ti</h3><p>${esc(s.te_toca)}</p><div class="actions">${taskLink(s.clave,'Ver tareas abiertas · '+tasks,true)}${sessionLink(s.clave,'Ver sesiones activas · '+active,'activas')}</div>`);
  });
  return panel('Organización',teamDiagram(1)+teamDiagram(3))+'<div class="grid">'+card('dueno','Dueño','<p>Tú decides qué aprobar. Cada segmento indica cuándo necesita tu intervención.</p>')+
    card('director',director.nombre,`<p>${esc(director.hace)}</p>${director.cerebro.map(x=>`<p><code>${esc(x)}</code></p>`).join('')}`)+cards.join('')+
    card('compartido',compartido.nombre,`<ul>${compartido.archivos.map(f=>`<li><code>${esc(f.ruta)}</code><p>${esc(f.que)}</p></li>`).join('')}</ul><h3>Cómo aprende</h3><p>${esc(compartido.como_aprende)}</p>`)+'</div>';
}
function documentLists() {
  const docs=data.documentos ?? [];
  const buttons=rows=>rows.map(d=>detailButton('documento',d.clave,d.titulo,'search-hit')).join('');
  const answered=docs.filter(d=>d.respondido!=null);
  return panel('Documentos que esperan tu respuesta',buttons(docs.filter(d=>d.respondido==null)) || '<p>Todo contestado.</p>')+
    `<details class="module" data-group="documentos"><summary>Ya contestados · ${answered.length}</summary>${buttons(answered) || '<p>Aún no hay respuestas.</p>'}</details>`;
}
function documentBody(value) {
  const html=[];
  let tag='', lines=[];
  function flush() {
    if(tag==='p') html.push('<p>'+lines.join(' ')+'</p>');
    else if(tag) html.push('<'+tag+'>'+lines.join('')+'</'+tag+'>');
    tag=''; lines=[];
  }
  for(const line of esc(value).split(/\r?\n/)) {
    if(!line.trim()) { flush(); continue; }
    if(line.startsWith('## ')) { flush(); html.push('<h3>'+line.slice(3)+'</h3>'); continue; }
    const number=/^(\d+)\. (.*)$/.exec(line);
    const next=number?'ol':line.startsWith('- ')?'ul':'p';
    if(next!==tag) flush();
    tag=next;
    lines.push(number?`<li value="${number[1]}">${number[2]}</li>`:tag==='ul'?'<li>'+line.slice(2)+'</li>':line);
  }
  flush();
  return html.join('');
}
function decisions() {
  const groups = [['Aplicando',data.decisiones.filter(d=>d.estado==='aplicando')],['Otras respuestas',data.decisiones.filter(d=>!['pendiente','aplicando'].includes(d.estado))]];
  return documentLists()+`<h2 class="section-title">Pendientes <span>${pending().length}</span></h2><div class="grid">${pending().sort((a,b)=>a.created_at.localeCompare(b.created_at)).map(decision).join('') || '<p>Todo atendido.</p>'}</div>`+
    groups.filter(([,rows])=>rows.length).map(([title,rows])=>`<details class="module" data-group="${title}"><summary>${title} · ${rows.length}</summary><div class="grid">${rows.map(decision).join('')}</div></details>`).join('');
}
function bugAction(b) {
  return `<p>${b.tarea_id?'La fábrica ya tiene este caso. Abre la tarea para ver su estado y su historial.':'Al enviarlo se crea una propuesta. Luego podrás aprobarla o descartarla en Fábrica.'}</p><div class="actions">${b.tarea_id?detailButton('task',b.tarea_id,'Ver la tarea',''):`<button data-op="proponer" data-huella="${esc(b.huella)}">Mandar a la fábrica</button>`}</div>`;
}
function bugs() {
  const reports = data.bugs.filter(b=>b.fuente==='reporte').reduce((sum,b)=>sum+Number(b.veces),0);
  const installs = latest('beta.instalaciones');
  const labels = {reporte:'Reporte',crash:'Fallo automático',ejercicio:'Ejercicio'};
  return panel(detailButton('inbox','','Bandeja de bugs'),`<strong class="big">${count(data.bugs.length)}</strong> casos · ${free().length} sin tarea<p>${num(reports)} ${reports===1?'reporte':'reportes'} ${installs==null?'· instalaciones sin dato':'de '+num(installs)+' instalaciones'}</p>`)+
    `<div class="grid">${data.bugs.map(b=>`<article class="module"><div class="metric-name">${icon(Object.hasOwn(labels,b.fuente)?b.fuente:'bugs')}${esc(Object.hasOwn(labels,b.fuente)?labels[b.fuente]:b.fuente)}</div><h3>${detailButton('bug',b.huella,b.titulo)}</h3><p>${esc(b.detalle)}</p>
    <small>${num(b.veces)} ${b.veces===1?'vez':'veces'} · ${esc(date(b.ultimo))}${b.build?' · Versión '+esc(b.build):''}</small>${bugAction(b)}</article>`).join('')}</div>`;
}
const channels={instagram:'Instagram',facebook:'Facebook',youtube:'YouTube',tiktok:'TikTok',x:'X'};
const socialStates=[
  ['publicada','publicadas','Publicadas','ok'],['programada','programadas','Programadas','accent'],
  ['sin_enviar','sin_enviar','Sin enviar','warn'],['pausada','pausadas','Pausadas','muted']
];
const queue=()=>data.ajustes?.['redes.cola'];
const pauseSetting=()=>data.ajustes?.['redes.pausa'];
const releases=()=>data.versiones ?? [];
const channelName=c=>Object.hasOwn(channels,c)?channels[c]:c;
const outputLabels={publicada:'Publicada',programada:'Programada',sin_enviar:'Sin enviar',pausada:'Pausada',lista:'Lista',pendiente_revision:'Pendiente de revisión',reservada:'Reservada',en_espera:'En espera'};
const stateName=s=>Object.hasOwn(outputLabels,s)?outputLabels[s]:s;
const zone='America/Mexico_City';
function stamp(value) {
  if(!value || !Number.isFinite(Date.parse(value))) return 'Sin fecha';
  const dayOnly=/^\d{4}-\d\d-\d\d$/.test(value);
  return new Date(value).toLocaleString('es-MX',{dateStyle:'medium',...(dayOnly?{}:{timeStyle:'short'}),timeZone:dayOnly?'UTC':zone});
}
function detailButton(kind,key,label,cls='plain') {
  return `<button class="${cls}" data-detail="${kind}" data-key="${esc(key)}">${esc(label)}</button>`;
}
function outputRow(o) {
  const label=esc(channelName(o.canal))+' · '+esc(stateName(o.estado))+(o.cuando?' · '+esc(stamp(o.cuando)):'');
  return typeof o.url==='string' && o.url.startsWith('https://') ? `<a class="output" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>` : `<span class="output">${label}</span>`;
}
function pieces() { return queue()?.piezas ?? []; }
const pieceHints={publicada:'Abre la publicación para verla en su red.',programada:'Consulta las fechas por red. Los ajustes de programación se hacen en la sesión de redes.',lista:'Programa la pieza en la sesión de redes.',pendiente_revision:'Aprueba la pieza en la sesión de redes. Hasta entonces no se publica en ningún sitio.',reservada:'Está apartada en el banco. Revisa su destino en la sesión de redes.',en_espera:'Queda en el banco hasta que se retome en la sesión de redes.',pausada:'Consulta el motivo antes de retomarla en la sesión de redes.'};
function preview(p) {
  const valid=typeof p.mini==='string' && /^[0-9a-f]{12}\.webp$/.test(p.mini);
  const type=String(p.tipo || '');
  const symbol=/video|reel|short/i.test(type)?'youtube':/carrusel|imagen|historia/i.test(type)?'instagram':'reporte';
  return `<div class="preview"><span>${icon(symbol)} Sin vista previa</span>${valid?`<img loading="lazy" src="media/${esc(p.mini)}" alt="Miniatura de ${esc(type)}: ${esc(p.campana || p.id)}">`:''}</div>`;
}
document.addEventListener('error',event=>{
  if(event.target.matches?.('.preview img')) event.target.remove();
},true);
function pieceCard(p,o) {
  return `<article class="item">${p.estado==='pendiente_revision'?'':preview(p)}${chip(p.tipo)} ${chip(stateName(p.estado))}<h3>${detailButton('piece',p.id,p.campana || p.id)}</h3>${o?outputRow(o):''}</article>`;
}
const dayKey=value=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));
function publicationCalendar(outputs) {
  const today=dayKey(data.ahora),days=new Map([[today,[]]]);
  for(const row of outputs) {
    const day=dayKey(row.o.cuando);
    if(!days.has(day)) days.set(day,[]);
    days.get(day).push(row);
  }
  const mondays=new Set([...days.keys()].map(day=>{
    const t=Date.parse(day);
    return t-((new Date(t).getUTCDay()+6)%7)*dayMs;
  }));
  return [...mondays].sort((a,b)=>a-b).map(start=>{
    const cells=Array.from({length:7},(_,i)=>{
      const day=new Date(start+i*dayMs).toISOString().slice(0,10),rows=days.get(day)??[];
      const label=new Date(day).toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});
      return `<section class="cal-day ${day===today?'today':''} ${rows.length?'':'empty'}"><h4>${esc(label)}${day===today?' · Hoy':''}</h4>${rows.map(({p,o})=>{
        const label=p.campana||p.tipo, published=o.estado==='publicada';
        return `<div class="cal-entry">${preview(p)}${chip(stateName(o.estado),published?'ok':'accent')}<small>${icon(o.canal)} ${esc(channelName(o.canal))} · ${esc(new Date(o.cuando).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit',timeZone:zone}))}</small>${detailButton('piece',p.id,label)}${published?external(o.url,'Ver publicación'):''}</div>`;
      }).join('') || '<small>Sin publicaciones</small>'}</section>`;
    });
    return `<div class="cal-week">${cells.join('')}</div>`;
  }).join('');
}
function pieceLane(title,rows,empty,description='') {
  return panel(title,description+`<div class="piece-lane">${rows.map(({p,o})=>pieceCard(p,o)).join('') || '<p>'+empty+'</p>'}</div>`);
}
function social() {
  const pause=pauseSetting(),q=queue();
  const brake=panel('Freno de publicaciones',`<div class="brake ${pause?.activa?'paused':''}"><div><strong>${pause?.activa?'Publicaciones en pausa desde '+esc(stamp(pause._al)):pause?'Publicaciones habilitadas':'Estado de pausa sin dato'}</strong><p>La tarea de la mañana consulta este freno antes de publicar. Lo ya programado dentro de cada red no se cancela desde aquí.</p></div><button class="switch" role="switch" aria-checked="${!!pause?.activa}" aria-label="Pausa de publicaciones" data-detail="pause"><i></i>${pause?.activa?'Reanudar':'Pausar publicaciones'}</button></div>`);
  const kpi='<section class="kpis">'+metricCard('redes.piezas','Piezas','redes','En la cola')+socialStates.map(([,key,title])=>metricCard('redes.'+key,title,'redes','Salidas')).join('')+'</section>';
  if(!q) return brake+kpi+panel('Cola de redes','<p>El recolector de la PC aún no la ha subido.</p>');
  const outputs=pieces().flatMap(p=>(p.salidas??[]).map(o=>({p,o})));
  const bars=Object.entries(channels).map(([key,label])=>{
    const groups=socialStates.map(([state,,title,tone])=>{
      const n=outputs.filter(({o})=>o.canal===key && o.estado===state).length;
      return `<span class="ticks ${tone}"><small>${title} · ${n}</small><i style="--ticks:${Math.min(n,12)}"></i></span>`;
    }).join('');
    return `<button class="channel" data-detail="channel" data-key="${key}"><b>${icon(key)} ${label}</b>${groups}</button>`;
  }).join('');
  const dated=outputs.filter(({o})=>Number.isFinite(Date.parse(o.cuando))).sort((a,b)=>Date.parse(a.o.cuando)-Date.parse(b.o.cuando));
  const byState=state=>pieces().filter(p=>p.estado===state).map(p=>({p}));
  const bank=pieces().filter(p=>['reservada','en_espera'].includes(p.estado));
  return brake+kpi+panel('Por red',freshness(q._al)+bars)+panel('Calendario de publicaciones',freshness(q._al)+publicationCalendar(dated))+
    pieceLane('Lo que viene',dated.filter(({o})=>o.estado==='programada'),'Sin publicaciones programadas.',freshness(q._al))+
    pieceLane('Listas para programar',byState('lista').filter(({p})=>!p.salidas?.some(o=>o.cuando)),'Sin piezas listas.',freshness(q._al))+
    pieceLane('Esperan tu revisión',byState('pendiente_revision'),'Sin piezas por revisar.',freshness(q._al)+'<p>Apruébalas en la sesión de redes. Hasta entonces no se publican en ningún sitio.</p>')+
    (byState('pausada').length?pieceLane('Piezas pausadas',byState('pausada'),'',freshness(q._al)):'')+
    `<details class="module" data-group="banco"><summary>Banco de piezas · ${bank.length}</summary>${freshness(q._al)}<div class="piece-lane">${bank.map(p=>pieceCard(p)).join('') || '<p>El banco está vacío.</p>'}</div></details>`;
}
function versions() {
  const items=releases().map((v,i)=>`<li><small>${esc(stamp(v.publicada))}</small><h3>${detailButton('release',i,'Beta '+v.version+' · Build '+v.build)}</h3><p class="lines">${esc(v.notas)}</p></li>`);
  const integrated=rowsAt(6).slice().sort((a,b)=>(b.closed_at??b.updated_at).localeCompare(a.closed_at??a.updated_at));
  return '<section class="kpis">'+metricCard('beta.build','Último build de la beta','versiones','Beta',releases()[0]?.build ?? null)+metricCard('play.build','Build en Google Play','tienda','Google Play')+'</section>'+
    panel('Versiones de la beta',items.length?`<ol class="events">${items.join('')}</ol>`:'<p>Aún no hay versiones registradas.</p>')+
    panel('Cambios hechos por la fábrica',integrated.length?`<ol class="events">${integrated.map(t=>`<li><small>${esc(stamp(t.closed_at??t.updated_at))}</small>${detailButton('task',t.id,t.titulo)}</li>`).join('')}</ol>`:'<p>Aún no hay tareas integradas.</p>');
}
let helpCatalog={},helpAnchor,helpPinned=false,helpTimer;
const helpCard=document.createElement('div');
helpCard.id='ayuda';
helpCard.setAttribute('role','tooltip');
helpCard.hidden=true;
document.body.append(helpCard);
function info(key) {
  if(!Object.hasOwn(helpCatalog,key)) return '';
  return `<button type="button" class="info" data-ayuda="${esc(key)}" aria-label="Explicación: ${esc(helpCatalog[key].que)}"><span aria-hidden="true">i</span></button>`;
}
function hideHelp() {
  clearTimeout(helpTimer);
  helpAnchor?.removeAttribute('aria-describedby');
  helpAnchor=null;
  helpPinned=false;
  helpCard.hidden=true;
}
function positionHelp() {
  if(!helpAnchor) return;
  const r=helpAnchor.getBoundingClientRect();
  if(r.bottom<0 || r.top>window.innerHeight) return hideHelp();
  const gap=6,pad=8,w=window.innerWidth,h=window.innerHeight;
  const width=helpCard.offsetWidth;
  const area=(helpAnchor.closest('.kpi') || helpAnchor).getBoundingClientRect();
  // En un título, lo explicado queda debajo y al lado: ahí la tarjeta va arriba para no taparlo.
  const heading=helpAnchor.closest('h2,h3');
  const side=!heading && (area.right+gap+width<=w-pad || area.left-gap-width>=pad);
  const below=h-pad-area.bottom-gap;
  const above=area.top-pad-gap;
  const down=heading?above<helpCard.scrollHeight:below>=helpCard.scrollHeight || below>=above;
  helpCard.style.maxHeight=`${side?h-2*pad:Math.max(44,down?below:above)}px`;
  const height=helpCard.offsetHeight;
  const x=side?(area.right+gap+width<=w-pad?area.right+gap:area.left-gap-width):r.left;
  const y=side?r.top:down?area.bottom+gap:area.top-gap-height;
  helpCard.style.left=`${Math.max(pad,Math.min(x,w-width-pad))}px`;
  helpCard.style.top=`${Math.max(pad,Math.min(y,h-height-pad))}px`;
}
function showHelp(button) {
  clearTimeout(helpTimer);
  if(helpAnchor===button) return;
  hideHelp();
  helpAnchor=button;
  const entry=helpCatalog[button.dataset.ayuda];
  helpCard.replaceChildren();
  for(const [key,label] of [['que','Qué es'],['calculo','Cómo se calcula'],['fuente','De dónde sale'],['hacer','Qué hacer']]) {
    const line=document.createElement('div'),heading=document.createElement('b'),body=document.createElement('span');
    heading.textContent=label;
    body.textContent=entry[key];
    line.append(heading,body);
    helpCard.append(line);
  }
  button.setAttribute('aria-describedby','ayuda');
  helpCard.hidden=false;
  positionHelp();
}
document.addEventListener('pointerover',e=>{
  const b=e.target.closest('[data-ayuda]');
  if(e.pointerType==='touch') return;
  if(b && (!helpPinned || b===helpAnchor)) showHelp(b);
  if(helpCard.contains(e.target)) clearTimeout(helpTimer);
});
document.addEventListener('pointerout',e=>{
  if(helpPinned || !helpAnchor || (!helpAnchor.contains(e.target) && !helpCard.contains(e.target))) return;
  if(helpAnchor.contains(e.relatedTarget) || helpCard.contains(e.relatedTarget)) return;
  if(document.activeElement!==helpAnchor) helpTimer=setTimeout(hideHelp,250);
});
document.addEventListener('focusin',e=>{
  const b=e.target.closest('[data-ayuda]');
  if(b) showHelp(b);
  else if(!helpCard.contains(e.target)) hideHelp();
});
document.addEventListener('focusout',e=>{
  if(helpAnchor===e.target && !helpCard.contains(e.relatedTarget) && !helpCard.matches(':hover')) hideHelp();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ayuda]');
  if(b) {
    if(helpAnchor===b && helpPinned) return hideHelp();
    showHelp(b);
    helpPinned=true;
  } else if(!helpCard.contains(e.target)) hideHelp();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && helpAnchor) hideHelp();});
window.addEventListener('scroll',positionHelp,true);
window.addEventListener('resize',positionHelp);

const financeSummary=()=>data.ajustes?.['finanzas.resumen'];
const pesos=new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',minimumFractionDigits:0,maximumFractionDigits:2});
const netPesos=new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'});
const money=n=>Number.isFinite(n)?pesos.format(n):'Sin dato';
const source=s=>`<small class="fin-source">Resumen de finanzas · ${esc(s.corte)} · MXN</small>`;
const amount=n=>Number.isFinite(n)?`<span data-count="${esc(n)}" data-money>${esc(money(n))}</span>`:'Sin dato';
const expenseRange=(cost,format)=>cost.min===cost.max?format(cost.min):`${format(cost.min)} a ${format(cost.max)}`;
const subRange=row=>row.min===row.max?`${row.min} ${row.min===1?'suscriptor':'suscriptores'}`:`de ${row.min} a ${row.max} suscriptores`;
const finList=items=>items.length?`<ul class="fin-list">${items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`:'<p>Sin renglones registrados.</p>';
const costLine=r=>`${r.nombre} · ${money(r.importe)}${r.confirmado?'':' · Por confirmar'}${r.nota?' · '+r.nota:''}`;
const uncertain=c=>c.renglones.filter(r=>!r.confirmado);
const monthName=k=>/^\d{4}-(0[1-9]|1[0-2])$/.test(k)?new Intl.DateTimeFormat('es-MX',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${k}-01T00:00:00Z`)):String(k);
const monthNote=(s,m)=>`${monthName(m.clave)} · ${m.completo?'mes completo':s.corte?.startsWith(m.clave+'-')?'al día '+Number(s.corte.slice(8,10)):'corte parcial'}`;
function financeKpis(s) {
  const c=s.costo_mensual;
  const cards=[
    ['Costo mensual',expenseRange(c,amount),uncertain(c).map(costLine).join(' · ') || 'Presupuesto confirmado',info('fin.costo_mensual'),'costo'],
    ['Gasto acumulado',amount(s.acumulado),'Desde el primer gasto',info('fin.acumulado'),'acumulado'],
    ['Este mes',amount(s.mes.importe),monthNote(s,s.mes),info('fin.mes'),'mes'],
    ['Mes anterior',amount(s.mes_anterior.importe),monthNote(s,s.mes_anterior),info('fin.anterior'),'mes_anterior']
  ];
  return `<section class="kpis fin-kpis">${cards.map(([label,value,note,help,key])=>`<article class="kpi"><h2>${label}</h2>${help}<button class="fin-kpi-value" data-detail="fin-kpi" data-key="${key}" aria-label="Ver detalle de ${label}"><strong>${value}</strong></button><p>${esc(note)}</p>${source(s)}</article>`).join('')}</section>`;
}
function financeRecs(s) {
  const cards=s.recomendaciones.map((r,i)=>{
    const a=r.accion;
    let action='';
    if(a?.tipo==='url') action=external(a.valor,a.texto);
    if(a?.tipo==='doc') action=detailButton('documento',a.valor,a.texto);
    if(a?.tipo==='decision') action=detailButton('decision',a.valor,a.texto);
    if(a?.tipo==='detalle') action=detailButton('fin-rec',i,a.texto);
    return `<article class="fin-rec"><h3>${esc(r.titulo)}</h3><p>${esc(r.porque)}</p><p class="fin-impact">${esc(r.impacto)}</p>${action}</article>`;
  });
  return panel('Recomendaciones'+info('fin.recomendaciones'),source(s)+`<div class="fin-rec-grid">${cards.join('') || '<p>Sin recomendaciones en este corte.</p>'}</div>`);
}
function financeBars(s) {
  const maxProvider=Math.max(1,...s.proveedores.map(p=>p.importe));
  const maxMonth=Math.max(1,...s.meses.map(m=>m[1]));
  function bar(kind,key,label,value,max,i) {
    return `<button class="fin-bar" data-detail="${kind}" data-key="${esc(key)}"><span>${esc(label)}</span><b>${esc(money(value))}</b><i aria-hidden="true" style="--width:${Math.max(0,value/max)*100}%;--delay:${Math.min(i,10)*35}ms"></i></button>`;
  }
  const group=service=>s.proveedores.map((p,i)=>(p.tipo==='servicio')===service?bar('fin-proveedor',i,p.nombre,p.importe,maxProvider,i):'').join('') || '<p>Sin gastos registrados.</p>';
  return `<div class="fin-pair">${panel('Gasto por proveedor'+info('fin.proveedores'),source(s)+'<h3>Se repite</h3>'+group(true)+'<h3>Compra de una vez</h3>'+group(false))}${panel('Gasto por mes'+info('fin.historial'),source(s)+s.meses.map(([m,n],i)=>bar('fin-periodo',m,monthName(m),n,maxMonth,i)).join(''))}</div>`;
}
let financePlan,financeFee;
function financeScenario(s) {
  return s.equilibrio.find(r=>r.plan===financePlan && r.comision===financeFee) ?? s.equilibrio[0];
}
function scenarioResult(s,r) {
  const open=uncertain(s.costo_mensual);
  return `<strong class="fin-result">${esc(subRange(r))}</strong><div class="fin-net"><span>Neto al mes por suscriptor · <b>${esc(netPesos.format(r.neto))}</b></span>${info('fin.neto')}</div>${open.length?'<h3>Qué mueve el rango</h3>'+finList(open.map(costLine)):''}<small>Estimación; lo confirma el contador</small>${source(s)}`;
}
function financeProgress(s) {
  const r=financeScenario(s);
  const dial=`<div class="attention"><div class="dial fin-dial"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" pathLength="100"/><circle cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="${r?.max>0?Math.max(0,Math.min(100,100*s.suscriptores/r.max)):0} 100"/></svg><strong>${esc(s.suscriptores)}</strong></div><p>Suscriptores de pago${r?`<br>Meta del escenario · ${esc(r.max)}`:''}</p></div>`;
  const steps=`<h3>Metas${info('fin.metas')}</h3><ol class="fin-steps">${s.metas.map((m,i)=>`<li style="--delay:${Math.min(i,10)*45}ms"><button data-detail="fin-meta" data-key="${i}"><span class="chip ${m.actual?'accent':'muted'}">${m.hecha?'Cumplida':m.actual?'Siguiente paso':'Pendiente'}</span> ${esc(m.titulo)}</button></li>`).join('')}</ol>`;
  const opts=(values,selected)=>[...new Map(values)].map(([v,label])=>`<option value="${esc(v)}"${v===selected?' selected':''}>${esc(label)}</option>`).join('');
  const calc=r?`<div class="fin-selects"><label>Plan<select id="fin-plan">${opts(s.equilibrio.map(x=>[x.plan,x.etiqueta]),r.plan)}</select></label><div><div class="fin-field-title"><label for="fin-fee">Comisión</label>${info('fin.comision')}</div><select id="fin-fee">${opts(s.equilibrio.filter(x=>x.plan===r.plan).map(x=>[x.comision,`${x.comision*100} %`]),r.comision)}</select></div></div><h3>Rango de equilibrio${info('fin.rango')}</h3><div aria-live="polite" id="fin-result">${scenarioResult(s,r)}</div>`:'<p>Sin escenarios cargados.</p>';
  return panel('¿Cuánto falta?'+info('fin.equilibrio'),source(s)+`<div class="fin-pair"><div><div id="fin-meter">${dial}</div>${steps}</div><div><h3>Calculadora${info('fin.calculadora')}</h3>${calc}</div></div>`);
}
document.addEventListener('change',e=>{
  if(e.target.id==='vid-ejercicio' && videoExercises.includes(e.target.value)) videoForm.ejercicio=e.target.value;
  if(e.target.id==='vid-guion') videoForm.guion=e.target.checked;
  if(e.target.id==='vid-borrador') videoForm.borrador=e.target.checked;
  if(!['fin-plan','fin-fee'].includes(e.target.id)) return;
  const s=financeSummary();
  const rows=s.equilibrio.filter(r=>r.plan===$('#fin-plan').value);
  const r=rows.find(x=>x.comision===Number($('#fin-fee').value)) ?? rows[0];
  financePlan=r.plan;
  financeFee=r.comision;
  const oldFee=$('#fin-fee');
  oldFee.replaceChildren(...rows.map(x=>{
    const option=document.createElement('option');
    option.value=String(x.comision);
    option.textContent=`${x.comision*100} %`;
    option.selected=x.comision===r.comision;
    return option;
  }));
  $('#fin-result').innerHTML=scenarioResult(s,r);
  $('#fin-meter p').innerHTML=`Suscriptores de pago<br>Meta del escenario · ${esc(r.max)}`;
  $('#fin-meter circle:last-child').setAttribute('stroke-dasharray',`${r.max>0?Math.max(0,Math.min(100,100*s.suscriptores/r.max)):0} 100`);
});
function finances() {
  const s=financeSummary();
  if(!s) return '<p class="module">Todavía no hay resumen de finanzas cargado</p>';
  const decisions=pending().filter(d=>d.id.startsWith('fin-'));
  return `<div class="finances">${s.demo===true?'<div>'+chip('Datos de demostración','accent')+'</div>':''}${financeKpis(s)}${financeRecs(s)}${financeBars(s)}${financeProgress(s)}${panel('¿Qué hago ahora?'+info('fin.pendientes'),source(s)+`<div class="fin-pending">${decisions.map(d=>detailButton('decision',d.id,d.titulo)).join('') || '<p>Sin decisiones pendientes.</p>'}</div><div class="fin-receipts">${detailButton('fin-comprobantes','lista',`${s.sin_comprobante.length} gastos sin comprobante`)}${info('fin.comprobantes')}</div>`)}</div>`;
}
const apiSaldos=()=>data.ajustes?.['apis.saldos'];
const apiNames={anthropic:'Claude · API de Anthropic',elevenlabs:'ElevenLabs · voz',gemini:'Gemini · cuentas de la fábrica'};
const apiSources={console:'Console del proveedor',estimado:'estimado sumando las llamadas de llm.mjs; el saldo exacto lo da Console',api:'API del proveedor',recolector:'recolector diario',sin_dato:'sin dato'};
const amountOf=(v,u)=>v==null?'sin dato':u==='usd'?'USD '+Number(v).toLocaleString('es-MX',{maximumFractionDigits:2}):Number(v).toLocaleString('es-MX')+' '+(u||'');
const dayOf=v=>v?date(v):'sin dato';
function apiExpiry(p) {
  if(p.antes_de_vencer==null || !(p.vence||p.renueva)) return '';
  if(p.antes_de_vencer ? !p.fecha_agotamiento : p.sobrante_al_vencer==null) return '';
  const when=p.vence?'el lote vence el '+dayOf(p.vence):'el plan se renueva el '+dayOf(p.renueva);
  return p.antes_de_vencer?`Se agota el ${dayOf(p.fecha_agotamiento)} antes de vencer (${when}).`:`${when[0].toUpperCase()+when.slice(1)}: con este ritmo sobrarían ${amountOf(p.sobrante_al_vencer,p.unidad)}.`;
}
function apiCard(key,p) {
  if(!p) return panel(esc(apiNames[key]),'<p>Sin dato todavía.</p>');
  const few=p.dias_con_dato!=null && p.dias_con_dato<10;
  const sourceText=Object.hasOwn(apiSources,p.fuente)?apiSources[p.fuente]:'sin dato';
  return panel(esc(apiNames[key]),`${p.alerta?'<p class="api-alert" role="alert">Alerta: se pasó del 90 % del límite o el saldo se agota antes de renovarse.</p>':''}
    <strong class="big">${esc(amountOf(p.saldo,p.unidad))}</strong><small>saldo${info('apis.saldo')}</small>
    <dl class="api-facts"><dt>Usado / límite</dt><dd>${esc(amountOf(p.usado,p.unidad))} / ${esc(amountOf(p.limite,p.unidad))}</dd>
    <dt>Ritmo diario${info('apis.ritmo')}</dt><dd>${esc(p.ritmo==null?'sin dato':amountOf(p.ritmo,p.unidad)+' por día')}${few?` · con ${esc(p.dias_con_dato)} días de dato`:''}</dd>
    <dt>Se agota${info('apis.agotamiento')}</dt><dd>${esc(p.fecha_agotamiento?dayOf(p.fecha_agotamiento):'sin estimación')}</dd></dl>
    ${apiExpiry(p)?`<p>${esc(apiExpiry(p))}</p>`:''}
    <small class="fin-source">Fuente${info('apis.fuente')}: ${esc(sourceText)} · ${p.fecha?'dato del '+esc(stamp(p.fecha)):'sin fecha del dato'}</small>${p.nota?`<small>${esc(p.nota)}</small>`:''}`);
}
function geminiCard(saldo,consumo) {
  const live=Array.isArray(consumo?.gemini)&&Array.isArray(consumo?.gemini_libres);
  const g=live?{cuentas:consumo.gemini.map(c=>({alias:c.cuenta,usados_ventana:c.usados_ventana,agotado_hasta:c.agotado_hasta,libre:consumo.gemini_libres.includes(c.cuenta)})),ventana:consumo.ventana_gemini&&Number.isFinite(Date.parse(consumo.ventana_gemini))?new Date(consumo.ventana_gemini).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit',timeZone:zone}):saldo?.ventana}:saldo;
  if(!g) return panel(esc(apiNames.gemini),'<p>Sin dato todavía.</p>');
  const hour=v=>new Date(v).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit',timeZone:zone});
  const rows=(g.cuentas??[]).map(c=>`<li><b>${esc(c.alias)}</b> · ${esc(c.usados_ventana??'sin dato')} usados en la ventana · ${c.libre?chip('libre','ok'):chip('agotada hasta '+(c.agotado_hasta&&Number.isFinite(Date.parse(c.agotado_hasta))?hour(c.agotado_hasta):'sin dato'),'warn')}</li>`).join('');
  return panel(esc(apiNames.gemini)+info('apis.ventana_gemini'),`<ul class="fin-list">${rows||'<li>Sin cuentas registradas.</li>'}</ul><p>Próxima ventana: ${esc(g.ventana||'sin dato')} (hora de México)</p><small class="fin-source">${live?'Fuente: conteo de la fábrica, al momento':'Fuente: foto de saldos de la fábrica (hasta una hora) · dato del '+esc(stamp(apiSaldos()?._al ?? apiSaldos()?.actualizado))}</small>`);
}
function apiDaily(c) {
  const rows=c?.por_dia??[];
  if(!rows.length) return panel('Costo por día · 30 días','<p>Sin consumo registrado.</p>');
  const by=rows.reduce((m,r)=>{ const k=r.proveedor+' · '+r.unidad; m.set(k,[...(m.get(k)??[]),r]); return m; },new Map());
  const body=[...by].map(([name,list])=>{
    list=list.slice().sort((a,b)=>a.dia.localeCompare(b.dia));
    const max=Math.max(1,...list.filter(r=>r.cantidad!=null).map(r=>Number(r.cantidad)));
    // Con menos de 10 días de dato, cifras; barras solo desde 10.
    const lines=list.length<10?'<ul class="fin-list">'+list.map(r=>`<li>${esc(dayOf(r.dia))} · ${esc(usage(r))}</li>`).join('')+'</ul>':list.map(r=>`<div class="api-bar"><span>${esc(dayOf(r.dia))}</span><b>${esc(usage(r))}</b><i style="--width:${r.cantidad==null?0:100*Number(r.cantidad)/max}%"></i></div>`).join('');
    return `<h3>${esc(name)} · ${list.length} ${list.length===1?'día':'días'} con dato</h3>${lines}`;
  }).join('');
  return panel('Costo por día · 30 días',body+`<small class="fin-source">Fuente: consumo registrado por la fábrica · corte ${esc(stamp(data.ahora))}</small>`);
}
function apiByJob(c) {
  const rows=c?.por_tarea??[];
  const body=rows.length?'<table><caption>Consumo acumulado por trabajo</caption><thead><tr><th>Trabajo</th><th>Consumo</th></tr></thead><tbody>'+rows.map(r=>`<tr><td>${esc(data.tareas.find(t=>t.id===r.task_id)?.titulo ?? r.task_id)}</td><td>${esc(r.proveedor)} · ${esc(usage(r))}</td></tr>`).join('')+'</tbody></table>':'<p>Sin consumo por trabajo.</p>';
  return panel('Costo por trabajo',body+`<small class="fin-source">Fuente: consumo registrado por la fábrica · corte ${esc(stamp(data.ahora))}</small>`);
}
function apisView() {
  const s=apiSaldos();
  return `<div class="apis">${DEMO?'<div>'+chip('Datos de demostración','accent')+'</div>':''}<p class="note">Las sesiones de Claude Code de la fábrica usan el plan Max: no gastan créditos de API</p><div class="grid">${apiCard('anthropic',s?.anthropic)}${apiCard('elevenlabs',s?.elevenlabs)}${geminiCard(s?.gemini,data.consumo)}</div>${apiDaily(data.consumo)}${apiByJob(data.consumo)}</div>`;
}
// Tareas programadas de la PC (actualizar y auditar imágenes): cada ejecución escribe su clave en factory.ajustes.
const scheduledTasks=[['tareas.imagenes.actualizar','Actualizar imágenes y animaciones','Rehace con Gemini y Meta AI cada foto y animación de ejercicio al estilo aprobado'],['tareas.imagenes.auditar','Auditar imágenes y animaciones','Revisa con ojo crítico cada pieza de la app y pasa los errores a la otra tarea']];
const runStates={en_curso:['En curso ahora','accent'],ok:['Terminó bien','ok'],parcial:['Avanzó a medias','warn'],sin_cupo:['Sin cupo de IA','warn'],error:['Falló','danger'],omitida:['No hizo nada','muted'],completa:['Todo terminado','ok']};
const runChip=s=>Object.hasOwn(runStates,s)?chip(...runStates[s]):chip(s||'sin estado');
const list=(items,empty)=>Array.isArray(items)&&items.length?`<ul class="fin-list">${items.slice(0,12).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p>${esc(empty)}</p>`;
function scheduledCard([key,title,purpose]) {
  const t=data.ajustes?.[key];
  if(!t?.ultima) return panel(esc(title),`<p>${esc(purpose)}.</p><p>Todavía no ha corrido ninguna ejecución.</p>${t?.siguiente?`<dl class="api-facts"><dt>Primera ejecución</dt><dd>${esc(stamp(t.siguiente))}</dd></dl>`:''}`);
  const u=t.ultima??{};
  const p=t.progreso;
  const pct=p&&Number(p.total)>0?Math.round(100*Number(p.hechas)/Number(p.total)):null;
  const pr=typeof u.pr==='string'&&u.pr.startsWith('https://')?`<a href="${esc(u.pr)}" target="_blank" rel="noopener noreferrer">Ver PR ${icon('flecha')}</a>`:'';
  const history=(Array.isArray(t.historial)?t.historial:[]).slice(0,10).map(h=>`<li>${esc(stamp(h.inicio))} · ${runChip(h.estado)} ${esc(h.resumen??'')}</li>`).join('');
  return panel(esc(title),`<p>${esc(purpose)}.</p>
    <dl class="api-facts"><dt>Última ejecución</dt><dd>${esc(stamp(u.inicio))} ${runChip(u.estado)}</dd>
    <dt>Siguiente ejecución</dt><dd>${esc(t.siguiente?stamp(t.siguiente):'sin dato')}</dd>
    ${p?`<dt>Avance</dt><dd>${esc(p.hechas)} de ${esc(p.total)} ${esc(p.unidad??'piezas')}${pct==null?'':` · ${pct} %`}</dd>`:''}</dl>
    ${u.resumen?`<p>${esc(u.resumen)}</p>`:''}
    <h3>Solucionado</h3>${list(u.solucionado,'Nada en esta ejecución.')}
    <h3>Pendiente</h3>${list(u.pendiente,'Nada pendiente.')}
    ${pr}${history?`<h3>Historial</h3><ul class="fin-list">${history}</ul>`:''}
    <small class="fin-source">Fuente: la propia tarea al terminar · dato del ${esc(stamp(t._al))}</small>`);
}
function tasksView() {
  return `<div class="apis">${DEMO?'<div>'+chip('Datos de demostración','accent')+'</div>':''}<p class="note">Tareas programadas en la PC: corren solo con la app de Claude abierta</p><div class="grid">${scheduledTasks.map(scheduledCard).join('')}</div></div>`;
}
// ---- Vista «Producto»: analítica de uso (RPC panel_producto, solo admins). El dibujo vive en producto.js. ----
const prodState={dias:28,canal:'play',demo:DEMO,error:null};
let prodData=null, prodKey='', prodReq=0;
async function loadProducto() {
  const key=prodState.dias+prodState.canal;
  if(key===prodKey) return;
  prodKey=key; prodData=null; prodState.error=null;
  const mine=++prodReq;
  try {
    if(DEMO) prodData=P.demoProducto(prodState.dias,prodState.canal);
    else {
      const {data:d,error}=await sb.rpc('panel_producto',{p_days:prodState.dias,p_canal:prodState.canal});
      if(error) throw Error(error.message);
      prodData=d;
    }
  } catch(e) { prodState.error=e.message; prodKey=''; }
  if(mine===prodReq && view==='producto') $('#app').innerHTML=P.productoHtml(prodData,prodState,{esc,panel,chip,ayuda:info('producto.resumen'),stamp});
}
// ---- Vista «Vídeos» (tipo de trabajo video-3d). Las cuentas puras están en videos.js; aquí solo se pinta. ----
const videoExercises=['lagartija','sentadilla','plancha','abdominal','salto'];
const videoForm={idea:'',ejercicio:'lagartija',guion:true,borrador:true};
let videoTab='estudio', videoSel=null;
const videoDetails=new Map(), videoFetching=new Set();
const videoDef=()=>jobOf(V.TIPO);
const videoTasks=()=>data.tareas.filter(V.esVideo);
const videoKey=t=>t.updated_at+'|'+(t.closed_at??'');
const videoDetail=t=>{ const c=videoDetails.get(t.id); return c && c.key===videoKey(t) && c.task ? c.task : null; };
const videoEvents=t=>videoDetail(t)?.eventos ?? null;
const mins=n=>n==null?'sin dato':n+' min';
const videoNow=()=>DEMO && data.ahora ? Date.parse(data.ahora) : Date.now();
const videoPieza=t=>(t.evidencia?.trabajo ?? t.trabajo)?.pieza || '';
const videoDrafts=new Map();
const videoDoneEvents=()=>videoTasks().filter(V.terminado).map(videoEvents).filter(Boolean);
// Minutos que faltan, con la mediana de los vídeos terminados (≥ 2) o los `minutos` del catálogo; null mientras no llegan los eventos.
function videoLeft(t) {
  const ev=videoEvents(t), def=videoDef();
  if(!ev || !def || V.terminado(t)) return null;
  return V.minutosRestantes(def,ev,videoDoneEvents(),videoNow());
}
const videoLeftText=n=>n==null?'':n<=0?'Casi listo':'≈ '+(n>=90?Math.round(n/6)/10+' h':n+' min')+' restantes';
const videoConsumption=t=>t.consumo ?? videoDetail(t)?.consumo ?? (data.consumo?.por_tarea ?? []).filter(r=>r.task_id===t.id);
const videoUsageText=c=>{
  const q=qty(c.cantidad);
  if(c.proveedor==='elevenlabs') return `ElevenLabs · ${q} créditos`;
  if(c.proveedor==='gemini') return `Gemini · ${q} ${c.unidad==='imagenes'?(c.cantidad===1?'imagen':'imágenes'):(c.cantidad===1?'vídeo':'vídeos')}`;
  if(c.proveedor==='anthropic') return `Claude · USD ${qty(c.usd??c.cantidad,{maximumFractionDigits:2})}`;
  return `${c.proveedor} · ${q} ${c.unidad}`;
};
// El resumen no trae los eventos: se piden por tarea (una vez por cambio) y se repinta al llegar.
// Vista «Conteo» (F5): reportes de la tabla y de «¿Contó mal?» por ejercicio y vista, últimos casos y tomas guiadas.
let conteo=null, conteoFetching=false;
async function loadConteo() {
  if(conteoFetching) return;
  conteoFetching=true;
  try {
    if(DEMO) conteo=data.conteo_demo ?? {ejercicios:[],casos:[],tomas:[]};
    else {
      const result=await sb.rpc('panel_conteo');
      if(result.error) throw Error(result.error.message);
      conteo=result.data;
    }
  } catch(e) { conteo={error:String(e.message ?? e)}; }
  conteoFetching=false;
  if(view==='conteo') draw();
}
function conteoView() {
  if(conteo===null) { void loadConteo(); return '<p class="module">Cargando el conteo…</p>'; }
  if(conteo.error) return `<p class="module">No se pudo leer el conteo: ${esc(conteo.error)}</p>`;
  const rows=(conteo.ejercicios ?? []).map(e=>`<tr><td>${esc(e.ejercicio)}</td><td>${esc(e.vista)}</td><td>${e.reportes}</td><td>${e.de_menos}</td><td>${e.de_mas}</td><td>${e.de_tabla}</td><td>${esc(e.error_medio)}</td><td>${e.personas}</td></tr>`).join('');
  const casos=(conteo.casos ?? []).slice(0,20).map(c=>`<li><strong>${esc(c.ejercicio)}</strong> (${esc(c.vista)}) · contó ${c.contadas}, eran ${c.reales} · ${c.origen==='table'?'tabla':'calificación'}${c.detalle?.sets?` · series ${esc((c.detalle.counted ?? []).join('/'))} → ${esc(c.detalle.sets.join('/'))}`:''}${c.comentario?` · «${esc(c.comentario)}»`:''}</li>`).join('');
  const tomas=(conteo.tomas ?? []).map(x=>`<li>${esc(x.ejercicio)}: ${x.tomas}</li>`).join('');
  return `<article class="module"><h2>Errores de conteo por ejercicio</h2>${rows?`<table><thead><tr><th>Ejercicio</th><th>Vista</th><th>Reportes</th><th>De menos</th><th>De más</th><th>De la tabla</th><th>Error medio</th><th>Personas</th></tr></thead><tbody>${rows}</tbody></table>`:'<p>Aún no hay reportes.</p>'}<p><small>Cada fila es un problema abierto; también sale en Bugs, desde donde se propone la tarea.</small></p></article>`
    +`<div class="grid"><article class="module"><h2>Últimos casos</h2>${casos?`<ul>${casos}</ul>`:'<p>Sin casos.</p>'}</article><article class="module"><h2>Tomas guiadas</h2>${tomas?`<ul>${tomas}</ul>`:'<p>Aún no hay tomas subidas.</p>'}<p><small>Solo puntos del cuerpo, con consentimiento; se borran a los 90 días.</small></p></article></div>`;
}
async function loadVideoDetails() {
  const todo=videoTasks().filter(t=>videoDetails.get(t.id)?.key!==videoKey(t) && !videoFetching.has(t.id));
  if(!todo.length) return;
  let got=0;
  await Promise.all(todo.map(async t=>{
    videoFetching.add(t.id);
    try {
      let task;
      if(DEMO) task={...t,eventos:data.eventos_demo?.[t.id] ?? [],...data.detalle_demo?.[t.id]};
      else {
        const result=await sb.rpc('panel',{p_op:'tarea',p_args:{id:t.id}});
        if(result.error) throw Error(result.error.message);
        task=result.data;
      }
      videoDetails.set(t.id,{key:videoKey(t),task:task?.id?task:null});
      got++;
    } catch { videoDetails.set(t.id,{key:videoKey(t),task:null}); }
    finally { videoFetching.delete(t.id); }
  }));
  if(got && view==='videos' && !busy) refreshView();
}
function videoTabs() {
  const tabs=[['estudio','Estudio'],['ficha','Ficha'],['gasto','Gasto y cupo']];
  return `<div class="flow-tabs vid-tabs" role="group" aria-label="Secciones de Vídeos">${tabs.map(([k,l])=>`<button data-video-tab="${k}" aria-pressed="${videoTab===k}">${l}</button>`).join('')}</div>`;
}
function videoRing(pct) {
  return `<svg class="vid-ring" viewBox="0 0 80 80" role="img" aria-label="${pct} % de los pasos hechos"><circle cx="40" cy="40" r="34" pathLength="100"/><circle cx="40" cy="40" r="34" pathLength="100" stroke-dasharray="${pct} 100"/><text x="40" y="45" text-anchor="middle">${pct} %</text></svg>`;
}
function videoDoneMinutes() {
  return videoTasks().filter(V.terminado).map(t=>({t,min:V.minutosReloj(videoEvents(t))}));
}
function videoStudio() {
  const f=videoForm, med=V.mediana(videoDoneMinutes().map(x=>x.min)), cr=V.creditos(apiSaldos());
  const open=videoTasks().filter(t=>!V.terminado(t)), def=videoDef();
  const options=videoExercises.map(k=>`<option value="${k}" ${f.ejercicio===k?'selected':''}>${k[0].toUpperCase()+k.slice(1)}</option>`).join('');
  const form=panel('¿Qué vídeo hacemos hoy?',`<label for="vid-idea">La idea, en pocas palabras</label><textarea id="vid-idea" rows="3" maxlength="200" placeholder="Escribe una idea para el vídeo…">\n${esc(f.idea)}</textarea>
    <div class="vid-selects"><div><label for="vid-formato">Formato</label><select id="vid-formato"><option>Edades 3D</option></select></div><div><label for="vid-ejercicio">Ejercicio</label><select id="vid-ejercicio">${options}</select></div></div>
    <label class="vid-toggle"><input type="checkbox" id="vid-guion" ${f.guion?'checked':''}> Revisar el guion antes del vídeo</label>
    <label class="vid-toggle"><input type="checkbox" id="vid-borrador" ${f.borrador?'checked':''}> Revisar el borrador antes del render final</label>`,'vid-form');
  const measured=videoDoneMinutes().filter(x=>x.min!=null).length;
  const estimate=panel('Estimación'+info('videos.estimacion'),`<strong class="big">${med==null?'Sin datos':'≈ '+esc(med)+' <small>min</small>'}</strong><small>${med==null?'Aún no hay vídeos terminados con eventos.':'Mediana de la idea al vídeo programado, de '+measured+' vídeos terminados.'}</small>
    <p><b>0 USD nuevos</b><br><small>Claude va por el plan y el render es local.</small></p>
    <p><b>ElevenLabs${cr?` · ${esc(cr.restantes.toLocaleString('es-MX'))} créditos`:''}</b><br><small>${cr?`Caben ${esc(cr.videos)} vídeos a ~${V.CREDITOS_POR_VIDEO} créditos cada uno`:'Sin dato del saldo todavía'}</small></p>
    <button class="primary" data-op="video">Generar vídeo ${icon('flecha')}</button>`,'vid-estimate');
  const cards=open.map(t=>{
    const p=V.progresoRapido(def,t.paso), wait=V.esperaRevision(t.paso), now=V.ahora(t.paso), left=videoLeft(t);
    const stuck=videoEvents(t) && V.actividad(def,videoEvents(t),videoNow())[0]?.atascado;
    return `<button class="vid-card" data-video-pick="${esc(t.id)}"><small>${esc(t.trabajo?.pieza||'vídeo 3d')}</small><b>${esc(cleanTitle(t.titulo))}</b>${wait?chip('Esperando tu revisión del borrador','warn'):`<span class="accent">${esc(p.actual?.nombre||'Sin pasos todavía')}</span><span class="api-bar"><i style="--width:${p.pct}%"></i><small>${p.pct} %</small></span>`}${now?`<span class="vid-now"><b>Ahora:</b> ${esc(now)}</span>`:''}${left==null?'':`<small class="vid-left">${esc(videoLeftText(left))}</small>`}${stuck?chip('Atascado: lleva más del doble de lo esperado','bad'):''}</button>`;
  }).join('');
  return `<div class="vid-top">${form}${estimate}</div><h2 class="vid-h">En marcha <small>${open.length}</small></h2>${open.length?`<div class="vid-cards">${cards}</div>`:'<p class="module">No hay vídeos en marcha. Pide uno arriba.</p>'}`;
}
function fichaVideo(task,events) {
  const def=videoDef();
  if(!def) return '';
  const p=events?V.progreso(def,events):V.progresoRapido(def,task.paso);
  const d=events?V.duraciones(events):new Map();
  const max=Math.max(1,...[...d.values()].map(x=>x.min??0));
  const rows=def.pasos.map(s=>{
    const x=d.get(s.id), st=Object.hasOwn(stepNames,x?.estado)?x.estado:(!events && task.paso?.paso===s.id && Object.hasOwn(stepNames,task.paso.estado)?task.paso.estado:'pendiente');
    return `<li class="vid-step ${stepTones[st]}"><span>${esc(s.nombre)}</span><i style="--width:${x?.min!=null?Math.max(4,100*x.min/max):st==='hecho'?4:0}%"></i><b>${x?.min!=null?esc(x.min)+' min':esc(stepNames[st])}</b>${x?.nota?`<small>${esc(x.nota)}</small>`:''}</li>`;
  }).join('');
  const gates=events?V.compuertas(events):null;
  const left=events&&!V.terminado(task)?V.minutosRestantes(def,events,videoDoneEvents(),videoNow()):null, now=V.ahora(task.paso);
  const act=events?V.actividad(def,events,videoNow()):[];
  const tone=e=>stepTones[Object.hasOwn(stepNames,e)?e:'pendiente'];
  const timeline=events?(act.length?`<ol class="vid-timeline">${act.map(a=>`<li><small>${esc(stamp(a.at))}</small><span><b>${esc(a.nombre)}</b> ${chip(stepNames[a.estado]??a.estado,tone(a.estado))}${a.atascado?' '+chip('Atascado','bad'):''}${a.nota?`<br><small>${esc(a.nota)}</small>`:''}</span></li>`).join('')}</ol>`:'<p>Aún no hay actividad.</p>'):'<p>Cargando…</p>';
  const spent=V.consumoVideo(videoConsumption(task));
  const spentBody=spent.length?`<ul class="fin-list">${spent.map(c=>`<li>${esc(videoUsageText(c))}</li>`).join('')}</ul>`:'<p>Sin consumo registrado todavía.</p>';
  const pieza=videoPieza(task);
  const changes=V.terminado(task)&&pieza?`<section class="module vid-cambios"><h3>Pedir cambios${info('videos.cambios')}</h3><label for="vid-cambios-${esc(task.id)}">¿Qué cambiamos de este vídeo?</label><textarea id="vid-cambios-${esc(task.id)}" data-cambios="${esc(task.id)}" rows="3" maxlength="1500" placeholder="Por ejemplo: sube el contraste del rótulo de la escena 3…">\n${esc(videoDrafts.get(task.id)??'')}</textarea><div class="actions"><button class="primary" data-op="cambios" data-id="${esc(task.id)}">Pedir cambios ${icon('flecha')}</button></div></section>`:'';
  const gateBody=gates?`<div class="actions vid-gates">${gates.items.map(g=>chip((g.ok?'✓ ':'× ')+g.nombre,g.ok?'ok':'bad')).join('')}</div>${gates.items.filter(g=>!g.ok&&g.nota).map(g=>`<p>${esc(g.nota)}</p>`).join('')}`:`<p>${events?'Aún no corren.':'Cargando…'}</p>`;
  const wait=V.esperaRevision(task.paso);
  const review=wait?`<section class="module vid-review"><h3>Te toca revisar el borrador</h3><p>${esc(task.paso.nota||'La fábrica espera tu revisión para seguir.')}</p><div class="actions">${videoReviewActions(task)}</div></section>`:'';
  return `<div class="vid-ficha"><section class="module vid-phase">${videoRing(p.pct)}<div><small>Fase actual${info('videos.fase')}</small><h3>${esc(p.actual?.nombre||(p.hechos===p.total?'Terminado':'Sin pasos todavía'))}</h3><small>${p.hechos} de ${p.total} pasos hechos${left==null?'':' · '+esc(videoLeftText(left))}</small>${now?`<p class="vid-now"><b>Ahora:</b> ${esc(now)}</p>`:''}</div></section>${review}
    <section class="module"><h3>Pasos${info('videos.pasos')}</h3><ol class="vid-steps">${rows}</ol></section>
    <section class="module"><h3>Compuertas automáticas${info('videos.compuertas')} ${gates?`<small>${gates.ok} / ${gates.total}</small>`:''}</h3>${gateBody}</section>
    <section class="module"><h3>Actividad${info('videos.actividad')}</h3>${timeline}</section>
    <section class="module"><h3>Consumo de este vídeo${info('videos.consumo')}</h3>${spentBody}</section>${changes}</div>`;
}
function videoFichaTab() {
  const list=videoTasks();
  const t=list.find(x=>x.id===videoSel) ?? list.find(x=>!V.terminado(x)) ?? list[0];
  if(!t) return '<p class="module">Todavía no hay vídeos. Pide el primero en Estudio.</p>';
  const ev=videoEvents(t);
  return `<div class="vid-head"><div><h2>${esc(cleanTitle(t.titulo))}</h2><small>${esc(t.trabajo?.pieza||'')} · ${esc(t.estado)}</small></div><button data-video-tab="estudio">← Volver al estudio</button></div>${list.length>1?`<div class="actions vid-pick" role="group" aria-label="Elegir vídeo">${list.map(x=>`<button data-video-pick="${esc(x.id)}" aria-pressed="${x.id===t.id}">${esc(cleanTitle(x.titulo))}</button>`).join('')}</div>`:''}${fichaVideo(t,ev)}<div class="actions">${detailButton('task',t.id,'Abrir la tarea y su historial','')}</div>`;
}
function videoSpend() {
  const cr=V.creditos(apiSaldos()), done=videoDoneMinutes(), med=V.mediana(done.map(x=>x.min));
  const credits=panel('Créditos de ElevenLabs'+info('videos.creditos'),cr?`<strong class="big">${esc(cr.restantes.toLocaleString('es-MX'))}${cr.limite?` <small>/ ${esc(cr.limite.toLocaleString('es-MX'))}</small>`:''}</strong>${cr.limite?`<span class="api-bar"><i style="--width:${cr.pct}%"></i></span><small>${esc(Math.round(cr.pct))} % disponible · caben ${esc(cr.videos)} vídeos</small>`:`<small>Sin el total del plan · caben ${esc(cr.videos)} vídeos</small>`}`:'<p>Sin dato del saldo todavía.</p>','vid-spend');
  const claude=panel('Uso de Claude'+info('videos.claude'),'<strong class="big">Plan <small>incluido</small></strong><p>Historia, fuentes y guion.<br>Sin costo por vídeo.</p>','vid-spend');
  const render=panel('Render local'+info('videos.render'),'<strong class="big">0 <small>USD</small></strong><p>Se renderiza en la PC.<br>Sin cargo por vídeo.</p>','vid-spend');
  const rows=done.map(({t,min})=>{
    const c=V.creditosDe(data.consumo,t.id), prog=videoEvents(t)&&V.duraciones(videoEvents(t)).get('programar');
    return `<tr><td>${detailButton('task',t.id,cleanTitle(t.titulo))}</td><td>${esc(videoEvents(t)?mins(min):'…')}</td><td>${c==null?'sin dato':esc(c.toLocaleString('es-MX'))}</td><td>${prog?.estado==='hecho'?chip('Programado','ok'):chip('Sin programar','muted')}</td></tr>`;
  }).join('');
  const table=panel('Vídeos terminados · 30 días'+info('videos.reloj'),done.length?`<table><caption>${done.length} ${done.length===1?'producción':'producciones'}</caption><thead><tr><th>Vídeo</th><th>Tiempo de reloj</th><th>Créditos</th><th>Publicación</th></tr></thead><tbody>${rows}</tbody></table><small class="fin-source">Fuente: eventos y consumo de la fábrica · corte ${esc(stamp(data.ahora))}</small>`:'<p>Aún no hay vídeos terminados.</p>');
  const scale=Math.max(120,Math.ceil(((med??0)*1.3)/30)*30);
  const goal=panel('Mediana de tiempo'+info('videos.mediana'),med==null?'<p>Sin vídeos terminados con eventos todavía.</p>':`<strong class="big">${esc(med)} <small>min de mediana</small></strong><small>De la idea al vídeo programado</small><div class="vid-goal"><i style="--width:${100*med/scale}%"></i><u style="left:${100*V.META_MIN/scale}%"></u></div><p class="${med<=V.META_MIN?'ok':'warn'}">${esc(Math.abs(V.META_MIN-med))} min ${med<=V.META_MIN?'por debajo':'por encima'} de la meta de ${V.META_MIN} min</p><small>0 min · la marca amarilla es la meta · ${scale} min</small>`);
  return `<div class="vid-spendgrid">${credits}${claude}${render}</div>${table}${goal}`;
}
function videosView() {
  if(!videoDef()) return '<p class="module">Falta el tipo de trabajo video-3d en trabajos.json.</p>';
  return `${DEMO?'<div>'+chip('Datos de demostración','accent')+'</div>':''}${videoTabs()}${videoTab==='ficha'?videoFichaTab():videoTab==='gasto'?videoSpend():videoStudio()}`;
}
function financeDetail(kind,key) {
  const s=financeSummary();
  if(!s) return;
  function detail(title,summary,lines) {
    showDetail(title,`<p class="fin-detail">${esc(summary)}</p>${lines?finList(lines):''}${source(s)}`);
  }
  function period(k) {
    return s.proveedores.flatMap(p=>p.meses.filter(([m])=>m===k).map(([,n])=>`${p.nombre} · ${money(n)}`));
  }
  if(kind==='fin-kpi') {
    if(key==='costo') return detail('Costo mensual',expenseRange(s.costo_mensual,money),s.costo_mensual.renglones.map(costLine));
    if(key==='acumulado') return detail('Gasto acumulado',money(s.acumulado),s.meses.map(([m,n])=>`${monthName(m)} · ${money(n)}`));
    const m=key==='mes'?s.mes:s.mes_anterior;
    return detail(key==='mes'?'Este mes':'Mes anterior',`${money(m.importe)} · ${monthNote(s,m)}`,period(m.clave));
  }
  if(kind==='fin-proveedor') {
    const p=s.proveedores[key];
    return detail(p.nombre,`${money(p.importe)} · ${p.cargos} ${p.cargos===1?'cargo':'cargos'}`,p.meses.map(([m,n])=>`${monthName(m)} · ${money(n)}`));
  }
  if(kind==='fin-periodo') return detail(monthName(key),money(s.meses.find(([m])=>m===key)?.[1]),period(key));
  if(kind==='fin-meta') return detail(s.metas[key].titulo,s.metas[key].detalle);
  if(kind==='fin-rec') return detail(s.recomendaciones[key].titulo,s.recomendaciones[key].accion.valor);
  if(kind==='fin-comprobantes') return detail('Gastos sin comprobante',`${s.sin_comprobante.length} gastos`,s.sin_comprobante.map(x=>`${x.proveedor} · ${x.concepto}`));
}

const drawer=$('#detalle');
let opener,detailGeneration=0, documentDraft=null;
const dirtyDocument=()=>documentDraft && $('#respuesta-doc')?.value!==documentDraft.saved;
window.addEventListener('beforeunload',event=>{
  if(!dirtyDocument()) return;
  event.preventDefault();
  event.returnValue='';
});
function mayLeaveDocument() {
  return !dirtyDocument() || window.confirm('Hay cambios sin guardar en tu respuesta. ¿Quieres descartarlos?');
}
async function openDocument(key,generation) {
  showDetail('Documento','<p role="status">Cargando documento…</p>');
  drawer.classList.add('document-drawer');
  try {
    let doc;
    if(DEMO) {
      const fixture=data.documentos_demo;
      if(fixture && Object.hasOwn(fixture,key)) doc={...data.documentos?.find(d=>d.clave===key),...fixture[key]};
    } else {
      const result=await sb.rpc('panel',{p_op:'documento',p_args:{clave:key}});
      if(result.error) throw Error(result.error.message);
      doc=result.data;
    }
    if(generation!==detailGeneration) return;
    if(!doc || typeof doc.cuerpo!=='string') throw Error('No se encontró el documento.');
    const saved=doc.respuesta ?? '';
    showDetail(doc.titulo,`<small>Origen · ${esc(doc.origen)}</small><small id="fecha-respuesta">${doc.respondido?'Contestado · '+esc(stamp(doc.respondido)):'Sin contestar'}</small><div class="document-body">${documentBody(doc.cuerpo)}</div><label for="respuesta-doc">Tu respuesta</label><textarea id="respuesta-doc" maxlength="20000" rows="9" aria-describedby="cuenta-respuesta">${'\n'+esc(saved)}</textarea><small id="cuenta-respuesta"></small><button class="primary" data-op="responder_documento">Guardar respuesta</button>`);
    documentDraft={key,saved:$('#respuesta-doc').value};
    responseCount();
  } catch(err) {
    if(generation===detailGeneration) showDetail('Documento','<p>'+esc(err.message)+'</p>'+detailButton('documento',key,'Reintentar'));
  }
}
function responseCount() {
  $('#cuenta-respuesta').textContent=$('#respuesta-doc').value.length.toLocaleString('es-MX')+' de 20,000 caracteres';
}
function showDetail(title,body) {
  if(!drawer.open) {
    opener=document.activeElement;
    drawer.showModal();
  }
  $('#detalle-titulo').textContent=title;
  $('#detalle-cuerpo').innerHTML=body;
  $('#detalle-aviso').textContent='';
  drawer.scrollTop=0;
  $('#cerrar').focus();
}
function closeDetail() {
  if(!drawer.open) return true;
  if(!mayLeaveDocument()) return false;
  documentDraft=null;
  drawer.classList.remove('document-drawer');
  ++detailGeneration;
  drawer.close();
  $('#detalle-cuerpo').replaceChildren();
  const original=opener?.isConnected?opener:[...document.querySelectorAll('button,[role=button]')].find(el=>
    el.dataset.detail===opener?.dataset.detail && el.dataset.key===opener?.dataset.key && el.textContent===opener?.textContent && el.getClientRects().length);
  (original || $('#contenido')).focus({preventScroll:true});
  return true;
}
drawer.addEventListener('cancel',e=>{e.preventDefault();closeDetail();});
drawer.addEventListener('click',e=>{
  if(e.target!==drawer) return;
  const r=drawer.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) closeDetail();
});
const metricNames={'acceso.grupo_miembros':'En el grupo de Google','play.verificadores_inscritos':'Verificadores que aceptaron','play.instalaciones_28d':'Instalaciones desde Play','play.dispositivos_activos':'Dispositivos activos','play.build':'Build en Google Play'};
const metricInfo={
  'acceso.grupo_miembros':'Miembros del Grupo de Google de verificadores (te incluye a ti). El grupo es la lista que usa Google Play para la prueba cerrada.',
  'play.instalaciones_28d':'Instalaciones de la app desde Google Play en los últimos 28 días, según Play Console.',
  'play.dispositivos_activos':'Dispositivos que usaron la app en el último mes, según Play Console.',
  'acceso.respuestas_enviadas':'Respuestas enviadas a quienes escribieron «ACCESO».',
  'acceso.solicitudes':'Solicitudes de acceso recibidas.',
  'beta.instalaciones':'Instalaciones acumuladas de la beta.',
  'app.cuentas':'Cuentas registradas en la aplicación.',
  'app.sesiones_7d':'Sesiones de entrenamiento registradas en los siete días previos a cada corte.',
  'play.verificadores_inscritos':'Personas inscritas en la prueba cerrada de Google Play.',
  'redes.piezas':'Piezas de contenido registradas por el recolector. Una pieza puede aparecer en varias redes.',
  'play.verificadores_lista':'Correos registrados en la lista de verificadores de Google Play. La inscripción se mide por separado.',
  'redes.publicadas':'Salidas que la cola registra como publicadas. Una pieza puede tener salidas en varias redes.',
  'redes.programadas':'Salidas enviadas a programación para publicarse más adelante.',
  'redes.sin_enviar':'Salidas pendientes de envío a su red.',
  'redes.pausadas':'Salidas que la cola conserva en pausa.',
  'play.build':'Número de build registrado en Google Play.',
  'beta.build':'Build de la publicación más reciente del registro de versiones de la beta.'
};
function historyTable(rows) {
  if(!rows.length) return '<p>Sin historia registrada.</p>';
  if(rows.length<7) return '<p>Historia desde '+esc(stamp(rows[0][0]))+'</p>';
  return '<table><caption>Últimos siete días con dato</caption><thead><tr><th>Día</th><th>Valor</th></tr></thead><tbody>'+rows.slice(-7).map(([day,v])=>`<tr><td>${esc(stamp(day))}</td><td>${num(v)}</td></tr>`).join('')+'</tbody></table>';
}
function metricDetail(key,title,explain='') {
  const beta=key==='beta.build', socialKey=key.startsWith('redes.');
  const rows=series(key);
  const target=beta||key==='play.build'?'versiones':socialKey?'redes':'tienda';
  const definition=metricInfo[key] ?? 'Salidas con estado «'+title.toLowerCase()+'» en el corte de redes.';
  const source=beta?'Registro de versiones':socialKey||key.startsWith('play.')?'Recolector de la PC':'Métricas diarias del panel';
  showDetail(title,`<strong class="big">${num(beta?releases()[0]?.build:latest(key))}</strong><p>${esc(explain || definition)}</p>${testingCounts(key)}<small>${source} · ${esc(stamp(rows.at(-1)?.[0]))}</small>${metricFresh(key)}${historyTable(rows)}${key==='acceso.grupo_miembros'?external(groupUrl,'Abrir el grupo'):key.startsWith('play.')?external(PLAY+(key==='play.verificadores_inscritos'?'/app-dashboard':'/statistics'),'Abrir en Play Console'):''}${go(target,'Ver '+views[target])}`);
}
async function openDetail(kind,key) {
  if(!mayLeaveDocument()) return;
  documentDraft=null;
  drawer.classList.remove('document-drawer');
  const generation=++detailGeneration;
  if(kind==='session') {
    const s=sessions().find(row=>row.id===key);
    if(s) showDetail(sessionTitle(s),sessionDetail(s));
    return;
  }
  if(kind==='flow-node') return flowDetail(key);
  if(kind.startsWith('fin-')) return financeDetail(kind,key);
  if(kind==='documento') return openDocument(key,generation);
  if(kind==='search') {
    showDetail('Buscar en el panel','<label for="consulta">Buscar</label><input id="consulta" type="search" autocomplete="off"><div id="resultados" aria-live="polite">'+searchResults('')+'</div>');
    $('#consulta').focus();
    return;
  }
  if(kind==='inbox') {
    return showDetail('Bandeja de bugs',`<p>La bandeja agrupa los reportes por huella. Hay ${data.bugs.length} casos y ${free().length} todavía pueden enviarse a la fábrica.</p><small>Resumen del panel · ${esc(stamp(data.ahora))}</small><p>Solo hay datos del corte actual.</p>${free().map(b=>detailButton('bug',b.huella,b.titulo)).join('') || go('bugs','Ver bugs')}`);
  }
  if(kind==='person') {
    const person=people().find(p=>String(p.id)===key);
    if(person) showDetail(person.email,personCard(person,true));
    return;
  }
  if(kind==='more') return showDetail('Más','<div class="more-links">'+moreViews.map(k=>go(k,views[k])).join('')+'</div>');
  if(kind==='pause') {
    const paused=!!pauseSetting()?.activa;
    return showDetail(paused?'Reanudar publicaciones':'Pausar publicaciones',`<p>${paused?'La tarea de la mañana podrá volver a publicar.':'La tarea de la mañana dejará de publicar mientras el freno esté activo.'} Lo ya programado en cada red conserva su fecha.</p><div class="actions"><button class="primary" data-op="pausar" data-active="${!paused}">Confirmar ${paused?'reanudación':'pausa'}</button><button data-close>Cancelar</button></div>`);
  }
  if(kind==='task') {
    showDetail('Detalle de tarea','<p role="status">Cargando historial…</p>');
    try {
      let task;
      if(DEMO) task={...data.tareas.find(t=>t.id===key),eventos:data.eventos_demo?.[key],...data.detalle_demo?.[key]};
      else {
        const result=await sb.rpc('panel',{p_op:'tarea',p_args:{id:key}});
        if(result.error) throw Error(result.error.message);
        task=result.data;
      }
      if(generation!==detailGeneration || !drawer.open) return;
      if(!task?.id) throw Error('No se encontró la tarea.');
      task={...data.tareas.find(t=>t.id===key),...task};
      const events=[...(task.eventos??[])].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));
      showDetail(task.titulo,taskCard(task,true,true)+(V.esVideo(task)?fichaVideo(task,events):jobLadder(task.evidencia?.trabajo ?? task.trabajo,events))+(task.evidencia?.trabajo||task.trabajo||task.consumo?taskUsage(task.consumo):'')+`<h3>Historial</h3><ol class="events">${events.map(e=>`<li><small>${esc(stamp(e.at))}</small><b>${esc(e.actor)} · ${esc(e.tipo)}</b><p class="lines">${esc(typeof e.detalle==='object' && e.detalle!==null?JSON.stringify(e.detalle):e.detalle)}</p></li>`).join('')}</ol>${events.length?'':'<p>Sin eventos registrados.</p>'}`);
    } catch(err) { if(generation===detailGeneration) showDetail('Detalle de tarea','<p>'+esc(err.message)+'</p>'+detailButton('task',key,'Reintentar')); }
    return;
  }
  if(kind==='station') {
    const [name,states,,actor,description]=stations[key];
    const rows=(Number(key)===0?data.tareas.filter(t=>t.estado==='propuesta'):rowsAt(Number(key))).filter(taskMatches);
    return showDetail(name,`<p>${description}</p><small>Actúa: ${actor} · Registro de fábrica · ${esc(stamp(data.ahora))}</small>${Number(key)===0?'<h3>Propuestas en aprobación</h3>':''}${rows.map(t=>taskCard(t,true)).join('') || (states.length?'<p>Sin tareas.</p>':'')}${go('fabrica','Ver la planta')}`);
  }
  if(kind==='point'||kind==='milestone') {
    const names=['Prueba cerrada','12 verificadores','14 días seguidos','Pedir producción'];
    const notes=['La beta está en prueba cerrada. El registro diario cuenta los inscritos.','La meta de la prueba cerrada es llegar a 12 inscritos.','Se requieren 14 días seguidos con 12 inscritos. La duración está por confirmar.','La solicitud de producción está por confirmar.'];
    const n=latest('play.verificadores_inscritos');
    const status=n==null?'Aún no hay medición.':Number(key)<=n?'Este lugar ya está cubierto.':'Este lugar sigue pendiente.';
    return metricDetail('play.verificadores_inscritos',kind==='point'?'Lugar '+key+' de 12':names[key],kind==='point'?status+' El número muestra el total de inscritos registrados.':notes[key]);
  }
  if(kind==='metric') {
    const title=steps.find(([k])=>k===key)?.[1] ?? socialStates.find(([,k])=>'redes.'+k===key)?.[2] ?? (key==='beta.build'?'Último build de la beta':metricNames[key] ?? key);
    return metricDetail(key,key==='redes.piezas'?'Piezas':key==='play.verificadores_lista'?'Lista de verificadores':title);
  }
  if(kind==='piece'||kind==='channel') {
    const list=kind==='piece'?pieces().filter(p=>p.id===key):pieces().filter(p=>p.salidas?.some(o=>o.canal===key));
    const body=list.map(p=>`<article class="item"><h3>${esc(p.campana || p.tipo)}</h3>${p.estado==='pendiente_revision'?'':preview(p)}${chip(p.tipo)} ${chip(stateName(p.estado))}<p>${esc(Object.hasOwn(pieceHints,p.estado)?pieceHints[p.estado]:'Consulta esta pieza en la sesión de redes.')}</p><p>${esc(p.cta)}</p>${(p.salidas??[]).filter(o=>kind==='piece'||o.canal===key).map(outputRow).join('') || '<small>Sin salidas registradas.</small>'}</article>`).join('');
    return showDetail(kind==='piece'?'Detalle de pieza':channelName(key),`${freshness(queue()?._al)}<small>Cola de publicaciones · ${esc(stamp(queue()?._al))}</small>${body || '<p>Sin salidas para este canal.</p>'}${go('redes','Ver redes')}`);
  }
  if(kind==='decision') {
    const d=data.decisiones.find(row=>row.id===key);
    return d && showDetail(d.titulo,decision(d,true));
  }
  if(kind==='bug') {
    const b=data.bugs.find(row=>row.huella===key);
    return showDetail(b.titulo,`<p>${esc(b.detalle)}</p><small>Bandeja de bugs · ${esc(stamp(b.ultimo))} · ${num(b.veces)} apariciones</small>${bugAction(b)}`);
  }
  if(kind==='rec') {
    const row=data.recomendaciones[key];
    return showDetail(row.titulo,recItem(row)+'<small>Recomendaciones · '+esc(stamp(data.ahora))+'</small>');
  }
  if(kind==='release') {
    const v=releases()[key];
    return showDetail('Beta '+v.version,`<small>Registro de versiones · ${esc(stamp(v.publicada))}</small><strong class="big">Build ${num(v.build)}</strong><p class="lines">${esc(v.notas)}</p>${go('versiones','Ver versiones')}`);
  }
}
// Pulso: cuánto tiempo hace que llegó el último dato de cada fuente; en rojo si incumple su plazo.
function pulse() {
  const ago=t=>t?sessionAge(t):'sin dato';
  const age=t=>t?(Date.parse(data.ahora)-Date.parse(t))/60000:Infinity;
  const lastSession=sessions().map(s=>s.ultima).filter(Boolean).sort().at(-1);
  const lastTask=data.tareas.map(t=>t.updated_at).filter(Boolean).sort().at(-1);
  const lastMetric=(data.metricas ?? []).map(([day])=>day).filter(Boolean).sort().at(-1);
  const lastSocial=series('redes.publicadas').at(-1)?.[0];
  const running=data.tareas.filter(t=>t.estado==='en_curso').length;
  const rows=[
    ['Sesiones de Claude',ago(lastSession),age(lastSession),15,sessions().filter(working).length+' trabajando'],
    ['Fábrica',ago(lastTask),age(lastTask),24*60,running+' en curso'],
    ['Métricas',lastMetric?'día '+date(lastMetric):'sin dato',lastMetric?age(lastMetric+'T23:59:59Z'):Infinity,26*60,'cálculo diario'],
    ['Redes y Play',lastSocial?'día '+date(lastSocial):'sin dato',lastSocial?age(lastSocial+'T23:59:59Z'):Infinity,26*60,'recolector diario']
  ];
  return `<section class="module pulse"><h2>Pulso</h2><ul>${rows.map(([name,when,mins,limit,note])=>{
    const tone=mins<=limit?'ok':mins<=limit*3?'warn':'bad';
    return `<li class="${tone}"><i></i><div><b>${esc(name)}</b><small>${esc(when)} · ${esc(note)}</small></div></li>`;
  }).join('')}</ul></section>`;
}
// Actividad: lo último que se movió en tareas, sesiones y decisiones.
function activity() {
  const items=[
    ...data.tareas.map(t=>[t.updated_at,'task',t.id,'Tarea · '+(stateNames[t.estado]||t.estado),t.titulo,stateColors[t.estado]||'muted']),
    ...sessions().map(s=>[s.ultima,'session',s.id,'Sesión · '+(working(s)?'trabajando':s.estado),sessionTitle(s),working(s)?'ok':s.estado==='esperando'?'warn':'muted']),
    ...data.decisiones.map(d=>[d.updated_at,'decision',d.id,'Decisión · '+d.estado,d.titulo,d.estado==='pendiente'?'warn':'muted'])
  ].filter(([t])=>t).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,8);
  return panel('Actividad reciente',items.length?`<ol class="feed">${items.map(([t,kind,key,type,title,tone])=>`<li class="${tone}"><i></i><div><small>${esc(type)} · ${esc(sessionAge(t))}</small>${detailButton(kind,key,cleanTitle(title))}</div></li>`).join('')}</ol>`:'<p>Sin movimiento todavía.</p>','feed-module');
}
function todayList() {
  const queues=[
    pending().slice().sort((a,b)=>a.created_at.localeCompare(b.created_at)).map(d=>['Decisión',d.titulo,detailButton('decision',d.id,'Elegir respuesta','')]),
    unapplied().map(d=>['Respondida, sin aplicar',d.titulo,detailButton('decision',d.id,'Ver','')]),
    free().map(b=>['Bug',b.titulo,`<button data-op="proponer" data-huella="${esc(b.huella)}">Mandar a la fábrica</button>`]),
    data.tareas.filter(t=>t.estado==='propuesta').map(t=>['Tarea',t.titulo,`<button data-op="mover" data-id="${esc(t.id)}" data-a="aprobada">Aprobar</button>`]),
    people().filter(isStuck).sort((a,b)=>Date.parse(a[accessSteps[lastStep(a)][0]])-Date.parse(b[accessSteps[lastStep(b)][0]])).map(p=>['Acceso',p.email,detailButton('person',p.id,'Dar seguimiento','')]),
    pauseSetting()?.activa?[['Redes','Publicaciones en pausa',detailButton('pause','','Revisar el freno','')]]:[]
  ];
  const rows=[];
  while(rows.length<7 && queues.some(q=>q.length)) {
    for(const q of queues) if(q.length && rows.length<7) rows.push(q.shift());
  }
  rows.unshift(...sessions().filter(s=>s.estado==='esperando').map(s=>['Sesión',sessionTitle(s),sessionLink(s.segmento,'Ver sesión','esperando',s.id)]));
  return panel('Tu lista de hoy',rows.length?`<ol class="today-list">${rows.map(([type,title,action])=>`<li><div><small>${type}</small><b>${esc(cleanTitle(title))}</b></div>${action}</li>`).join('')}</ol>`:'<p>Todo atendido por ahora.</p>');
}
function searchResults(query) {
  const norm=text=>String(text??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const terms=norm(query).trim().split(/\s+/);
  if(!terms[0]) return '<p>Busca por título, correo, campaña o versión.</p>';
  const entries=[
    ...data.tareas.map(t=>['task',t.id,'Tarea',t.titulo,[t.estado,t.rama]]),
    ...data.decisiones.map(d=>['decision',d.id,'Decisión',d.titulo,[d.contexto,d.estado]]),
    ...people().map(p=>['person',p.id,'Persona',p.email,[p.origen]]),
    ...pieces().map(p=>['piece',p.id,'Pieza',p.campana || p.id,[p.tipo,stateName(p.estado),p.cta]]),
    ...releases().map((v,i)=>['release',i,'Versión','Beta '+v.version+' · Build '+v.build,[v.notas]])
  ];
  return entries.filter(([,key,type,label,extra])=>terms.every(term=>norm([type,key,label,...extra].join(' ')).includes(term))).map(([kind,key,type,label])=>detailButton(kind,key,type+' · '+label,'search-hit')).join('') || '<p>Sin coincidencias.</p>';
}
document.addEventListener('change',e=>{
  if(e.target.id==='tipo-trabajo') $('#campo-ejercicio').hidden=!jobOf(e.target.value)?.params?.length;
});
document.addEventListener('input',e=>{
  if(e.target.id==='instruction') $('#instruction-count').textContent=e.target.value.length+'/2000';
  if(e.target.id==='respuesta-doc') responseCount();
  if(e.target.id==='vid-idea') videoForm.idea=e.target.value;
  if(e.target.dataset?.cambios) videoDrafts.set(e.target.dataset.cambios,e.target.value);
  if(e.target.id==='consulta') $('#resultados').innerHTML=searchResults(e.target.value);
});
function draw() {
  const render = {hoy:()=>'<div class="hoy-top">'+attention()+pulse()+'</div>'+todayList()+kpis()+'<div class="grid">'+activity()+sessionSummary()+todayFlows()+funnel()+stuckCard()+storePath()+recommendations()+plant(true)+'</div>',
    finanzas:finances,conteo:conteoView,apis:apisView,videos:videosView,tareas:tasksView,equipo:teamView,sesiones:sessionsView,decisiones:decisions,acceso:accessView,fabrica:factory,flujos:flowsView,redes:social,versiones:versions,bugs,producto:()=>P.productoHtml(prodData,prodState,{esc,panel,chip,ayuda:info('producto.resumen'),stamp}),tienda:()=>'<section class="kpis">'+metricCard('acceso.grupo_miembros','En el grupo de Google','cuentas','Miembros hoy')+metricCard('play.verificadores_inscritos','Verificadores','tienda','Aceptaron en Play')+metricCard('play.instalaciones_28d','Instalaciones','instalacion','Play, últimos 28 días')+metricCard('play.dispositivos_activos','Dispositivos activos','ejercicio','Play, último mes')+'</section><div class="grid">'+storePath()+funnel()+'</div>'};
  hideHelp();
  $('#buscar').hidden=false;
  $('#navegacion').hidden=false;
  $('#navegacion').innerHTML=Object.entries(views).map(([k,label])=>`${k==='hoy'?'<span class="nav-label">Decidir</span>':k==='fabrica'?'<span class="nav-label">Operación</span>':''}<button class="${moreViews.includes(k)?'secondary-nav':''}" data-ir="${k}" ${view===k?'aria-current="page"':''}>${icon(k)}${label}</button>`).join('')+`<button class="more" data-detail="more" aria-haspopup="dialog" ${moreViews.includes(view)?'aria-current="true"':''}>${icon('mas')}Más</button>`;
  $('#titulo').textContent=view==='hoy'?'Vista general':views[view];
  $('#app').innerHTML=render[view]();
  if(view==='videos') loadVideoDetails();
  if(view==='producto') loadProducto();
  if (!reduced.matches && !document.hidden) {
    const nodes=[...document.querySelectorAll('[data-count]')];
    const start=performance.now();
    function frame(now) {
      const progress=Math.min(1,(now-start)/200);
      for (const node of nodes) {
        const value=Number(node.dataset.count);
        node.textContent=node.hasAttribute('data-money')?money(progress===1?value:Math.round(value*progress)):Math.round(value*progress);
      }
      if (progress<1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
}
function status() {
  const time=new Date(data.ahora).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit',hour12:false});
  $('#estado').innerHTML=`${DEMO?'<span>Demo</span> · ':''}<i></i> En vivo · ${esc(time)}`;
}
let demoSessions, demoDecisions, demoFinanceDocument, demoOrderId=0;
function demoSessionOp(op,args,sessionId) {
  const s=demoSessions.find(row=>row.id===sessionId);
  if(!s) throw Error('Esa sesión ya no está en el panel.');
  if(op==='archivar_sesion') {
    demoSessions=demoSessions.filter(row=>row!==s);
    return;
  }
  if(s.estado==='terminada') throw Error('Esa sesión ya terminó.');
  if(op==='cancelar_orden') {
    const order=s.ordenes?.find(o=>o.id===args.id && o.estado==='pendiente');
    if(!order) throw Error('Esa instrucción ya se entregó o no existe.');
    order.estado='cancelada';
    return;
  }
  if(queued(s)>=5) throw Error('Esa sesión ya tiene 5 instrucciones sin entregar.');
  const texto=args.tipo==='finalizar'?'Cierra el trabajo de esta sesión: termina o deja anotado lo que esté a medias, verifica lo hecho, resume qué queda pendiente y detente. No empieces nada nuevo.':args.texto;
  s.ordenes=[{id:'demo-'+(++demoOrderId),tipo:args.tipo,texto,estado:'pendiente',creada:data.ahora,entregada:null},...(s.ordenes ?? [])];
}
async function load(refresh=false) {
  const generation=++request;
  let next;
  if (DEMO) {
    const response=await fetch('demo.json',{cache:'no-store'});
    if (!response.ok) throw Error('No se pudo leer la demostración.');
    next=await response.json();
    demoDecisions ??= next.decisiones;
    next.decisiones=demoDecisions.map(d=>({...d}));
    if(demoFinanceDocument) {
      const {clave,respuesta,respondido}=demoFinanceDocument;
      const doc=next.documentos.find(d=>d.clave===clave);
      if(doc && next.documentos_demo[clave]) {
        doc.respondido=respondido;
        Object.assign(next.documentos_demo[clave],{respuesta,respondido});
      }
    }
    demoSessions ??= next.sesiones ?? [];
    next.sesiones=demoSessions.map(s=>({...s,ordenes:(s.ordenes ?? []).slice(0,10).map(o=>({...o}))}));
  } else {
    const {data:summary,error}=await sb.rpc('panel',{p_op:'resumen'});
    if (error) throw Error(error.message);
    next=summary;
  }
  if (generation!==request) return;
  // Un refresco conserva el comentario, el foco y los grupos abiertos.
  const liveView=['sesiones','equipo','fabrica','flujos'].includes(view);
  const sessionId=drawer.querySelector('[data-session]')?.dataset.session;
  if (refresh && (busy || (drawer.open && !sessionId) || $('#app a:focus') || $('#app select:focus, #app textarea:focus, #app details[open]') || (!liveView && $('#app button:focus')) || [...document.querySelectorAll('#app textarea')].some(t=>t.value))) return;
  const changed=!data || ['metricas','bugs','tareas','decisiones','recomendaciones','ajustes','consumo','versiones','accesos','sesiones','documentos'].some(k=>JSON.stringify(data[k])!==JSON.stringify(next[k])) || (['hoy','acceso','fabrica','flujos','redes','versiones','tienda','sesiones','equipo'].includes(view) && data.ahora!==next.ahora) || data.ahora.slice(0,10)!==next.ahora.slice(0,10);
  data=next;
  histories=indexMetrics(data.metricas);
  status();
  if (!refresh && !dataPainted) { draw(); dataPainted=true; }
  else if (!refresh) refreshView();
  else if (changed) refreshView();
  if(sessionId && (!refresh || changed)) refreshSessionDetail(sessionId);
}
function refreshView() {
  const fields = [...document.querySelectorAll('#app textarea,#tipo-trabajo,#ejercicio-trabajo')].map(el => [el.id,el.value]);
  const open = new Set([...document.querySelectorAll('details[open]')].map(el => el.dataset.group));
  const active = document.activeElement;
  const group = active.closest('details')?.dataset.group;
  const boardScroll = $('.board')?.scrollLeft;
  const previousCanvas=$('#flow-canvas');
  const canvasScroll=previousCanvas?.scrollLeft;
  draw();
  for (const [id,value] of fields) {
    const field = document.getElementById(id);
    if (field) field.value = value;
  }
  if ($('#tipo-trabajo') && $('#campo-ejercicio')) $('#campo-ejercicio').hidden=!jobOf($('#tipo-trabajo').value)?.params?.length;
  for (const el of document.querySelectorAll('details')) el.open = open.has(el.dataset.group);
  if (boardScroll != null && $('.board')) $('.board').scrollLeft = boardScroll;
  const canvas=$('#flow-canvas');
  if(canvas && previousCanvas?.dataset.flowCanvas===canvas.dataset.flowCanvas) canvas.scrollLeft=canvasScroll;
  if (active.isConnected) return;
  const replacement = active.id ? document.getElementById(active.id) :
    [...document.querySelectorAll('button,summary,[role=button]')].find(el =>
      el.tagName === active.tagName && (el.textContent === active.textContent || active.matches('[data-session-filter],[data-team-node],[data-segment],[data-flow-tab],[data-flow-sort],[data-detail="flow-node"]')) && el.getClientRects().length &&
      JSON.stringify(el.dataset) === JSON.stringify(active.dataset) && group === el.closest('details')?.dataset.group);
  replacement?.focus({preventScroll:true});
  if (active.tagName === 'TEXTAREA') replacement?.setSelectionRange(active.selectionStart,active.selectionEnd);
}
async function travel(id,state) {
  const scene=$('.factory-scene');
  if(!scene || scene.closest('.mini-plant') || reduced.matches || document.hidden) return;
  const task=data.tareas.find(t=>t.id===id);
  if(!task) return;
  const from=stageOf(task.estado),to=stageOf(state),deck=plantDeck();
  if(from<0 || to<=from || (to===7 && !deck.ramps[from])) return;
  const rows=rowsAt(from), index=rows.indexOf(task);
  const start=slot(deck,from,index,rows.length);
  const incoming=data.tareas.filter(t=>t===task||stageOf(t.estado)===to);
  const end=slot(deck,to,incoming.indexOf(task),incoming.length);
  const points=[start];
  for(let i=from;i<to;i++) {
    const next=to===7?7:i+1;
    points.push(...route(deck,i,next).map(p=>iso(...p,beltHeight)));
    if(next===7) break;
  }
  points.push(end);
  const source=[...scene.querySelectorAll('[data-detail="task"]')].find(el=>el.dataset.key===id);
  const flight=document.createElementNS('http://www.w3.org/2000/svg','g');
  flight.setAttribute('class','moving-crate '+stateColors[task.estado]);
  flight.setAttribute('aria-hidden','true');
  flight.innerHTML=cube(stateMarks[task.estado]);
  scene.append(flight);
  if(source) source.style.visibility='hidden';
  // Distancia acumulada para mantener la velocidad también en las curvas.
  let distance=0;
  const frames=points.map(([x,y],i)=>{
    if(i) distance+=Math.hypot(x-points[i-1][0],y-points[i-1][1]);
    return {transform:`translate(${x}px,${y}px)`,offset:distance};
  });
  frames.forEach(f=>f.offset/=distance);
  let motion;
  const stop=()=>motion?.cancel();
  try {
    motion=flight.animate(frames,{duration:Math.min(1300,420+distance),easing:'ease-in-out',fill:'forwards'});
    reduced.addEventListener('change',stop);
    await motion.finished;
  } catch { /* Una animación interrumpida permite refrescar la operación ya guardada. */ }
  finally {
    reduced.removeEventListener('change',stop);
    flight.remove();
    if(source) source.style.visibility='';
  }
}
window.addEventListener('hashchange',()=>{
  if(!data || location.hash==='#contenido') return;
  if(!closeDetail()) { history.replaceState(null,'','#'+view); return; }
  view=Object.hasOwn(views,location.hash.slice(1))?location.hash.slice(1):'hoy';
  draw();
  $('#contenido').focus();
});
function navigate(button) {
  view=button.dataset.ir;
  if(view==='flujos' && button.dataset.segment) flowSegment=button.dataset.segment;
  if(view==='fabrica') {
    factorySegment=button.dataset.segment || '';
    openTasksOnly=button.hasAttribute('data-only-open');
  }
  if(view==='sesiones') {
    sessionSegment=button.dataset.segment || '';
    sessionFilter=button.dataset.sessionState || '';
  }
  const target=button.dataset.target;
  history.replaceState(null,'','#'+view);
  const paint=()=>{
    refreshView();
    scrollTo(0,0);
    const el=button.hasAttribute('data-compose')?$('#nueva'):target && document.getElementById('item-'+target);
    if (el) {
      const details=el.closest('details');
      if (details) details.open=true;
      el.focus();
      el.scrollIntoView({block:'center',inline:'nearest'});
    } else $('#contenido').focus({preventScroll:true});
  };
  if (document.startViewTransition && !reduced.matches && !document.hidden) {
    // Una transición que otra interrumpe rechaza sus promesas: no es un error.
    const t = document.startViewTransition(paint);
    for (const p of [t.ready, t.finished, t.updateCallbackDone]) p.catch(() => {});
  } else paint();
}
document.addEventListener('keydown',e=>{
  if(e.target.id==='instruction' && e.ctrlKey && e.key==='Enter') {
    e.preventDefault();
    if(!busy && !e.repeat && !e.isComposing) $('#send-instruction').click();
    return;
  }
  if(e.key==='/' && data && !busy && !drawer.open && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest('input,textarea,[contenteditable]')) {
    e.preventDefault();
    openDetail('search','');
    return;
  }
  if(e.key!=='Enter' && e.key!==' ') return;
  const target=e.target.closest('.factory-scene [role=button],[data-team-node]');
  if(!target) return;
  e.preventDefault();
  if(busy || e.repeat) return;
  if(target.hasAttribute('data-team-node')) focusTeamCard(target);
  else openDetail(target.dataset.detail,target.dataset.key);
});
document.addEventListener('click',async e=>{
  let b=e.target.closest('button,.factory-scene [role=button],[data-team-node]');
  // En el espacio libre de una tarjeta se abre su control de lectura.
  if(!b && !e.target.closest('a,summary,textarea,label,input,dialog,[data-team-card],.finances,#ayuda') && !window.getSelection()?.toString()) {
    const card=e.target.closest('.item,.module,.hero,.lane,.calendar li,.events li');
    b=card?.querySelector('button[data-detail],button[data-ir]');
  }
  if (!b) return;
  if (b.id==='cerrar' || b.hasAttribute('data-close')) return closeDetail();
  if (busy) return;
  if(b.dataset.videoTab || b.dataset.videoPick) {
    if(b.dataset.videoPick) videoSel=b.dataset.videoPick;
    videoTab=b.dataset.videoTab || 'ficha';
    refreshView();
    return;
  }
  if(b.dataset.prodDias || b.dataset.prodCanal) {
    if(b.dataset.prodDias) prodState.dias=Number(b.dataset.prodDias);
    if(b.dataset.prodCanal) prodState.canal=b.dataset.prodCanal;
    refreshView();
    return;
  }
  if(b.dataset.section) {
    for(const control of drawer.querySelectorAll('[data-section]')) {
      const selected=control===b;
      control.setAttribute('aria-pressed',String(selected));
      document.getElementById(control.getAttribute('aria-controls')).hidden=!selected;
    }
    return;
  }
  if(b.hasAttribute('data-copy')) {
    try { await navigator.clipboard.writeText(b.dataset.copy); notice('Copiado'); }
    catch { notice('No se pudo copiar. Selecciona el correo para copiarlo.'); }
    return;
  }
  if(b.hasAttribute('data-team-node')) return focusTeamCard(b);
  if(b.hasAttribute('data-flow-tab') || b.hasAttribute('data-flow-sort')) {
    if(b.hasAttribute('data-flow-tab')) flowSegment=b.dataset.flowTab;
    else {
      flowDescending=flowSort===b.dataset.flowSort?!flowDescending:false;
      flowSort=b.dataset.flowSort;
    }
    refreshView();
    return;
  }
  if(b.hasAttribute('data-factory-segment') || b.hasAttribute('data-open-tasks') || b.hasAttribute('data-session-filter')) {
    if(b.hasAttribute('data-factory-segment')) factorySegment=b.dataset.factorySegment;
    if(b.hasAttribute('data-open-tasks')) openTasksOnly=!openTasksOnly;
    if(b.hasAttribute('data-session-filter')) sessionFilter=sessionFilter===b.dataset.sessionFilter?'':b.dataset.sessionFilter;
    refreshView();
    return;
  }
  if(b.dataset.filter) {
    accessFilter=b.dataset.filter;
    refreshView();
    return;
  }
  if(b.dataset.ir==='acceso') accessFilter=b.dataset.access || 'all';
  if (b.dataset.detail) {
    b.focus({preventScroll:true});
    return openDetail(b.dataset.detail,b.dataset.key);
  }
  if (b.dataset.ir && drawer.open && !closeDetail()) return;
  if (b.dataset.ir) return navigate(b);
  if (b.id==='entrar') return sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
  if (b.id==='salir') { await sb.auth.signOut(); return location.reload(); }
  const {op,id,a,opcion,huella}=b.dataset;
  if (!op) return;
  const sessionId=b.closest('[data-session]')?.dataset.session;
  const demoDecision=DEMO && id?.startsWith('fin-') && ['decidir','resolver_decision','reabrir_decision'].includes(op);
  const demoFinanceReply=DEMO && op==='responder_documento' && documentDraft?.key==='finanzas-preguntas';
  if (DEMO && !sessionId && !demoDecision && !demoFinanceReply) return notice('Demostración. Los cambios no se guardan.');
  let args;
  switch (op) {
    case 'ordenar': {
      args={sesion:sessionId,tipo:b.dataset.type || 'instruccion'};
      if(args.tipo==='instruccion') {
        args.texto=(b.dataset.text ?? $('#instruction').value).trim();
        if(!args.texto || args.texto.length>2000) {
          $('#instruction').focus();
          return notice('Escribe una instrucción de 1 a 2000 caracteres.');
        }
      }
      break;
    }
    case 'archivar_sesion':
      if(!window.confirm('¿Quitar esta sesión del panel? Dejará de verse aquí y se cancelarán sus órdenes en cola.')) return;
      args={id}; break;
    case 'cancelar_orden': args={id}; break;
    case 'segmentar': args={id,segmento:$('#segmento-tarea').value}; if(!segmentKeys.includes(args.segmento)) return; break;
    case 'responder_documento': args={clave:documentDraft.key,respuesta:$('#respuesta-doc').value}; break;
    case 'pausar': args={activa:b.dataset.active==='true'}; break;
    case 'video': {
      const idea=videoForm.idea.trim();
      if(idea.length<3) { $('#vid-idea')?.focus(); return notice('Escribe la idea del vídeo.'); }
      if(!videoExercises.includes(videoForm.ejercicio)) return notice('Elige un ejercicio de la lista.');
      args={titulo:V.pedido({idea,formato:'edades-3d',pieza:videoForm.ejercicio,revisarGuion:videoForm.guion,revisarBorrador:videoForm.borrador}),trabajo:{tipo:V.TIPO,pieza:videoForm.ejercicio}};
      break;
    }
    case 'cambios': {
      const t=data.tareas.find(x=>x.id===id), pieza=t&&videoPieza(t), texto=(videoDrafts.get(id)??'').trim();
      if(!pieza) return notice('No encuentro el vídeo.');
      if(texto.length<5) { document.querySelector(`[data-cambios="${id}"]`)?.focus(); return notice('Escribe qué quieres cambiar del vídeo.'); }
      args={titulo:V.pedidoCambios({pieza,texto,origen:cleanTitle(t.titulo)}),trabajo:{tipo:V.TIPO,pieza}};
      break;
    }
    case 'nueva': {
      const titulo=$('#nueva').value.trim();
      if (titulo.length<3) return notice('Escribe qué quieres cambiar.');
      args={titulo};
      const tipo=$('#tipo-trabajo')?.value;
      if(tipo) {
        args.trabajo={tipo};
        // Cada tipo pide un solo parámetro (`ejercicio`, `rutina` o `pieza`): el mismo campo lo recoge.
        const param=jobOf(tipo)?.params?.[0];
        if(param==='ejercicio' || param==='rutina' || param==='pieza') {
          const ejercicio=$('#ejercicio-trabajo').value.trim();
          if(!/^[a-z0-9-]{2,60}$/.test(ejercicio)) { $('#ejercicio-trabajo').focus(); return notice('Va en minúsculas, números y guiones (2 a 60).'); }
          args.trabajo[param]=ejercicio;
        }
      }
      break;
    }
    case 'auto': args={activa:b.dataset.activa==='true'}; break;
    case 'decidir': args={id,opcion,comentario:b.closest('article').querySelector('[data-comment]').value}; break;
    case 'resolver_decision': args={id,resolucion:b.closest('article').querySelector('[data-resolution]').value.trim()}; break;
    case 'reabrir_decision': args={id}; break;
    case 'grupo': args={id,en:b.dataset.en==='true'}; break;
    case 'mover': args={id,a}; break;
    case 'ejecutar': args=id?{id}:{}; break;
    case 'proponer': args={huella}; break;
    default: return;
  }
  busy=true; b.disabled=true;
  try {
    if(demoDecision) {
      const d=demoDecisions.find(row=>row.id===id);
      d.estado=op==='decidir'?'respondida':op==='resolver_decision'?'resuelta':'pendiente';
      if(op==='decidir') d.respuesta={opcion,comentario:args.comentario};
      if(op==='reabrir_decision') d.respuesta=null;
      d.resolucion=op==='resolver_decision'?args.resolucion:null;
    } else if(demoFinanceReply) demoFinanceDocument={...args,respondido:new Date().toISOString()};
    else if(DEMO) demoSessionOp(op,args,sessionId);
    else {
      const {error}=await sb.rpc('panel',{p_op:op==='nueva'||op==='video'||op==='cambios'?'proponer':op==='auto'?'ajuste_fabrica_auto':op,p_args:args});
      if (error) throw Error(error.message);
    }
    if(sessionId) {
      if(op==='archivar_sesion' && b.isConnected) closeDetail();
      if(b.id==='send-instruction' && b.isConnected && $('#instruction').value.trim()===args.texto) {
        $('#instruction').value='';
        $('#instruction-count').textContent='0/2000';
      }
      try { await load(); }
      catch { return notice('Cambio guardado. No se pudo actualizar el resumen.'); }
      if(drawer.querySelector('[data-session]')?.dataset.session===sessionId && (op==='cancelar_orden' || b.id==='send-instruction')) $('#instruction')?.focus();
      notice(op==='archivar_sesion'?'Sesión retirada del panel.':op==='ordenar'?'Orden en cola.':'Orden cancelada.');
      return;
    }
    if(op==='responder_documento') {
      if(b.isConnected) documentDraft.saved=args.respuesta;
      try { await load(); }
      catch { return notice('Respuesta guardada. No se pudo actualizar el resumen.'); }
      if(b.isConnected) {
        const answered=data.documentos?.find(d=>d.clave===args.clave)?.respondido;
        $('#fecha-respuesta').textContent=answered?'Contestado · '+stamp(answered):'Respuesta guardada';
        notice($('#respuesta-doc').value===args.respuesta?'Respuesta guardada.':'Respuesta guardada. Hay cambios nuevos sin guardar.');
      }
      return;
    }
    if(op==='segmentar') {
      await load();
      if(drawer.open && b.isConnected) await openDetail('task',id);
      notice('Segmento guardado.');
      return;
    }
    const keepPerson=op==='grupo' && drawer.open && b.isConnected;
    if(!keepPerson) closeDetail();
    if(op==='mover') await travel(id,a);
    if(op==='video') videoForm.idea='';
    if(op==='cambios') videoDrafts.delete(id);
    if(op==='nueva' && $('#nueva')?.value.trim()===args.titulo) { $('#nueva').value=''; if($('#tipo-trabajo')) { $('#tipo-trabajo').value=''; $('#campo-ejercicio').hidden=true; } }
    if(op==='decidir' && document.getElementById('c-'+id)?.value===args.comentario) document.getElementById('c-'+id).value='';
    await load();
    if(keepPerson && drawer.open && b.isConnected) await openDetail('person',id);
    notice(demoDecision?'Decisión actualizada en la demostración.':op==='auto'?(args.activa?'Trabajos automáticos encendidos.':'Trabajos automáticos apagados.'):op==='video'?'Vídeo pedido: sale en «En marcha» cuando la fábrica lo toma.':op==='cambios'?'Cambios pedidos: sale en «En marcha» cuando la fábrica los toma.':op==='ejecutar'?'Pedido enviado. La PC arranca la sesión en uno o dos minutos.':'Cambio guardado.');
  } catch (error) { notice(error.message); }
  finally { busy=false; b.disabled=false; }
});
function gate(message,button) {
  $('#buscar').hidden=true;
  $('#navegacion').hidden=true;
  $('#app').innerHTML=panel('Acceso al panel',`<p>${esc(message)}</p>${button}`);
}
async function init() {
  if (!DEMO) {
    const {createClient}=window.supabase; // panel/vendor/supabase-2.118.0.js (sin CDN: auditoría 2026-11-28)
    sb=createClient(URL_SB,CLAVE);
    const {data:{session}}=await sb.auth.getSession();
    if (!session) return gate('Solo para la cuenta de AXTRONIC.','<button class="primary" id="entrar">Entrar con Google</button>');
  }
  try {
    const response=await fetch('ayuda.json',{cache:'no-cache'});
    if(response.ok) helpCatalog=(await response.json()) ?? {};
  } catch { /* El panel funciona sin explicaciones emergentes. */ }
  try {
    const response=await fetch('equipo.json');
    if(response.ok) {
      const catalog=await response.json();
      if(Array.isArray(catalog?.segmentos) && catalog.director && catalog.compartido) team=catalog;
    }
  } catch { /* Equipo muestra su estado vacío. */ }
  try {
    const response=await fetch('trabajos.json');
    if(response.ok) { const catalog=await response.json(); if(catalog && typeof catalog==='object') jobs=catalog; }
  } catch { /* Sin catálogo no hay escaleras de pasos. */ }
  try {
    const response=await fetch('flujos.json');
    if(response.ok) {
      const catalog=await response.json();
      if(Array.isArray(catalog?.flujos)) flows=catalog.flujos.filter(f=>f?.segmento && Array.isArray(f.nodos) && Array.isArray(f.aristas));
    }
  } catch { /* El panel funciona sin el catálogo de flujos. */ }
  await load();
  setInterval(()=>{
    if (!document.hidden && !busy) load(true).catch(()=>$('#estado').textContent='Actualización pendiente');
  },20000);
}
init().catch(error=>gate(/permiso/.test(error.message)?'Esta cuenta no tiene acceso.':error.message,sb?'<button id="salir">Cambiar de cuenta</button>':''));
