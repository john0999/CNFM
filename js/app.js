/* ==========================================================
   APP - Punto de entrada (actualizado para Router v2)
========================================================== */

/* ===== Menú en celular =====
   El encabezado es fijo (sticky), así que el menú debe caber en el espacio
   que queda debajo de él; si no, lo que sobra no se puede alcanzar. */
const esMenuMovil = () => window.matchMedia('(max-width: 700px)').matches;

const ajustarAlturaNav = () => {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const abierto = esMenuMovil() && nav.classList.contains('activo');
  // Respaldo: con el menú abierto, el encabezado completo también puede desplazarse
  nav.closest('.header')?.classList.toggle('menu-abierto', abierto);
  if (!abierto) {
    nav.style.maxHeight = '';
    return;
  }
  // Posición real del menú, sin el desplazamiento de su animación de entrada
  const desplazamiento = new DOMMatrixReadOnly(getComputedStyle(nav).transform).m42 || 0;
  const arriba = nav.getBoundingClientRect().top - desplazamiento;
  const disponible = window.innerHeight - arriba - 12;
  nav.style.maxHeight = `${Math.max(disponible, 200)}px`;
};

/* ===== «Ponte a prueba»: acceso al quiz al final de cada semestre ===== */
window.alRenderizarVista = (contenedor, { ruta, id }) => {
  if (typeof MATERIAS === 'undefined' || typeof VistaQuiz === 'undefined') return;
  const materia = MATERIAS.find(m => m.id === ruta);
  if (!materia || !id?.startsWith('semestre-')) return;

  const sem = id.slice('semestre-'.length);
  VistaHome.recordarCurso(materia, sem); // para «Continúa» en el inicio
  const preguntas = VistaQuiz.preguntasDeSemestre(materia, sem).length;
  if (!preguntas) return;

  const invitacion = document.createElement('div');
  invitacion.className = 'quiz-invitacion';
  invitacion.style.setProperty('--materia', materia.color);
  invitacion.innerHTML = `
    <div>
      <strong>📝 ¿Listo para ponerte a prueba?</strong>
      <small>Quiz del ${materia.unidad || 'semestre'} con preguntas al azar de todos los temas y explicación de cada respuesta.</small>
    </div>
    <a href="#/quiz/${materia.id}/sem-${sem}">Hacer el quiz →</a>`;
  contenedor.appendChild(invitacion);
};

/* ===== Menú desplegable «Materias» =====
   Se construye desde MATERIAS (js/data/materias.js): agregar una
   materia al catálogo la agrega automáticamente al menú. */
const MenuMaterias = {
  iniciar() {
    this.contenedor = document.getElementById('navMaterias');
    this.boton = document.getElementById('btnMaterias');
    this.panel = document.getElementById('panelMaterias');
    if (!this.contenedor || !this.boton || !this.panel || typeof MATERIAS === 'undefined') return;

    this.panel.innerHTML = MATERIAS_GRUPOS.map(grupo => {
      const materias = MATERIAS.filter(m => m.grupo === grupo.id);
      if (!materias.length) return '';
      return `
        <p class="panel-titulo">${grupo.titulo}</p>
        <div class="panel-grid">
          ${materias.map(m => `
            <a href="#/${m.id}" data-route="${m.id}" class="materia-link" role="menuitem" style="--materia: ${m.color};">
              <span class="materia-link-icono"><i class="fa-solid ${m.icono}"></i></span>
              <span class="materia-link-texto">
                <strong>${m.nombre}</strong>
                <small>${m.titulo !== m.nombre ? m.titulo : m.descripcion}</small>
              </span>
            </a>
          `).join('')}
        </div>
      `;
    }).join('');

    this.boton.addEventListener('click', (e) => {
      e.stopPropagation();
      this.alternar();
    });

    // Cerrar al elegir una materia, al hacer clic fuera o con Escape
    this.panel.addEventListener('click', (e) => {
      if (e.target.closest('a')) this.cerrar();
    });
    document.addEventListener('click', (e) => {
      if (!this.contenedor.contains(e.target)) this.cerrar();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.estaAbierto()) {
        this.cerrar();
        this.boton.focus();
      }
    });
    window.addEventListener('hashchange', () => this.cerrar());
  },

  estaAbierto() {
    return this.contenedor.classList.contains('abierto');
  },

  alternar() {
    this.estaAbierto() ? this.cerrar() : this.abrir();
  },

  abrir() {
    this.contenedor.classList.add('abierto');
    this.boton.setAttribute('aria-expanded', 'true');
    this.acomodarPanel();
    if (esMenuMovil()) {
      ajustarAlturaNav();
      // Sube el botón «Materias» al inicio del menú para que se vean las materias
      const nav = document.getElementById('nav');
      nav.scrollTo({ top: this.contenedor.offsetTop - nav.offsetTop - 8, behavior: 'smooth' });
    }
  },

  // En pantalla grande el panel flota: se recorre a la izquierda si no cabe a la derecha
  acomodarPanel() {
    this.panel.style.left = '';
    if (getComputedStyle(this.panel).position !== 'absolute') return; // en celular es un acordeón
    const margen = 16;
    const caja = this.panel.getBoundingClientRect();
    const exceso = caja.right - (window.innerWidth - margen);
    if (exceso > 0) {
      const desplazamiento = Math.min(exceso, caja.left - margen);
      this.panel.style.left = `${-desplazamiento}px`;
    }
  },

  cerrar() {
    if (!this.contenedor) return;
    this.contenedor.classList.remove('abierto');
    this.boton.setAttribute('aria-expanded', 'false');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // ===== Registrar rutas con títulos =====
  Router.registrar('home',
    (c) => VistaHome.render(c),
    { titulo: 'Inicio' }
  );

  Router.registrar('ciencias',
    (c, params) => VistaCiencias.render(c, params),
    { titulo: 'Ciencias Naturales' }
  );

  Router.registrar('quimica',
    (c, params) => VistaQuimica.render(c, params),
    { titulo: 'Química' }
  );

  Router.registrar('matematicas',
    (c, params) => VistaMatematicas.render(c, params),
    { titulo: 'Matemáticas' }
  );

  Router.registrar('fisica',
    (c, params) => VistaFisica.render(c, params),
    { titulo: 'Física' }
  );

  // Router.registrar('probabilidad',
  //   (c, params) => VistaMateria.render(c, 'probabilidad', params),
  //   { titulo: 'Probabilidad y Estadística' }
  // );
  Router.registrar('ingles',
    (c, params) => VistaIngles.render(c, params),
    { titulo: 'Inglés' }
  );

  Router.registrar('filosofia',
    (c, params) => VistaFilosofia.render(c, params),
    { titulo: 'Pensamiento Filosófico y Humanidades' }
  );

  Router.registrar('cultura-digital',
    (c, params) => VistaCulturaDigital.render(c, params),
    { titulo: 'Cultura Digital' }
  );

  Router.registrar('ciencias-sociales',
    (c, params) => VistaCienciasSociales.render(c, params),
    { titulo: 'Ciencias Sociales' }
  );

  Router.registrar('laboratorio-investigacion',
    (c, params) => VistaLaboratorioInvestigacion.render(c, params),
    { titulo: 'Laboratorio de Investigación' }
  );

  Router.registrar('formacion-socioemocional',
    (c, params) => VistaFormacionSocioemocional.render(c, params),
    { titulo: 'Formación Socioemocional' }
  );

  Router.registrar('quiz',
    (c, params) => VistaQuiz.render(c, params),
    { titulo: 'Quizzes' }
  );

  Router.registrar('contexto',
    (c) => VistaContexto.render(c),
    { titulo: 'Contexto Chiapas' }
  );

  Router.registrar('herramientas',
    (c) => VistaHerramientas.render(c),
    { titulo: 'Herramientas' }
  );

  Router.registrar('soporte',
    (c) => VistaSoporte.render(c),
    { titulo: 'Soporte y Contacto' }
  );

  Router.registrar('simuladores',
    (c, params) => VistaSimuladores.render(c, params),
    { titulo: 'Simuladores Interactivos' }
  );

  Router.registrar('agente',
    (c) => VistaAgente.render(c),
    { titulo: 'CienTIA' }
  );

  Router.registrar('lengua',
    (c, params) => VistaLengua.render(c, params),
    { titulo: 'Lengua y Comunicación' }
  );

  Router.registrar('laboratorio',
    (c, params) => VistaLaboratorio.render(c, params),
    { titulo: 'Material de Laboratorio' }
  );

  // Ruta privada (no aparece en el menú): modo desarrollador
  Router.registrar('private',
    (c) => VistaPrivado.render(c),
    { titulo: 'Área privada' }
  );

  Router.registrar('tabla-periodica',
    (c) => VistaTablaPeriodica.render(c),
    { titulo: 'Tabla Periódica Interactiva' }
  );
  // ===== Menú «Materias» (antes de iniciar el router para que marque la materia activa) =====
  MenuMaterias.iniciar();

  // ===== Iniciar router =====
  Router.iniciar();
  Utils.mostrarAvisoDesarrollador();

  // ===== Menú móvil =====
  document.getElementById('menuBtn')?.addEventListener('click', () => {
    const nav = document.getElementById('nav');
    nav.classList.toggle('activo');
    nav.scrollTop = 0;
    ajustarAlturaNav();
  });
  window.addEventListener('resize', ajustarAlturaNav);
  document.getElementById('nav')?.addEventListener('animationend', ajustarAlturaNav);

  // ===== Cerrar menú al hacer click en link =====
  document.querySelectorAll('.nav a').forEach(a => {
    a.addEventListener('click', () => {
      document.getElementById('nav').classList.remove('activo');
      ajustarAlturaNav();
    });
  });

  // ===== Año en footer =====
  const anioEl = document.getElementById('anio');
  if (anioEl) anioEl.textContent = Utils.anioActual();

  /* Registro del Service Worker + aviso de actualización */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => {
          console.log('✅ SW registrado:', reg.scope);

          // Detecta nueva versión
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // Hay nueva versión lista
                if (confirm('🚀 Nueva versión disponible. ¿Recargar ahora?')) {
                  newWorker.postMessage('SKIP_WAITING');
                  window.location.reload();
                }
              }
            });
          });
        })
        .catch(err => console.error('❌ Error SW:', err));

      // Recarga automática al cambiar de SW
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    });
  }
});