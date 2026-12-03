/* ============================================================
   Service Worker — Quantix Ciencias
   Estructura: raíz con index.html, sw.js, /css /js /images /views
   ============================================================ */

const CACHE_VERSION = 'v36'; // ⬅️ Sube este número cada vez que actualices
const CACHE_NAME = `quantix-ciencias-${CACHE_VERSION}`;

// Los simuladores PhET pesan mucho (2 a 8 MB cada uno): no se descargan al instalar.
// Cada uno se guarda al abrirlo, en una caché aparte que no se borra al actualizar.
// Si reemplazas el archivo de un simulador, sube el número de esta caché.
const CACHE_SIMULADORES = 'quantix-simuladores-v1';
const ES_SIMULADOR = /\/views\/(ciencias|quimica|fisica|matematicas)\/[^/]+\.html$/;

// Detecta la ruta base automáticamente (funciona en raíz o subcarpeta)
const BASE = self.registration.scope;

// Lista de assets a precachear
const ASSETS = [
  BASE,
  BASE + 'index.html',
  BASE + 'manifest.json',

  // CSS
  BASE + 'css/vistas.css',
  BASE + 'css/responsive.css',
  BASE + 'css/layout.css',
  BASE + 'css/base.css',
  BASE + 'css/componentes.css',

  // Imágenes
  BASE + 'images/Quantix.png',
  BASE + 'images/inicio-chiapas.svg',

  // Imágenes de Química (material de laboratorio y diagramas)
  ...[
    'probeta', 'vaso-precipitados', 'matraz-erlenmeyer', 'matraz-aforado', 'pipeta', 'bureta',
    'tubo-ensayo', 'gradilla', 'mechero-bunsen', 'balanza', 'termometro', 'embudo',
    'vidrio-reloj', 'capsula-porcelana', 'mortero', 'soporte-universal', 'piseta', 'embudo-separacion',
    'menisco', 'filtracion', 'destilacion', 'estados-particulas', 'atomo-bohr'
  ].map(nombre => BASE + `images/quimica/${nombre}.svg`),

  // Imágenes de Ciencias Naturales (diagramas)
  ...[
    'esferas-terrestres', 'capas-atmosfera', 'fotosintesis', 'piramide-energia', 'ciclo-carbono',
    'celula', 'adn', 'mitosis', 'miller-urey', 'ciclo-5e', 'ciclo-investigacion', 'grafica-tortillero',
    'biomas-clima', 'capacidad-carga', 'sucesion-ecologica', 'ciclo-carbono-oceano'
  ].map(nombre => BASE + `images/ciencias/${nombre}.svg`),

  // Imágenes de Física (diagramas)
  ...[
    'vector-componentes', 'graficas-movimiento', 'tiro-parabolico', 'diagrama-cuerpo-libre', 'presa-energia',
    'escalas-termometricas', 'propagacion-calor', 'gas-piston', 'ondas-partes', 'reflexion-refraccion',
    'lentes', 'orbita-kepler', 'arquimedes', 'circuitos', 'induccion'
  ].map(nombre => BASE + `images/fisica/${nombre}.svg`),

  // Imágenes de Lengua y Comunicación (diagramas)
  ...[
    'curva-narrativa', 'comic-partes', 'mapa-conceptual', 'comunicacion'
  ].map(nombre => BASE + `images/lengua/${nombre}.svg`),

  // Imágenes de Matemáticas (diagramas)
  ...[
    'angulos-tipos', 'area-bajo-curva', 'campana-normal', 'conicas', 'conjuntos-numericos', 'diagrama-venn',
    'fracciones-tortilla', 'funcion-maxmin', 'histograma', 'modelo-area-binomio', 'monomio-partes', 'numeros-mayas',
    'parabola-elementos', 'pitagoras', 'plano-cartesiano', 'recta-pendiente', 'secante-tangente', 'sistema-ecuaciones',
    'triangulo-trig'
  ].map(nombre => BASE + `images/matematicas/${nombre}.svg`),

  // Imágenes de Inglés (diagramas)
  ...[
    'adverbios-frecuencia', 'comparativos-altitud', 'linea-tiempo-verbos', 'mapa-direcciones', 'preposiciones-lugar', 'reloj-horas'
  ].map(nombre => BASE + `images/ingles/${nombre}.svg`),

  // Imágenes de Pensamiento Filosófico y Humanidades (diagramas)
  ...[
    'caverna-platon', 'estructura-argumento', 'pensamiento-complejo'
  ].map(nombre => BASE + `images/filosofia/${nombre}.svg`),

  // Imágenes de Cultura Digital (diagramas)
  ...[
    'diagrama-flujo', 'partes-computadora', 'redes-alcance'
  ].map(nombre => BASE + `images/cultura-digital/${nombre}.svg`),

  // Imágenes de Ciencias Sociales (diagramas)
  ...[
    'division-poderes', 'interseccionalidad', 'piramide-normativa'
  ].map(nombre => BASE + `images/ciencias-sociales/${nombre}.svg`),

  // Imágenes de Laboratorio de Investigación (diagramas)
  ...[
    'cronograma-gantt', 'embudo-delimitacion', 'proceso-investigacion'
  ].map(nombre => BASE + `images/laboratorio/${nombre}.svg`),

  // Imágenes de Formación Socioemocional (diagramas)
  ...[
    'ambitos', 'semaforo-relaciones', 'dimensiones-sexualidad'
  ].map(nombre => BASE + `images/socioemocional/${nombre}.svg`),

  // JS raíz
  BASE + 'js/app.js',

  // Views


  // Simuladores propios (ligeros)
  ...['base.css', 'base.js', 'selva-lacandona.html', 'prestamos.html', 'es-estafa.html']
    .map(nombre => BASE + `views/quantix/${nombre}`),

  // JS core
  BASE + 'js/core/router.js',
  BASE + 'js/core/storage.js',
  BASE + 'js/core/utils.js',

  // JS data
  BASE + 'js/data/ciencias.js',
  BASE + 'js/data/ciencias-estudio.js',
  BASE + 'js/data/contexto.js',
  BASE + 'js/data/fisica.js',
  BASE + 'js/data/fisica-estudio.js',
  BASE + 'js/data/herramientas.js',
  BASE + 'js/data/matematicas.js',
  BASE + 'js/data/matematicas-estudio.js',
  BASE + 'js/data/probabilidad.js',
  BASE + 'js/data/quimica.js',
  BASE + 'js/data/quimica-estudio.js',
  BASE + 'js/data/material-laboratorio.js',
  BASE + 'js/views/vista-laboratorio.js',
  BASE + 'js/data/quizzes.js',
  BASE + 'js/data/soporte.js',
  BASE + 'js/data/simuladores.js',
  BASE + 'js/data/agente.js',
  BASE + 'js/data/tabla-periodica.js',
  BASE + 'js/data/ingles.js',
  BASE + 'js/data/ingles-estudio.js',
  BASE + 'js/data/filosofia.js',
  BASE + 'js/data/cultura-digital.js',
  BASE + 'js/data/ciencias-sociales.js',
  BASE + 'js/data/laboratorio-investigacion.js',
  BASE + 'js/data/formacion-socioemocional.js',
  BASE + 'js/data/materias.js',
  BASE + 'js/data/lengua.js',
  BASE + 'js/data/lengua-estudio.js',

  // JS views
  BASE + 'js/views/home.js',
  BASE + 'js/views/soporte.js',
  BASE + 'js/views/materia.js',
  BASE + 'js/views/contexto.js',
  BASE + 'js/views/herramientas.js',
  BASE + 'js/views/privado.js',
  BASE + 'js/views/simuladores.js',
  BASE + 'js/views/agente.js',
  BASE + 'js/views/tabla-periodica.js',
  BASE + 'js/views/vista-fisica.js',
  BASE + 'js/views/vista-quimica.js',
  BASE + 'js/views/vista-ingles.js',
  BASE + 'js/views/vista-filosofia.js',
  BASE + 'js/views/vista-cultura-digital.js',
  BASE + 'js/views/vista-ciencias-sociales.js',
  BASE + 'js/views/vista-laboratorio-investigacion.js',
  BASE + 'js/views/vista-formacion-socioemocional.js',
  BASE + 'js/views/vista-matematicas.js',
  BASE + 'js/views/vista-ciencias.js',
  BASE + 'js/views/vista-quiz.js',
  BASE + 'js/views/vista-lengua.js',
];

/* ---------- INSTALL ---------- */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return Promise.all(
        ASSETS.map(url =>
          cache.add(url).catch(err => {
            console.warn('⚠️ No se pudo cachear:', url, err);
          })
        )
      );
    }).then(() => self.skipWaiting()) // Activa el nuevo SW de inmediato
  );
});

/* Conserva los simuladores que versiones anteriores ya habían descargado */
async function rescatarSimuladores() {
  try {
    const destino = await caches.open(CACHE_SIMULADORES);
    for (const nombre of await caches.keys()) {
      if (nombre === CACHE_SIMULADORES || !nombre.startsWith('quantix-')) continue;
      const origen = await caches.open(nombre);
      for (const peticion of await origen.keys()) {
        if (!ES_SIMULADOR.test(new URL(peticion.url).pathname)) continue;
        if (!(await destino.match(peticion.url))) await destino.put(peticion.url, await origen.match(peticion));
      }
    }
  } catch (err) {
    console.warn('⚠️ No se pudieron conservar los simuladores:', err);
  }
}

/* Simulador: primero lo guardado; si no está, se descarga y se guarda */
async function abrirSimulador(event, direccion) {
  const cache = await caches.open(CACHE_SIMULADORES);
  const guardado = await cache.match(direccion);
  if (guardado) return guardado;
  try {
    const respuesta = await fetch(direccion);
    if (respuesta.ok) event.waitUntil(cache.put(direccion, respuesta.clone()).catch(() => {}));
    return respuesta;
  } catch {
    return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;text-align:center;padding:2rem;background:#fff;color:#1e293b"><h2>📡 Sin internet</h2><p>Este simulador todavía no está guardado. Ábrelo una vez con internet y después funcionará sin conexión.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

/* ---------- ACTIVATE ---------- */
self.addEventListener('activate', event => {
  event.waitUntil(
    rescatarSimuladores()
      .then(() => caches.keys())
      .then(keys => Promise.all(
        keys
          .filter(k => k !== CACHE_NAME && k !== CACHE_SIMULADORES)
          .map(k => {
            console.log('🧹 Borrando caché antigua:', k);
            return caches.delete(k);
          })
      ))
      .then(() => self.clients.claim()) // Toma control de las pestañas abiertas
  );
});

/* ---------- FETCH ---------- */
self.addEventListener('fetch', event => {
  const { request } = event;

  // Solo GET
  if (request.method !== 'GET') return;

  // Solo mismo origen (ignora Formspree, analytics, etc.)
  if (!request.url.startsWith(self.location.origin)) return;

  const url = new URL(request.url);

  // 🔹 Simuladores pesados: solo se descargan al abrirlos
  if (ES_SIMULADOR.test(url.pathname)) {
    event.respondWith(abrirSimulador(event, url.origin + url.pathname));
    return;
  }

  // 🔹 Estrategia 1: HTML → network-first (siempre lo último, fallback offline)
  if (request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          // Guarda copia actualizada
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then(r => r || caches.match(BASE + 'index.html')))
    );
    return;
  }

  // 🔹 Estrategia 2: Assets (CSS, JS, imágenes) → cache-first
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        // Cachea dinámicamente lo que no estaba en ASSETS
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => {
        // Si es imagen, devuelve un placeholder opcional
        if (request.destination === 'image') {
          return caches.match(BASE + 'images/Quantix.png');
        }
      });
    })
  );
});

/* ---------- MENSAJES (para avisar de actualización) ---------- */
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});