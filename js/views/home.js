/* ==========================================================
   VIEW - HOME
   Portada con paisaje de Chiapas y buscador, «Continúa»,
   tu semestre con avance, reto del día y todas las materias.
========================================================== */

const VistaHome = {
  CLAVE_SEMESTRE: 'quantix_mi_semestre',
  CLAVE_ULTIMO: 'quantix_ultimo_curso',
  SEMESTRES: ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto'],

  leer(clave) {
    try { return JSON.parse(localStorage.getItem(clave)); } catch { return null; }
  },

  guardar(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); } catch {}
  },

  // Lo llama app.js cada vez que se abre un curso
  recordarCurso(materia, sem) {
    if (materia.datos()?.[sem]) this.guardar(this.CLAVE_ULTIMO, { materia: materia.id, sem });
  },

  // Temas de un curso y cuáles ya están aprobados
  avance(materia, sem) {
    const prefijo = materia.id === 'matematicas' ? 'mate' : materia.id.replace(/-/g, '_');
    const aprobados = new Set(Object.keys(materia.datos()).flatMap(s => {
      const lista = this.leer(`${prefijo}_progreso_sem${s}`);
      return Array.isArray(lista) ? lista : [];
    }));
    const temas = materiaTemasDe(materia.datos()[sem]).filter(t => t.actividades?.length);
    const hechos = temas.filter(t => aprobados.has(t.id)).length;
    return {
      temas, hechos,
      porciento: temas.length ? Math.round(hechos / temas.length * 100) : 0,
      siguiente: temas.find(t => !aprobados.has(t.id))
    };
  },

  // Cursos de un semestre (1 a 6), de todas las materias
  cursosDe(numero) {
    return MATERIAS.flatMap(materia => Object.entries(materia.datos() || {})
      .filter(([, curso]) => curso.semestre === `${this.SEMESTRES[numero - 1]} Semestre`)
      .map(([sem, curso]) => ({ materia, sem, curso })));
  },

  abrirTema(materiaId, sem, temaId) {
    Router.ir(materiaId, `semestre-${sem}`);
    setTimeout(() => {
      const destino = document.getElementById(`tema-${temaId}`) || document.getElementById(temaId);
      destino?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
  },

  render(contenedor) {
    const hora = new Date().getHours();
    const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';
    const temas = MATERIAS.reduce((n, m) => n + materiaResumen(m).temas, 0);

    contenedor.innerHTML = `
      <section class="ini-portada">
        <div class="ini-portada-texto">
          <p class="ini-saludo">${saludo} 👋</p>
          <h2>¿Qué quieres <span class="resaltado">aprender</span> hoy?</h2>
          <input type="search" id="buscadorGlobal" class="ini-buscador" placeholder="🔍 Busca un tema: célula, ecuaciones, verbos…" aria-label="Buscar un tema">
          <p class="ini-cifras"><span>📚 ${MATERIAS.length} materias</span><span>📖 ${temas} temas</span><span>🧪 ${SIMULADORES.lista.length} simuladores</span></p>
        </div>
      </section>

      <section class="ini-seccion" id="iniResultados" hidden aria-live="polite">
        <h3 id="resultadoInfo"></h3>
        <div class="ini-lista" id="gridResultados"></div>
      </section>

      <div id="iniContenido">
        <div class="ini-seccion ini-destacados">
          ${this.htmlContinua()}
          ${this.htmlReto()}
        </div>

        <section class="ini-seccion">
          <h3>🎒 Mi semestre</h3>
          <div class="ini-semestres" id="iniSemestres" role="group" aria-label="Elige tu semestre">
            ${this.SEMESTRES.map((s, i) => `<button type="button" data-sem="${i + 1}" aria-label="${s} semestre">${i + 1}°</button>`).join('')}
          </div>
          <div id="iniCursos"></div>
        </section>

        <section class="ini-seccion">
          <h3>⚡ Practica y explora</h3>
          <div class="ini-accesos">
            ${[
              ['quiz', '📝', 'Quizzes', 'Ponte a prueba'],
              ['simuladores', '🧪', 'Simuladores', 'Experimenta'],
              ['agente', '🤖', 'CienTIA', 'Pregunta tus dudas'],
              ['tabla-periodica', '⚛️', 'Tabla periódica', '118 elementos'],
              ['herramientas', '🛠️', 'Herramientas', 'Recursos útiles'],
              ['contexto', '🏔️', 'Mi plantel', 'EMSAD en Chiapas']
            ].map(([ruta, icono, nombre, texto]) => `
              <a href="#/${ruta}"><span aria-hidden="true">${icono}</span><strong>${nombre}</strong><small>${texto}</small></a>`).join('')}
          </div>
        </section>

        <section class="ini-seccion">
          <h3>📚 Todas las materias</h3>
          ${MATERIAS_GRUPOS.map(g => `
            <p class="ini-grupo">${g.titulo}</p>
            <div class="ini-materias">
              ${MATERIAS.filter(m => m.grupo === g.id).map(m => `
                <a href="#/${m.id}" style="--materia: ${m.color};">
                  <i class="fa-solid ${m.icono}" aria-hidden="true"></i>
                  <span><strong>${m.nombre}</strong><small>${materiaResumen(m).temas} temas</small></span>
                </a>`).join('')}
            </div>`).join('')}
        </section>
      </div>
    `;

    document.getElementById('iniSemestres').addEventListener('click', (e) => {
      const boton = e.target.closest('button');
      if (!boton) return;
      this.guardar(this.CLAVE_SEMESTRE, Number(boton.dataset.sem));
      this.pintarSemestre();
    });
    this.activarTemas(document.getElementById('iniContenido'));
    this.pintarSemestre();
    this.configurarBuscador();
  },

  // Botones que abren un tema concreto
  activarTemas(zona) {
    zona.addEventListener('click', (e) => {
      const boton = e.target.closest('[data-tema]');
      if (boton) this.abrirTema(boton.dataset.materia, boton.dataset.sem, boton.dataset.tema);
    });
  },

  htmlContinua() {
    const ultimo = this.leer(this.CLAVE_ULTIMO);
    const materia = ultimo && MATERIAS.find(m => m.id === ultimo.materia);
    const curso = materia?.datos()?.[ultimo.sem];
    if (!curso) {
      return `
        <article class="ini-continua" style="--materia: #0f766e; --materia2: #14b8a6;">
          <small>EMPIEZA AQUÍ</small>
          <h3>Elige tu semestre 👇</h3>
          <p>Toca tu semestre y abre una materia. Aquí podrás continuar donde te quedaste.</p>
        </article>`;
    }
    const { temas, hechos, porciento, siguiente } = this.avance(materia, ultimo.sem);
    return `
      <article class="ini-continua" style="--materia: ${materia.color}; --materia2: ${materia.color2};">
        <small>CONTINÚA DONDE TE QUEDASTE</small>
        <h3>${materia.emoji} ${curso.titulo}</h3>
        <p>${siguiente ? `Sigue: ${siguiente.titulo}` : temas.length ? '🏆 ¡Terminaste todos los temas!' : 'Sigue explorando'}</p>
        ${temas.length ? `<div class="ini-barra"><div style="width: ${porciento}%;"></div></div><small>${hechos} de ${temas.length} temas aprobados</small>` : ''}
        ${siguiente
          ? `<button type="button" data-materia="${materia.id}" data-sem="${ultimo.sem}" data-tema="${siguiente.id}">Continuar →</button>`
          : `<a href="#/${materia.id}/semestre-${ultimo.sem}">Abrir →</a>`}
      </article>`;
  },

  // Un simulador distinto cada día, igual para todas las personas
  htmlReto() {
    const hoy = new Date();
    const dia = Math.floor(Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) / 86400000);
    const sim = SIMULADORES.lista[dia * 7 % SIMULADORES.lista.length];
    return `
      <article class="ini-reto">
        <small>🎯 RETO DE HOY</small>
        <h3>${sim.icono} ${sim.nombre}</h3>
        <p>${sim.reto}</p>
        <a href="#/simuladores/${sim.id}">Aceptar el reto →</a>
      </article>`;
  },

  pintarSemestre() {
    const zona = document.getElementById('iniCursos');
    const numero = this.leer(this.CLAVE_SEMESTRE);
    const valido = Number.isInteger(numero) && numero >= 1 && numero <= 6;

    document.querySelectorAll('#iniSemestres button').forEach(b =>
      b.setAttribute('aria-pressed', String(valido && Number(b.dataset.sem) === numero)));
    if (!valido) {
      zona.innerHTML = '<p class="ini-vacio">👆 Toca tu semestre para ver tus materias y tu avance.</p>';
      return;
    }

    zona.innerHTML = `
      <div class="ini-cursos">
        ${this.cursosDe(numero).map(({ materia, sem, curso }) => {
          const { temas, hechos, porciento } = this.avance(materia, sem);
          return `
            <a href="#/${materia.id}/semestre-${sem}" style="--materia: ${materia.color};">
              <span class="ini-icono"><i class="fa-solid ${materia.icono}" aria-hidden="true"></i></span>
              <span class="ini-curso-texto">
                <small>${materia.nombre}</small>
                <strong>${curso.titulo}</strong>
                <span class="ini-barra"><span style="width: ${porciento}%;"></span></span>
                <small>${hechos} de ${temas.length} temas</small>
              </span>
            </a>`;
        }).join('')}
      </div>
      <p class="ini-nota">También puedes estudiar <a href="#/quimica">Química</a> y <a href="#/formacion-socioemocional">Formación Socioemocional</a> en cualquier semestre.</p>`;
  },

  /* ===== Buscador ===== */
  configurarBuscador() {
    const input = document.getElementById('buscadorGlobal');
    const seccion = document.getElementById('iniResultados');
    const contenido = document.getElementById('iniContenido');
    const grid = document.getElementById('gridResultados');
    const info = document.getElementById('resultadoInfo');
    const MAXIMO = 24;
    this.activarTemas(grid);

    const buscar = Utils.debounce((texto) => {
      if (!seccion.isConnected) return;
      const consulta = Utils.normalizar(texto.trim());
      const activo = consulta.length >= 2;
      seccion.hidden = !activo;
      contenido.hidden = activo;
      if (!activo) return;

      // Los temas que llevan la palabra en el título van primero
      const enTitulo = [], enTexto = [];
      MATERIAS.forEach(m => Object.entries(m.datos() || {}).forEach(([sem, curso]) =>
        // Los temas compartidos ({ ref }) ya aparecen en su propio módulo
        materiaTemasDe(curso).forEach(tema => {
          const r = { m, sem, curso, tema };
          if (Utils.normalizar(tema.titulo).includes(consulta)) enTitulo.push(r);
          else if (Utils.normalizar(`${tema.contenido || ''} ${tema.concepto || ''}`.replace(/<[^>]+>/g, ' ')).includes(consulta)) enTexto.push(r);
        })));
      const todos = [...enTitulo, ...enTexto];

      info.textContent = !todos.length
        ? `No encontramos «${texto.trim()}». Prueba con otra palabra.`
        : `${todos.length} ${todos.length === 1 ? 'resultado' : 'resultados'}${todos.length > MAXIMO ? ` (estos son los primeros ${MAXIMO})` : ''}`;

      grid.innerHTML = todos.slice(0, MAXIMO).map(r => `
        <button type="button" style="--materia: ${r.m.color};" data-materia="${r.m.id}" data-sem="${r.sem}" data-tema="${r.tema.id}">
          <span class="ini-emoji" aria-hidden="true">${r.tema.icono || r.m.emoji}</span>
          <span><strong>${r.tema.titulo}</strong><small>${r.m.nombre} · ${r.curso.titulo}</small></span>
        </button>`).join('');
    }, 250);

    input.addEventListener('input', e => buscar(e.target.value));
  }
};
