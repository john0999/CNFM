/* ==========================================================
   DATA - Simuladores interactivos: PhET (views/<materia>/) y
   propios, con propio: true (views/quantix/)
   Para agregar uno: copia su archivo en views/<materia>/ y
   añade aquí un objeto. El color y el nombre de la materia
   salen del catálogo js/data/materias.js.
========================================================== */

const SIMULADORES = {
  titulo: "Simuladores Interactivos",
  subtitulo: "Experimenta, equivócate y vuelve a intentar.",
  credito: "Simulaciones de PhET Interactive Simulations, Universidad de Colorado Boulder (https://phet.colorado.edu). Uso educativo sin fines de lucro; la licencia de cada una, por ejemplo CC BY-NC 4.0, está dentro del simulador.",

  lista: [
    {
      id: "constructor-atomos", materia: "quimica", icono: "⚛️", nivel: "Básico",
      nombre: "Constructor de Átomos",
      url: "views/quimica/ConstruyeUnAtomo.html",
      descripcion: "Arma átomos con protones, neutrones y electrones. Descubre los iones e isótopos.",
      reto: "Arma un átomo de carbono neutro: 6 protones, 6 neutrones y 6 electrones. ¿Qué cambia si quitas un electrón?"
    },
    {
      id: "estados-materia", materia: "quimica", icono: "🧊", nivel: "Básico",
      nombre: "Estados de la Materia",
      url: "views/quimica/Estadosdelamateria.html",
      descripcion: "Mira cómo se mueven las partículas en un sólido, un líquido y un gas.",
      reto: "Calienta un sólido poco a poco. ¿Cómo cambia el movimiento de sus partículas?"
    },
    {
      id: "balanceo-ecuaciones", materia: "quimica", icono: "⚖️", nivel: "Intermedio",
      nombre: "Balanceo de Ecuaciones",
      url: "views/quimica/BalanceoDeEcuaciones.html",
      descripcion: "Iguala los átomos de los dos lados de una reacción química.",
      reto: "Balancea una reacción. Cuenta los átomos de cada lado: ¿son iguales?"
    },
    {
      id: "concentracion", materia: "quimica", icono: "🧪", nivel: "Intermedio",
      nombre: "Concentración y Molaridad",
      url: "views/quimica/Concentracion.html",
      descripcion: "Mezcla soluto y agua, y mide la concentración de la solución.",
      reto: "Agrega soluto y después agua. ¿Cuándo sube y cuándo baja la concentración?"
    },
    {
      id: "escala-ph", materia: "quimica", icono: "🌈", nivel: "Básico",
      nombre: "pH: Ácidos y Bases",
      url: "views/quimica/EscaladepH.html",
      descripcion: "Mide qué tan ácida o básica es una sustancia.",
      reto: "Compara dos líquidos. ¿Cuál es más ácido? Agrega agua y observa el pH."
    },
    {
      id: "construye-molecula", materia: "quimica", icono: "🔗", nivel: "Básico",
      nombre: "Construye una Molécula",
      url: "views/quimica/ConstruyeunaMolecula.html",
      descripcion: "Une átomos para formar moléculas según su fórmula.",
      reto: "Forma una molécula de agua. ¿Cuántos átomos de cada tipo usaste?"
    },
    {
      id: "fuerza-gravedad", materia: "fisica", icono: "🪐", nivel: "Básico",
      nombre: "Fuerza de Gravedad",
      url: "views/fisica/LabdeFuerzadeGravedad.html",
      descripcion: "Descubre cómo la masa y la distancia cambian la fuerza de gravedad.",
      reto: "Aleja los dos objetos y luego aumenta su masa. ¿Qué hace más fuerte la atracción?"
    },
    {
      id: "transporte-membrana", materia: "ciencias", icono: "🧫", nivel: "Intermedio",
      nombre: "Transporte de Membrana",
      url: "views/ciencias/Transportedemembrana.html",
      descripcion: "Observa qué sustancias cruzan la membrana de una célula.",
      reto: "Pon más partículas de un lado. ¿Hacia dónde se mueven? ¿Todas cruzan?"
    },
    {
      id: "densidad", materia: "ciencias", icono: "🪨", nivel: "Avanzado",
      nombre: "Densidad",
      url: "views/ciencias/Densidad.html",
      descripcion: "Compara la masa y el volumen de varios objetos.",
      reto: "Busca dos objetos con el mismo volumen y distinta masa. ¿Cuál es más denso?"
    },
    {
      id: "seleccion-natural", materia: "ciencias", icono: "🐇", nivel: "Avanzado",
      nombre: "Selección Natural",
      url: "views/ciencias/seleccionnatural.html",
      descripcion: "Mira cómo cambia una población de conejos según su ambiente.",
      reto: "Agrega una mutación y lobos. ¿Qué conejos sobreviven más?"
    },
    {
      id: "expresion-genica", materia: "ciencias", icono: "🧬", nivel: "Intermedio",
      nombre: "Expresión Génica",
      url: "views/ciencias/expresiongenetica.html",
      descripcion: "Descubre cómo un gen produce proteínas.",
      reto: "Cambia la cantidad de moléculas. ¿Se producen más o menos proteínas?"
    },
    {
      id: "recta-distancia", materia: "matematicas", icono: "📏", nivel: "Básico",
      nombre: "Recta Numérica: Distancia",
      url: "views/matematicas/RectaNumerica.html",
      descripcion: "Mide la distancia entre números positivos y negativos.",
      reto: "¿Qué distancia hay entre −3 y 4? Compruébalo."
    },
    {
      id: "recta-operaciones", materia: "matematicas", icono: "➕", nivel: "Básico",
      nombre: "Recta Numérica: Operaciones",
      url: "views/matematicas/RectaNumericaOperaciones.html",
      descripcion: "Suma y resta números con signo.",
      reto: "Compara restar −2 con sumar 2. ¿Qué observas?"
    },
    {
      id: "graficando-cuadraticas", materia: "matematicas", icono: "📈", nivel: "Intermedio",
      nombre: "Graficando Cuadráticas",
      url: "views/matematicas/graficandocuadraticas.html",
      descripcion: "Cambia los coeficientes y mira cómo se mueve la parábola.",
      reto: "Cambia el signo de a. ¿Hacia dónde se abre la parábola?"
    },
    {
      id: "areas-decimales", materia: "matematicas", icono: "🟦", nivel: "Intermedio",
      nombre: "Áreas: Decimales",
      url: "views/matematicas/modelodeareas.html",
      descripcion: "Multiplica decimales usando el área de un rectángulo.",
      reto: "Multiplica dos decimales menores que 1. ¿El resultado es mayor o menor que ellos?"
    },
    {
      id: "areas-algebra", materia: "matematicas", icono: "🔲", nivel: "Avanzado",
      nombre: "Áreas: Álgebra",
      url: "views/matematicas/modeloalgebra.html",
      descripcion: "Multiplica expresiones algebraicas con rectángulos.",
      reto: "Multiplica (x + 2) por (x + 3). ¿Qué área tiene cada parte?"
    },
    {
      id: "aritmetica", materia: "matematicas", icono: "✖️", nivel: "Básico",
      nombre: "Aritmética",
      url: "views/matematicas/aritmetica.html",
      descripcion: "Practica multiplicar, dividir y encontrar factores.",
      reto: "Busca todas las parejas de números que dan 24 al multiplicarse."
    },
    {
      id: "circuitos", materia: "fisica", icono: "💡", nivel: "Intermedio",
      nombre: "Circuitos Eléctricos",
      url: "views/fisica/Circuitos.html",
      descripcion: "Arma circuitos con pilas, focos y cables. Mide voltaje y corriente.",
      reto: "Conecta dos focos en serie y luego en paralelo. ¿En cuál brillan más?"
    },
    {
      id: "pendulo", materia: "fisica", icono: "🕰️", nivel: "Intermedio",
      nombre: "Péndulo",
      url: "views/fisica/Pendulo.html",
      descripcion: "Cambia el largo, la masa y la gravedad de un péndulo.",
      reto: "Cambia la masa y luego el largo. ¿Cuál cambia el tiempo de ida y vuelta?"
    },
    {
      id: "proyectiles", materia: "fisica", icono: "🎯", nivel: "Intermedio",
      nombre: "Movimiento de un Proyectil",
      url: "views/fisica/Proyectiles.html",
      descripcion: "Lanza objetos y observa su altura, su alcance y su velocidad.",
      reto: "Sin resistencia del aire, ¿con qué ángulo llega más lejos?"
    },
    {
      id: "onda-cuerda", materia: "fisica", icono: "〰️", nivel: "Básico",
      nombre: "Onda en una Cuerda",
      url: "views/fisica/OndaEnCuerda.html",
      descripcion: "Mueve una cuerda y mira cómo viajan las ondas.",
      reto: "Sube la frecuencia. ¿Las ondas quedan más juntas o más separadas?"
    },
    {
      id: "selva-lacandona", materia: "ciencias", icono: "🐆", nivel: "Intermedio", propio: true,
      nombre: "Ecosistema de la Selva Lacandona",
      url: "views/quantix/selva-lacandona.html",
      descripcion: "Cambia jaguares, venados y selva, y mira qué pasa en 60 años.",
      reto: "Baja la selva conservada a 20 %. ¿Qué especie desaparece? ¿Por qué?"
    },
    {
      id: "prestamos", materia: "matematicas", icono: "💰", nivel: "Intermedio", propio: true,
      nombre: "Préstamos y Ahorro",
      url: "views/quantix/prestamos.html",
      descripcion: "Descubre cuánto pagas por un préstamo y cuánto ganas al ahorrar.",
      reto: "Pide $10,000 a 60 % anual. ¿Cuánto más pagas a 24 meses que a 12?"
    },
    {
      id: "es-estafa", materia: "cultura-digital", icono: "🕵️", nivel: "Básico", propio: true,
      nombre: "¿Es estafa?",
      url: "views/quantix/es-estafa.html",
      descripcion: "Detecta mensajes engañosos y aprende a crear contraseñas fuertes.",
      reto: "Acierta los 10 mensajes y crea una contraseña fuerte inventada."
    }
  ]
};
