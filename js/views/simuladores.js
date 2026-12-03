/* ==========================================================
   VIEW - SIMULADORES
   #/simuladores        → galería con buscador y filtros
   #/simuladores/<id>   → simulador dentro de Quantix, con un reto
========================================================== */

const VistaSimuladores = {
  CLAVE: 'quantix_simuladores_vistos',
  filtro: 'todos',
  busqueda: '',

  vistos() {
    try { return JSON.parse(localStorage.getItem(this.CLAVE) || '[]'); } catch { return []; }
  },

  marcarVisto(id) {
    const vistos = this.vistos();
    if (vistos.includes(id)) return;
    try { localStorage.setItem(this.CLAVE, JSON.stringify([...vistos, id])); } catch {}
  },

  materiaDe(sim) {
    return MATERIAS.find(m => m.id === sim.materia);
  },

  render(contenedor, { id } = {}) {
    const sim = id && SIMULADORES.lista.find(s => s.id === id);
    return sim ? this.renderSimulador(contenedor, sim) : this.renderGaleria(contenedor);
  },

  /* ===== Galería ===== */
  renderGaleria(contenedor) {
    const { lista } = SIMULADORES;
    const probados = lista.filter(s => this.vistos().includes(s.id)).length;
    const materias = MATERIAS.filter(m => lista.some(s => s.materia === m.id));

    contenedor.innerHTML = `
      <div class="sim-hero">
        <h2>🧪 ${SIMULADORES.titulo}</h2>
        <p>${SIMULADORES.subtitulo}</p>
        <span class="sim-avance">Has probado ${probados} de ${lista.length}</span>
      </div>
      <div class="sim-pagina">
        <button class="btn-volver" onclick="Router.ir('home')">← Volver al inicio</button>
        <input type="search" class="sim-buscar" id="simBuscar" placeholder="🔍 Buscar: átomo, gravedad, parábola…" aria-label="Buscar simulador">
        <div class="sim-filtros" id="simFiltros">
          <button type="button" class="sim-filtro" data-filtro="todos" style="--materia: #475569;">Todos (${lista.length})</button>
          ${materias.map(m => `
            <button type="button" class="sim-filtro" data-filtro="${m.id}" style="--materia: ${m.color};">
              ${m.emoji} ${m.nombre} (${lista.filter(s => s.materia === m.id).length})
            </button>`).join('')}
        </div>
        <div class="sim-grid" id="simGrid" aria-live="polite"></div>
        <p class="sim-credito">${SIMULADORES.credito}</p>
      </div>
    `;

    // Al volver de un simulador se conserva lo que se estaba buscando
    const buscar = document.getElementById('simBuscar');
    buscar.value = this.busqueda;
    buscar.addEventListener('input', () => {
      this.busqueda = buscar.value;
      this.pintarTarjetas();
    });
    document.getElementById('simFiltros').addEventListener('click', (e) => {
      const boton = e.target.closest('.sim-filtro');
      if (!boton) return;
      this.filtro = boton.dataset.filtro;
      this.pintarTarjetas();
    });
    this.pintarTarjetas();
    this.buscarGuardados();
  },

  // Simuladores que ya se pueden abrir sin internet (los guarda sw.js)
  guardados: [],
  async buscarGuardados() {
    if (!window.caches || !navigator.serviceWorker?.controller) return;
    try {
      const claves = await Promise.all(SIMULADORES.lista.map(s => caches.match(new URL(s.url, location.href).href)));
      this.guardados = SIMULADORES.lista.filter((s, i) => claves[i]).map(s => s.id);
      if (document.getElementById('simGrid')) this.pintarTarjetas();
    } catch {}
  },

  pintarTarjetas() {
    const consulta = Utils.normalizar(this.busqueda.trim());
    const vistos = this.vistos();

    document.querySelectorAll('.sim-filtro').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.filtro === this.filtro)));

    const resultado = SIMULADORES.lista.filter(s => {
      if (this.filtro !== 'todos' && s.materia !== this.filtro) return false;
      const texto = `${s.nombre} ${s.descripcion} ${s.reto} ${this.materiaDe(s).nombre} ${s.nivel}`;
      return Utils.normalizar(texto).includes(consulta);
    });

    document.getElementById('simGrid').innerHTML = resultado.map(s => {
      const m = this.materiaDe(s);
      return `
        <a class="sim-tarjeta" href="#/simuladores/${s.id}" style="--materia: ${m.color}; --materia2: ${m.color2};">
          <div class="sim-portada">
            <span aria-hidden="true">${s.icono}</span>
            ${vistos.includes(s.id) ? '<span class="sim-visto">✓ Probado</span>' : ''}
          </div>
          <div class="sim-cuerpo">
            <h3>${s.nombre}</h3>
            <p>${s.descripcion}</p>
            ${this.guardados.includes(s.id) ? '<p class="sim-guardado">📥 Listo sin internet</p>' : ''}
            <div class="sim-pie"><span>${m.nombre} · ${s.nivel}</span><span>Abrir →</span></div>
          </div>
        </a>`;
    }).join('') || '<p class="sim-vacio" style="grid-column: 1 / -1;">No hay simuladores con esa búsqueda. Prueba otra palabra o elige «Todos».</p>';
  },

  /* ===== Simulador abierto dentro de Quantix ===== */
  renderSimulador(contenedor, sim) {
    const m = this.materiaDe(sim);
    this.marcarVisto(sim.id);

    contenedor.innerHTML = `
      <div class="sim-pagina" style="--materia: ${m.color};">
        <div class="sim-barra">
          <h2>${sim.icono} ${sim.nombre}</h2>
          <button class="btn-volver" onclick="Router.ir('simuladores')">← Todos los simuladores</button>
        </div>
        <div class="sim-reto"><strong>🎯 Tu reto:</strong> ${sim.reto}</div>
        <iframe class="sim-marco ${sim.propio ? 'propio' : ''}" id="simMarco" src="${sim.url}" title="Simulador: ${sim.nombre}" allow="fullscreen" allowfullscreen></iframe>
        <div class="sim-acciones">
          <button type="button" class="sim-boton principal" id="simPantalla">⛶ Pantalla completa</button>
          <a class="sim-boton" href="${sim.url}" target="_blank" rel="noopener">Abrir en otra pestaña</a>
          <a class="sim-boton" href="#/${m.id}">Estudiar ${m.nombre}</a>
        </div>
        <p class="sim-credito">${sim.propio
          ? 'Simulador hecho por Quantix.'
          : `La primera vez descarga unos megas; después abre sin internet. En el celular, gira la pantalla.<br>${SIMULADORES.credito}`}</p>
      </div>
    `;

    const boton = document.getElementById('simPantalla');
    const marco = document.getElementById('simMarco');
    // Los simuladores propios avisan su altura para verse completos
    if (sim.propio) {
      const ajustar = (e) => {
        if (!marco.isConnected) return window.removeEventListener('message', ajustar);
        if (e.source === marco.contentWindow && e.data?.quantixAltura > 0) marco.style.height = `${Math.ceil(e.data.quantixAltura)}px`;
      };
      window.addEventListener('message', ajustar);
    }
    // Algunos celulares (iPhone) no permiten pantalla completa
    if (!marco.requestFullscreen) boton.remove();
    else boton.addEventListener('click', () => marco.requestFullscreen().catch(() => {}));
  }
};
