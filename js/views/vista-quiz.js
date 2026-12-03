/* ==========================================================
   VIEW - QUIZZES
   - Quiz por semestre y por tema: toma las preguntas (con su
     explicación) de los temas de cada materia del catálogo
     (js/data/materias.js). Una materia nueva tiene quiz sin
     escribir preguntas extra.
   - Reto general: el banco clásico de js/data/quizzes.js con
     niveles básico, intermedio y avanzado.
   Rutas:
     #/quiz                              → elegir materia
     #/quiz/<materia>                    → semestres y temas
     #/quiz/<materia>/sem-<N>            → quiz del semestre
     #/quiz/<materia>/tema-<id>          → quiz de un tema
     #/quiz/reto                         → reto general
     #/quiz/reto/<materia>/<nivel>       → jugar un nivel
========================================================== */

const VistaQuiz = {
  PREGUNTAS_SEMESTRE: 10,
  APROBATORIO: 80,                      // % para aprobar y desbloquear niveles del reto
  NIVELES: ['basico', 'intermedio', 'avanzado'],
  NOMBRE_NIVEL: { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' },

  estado: null,

  // ===== Utilidades =====
  esc(texto) {
    return String(texto ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  },

  mezclar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  },

  materia(id) {
    return MATERIAS.find(m => m.id === id);
  },

  // Preguntas de un semestre, con el tema del que salen
  preguntasDeSemestre(materia, sem) {
    const semestre = materia.datos()?.[sem];
    if (!semestre) return [];
    return materiaTemasDe(semestre).flatMap(tema =>
      (tema.actividades || []).map(p => ({ ...p, tema: tema.titulo, temaId: tema.id }))
    );
  },

  buscarTema(materia, temaId) {
    for (const [sem, semestre] of Object.entries(materia.datos() || {})) {
      const tema = materiaTemasDe(semestre).find(t => t.id === temaId);
      if (tema) return { sem, semestre, tema };
    }
    return null;
  },

  nombreSemestre(semestre, sem) {
    return semestre.semestre || `Semestre ${sem}`;
  },

  // ===== Récords (mejor porcentaje por quiz) =====
  claveRecord(clave) { return `quiz_record_${clave}`; },

  obtenerRecord(clave) {
    try { return parseInt(localStorage.getItem(this.claveRecord(clave)) || '0', 10); } catch { return 0; }
  },

  guardarRecord(clave, porcentaje) {
    const anterior = this.obtenerRecord(clave);
    if (porcentaje <= anterior) return false;
    try { localStorage.setItem(this.claveRecord(clave), String(porcentaje)); } catch {}
    return true;
  },

  insigniaRecord(clave) {
    const r = this.obtenerRecord(clave);
    if (!r) return '';
    return `<span class="quiz-record ${r >= this.APROBATORIO ? 'aprobado' : ''}">🏆 ${r}%</span>`;
  },

  // ===== Enrutamiento =====
  render(contenedor, params = {}) {
    const [primero, segundo, tercero] = params.params || [];

    if (!primero) return this.renderInicio(contenedor);
    if (primero === 'reto') {
      if (segundo && tercero) return this.iniciarReto(contenedor, segundo, tercero);
      if (segundo) return this.renderNivelesReto(contenedor, segundo);
      return this.renderReto(contenedor);
    }

    const materia = this.materia(primero);
    if (!materia) return this.renderInicio(contenedor);

    if (segundo?.startsWith('sem-')) return this.iniciarSemestre(contenedor, materia, segundo.slice(4));
    if (segundo?.startsWith('tema-')) return this.iniciarTema(contenedor, materia, segundo.slice(5));
    return this.renderMateria(contenedor, materia);
  },

  encabezado(titulo, subtitulo, fondo = 'linear-gradient(135deg, #1e293b, #334155)') {
    return `
      <div class="quiz-header" style="background: ${fondo};">
        <h2>${titulo}</h2>
        <p>${subtitulo}</p>
      </div>`;
  },

  // ===== 1) Elegir materia =====
  renderInicio(contenedor) {
    const tarjetas = MATERIAS.map(m => {
      const datos = m.datos();
      if (!datos) return '';
      const porSemestre = Object.keys(datos).map(sem => this.preguntasDeSemestre(m, sem).length);
      const total = porSemestre.reduce((a, b) => a + b, 0);
      const cursos = porSemestre.filter(n => n > 0).length;
      if (!total) return '';
      return `
        <a href="#/quiz/${m.id}" class="quiz-materia-card" style="--materia: ${m.color};">
          <span class="quiz-materia-icono" style="background: linear-gradient(135deg, ${m.color}, ${m.color2});"><i class="fa-solid ${m.icono}"></i></span>
          <span class="quiz-materia-texto">
            <strong>${m.nombre}</strong>
            <small>${total} preguntas · ${cursos} ${cursos === 1 ? 'curso' : 'cursos'}</small>
          </span>
          <i class="fa-solid fa-chevron-right quiz-materia-flecha"></i>
        </a>`;
    }).join('');

    contenedor.innerHTML = `
      ${this.encabezado('📝 Quizzes', 'Ponte a prueba con las preguntas de tus temas. Cada intento es distinto y al final repasas tus errores.')}
      <div class="contenedor quiz-pagina">
        <button class="btn-volver" onclick="Router.ir('home')">← Volver al inicio</button>

        <h3 class="quiz-subtitulo">Elige una materia</h3>
        <div class="quiz-materias-grid">${tarjetas}</div>

        <h3 class="quiz-subtitulo">Otros retos</h3>
        <a href="#/quiz/reto" class="quiz-reto-card">
          <span style="font-size: 2rem;">🏅</span>
          <span>
            <strong>Reto general</strong>
            <small>Preguntas de cultura general por materia en tres niveles: básico, intermedio y avanzado. Necesitas ${this.APROBATORIO}% para desbloquear el siguiente.</small>
          </span>
        </a>
      </div>`;
  },

  // ===== 2) Semestres y temas de una materia =====
  renderMateria(contenedor, materia) {
    const semestres = Object.entries(materia.datos()).map(([sem, semestre]) => {
      const preguntas = this.preguntasDeSemestre(materia, sem);
      if (!preguntas.length) return '';
      const temas = materiaTemasDe(semestre).filter(t => t.actividades?.length);
      const clave = `${materia.id}_sem${sem}`;
      const cuantas = Math.min(this.PREGUNTAS_SEMESTRE, preguntas.length);
      return `
        <section class="quiz-semestre" style="--materia: ${materia.color};">
          <div class="quiz-semestre-cabeza">
            <div>
              <span class="quiz-semestre-etiqueta">${this.esc(this.nombreSemestre(semestre, sem))}</span>
              <h3>${semestre.icono || ''} ${this.esc(semestre.titulo)}</h3>
              <p>${temas.length} temas · ${preguntas.length} preguntas ${this.insigniaRecord(clave)}</p>
            </div>
            <a class="btn quiz-btn-materia" href="#/quiz/${materia.id}/sem-${sem}">Quiz del ${materia.unidad || 'semestre'} · ${cuantas} preguntas</a>
          </div>
          <details class="quiz-temas">
            <summary>Practicar un tema</summary>
            <div class="quiz-temas-lista">
              ${temas.map(t => `
                <a href="#/quiz/${materia.id}/tema-${t.id}" class="quiz-tema-link">
                  <span>${t.icono || '📘'} ${this.esc(t.titulo)}</span>
                  <span class="quiz-tema-meta">${t.actividades.length} preg. ${this.insigniaRecord(`${materia.id}_${t.id}`)}</span>
                </a>`).join('')}
            </div>
          </details>
        </section>`;
    }).join('');

    contenedor.innerHTML = `
      ${this.encabezado(`<i class="fa-solid ${materia.icono}"></i> ${this.esc(materia.titulo)}`, `Elige un ${materia.unidad || 'semestre'} completo o practica un tema en particular.`, `linear-gradient(135deg, ${materia.color}, ${materia.color2})`)}
      <div class="contenedor quiz-pagina">
        <div class="quiz-acciones-top">
          <button class="btn-volver" onclick="Router.ir('quiz')">← Todas las materias</button>
          <a class="btn-volver" href="#/${materia.id}">📖 Estudiar ${this.esc(materia.nombre)}</a>
        </div>
        ${semestres}
      </div>`;
  },

  // ===== 3) Arrancar un quiz =====
  iniciarSemestre(contenedor, materia, sem) {
    const semestre = materia.datos()?.[sem];
    const banco = this.preguntasDeSemestre(materia, sem);
    if (!semestre || !banco.length) return this.renderMateria(contenedor, materia);
    this.iniciar(contenedor, {
      titulo: `${materia.nombre} · ${this.nombreSemestre(semestre, sem)}`,
      color: materia.color,
      clave: `${materia.id}_sem${sem}`,
      preguntas: this.mezclar(banco).slice(0, this.PREGUNTAS_SEMESTRE),
      repetir: `#/quiz/${materia.id}/sem-${sem}`,
      volver: { texto: `Volver a ${materia.nombre}`, ruta: `#/quiz/${materia.id}` },
      estudiar: `#/${materia.id}/semestre-${sem}`
    });
  },

  iniciarTema(contenedor, materia, temaId) {
    const encontrado = this.buscarTema(materia, temaId);
    if (!encontrado?.tema.actividades?.length) return this.renderMateria(contenedor, materia);
    const { sem, tema } = encontrado;
    this.iniciar(contenedor, {
      titulo: `${materia.nombre} · ${tema.titulo}`,
      color: materia.color,
      clave: `${materia.id}_${tema.id}`,
      preguntas: this.mezclar(tema.actividades.map(p => ({ ...p, tema: tema.titulo, temaId: tema.id }))),
      repetir: `#/quiz/${materia.id}/tema-${tema.id}`,
      volver: { texto: `Volver a ${materia.nombre}`, ruta: `#/quiz/${materia.id}` },
      estudiar: `#/${materia.id}/semestre-${sem}`
    });
  },

  iniciar(contenedor, config) {
    this.estado = {
      ...config,
      preguntas: config.preguntas.map(p => ({ ...p, opciones: this.mezclar(p.opciones) })),
      indice: 0,
      aciertos: 0,
      respuestas: []           // { pregunta, elegida, correcta }
    };
    this.renderPregunta(contenedor);
  },

  // ===== 4) Pregunta =====
  renderPregunta(contenedor) {
    const e = this.estado;
    if (e.indice >= e.preguntas.length) return this.renderResultado(contenedor);

    const p = e.preguntas[e.indice];
    const progreso = (e.indice / e.preguntas.length) * 100;

    contenedor.innerHTML = `
      <div class="contenedor quiz-pagina">
        <div class="quiz-container" style="--materia: ${e.color};">
          <div class="quiz-progreso">
            <span style="color: ${e.color}; font-weight: 700;">${this.esc(e.titulo)}</span>
            <span>${e.indice + 1} / ${e.preguntas.length} · ✅ ${e.aciertos}</span>
          </div>
          <div class="quiz-barra">
            <div class="quiz-barra-fill" style="width: ${progreso}%; background: ${e.color};"></div>
          </div>
          <div class="quiz-pregunta-card">
            ${p.tema ? `<p class="quiz-tema-origen">📘 ${this.esc(p.tema)}</p>` : ''}
            <p class="quiz-pregunta">${this.esc(p.pregunta)}</p>
            <div class="quiz-opciones">
              ${p.opciones.map((op, i) => `
                <button class="quiz-opcion" data-indice="${i}">
                  <span class="letra">${String.fromCharCode(65 + i)}</span>
                  <span>${this.esc(op)}</span>
                </button>`).join('')}
            </div>
            <div class="quiz-retro" id="quizRetro" aria-live="polite"></div>
          </div>
        </div>
      </div>`;

    contenedor.querySelectorAll('.quiz-opcion').forEach(btn => {
      btn.addEventListener('click', () => this.responder(contenedor, parseInt(btn.dataset.indice, 10)));
    });
  },

  responder(contenedor, indiceElegido) {
    const e = this.estado;
    const p = e.preguntas[e.indice];
    if (e.respuestas[e.indice]) return;

    const elegida = p.opciones[indiceElegido];
    const acierto = elegida === p.correcta;
    if (acierto) e.aciertos++;
    e.respuestas[e.indice] = { pregunta: p, elegida, acierto };

    contenedor.querySelectorAll('.quiz-opcion').forEach(btn => {
      btn.disabled = true;
      const valor = p.opciones[parseInt(btn.dataset.indice, 10)];
      if (valor === p.correcta) btn.classList.add('correcta');
      else if (valor === elegida) btn.classList.add('incorrecta');
    });

    const ultima = e.indice === e.preguntas.length - 1;
    const retro = contenedor.querySelector('#quizRetro');
    retro.className = `quiz-retro visible ${acierto ? 'bien' : 'mal'}`;
    retro.innerHTML = `
      <p class="quiz-retro-titulo">${acierto ? '✅ ¡Correcto!' : `❌ La respuesta correcta es: <strong>${this.esc(p.correcta)}</strong>`}</p>
      ${p.explicacion ? `<p class="quiz-retro-texto">💡 ${this.esc(p.explicacion)}</p>` : ''}
      <button class="btn quiz-btn-materia" id="btnSiguiente">${ultima ? 'Ver resultados 🏁' : 'Siguiente →'}</button>`;

    const siguiente = retro.querySelector('#btnSiguiente');
    siguiente.addEventListener('click', () => {
      e.indice++;
      this.renderPregunta(contenedor);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    siguiente.focus({ preventScroll: true });
    retro.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  },

  // ===== 5) Resultado y repaso de errores =====
  renderResultado(contenedor) {
    const e = this.estado;
    const total = e.preguntas.length;
    const porcentaje = Math.round((e.aciertos / total) * 100);
    const calificacion = (e.aciertos / total * 10).toFixed(1).replace('.0', '');
    const errores = e.respuestas.filter(r => !r.acierto);

    // El repaso de errores no cuenta como récord
    let aviso = '';
    if (e.clave && e.alAprobar) {
      aviso = e.alAprobar(porcentaje);
    } else if (e.clave && this.guardarRecord(e.clave, porcentaje)) {
      aviso = `<p class="quiz-aviso">🎉 ¡Nuevo récord personal!</p>`;
    }

    let mensaje, emoji;
    if (porcentaje >= 90) { mensaje = '¡Excelente! Dominas el tema.'; emoji = '🌟'; }
    else if (porcentaje >= this.APROBATORIO) { mensaje = '¡Muy bien! Vas por buen camino.'; emoji = '🎉'; }
    else if (porcentaje >= 60) { mensaje = 'Bien, pero aún puedes mejorar.'; emoji = '👍'; }
    else { mensaje = 'Te conviene repasar el tema.'; emoji = '📚'; }

    contenedor.innerHTML = `
      <div class="contenedor quiz-pagina">
        <div class="quiz-container" style="--materia: ${e.color};">
          <div class="quiz-resultado">
            <div class="emoji">${emoji}</div>
            <h3 style="color: ${e.color};">${mensaje}</h3>
            <p style="color: #64748b; margin-bottom: 0.5rem;">${this.esc(e.titulo)}</p>
            <div class="puntaje" style="color: ${e.color};">${e.aciertos} / ${total}</div>
            <div class="porcentaje">${porcentaje}% de aciertos · calificación ${calificacion}</div>
            ${aviso}
            <div class="quiz-resultado-botones">
              ${errores.length ? `<button class="btn quiz-btn-materia" id="btnErrores">🎯 Practicar mis ${errores.length} ${errores.length === 1 ? 'error' : 'errores'}</button>` : ''}
              ${e.repetir ? `<a class="btn btn-outline" href="${e.repetir}" id="btnOtro">🔄 Otro intento</a>` : ''}
              ${e.estudiar ? `<a class="btn btn-outline" href="${e.estudiar}">📖 Estudiar el tema</a>` : ''}
              <a class="btn btn-outline" href="${e.volver.ruta}">${this.esc(e.volver.texto)}</a>
            </div>
          </div>

          ${errores.length ? `
            <div class="quiz-repaso">
              <h4>📋 Repasa tus errores</h4>
              ${errores.map((r, i) => `
                <div class="quiz-repaso-item">
                  <p class="quiz-repaso-pregunta">${i + 1}. ${this.esc(r.pregunta.pregunta)}</p>
                  ${r.pregunta.tema ? `<p class="quiz-tema-origen">📘 ${this.esc(r.pregunta.tema)}</p>` : ''}
                  <p class="quiz-repaso-mal">❌ Tu respuesta: ${this.esc(r.elegida)}</p>
                  <p class="quiz-repaso-bien">✅ Correcta: ${this.esc(r.pregunta.correcta)}</p>
                  ${r.pregunta.explicacion ? `<p class="quiz-repaso-expl">💡 ${this.esc(r.pregunta.explicacion)}</p>` : ''}
                </div>`).join('')}
            </div>` : `<p class="quiz-perfecto">✨ ¡Sin errores! Todas tus respuestas fueron correctas.</p>`}
        </div>
      </div>`;

    // «Otro intento» en la misma ruta: el router no se dispara, así que se reinicia a mano
    contenedor.querySelector('#btnOtro')?.addEventListener('click', (ev) => {
      if (window.location.hash === e.repetir) {
        ev.preventDefault();
        Router.ejecutar();
      }
    });

    contenedor.querySelector('#btnErrores')?.addEventListener('click', () => {
      this.iniciar(contenedor, {
        titulo: `Repaso de errores · ${e.titulo}`,
        color: e.color,
        clave: null,
        preguntas: this.mezclar(errores.map(r => r.pregunta)),
        repetir: e.repetir,
        volver: e.volver,
        estudiar: e.estudiar
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  // ===== Reto general (banco clásico por niveles) =====
  materiasReto() {
    return Object.keys(typeof QUIZZES !== 'undefined' ? QUIZZES : {})
      .map(id => this.materia(id))
      .filter(Boolean);
  },

  renderReto(contenedor) {
    contenedor.innerHTML = `
      ${this.encabezado('🏅 Reto general', `Tres niveles por materia. Saca ${this.APROBATORIO}% o más para desbloquear el siguiente.`)}
      <div class="contenedor quiz-pagina">
        <button class="btn-volver" onclick="Router.ir('quiz')">← Volver a Quizzes</button>
        <div class="quiz-materias-grid" style="margin-top: 1.5rem;">
          ${this.materiasReto().map(m => {
            const avance = Storage.obtenerAvanceQuiz(m.id);
            const rango = avance.avanzado >= this.APROBATORIO ? '🏆 Avanzado' : avance.intermedio >= this.APROBATORIO ? '⭐ Intermedio' : '🌱 Básico';
            return `
              <a href="#/quiz/reto/${m.id}" class="quiz-materia-card" style="--materia: ${m.color};">
                <span class="quiz-materia-icono" style="background: linear-gradient(135deg, ${m.color}, ${m.color2});"><i class="fa-solid ${m.icono}"></i></span>
                <span class="quiz-materia-texto"><strong>${m.nombre}</strong><small>Tu rango: ${rango}</small></span>
                <i class="fa-solid fa-chevron-right quiz-materia-flecha"></i>
              </a>`;
          }).join('')}
        </div>
      </div>`;
  },

  renderNivelesReto(contenedor, materiaId) {
    const m = this.materia(materiaId);
    if (!m || !QUIZZES[materiaId]) return this.renderReto(contenedor);
    const avance = Storage.obtenerAvanceQuiz(materiaId);

    contenedor.innerHTML = `
      ${this.encabezado(`🏅 Reto general · ${m.nombre}`, `Necesitas ${this.APROBATORIO}% en un nivel para desbloquear el siguiente.`, `linear-gradient(135deg, ${m.color}, ${m.color2})`)}
      <div class="contenedor quiz-pagina">
        <button class="btn-volver" onclick="Router.ir('quiz', 'reto')">← Volver al reto</button>
        <div class="quiz-niveles-grid">
          ${this.NIVELES.map((niv, i) => {
            const anterior = this.NIVELES[i - 1];
            const bloqueado = !Utils.modoDesarrollador() && anterior && avance[anterior] < this.APROBATORIO;
            const icono = bloqueado ? '🔒' : ['🌱', '⭐', '🏆'][i];
            const preguntas = QUIZZES[materiaId][niv]?.length || 0;
            return `
              <a ${bloqueado ? '' : `href="#/quiz/reto/${materiaId}/${niv}"`} class="quiz-nivel-card ${bloqueado ? 'bloqueado' : ''}" style="--materia: ${m.color};">
                <span style="font-size: 2rem;">${icono}</span>
                <strong>${this.NOMBRE_NIVEL[niv]}</strong>
                <small>${bloqueado ? `Saca ${this.APROBATORIO}% en ${this.NOMBRE_NIVEL[anterior]} para desbloquearlo` : `${preguntas} preguntas`}</small>
                ${avance[niv] > 0 ? `<span class="quiz-record ${avance[niv] >= this.APROBATORIO ? 'aprobado' : ''}">🏆 ${avance[niv]}%</span>` : ''}
              </a>`;
          }).join('')}
        </div>
      </div>`;
  },

  iniciarReto(contenedor, materiaId, nivel) {
    const m = this.materia(materiaId);
    const banco = QUIZZES[materiaId]?.[nivel];
    if (!m || !banco?.length) return this.renderReto(contenedor);

    const indice = this.NIVELES.indexOf(nivel);
    const siguiente = this.NIVELES[indice + 1];
    this.iniciar(contenedor, {
      titulo: `Reto ${m.nombre} · ${this.NOMBRE_NIVEL[nivel]}`,
      color: m.color,
      clave: `reto_${materiaId}_${nivel}`,
      preguntas: this.mezclar(banco),
      repetir: `#/quiz/reto/${materiaId}/${nivel}`,
      volver: { texto: 'Ver niveles', ruta: `#/quiz/reto/${materiaId}` },
      alAprobar: (porcentaje) => {
        if (porcentaje < this.APROBATORIO) return `<p class="quiz-aviso pendiente">Necesitas ${this.APROBATORIO}% para ${siguiente ? `desbloquear el nivel ${this.NOMBRE_NIVEL[siguiente]}` : 'completar el reto'}.</p>`;
        const record = Storage.guardarAvanceQuiz(materiaId, nivel, porcentaje);
        const desbloqueo = siguiente ? ` Desbloqueaste el nivel ${this.NOMBRE_NIVEL[siguiente]}. 🚀` : ' ¡Completaste el reto de esta materia! 🏆';
        return `<p class="quiz-aviso">${record ? '🎉 ¡Nuevo récord!' : '✅ ¡Aprobado!'}${desbloqueo}</p>`;
      }
    });
  }
};
