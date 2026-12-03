/* Código compartido de los simuladores hechos por Quantix */
const $ = (id) => document.getElementById(id);
const pesos = (n) => '$' + Math.round(n).toLocaleString('es-MX');

/* Dibuja varias líneas: series = [{ nombre, color, puntos: [números] }].
   Si una serie trae «max», usa su propia escala. */
function dibujarLineas(canvas, series, { total, etiquetaX, texto = String } = {}) {
  const escala = window.devicePixelRatio || 1;
  const ancho = canvas.clientWidth, alto = canvas.clientHeight;
  if (!ancho) return;
  canvas.width = ancho * escala;
  canvas.height = alto * escala;
  const c = canvas.getContext('2d');
  c.scale(escala, escala);
  const izq = 62, der = 14, arriba = 34, abajo = 34;
  const x = (i) => izq + (ancho - izq - der) * (total ? i / total : 0);
  const maximo = Math.max(1, ...series.flatMap(s => s.puntos)) * 1.08;
  const y = (v) => alto - abajo - (alto - abajo - arriba) * (v / maximo);

  c.font = '12px Arial';
  c.fillStyle = '#64748b';
  c.strokeStyle = '#e2e8f0';
  c.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = maximo * i / 4;
    c.beginPath(); c.moveTo(izq, y(v)); c.lineTo(ancho - der, y(v)); c.stroke();
    c.fillText(texto(v), izq - 6, y(v) + 4);
  }
  c.textAlign = 'left'; c.fillText('0', izq, alto - 18);
  c.textAlign = 'right'; c.fillText(total, ancho - der, alto - 18);
  c.textAlign = 'center'; c.fillText(etiquetaX, (izq + ancho - der) / 2, alto - 6);

  let xl = izq;
  c.textAlign = 'left';
  series.forEach(s => {
    c.fillStyle = s.color; c.fillRect(xl, 11, 12, 12);
    c.fillStyle = '#1e293b'; c.fillText(s.nombre, xl + 17, 21);
    xl += c.measureText(s.nombre).width + 34;
    c.strokeStyle = s.color; c.lineWidth = 3; c.lineJoin = 'round';
    c.beginPath();
    s.puntos.forEach((v, i) => i ? c.lineTo(x(i), y(v)) : c.moveTo(x(i), y(v)));
    c.stroke(); c.lineWidth = 1;
  });
}

/* Avisa a Quantix cuánto mide el simulador para que no aparezca una segunda barra */
const avisarAltura = () => parent.postMessage({ quantixAltura: document.body.offsetHeight }, '*');
new ResizeObserver(avisarAltura).observe(document.body);
new MutationObserver(avisarAltura).observe(document.body, { childList: true, subtree: true, characterData: true });
window.addEventListener('load', avisarAltura);
