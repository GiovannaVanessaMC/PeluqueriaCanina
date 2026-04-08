/**
 * Vanessa's Mimitos — app.js
 * Lógica de datos, navegación y componentes interactivos
 * Giovanna Vanessa Milla Cano
 */

'use strict';

// ── ESTADO GLOBAL ────────────────────────────────────────
const State = {
  servicios: [
    { id: 1, nombre: 'Baño y Secado',    descripcion: 'Baño completo con champú especial y secado profesional.',  precio: 25,  duracion: '45 min',   icono: 'bi-droplet-half' },
    { id: 2, nombre: 'Corte de Pelo',    descripcion: 'Corte a medida según la raza y preferencias del dueño.',   precio: 35,  duracion: '1h',       icono: 'bi-scissors' },
    { id: 3, nombre: 'Baño + Corte',     descripcion: 'Pack completo: baño, secado y corte profesional.',         precio: 55,  duracion: '1h 30min', icono: 'bi-stars' },
    { id: 4, nombre: 'Corte de Uñas',   descripcion: 'Limado y corte de uñas con cuidado total.',                precio: 10,  duracion: '15 min',   icono: 'bi-heart' },
    { id: 5, nombre: 'Limpieza Dental', descripcion: 'Limpieza de dientes y encías para tu mascota.',            precio: 20,  duracion: '30 min',   icono: 'bi-emoji-smile' },
    { id: 6, nombre: 'Desparasitación', descripcion: 'Tratamiento antiparasitario externo especializado.',        precio: 15,  duracion: '20 min',   icono: 'bi-shield-check' },
  ],
  mascotas: [
    { id: 1, nombre: 'Luna', raza: 'Poodle',           edad: 3, tamanio: 'Pequeño', nombreDuenio: 'María García',  telefonoDuenio: '612345678', fechaRegistro: '15/01/2024' },
    { id: 2, nombre: 'Max',  raza: 'Golden Retriever', edad: 5, tamanio: 'Grande',  nombreDuenio: 'Carlos López', telefonoDuenio: '698765432', fechaRegistro: '20/02/2024' },
    { id: 3, nombre: 'Coco', raza: 'Chihuahua',        edad: 2, tamanio: 'Pequeño', nombreDuenio: 'Ana Martínez', telefonoDuenio: '623456789', fechaRegistro: '10/03/2024' },
  ],
  citas: [],
  nextMascotaId: 4,
  nextCitaId: 1,

  guardar() {
    localStorage.setItem('mm_mascotas', JSON.stringify(this.mascotas));
    localStorage.setItem('mm_citas', JSON.stringify(this.citas));
    localStorage.setItem('mm_nextMascotaId', this.nextMascotaId);
    localStorage.setItem('mm_nextCitaId', this.nextCitaId);
  },

  cargar() {
    const m = localStorage.getItem('mm_mascotas');
    const c = localStorage.getItem('mm_citas');
    if (m) this.mascotas = JSON.parse(m);
    if (c) this.citas    = JSON.parse(c);
    this.nextMascotaId = parseInt(localStorage.getItem('mm_nextMascotaId') || this.nextMascotaId);
    this.nextCitaId    = parseInt(localStorage.getItem('mm_nextCitaId')    || this.nextCitaId);
  }
};

// Cargar datos persistidos
State.cargar();

// ── HELPERS ──────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function show(el, msg = '') {
  if (!el) return;
  if (msg) el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
}

function badgeSize(t) {
  return t === 'Grande' ? 'b-grande' : t === 'Mediano' ? 'b-mediano' : 'b-pequeno';
}

function badgeEstado(e) {
  const m = { PENDIENTE: 'be-pendiente', CONFIRMADA: 'be-confirmada', COMPLETADA: 'be-completada', CANCELADA: 'be-cancelada' };
  return m[e] || '';
}

function formatFecha(iso) {
  if (!iso) return '—';
  try { return new Date(iso).toLocaleDateString('es-ES', { day:'2-digit', month:'2-digit', year:'numeric' }); }
  catch { return iso; }
}

function formatHora(iso) {
  if (!iso) return '';
  try { return new Date(iso).toLocaleTimeString('es-ES', { hour:'2-digit', minute:'2-digit' }) + ' h'; }
  catch { return ''; }
}

// ── SCROLL / NAVBAR ──────────────────────────────────────
function initScrollEffects() {
  const bar = $('#scrollBar');
  const nav = $('#navbarMain');
  if (!bar && !nav) return;
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    if (bar) bar.style.width = pct + '%';
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ── NAVBAR MÓVIL ─────────────────────────────────────────
function initNavMobile() {
  const btn   = $('#navToggler');
  const menu  = $('#navMobile');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.querySelector('i').className = open ? 'bi bi-x-lg' : 'bi bi-list';
  });
  // Cerrar al hacer clic en un link
  $$('.nm-link-mob', menu).forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.querySelector('i').className = 'bi bi-list';
    });
  });
}

// Marcar el link activo según la página actual
function markActiveLink() {
  const path = location.pathname;
  $$('.nm-link, .nm-link-mob').forEach(a => {
    const href = a.getAttribute('href');
    const isActive =
      (href === 'index.html' && (path.endsWith('/') || path.includes('index'))) ||
      (href !== 'index.html' && href && path.includes(href.replace('.html', '')));
    a.classList.toggle('active', isActive);
  });
}

// ── ESTADÍSTICAS EN EL HERO ──────────────────────────────
function updateStats() {
  const elMascotas  = $('#statMascotas');
  const elServicios = $('#statServicios');
  const elCitas     = $('#statCitas');
  if (elMascotas)  elMascotas.textContent  = State.mascotas.length + '+';
  if (elServicios) elServicios.textContent = State.servicios.length;
  if (elCitas)     elCitas.textContent     = State.citas.length;
}

// ── RENDER SERVICIOS (index + servicios) ─────────────────
function renderServicios(containerId, limit = 0) {
  const container = $(`#${containerId}`);
  if (!container) return;
  const items = limit ? State.servicios.slice(0, limit) : State.servicios;
  container.innerHTML = items.map(s => `
    <div class="svc-card">
      <div class="svc-icon"><i class="bi ${s.icono}"></i></div>
      <div class="svc-name">${s.nombre}</div>
      <div class="svc-desc">${s.descripcion}</div>
      <div class="svc-footer">
        <div class="svc-price">${s.precio} <small>€</small></div>
        <span class="svc-dur"><i class="bi bi-clock"></i> ${s.duracion}</span>
      </div>
    </div>
  `).join('');
}

// ── RENDER MASCOTAS ──────────────────────────────────────
function renderMascotas() {
  const tbody   = $('#mascotasTbody');
  const empty   = $('#mascotasEmpty');
  const tabla   = $('#mascotasTabla');
  const counter = $('#mascotasCount');
  if (!tbody) return;

  if (counter) counter.textContent = State.mascotas.length + ' registradas';

  if (State.mascotas.length === 0) {
    if (empty) empty.style.display = 'block';
    if (tabla) tabla.style.display = 'none';
    return;
  }
  if (empty) empty.style.display = 'none';
  if (tabla) tabla.style.display = '';

  tbody.innerHTML = State.mascotas.map(m => `
    <tr>
      <td style="padding-left:1.75rem;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="tbl-avatar">${m.nombre[0]}</div>
          <span style="font-weight:700;">${m.nombre}</span>
        </div>
      </td>
      <td>${m.raza}</td>
      <td>${m.edad} años</td>
      <td><span class="badge-sm ${badgeSize(m.tamanio)}">${m.tamanio}</span></td>
      <td>${m.nombreDuenio}</td>
      <td><a href="tel:${m.telefonoDuenio}" style="color:var(--c600);text-decoration:none;">${m.telefonoDuenio}</a></td>
      <td style="color:var(--gray-400);font-size:.8rem;">${m.fechaRegistro}</td>
      <td style="text-align:center;padding-right:1.75rem;">
        <div style="display:flex;gap:6px;justify-content:center;">
          <button class="btn-edit-sm" onclick="abrirEditarMascota(${m.id})"><i class="bi bi-pencil"></i></button>
          <button class="btn-danger-sm" onclick="eliminarMascota(${m.id})"><i class="bi bi-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ── MODAL MASCOTA ────────────────────────────────────────
let editandoMascotaId = null;

function abrirModalMascota(mascota = null) {
  editandoMascotaId = mascota ? mascota.id : null;
  const modal = $('#modalMascota');
  const title = $('#modalMascotaTitle');
  if (!modal) return;

  // Limpiar form
  const form = $('#formMascota');
  if (form) form.reset();
  $$('.form-error').forEach(e => e.classList.remove('show'));
  $$('.is-invalid').forEach(e => e.classList.remove('is-invalid'));

  if (mascota) {
    if (title) title.textContent = 'Editar mascota';
    $('#fNombre').value        = mascota.nombre;
    $('#fRaza').value          = mascota.raza;
    $('#fEdad').value          = mascota.edad;
    $('#fTamanio').value       = mascota.tamanio;
    $('#fNombreDuenio').value  = mascota.nombreDuenio;
    $('#fTelefono').value      = mascota.telefonoDuenio;
  } else {
    if (title) title.textContent = 'Nueva mascota';
  }

  modal.classList.remove('hidden');
}

function cerrarModalMascota() {
  const modal = $('#modalMascota');
  if (modal) modal.classList.add('hidden');
  editandoMascotaId = null;
}

function abrirEditarMascota(id) {
  const m = State.mascotas.find(x => x.id === id);
  if (m) abrirModalMascota(m);
}

function eliminarMascota(id) {
  if (!confirm('¿Seguro que quieres eliminar esta mascota?')) return;
  State.mascotas = State.mascotas.filter(m => m.id !== id);
  State.citas    = State.citas.filter(c => c.mascotaId !== id);
  State.guardar();
  renderMascotas();
  updateStats();
  show($('#alertMascotas'), 'Mascota eliminada correctamente.');
}

function guardarMascota() {
  const nombre        = $('#fNombre')?.value.trim();
  const raza          = $('#fRaza')?.value.trim();
  const edad          = parseInt($('#fEdad')?.value);
  const tamanio       = $('#fTamanio')?.value;
  const nombreDuenio  = $('#fNombreDuenio')?.value.trim();
  const telefonoDuenio= $('#fTelefono')?.value.trim();

  let valid = true;
  const mark = (id, err) => {
    const el = $(`#${id}`);
    const errEl = $(`#err${id.slice(1)}`);
    if (!el?.value?.trim()) {
      el?.classList.add('is-invalid');
      if (errEl) errEl.classList.add('show');
      valid = false;
    } else {
      el?.classList.remove('is-invalid');
      if (errEl) errEl.classList.remove('show');
    }
  };
  mark('fNombre', 'El nombre es obligatorio');
  mark('fRaza', 'La raza es obligatoria');
  mark('fNombreDuenio', 'El nombre del dueño es obligatorio');
  mark('fTelefono', 'El teléfono es obligatorio');
  if (!edad || edad < 0) { $('#fEdad')?.classList.add('is-invalid'); valid = false; }

  if (!valid) return;

  const hoy = new Date().toLocaleDateString('es-ES');

  if (editandoMascotaId) {
    const idx = State.mascotas.findIndex(m => m.id === editandoMascotaId);
    if (idx !== -1) {
      State.mascotas[idx] = { ...State.mascotas[idx], nombre, raza, edad, tamanio, nombreDuenio, telefonoDuenio };
    }
  } else {
    State.mascotas.push({ id: State.nextMascotaId++, nombre, raza, edad, tamanio, nombreDuenio, telefonoDuenio, fechaRegistro: hoy });
  }

  State.guardar();
  cerrarModalMascota();
  renderMascotas();
  updateStats();
  poblarSelectsMascotasEnCitas();
  show($('#alertMascotas'), editandoMascotaId ? 'Mascota actualizada correctamente.' : 'Mascota registrada correctamente.');
}

// ── RENDER CITAS ─────────────────────────────────────────
function renderCitas() {
  const tbody   = $('#citasTbody');
  const empty   = $('#citasEmpty');
  const tabla   = $('#citasTabla');
  const counter = $('#citasCount');
  if (!tbody) return;

  if (counter) counter.textContent = State.citas.length + ' citas';

  if (State.citas.length === 0) {
    if (empty) empty.style.display = 'block';
    if (tabla) tabla.style.display = 'none';
    return;
  }
  if (empty) empty.style.display = 'none';
  if (tabla) tabla.style.display = '';

  tbody.innerHTML = State.citas.map(c => `
    <tr>
      <td style="padding-left:1.75rem;">
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="tbl-avatar">${c.mascotaNombre?.[0] || '?'}</div>
          <span style="font-weight:700;">${c.mascotaNombre || '—'}</span>
        </div>
      </td>
      <td style="font-size:.875rem;">${c.servicioNombre || '—'}</td>
      <td style="font-weight:600;font-size:.875rem;">${formatFecha(c.fechaHora)}</td>
      <td style="font-size:.8rem;color:var(--gray-400);">${formatHora(c.fechaHora)}</td>
      <td>
        <select class="badge-estado ${badgeEstado(c.estado)}"
                style="border:none;cursor:pointer;font-size:.7rem;font-weight:800;padding:4px 10px;border-radius:100px;"
                onchange="cambiarEstado(${c.id}, this.value)">
          <option value="PENDIENTE"  ${c.estado==='PENDIENTE'  ? 'selected':''}> PENDIENTE</option>
          <option value="CONFIRMADA" ${c.estado==='CONFIRMADA' ? 'selected':''}> CONFIRMADA</option>
          <option value="COMPLETADA" ${c.estado==='COMPLETADA' ? 'selected':''}> COMPLETADA</option>
          <option value="CANCELADA"  ${c.estado==='CANCELADA'  ? 'selected':''}> CANCELADA</option>
        </select>
      </td>
      <td style="text-align:center;padding-right:1.75rem;">
        <button class="btn-danger-sm" onclick="eliminarCita(${c.id})"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join('');

  // Actualizar clases del select después de render
  $$('select[onchange^="cambiarEstado"]').forEach(sel => {
    sel.className = `badge-estado ${badgeEstado(sel.value)}`;
    sel.style.cssText = 'border:none;cursor:pointer;font-size:.7rem;font-weight:800;padding:4px 10px;border-radius:100px;';
    sel.addEventListener('change', function() {
      this.className = `badge-estado ${badgeEstado(this.value)}`;
      this.style.cssText = 'border:none;cursor:pointer;font-size:.7rem;font-weight:800;padding:4px 10px;border-radius:100px;';
    });
  });
}

function cambiarEstado(id, estado) {
  const cita = State.citas.find(c => c.id === id);
  if (cita) { cita.estado = estado; State.guardar(); }
}

function eliminarCita(id) {
  if (!confirm('¿Eliminar esta cita?')) return;
  State.citas = State.citas.filter(c => c.id !== id);
  State.guardar();
  renderCitas();
  updateStats();
  show($('#alertCitas'), 'Cita eliminada correctamente.');
}

function poblarSelectsMascotasEnCitas() {
  const sel = $('#citaMascotaId');
  if (!sel) return;
  const val = sel.value;
  sel.innerHTML = '<option value="">Selecciona mascota...</option>' +
    State.mascotas.map(m => `<option value="${m.id}">${m.nombre} · ${m.raza}</option>`).join('');
  if (val) sel.value = val;
}

function poblarSelectsServiciosEnCitas() {
  const sel = $('#citaServicioId');
  if (!sel) return;
  sel.innerHTML = '<option value="">Selecciona servicio...</option>' +
    State.servicios.map(s => `<option value="${s.id}">${s.nombre} — ${s.precio} €</option>`).join('');
}

function guardarCita() {
  const mascotaId  = parseInt($('#citaMascotaId')?.value);
  const servicioId = parseInt($('#citaServicioId')?.value);
  const fechaHora  = $('#citaFechaHora')?.value;
  const notas      = $('#citaNotas')?.value.trim();

  if (!mascotaId || !servicioId || !fechaHora) {
    alert('Por favor selecciona mascota, servicio y fecha/hora.');
    return;
  }

  const mascota  = State.mascotas.find(m => m.id === mascotaId);
  const servicio = State.servicios.find(s => s.id === servicioId);

  State.citas.push({
    id: State.nextCitaId++,
    mascotaId, servicioId,
    mascotaNombre:  mascota?.nombre,
    servicioNombre: servicio?.nombre,
    fechaHora, notas,
    estado: 'PENDIENTE'
  });
  State.guardar();

  // Reset form
  $('#citaMascotaId').value  = '';
  $('#citaServicioId').value = '';
  $('#citaFechaHora').value  = '';
  $('#citaNotas').value      = '';

  renderCitas();
  updateStats();
  show($('#alertCitas'), 'Cita programada correctamente.');
}

// ── INIT POR PÁGINA ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initScrollEffects();
  initNavMobile();
  markActiveLink();
  updateStats();

  // index.html
  renderServicios('serviciosGrid', 6);

  // servicios.html
  renderServicios('serviciosGridFull');

  // mascotas.html
  renderMascotas();

  // Modal mascota — botones
  $('#btnNuevaMascota')?.addEventListener('click', () => abrirModalMascota());
  $('#btnNuevaMascotaEmpty')?.addEventListener('click', () => abrirModalMascota());
  $('#btnCerrarModal')?.addEventListener('click', cerrarModalMascota);
  $('#btnCancelarModal')?.addEventListener('click', cerrarModalMascota);
  $('#btnGuardarMascota')?.addEventListener('click', guardarMascota);
  // Cerrar modal al hacer clic fuera
  $('#modalMascota')?.addEventListener('click', function(e) {
    if (e.target === this) cerrarModalMascota();
  });

  // citas.html
  poblarSelectsMascotasEnCitas();
  poblarSelectsServiciosEnCitas();
  renderCitas();
  $('#btnGuardarCita')?.addEventListener('click', guardarCita);
});

// Exponer funciones globales (usadas en onclick del HTML)
window.abrirEditarMascota = abrirEditarMascota;
window.eliminarMascota    = eliminarMascota;
window.eliminarCita       = eliminarCita;
window.cambiarEstado      = cambiarEstado;
