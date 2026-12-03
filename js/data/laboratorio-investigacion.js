/* ==========================================================
   DATA - Laboratorio de Investigación
   Programa DGB / MCCEMS, primer semestre (componente
   fundamental extendido). Complementa a Ciencias Sociales: un
   proyecto de investigación social de principio a fin.
========================================================== */

const LABORATORIO_INVESTIGACION = {
  1: {
    titulo: "Laboratorio de Investigación",
    subtitulo: "El aula como laboratorio social",
    semestre: "Primer Semestre",
    clase: "s1",
    icono: "🔬",
    descripcion: "Investiga una problemática real de tu comunidad paso a paso: elige el problema, arma tu protocolo, recoge datos, analízalos, propón soluciones y comunica tus resultados.",
    meta: "Emplea la metodología de investigación social para proponer alternativas de atención a problemáticas de su comunidad, desde distintos abordajes que abonen a la construcción de una sociedad justa y equitativa, para sistematizar de manera reflexiva, analítica y crítica los datos de la realidad social que le permita percibirse como agente de transformación social, política, económica y cultural.",
    contexto: "Tu comunidad está llena de preguntas que vale la pena investigar: ¿por qué los jóvenes dejan la escuela?, ¿qué pasa con la basura del río?, ¿hay espacios para las juventudes? En esta asignatura harás un proyecto de investigación de principio a fin, como lo hace una investigadora o un investigador social.",
    temas: [
      {
        id: "li1-1",
        proposito: "Propósito formativo 1",
        titulo: "¿Qué es la Investigación Social?",
        icono: "🔎",
        imagen: "linear-gradient(135deg, #4338ca, #3730a3)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La <strong>investigación social</strong> es un proceso sistemático para conocer, explicar y transformar la realidad social: cómo vivimos, nos organizamos y resolvemos problemas en comunidad.
          </div>

          <figure class="diagrama-quimica">
            <img src="images/laboratorio/proceso-investigacion.svg" alt="Ciclo de la investigación social en siete pasos" loading="lazy">
            <figcaption>Los siete propósitos de la asignatura siguen el ciclo de una investigación real.</figcaption>
          </figure>

          <h4>Características</h4>
          <ul>
            <li><strong>Sistemática:</strong> sigue pasos ordenados.</li>
            <li><strong>Empírica:</strong> se apoya en datos de la realidad, no solo en opiniones.</li>
            <li><strong>Crítica:</strong> cuestiona lo que parece «normal».</li>
            <li><strong>Ética:</strong> respeta a las personas que participan.</li>
            <li><strong>Transformadora:</strong> busca propuestas para mejorar la comunidad.</li>
          </ul>

          <h4>Tipos de investigación según su alcance</h4>
          <table class="tabla-estudio">
            <tr><th>Tipo</th><th>Qué busca</th><th>Ejemplo</th></tr>
            <tr><td>Exploratoria</td><td>Acercarse a un tema poco estudiado.</td><td>¿Qué opinan los jóvenes del nuevo parque?</td></tr>
            <tr><td>Descriptiva</td><td>Describir cómo es un fenómeno.</td><td>¿Cuántas horas usan el celular los estudiantes del plantel?</td></tr>
            <tr><td>Explicativa</td><td>Encontrar causas.</td><td>¿Por qué abandonan la escuela en primer semestre?</td></tr>
            <tr><td>Participativa</td><td>Investigar junto con la comunidad para transformarla.</td><td>Diagnóstico del agua hecho con las familias del barrio.</td></tr>
          </table>

          <h4>Paradigmas: formas de mirar la realidad</h4>
          <table class="tabla-estudio">
            <tr><th>Paradigma</th><th>Idea central</th></tr>
            <tr><td>Positivista</td><td>La realidad se mide y se explica con datos objetivos y números.</td></tr>
            <tr><td>Interpretativo</td><td>Importa comprender los significados que las personas dan a su vida.</td></tr>
            <tr><td>Crítico</td><td>La investigación sirve para cuestionar desigualdades y transformar la realidad.</td></tr>
          </table>

          <h4>🛠️ Manos a la obra</h4>
          <p>Escribe tres situaciones de tu comunidad que te generen curiosidad o incomodidad. Para cada una, di qué tipo de investigación sería: ¿exploratoria, descriptiva, explicativa o participativa?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> El sociólogo colombiano Orlando Fals Borda impulsó la <strong>investigación-acción participativa</strong>, en la que la comunidad investiga sus propios problemas. Es muy usada en comunidades indígenas y campesinas de Chiapas para diagnósticos de salud, agua o tierras.
          </div>
        `,
        actividades: [
          { pregunta: "La investigación social es:", opciones: ["Un proceso sistemático para conocer y transformar la realidad social", "Opinar en redes sociales", "Copiar información de internet", "Un experimento solo de laboratorio químico"], correcta: "Un proceso sistemático para conocer y transformar la realidad social", explicacion: "Sigue pasos ordenados y se apoya en datos." },
          { pregunta: "Una investigación que busca las causas de un problema es:", opciones: ["Explicativa", "Exploratoria", "Descriptiva", "Decorativa"], correcta: "Explicativa", explicacion: "Responde al «¿por qué?»." },
          { pregunta: "El paradigma que busca cuestionar desigualdades y transformar la realidad es el:", opciones: ["Crítico", "Positivista", "Matemático", "Biológico"], correcta: "Crítico", explicacion: "Une el conocimiento con la acción transformadora." },
          { pregunta: "Contar cuántas horas usan el celular los estudiantes es una investigación:", opciones: ["Descriptiva", "Explicativa", "Experimental química", "Imposible"], correcta: "Descriptiva", explicacion: "Describe cómo es un fenómeno." },
          { pregunta: "En la investigación participativa:", opciones: ["La comunidad investiga junto con quien investiga", "Solo opina la persona experta", "No se habla con nadie", "Se inventan los datos"], correcta: "La comunidad investiga junto con quien investiga", explicacion: "Busca transformar la realidad con la participación de la comunidad." }
        ]
      },
      {
        id: "li1-2",
        proposito: "Propósito formativo 1",
        titulo: "Elegir una Problemática de tu Comunidad",
        icono: "🎯",
        imagen: "linear-gradient(135deg, #3730a3, #6d28d9)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Una buena investigación empieza con una <strong>inquietud auténtica</strong>: algo de tu entorno que te gustaría entender o cambiar.
          </div>

          <h4>Preguntas para encontrar tu tema</h4>
          <ul>
            <li>¿Qué situaciones de mi entorno considero que deberían cambiar?</li>
            <li>¿Qué me genera dudas, incomodidad o curiosidad?</li>
            <li>¿A quién afecta y cómo se manifiesta en mi contexto?</li>
            <li>¿Cuáles serían sus causas y sus consecuencias?</li>
            <li>¿Puedo investigarlo de forma ética y respetuosa?</li>
          </ul>

          <h4>Temas posibles</h4>
          <table class="tabla-estudio">
            <tr><th>Ámbito</th><th>Ejemplos</th></tr>
            <tr><td>Escuela</td><td>Clima escolar, participación estudiantil, inclusión educativa.</td></tr>
            <tr><td>Juventudes</td><td>Estereotipos de género, redes sociales y autoestima, expresiones culturales.</td></tr>
            <tr><td>Comunidad</td><td>Sentido de pertenencia, falta de espacios públicos para jóvenes.</td></tr>
            <tr><td>Ambiente</td><td>Basura, contaminación del río, deforestación local.</td></tr>
          </table>

          <h4>Criterios para elegir bien</h4>
          <ul>
            <li>Hay <strong>información accesible</strong> y verificable.</li>
            <li>Se puede estudiar con <strong>técnicas sencillas</strong>: encuestas, entrevistas, observación.</li>
            <li>Despierta el <strong>interés</strong> del equipo.</li>
            <li><strong>No pone en riesgo</strong> al estudiantado ni a otras personas.</li>
          </ul>
          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> evita temas que te expongan a peligro, como investigar directamente actividades delictivas. Tu seguridad es primero.
          </div>

          <h4>Contexto interno y externo</h4>
          <p>El <strong>contexto interno</strong> es donde ocurre el problema (tu escuela, tu familia, tu barrio). El <strong>contexto externo</strong> es lo que lo rodea y lo influye: el municipio, el estado, el país y el mundo.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>En equipo, hagan una lluvia de ideas con al menos ocho problemáticas. Califiquen cada una del 1 al 5 en interés, información disponible, facilidad para recoger datos y seguridad. Elijan la de mayor puntaje.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Un equipo de un plantel EMSAD notó que muchas compañeras dejaban la escuela en segundo semestre. Esa inquietud se convirtió en su tema: «Causas del abandono escolar de las mujeres jóvenes en nuestra comunidad». Es cercano, importante y se puede investigar con entrevistas y encuestas.
          </div>
        `,
        actividades: [
          { pregunta: "Una buena investigación empieza con:", opciones: ["Una inquietud auténtica sobre el entorno", "Un tema copiado de internet", "El tema más difícil posible", "Un título bonito sin pregunta"], correcta: "Una inquietud auténtica sobre el entorno", explicacion: "El interés real motiva todo el proceso." },
          { pregunta: "¿Cuál es un criterio para elegir la problemática?", opciones: ["Que no ponga en riesgo a nadie", "Que sea peligrosa", "Que no haya información", "Que no le interese al equipo"], correcta: "Que no ponga en riesgo a nadie", explicacion: "La seguridad del estudiantado y de otras personas es prioritaria." },
          { pregunta: "El contexto interno de una problemática es:", opciones: ["El entorno inmediato donde ocurre", "Lo que pasa en otros países", "La opinión del docente", "El título del proyecto"], correcta: "El entorno inmediato donde ocurre", explicacion: "Por ejemplo, la escuela, la familia o el barrio." },
          { pregunta: "Un tema adecuado para investigar en bachillerato es:", opciones: ["Participación estudiantil en las decisiones escolares", "Infiltrarse en un grupo delictivo", "Algo sin información disponible", "Un tema que nadie del equipo entiende"], correcta: "Participación estudiantil en las decisiones escolares", explicacion: "Es cercano, seguro y se puede estudiar con técnicas sencillas." },
          { pregunta: "El municipio, el estado y el país forman parte del contexto:", opciones: ["Externo", "Interno", "Personal", "Imaginario"], correcta: "Externo", explicacion: "Rodean e influyen en la problemática." }
        ]
      },
      {
        id: "li1-3",
        proposito: "Propósito formativo 2",
        titulo: "El Protocolo de Investigación",
        icono: "📋",
        imagen: "linear-gradient(135deg, #6d28d9, #7c3aed)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> El <strong>protocolo</strong> es el plan de tu investigación: dice qué vas a investigar, por qué, para qué, cómo y cuándo.
          </div>

          <h4>Estructura del protocolo</h4>
          <ol>
            <li>Título</li>
            <li>Planteamiento y delimitación del problema</li>
            <li>Pregunta de investigación</li>
            <li>Objetivos (general y específicos)</li>
            <li>Justificación</li>
            <li>Hipótesis o supuestos</li>
            <li>Marco teórico</li>
            <li>Metodología</li>
            <li>Cronograma</li>
            <li>Referencias</li>
          </ol>

          <h4>Delimitar el problema</h4>
          <figure class="diagrama-quimica">
            <img src="images/laboratorio/embudo-delimitacion.svg" alt="Embudo que va del tema general a la pregunta de investigación" loading="lazy">
            <figcaption>Delimitar es pasar de un tema amplio a una pregunta concreta.</figcaption>
          </figure>
          <p>Responde: <strong>¿qué?</strong> (el fenómeno), <strong>¿quiénes?</strong> (las personas), <strong>¿dónde?</strong> (el lugar) y <strong>¿cuándo?</strong> (el periodo).</p>

          <h4>Pregunta, objetivos y justificación</h4>
          <table class="tabla-estudio">
            <tr><th>Elemento</th><th>Ejemplo</th></tr>
            <tr><td>Pregunta</td><td>¿Por qué las estudiantes de primer semestre del plantel abandonan la escuela en el ciclo 2026?</td></tr>
            <tr><td>Objetivo general</td><td>Identificar las causas del abandono escolar de las estudiantes de primer semestre.</td></tr>
            <tr><td>Objetivos específicos</td><td>Describir sus condiciones familiares; conocer su opinión sobre la escuela; proponer acciones de apoyo.</td></tr>
            <tr><td>Justificación</td><td>Explica por qué es importante: afecta su futuro y el de la comunidad.</td></tr>
          </table>
          <p>Los objetivos se redactan con un <strong>verbo en infinitivo</strong>: identificar, describir, analizar, comparar, proponer.</p>

          <h4>Hipótesis o supuestos</h4>
          <p>Una <strong>hipótesis</strong> es una respuesta tentativa que vas a comprobar: «La falta de recursos económicos y el trabajo en casa son las principales causas del abandono escolar». En investigaciones cualitativas se habla de <strong>supuestos</strong>.</p>

          <h4>Cronograma</h4>
          <figure class="diagrama-quimica">
            <img src="images/laboratorio/cronograma-gantt.svg" alt="Cronograma de Gantt con las etapas de la investigación por semanas" loading="lazy">
            <figcaption>Un diagrama de Gantt muestra qué actividad se hace en cada semana.</figcaption>
          </figure>

          <h4>🛠️ Manos a la obra</h4>
          <p>Con tu tema elegido, redacta tu pregunta de investigación, un objetivo general, dos objetivos específicos y una hipótesis. Después arma tu cronograma por semanas en una hoja o en LibreOffice Calc.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> «La basura en Chiapas» es un tema demasiado amplio. Delimitado queda así: «¿Qué hábitos de manejo de basura tienen las familias de la colonia Centro de nuestro municipio durante el semestre?». Así se sabe exactamente qué, quiénes, dónde y cuándo.
          </div>
        `,
        actividades: [
          { pregunta: "El protocolo de investigación es:", opciones: ["El plan que dice qué, por qué, cómo y cuándo se investigará", "El informe final con resultados", "Una encuesta", "Una lista de compras"], correcta: "El plan que dice qué, por qué, cómo y cuándo se investigará", explicacion: "Organiza toda la investigación antes de empezar." },
          { pregunta: "Delimitar el problema significa precisar:", opciones: ["Qué, quiénes, dónde y cuándo", "Solo el título", "Únicamente el color de la portada", "El número de páginas"], correcta: "Qué, quiénes, dónde y cuándo", explicacion: "Pasa de un tema amplio a una pregunta concreta." },
          { pregunta: "Los objetivos de investigación se redactan con un verbo en:", opciones: ["Infinitivo", "Pasado", "Futuro", "Imperativo"], correcta: "Infinitivo", explicacion: "Por ejemplo: identificar, describir, analizar, proponer." },
          { pregunta: "Una hipótesis es:", opciones: ["Una respuesta tentativa que se va a comprobar", "Un dato ya comprobado", "La conclusión final", "Una cita textual"], correcta: "Una respuesta tentativa que se va a comprobar", explicacion: "Puede confirmarse o rechazarse con los datos." },
          { pregunta: "El diagrama de Gantt sirve para:", opciones: ["Organizar las actividades en el tiempo", "Calcular promedios", "Escribir el marco teórico", "Entrevistar personas"], correcta: "Organizar las actividades en el tiempo", explicacion: "Es la herramienta típica del cronograma." }
        ]
      },
      {
        id: "li1-4",
        proposito: "Propósito formativo 3",
        titulo: "Métodos, Enfoques y Diseños de Investigación",
        icono: "🧰",
        imagen: "linear-gradient(135deg, #0e7490, #4338ca)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> No hay un solo camino para investigar. El <strong>método</strong>, el <strong>enfoque</strong> y el <strong>diseño</strong> se eligen según lo que quieres conocer.
          </div>

          <h4>Métodos de investigación</h4>
          <table class="tabla-estudio">
            <tr><th>Método</th><th>Cómo razona</th><th>Ejemplo</th></tr>
            <tr><td>Inductivo</td><td>De casos particulares a una conclusión general.</td><td>Entrevisto a 10 jóvenes y encuentro un patrón común.</td></tr>
            <tr><td>Deductivo</td><td>De una teoría general a casos particulares.</td><td>Si la pobreza aumenta el abandono escolar, lo compruebo en mi plantel.</td></tr>
            <tr><td>Análisis-síntesis</td><td>Separa el problema en partes y luego las une.</td><td>Analizo causas económicas, familiares y escolares por separado.</td></tr>
            <tr><td>Comparativo</td><td>Busca semejanzas y diferencias.</td><td>Comparo dos comunidades o dos generaciones.</td></tr>
            <tr><td>Histórico (trayectoria histórica)</td><td>Estudia el origen y la evolución del problema.</td><td>¿Cómo ha cambiado el río en los últimos 30 años?</td></tr>
          </table>

          <h4>Enfoques</h4>
          <table class="tabla-estudio">
            <tr><th>Enfoque</th><th>Trabaja con</th><th>Técnicas típicas</th></tr>
            <tr><td>Cuantitativo</td><td>Números, mediciones, porcentajes.</td><td>Encuestas con preguntas cerradas.</td></tr>
            <tr><td>Cualitativo</td><td>Palabras, significados, experiencias.</td><td>Entrevistas, observación, grupos focales.</td></tr>
            <tr><td>Mixto</td><td>Combina ambos.</td><td>Encuesta más entrevistas a profundidad.</td></tr>
          </table>

          <h4>Diseños</h4>
          <ul>
            <li><strong>Experimental:</strong> se modifica una variable para ver su efecto (poco común en ciencias sociales escolares).</li>
            <li><strong>No experimental:</strong> se observa la realidad tal como ocurre, sin manipularla. Es el más usado en tu proyecto.</li>
          </ul>

          <h4>¿Cómo elegir?</h4>
          <p>Si tu pregunta empieza con «¿cuántos?» o «¿con qué frecuencia?», piensa en lo cuantitativo. Si empieza con «¿cómo viven?» o «¿qué significa?», piensa en lo cualitativo.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Escribe tu pregunta de investigación y decide: ¿qué método usarás?, ¿qué enfoque?, ¿por qué? Compártelo con otro equipo para que te dé su opinión.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Para estudiar la migración de jóvenes de tu comunidad, un enfoque mixto funciona muy bien: una encuesta para saber cuántas familias tienen a alguien que migró, y entrevistas para conocer por qué se fueron y cómo cambió la vida de quienes se quedaron.
          </div>
        `,
        actividades: [
          { pregunta: "El método que va de casos particulares a una conclusión general es el:", opciones: ["Inductivo", "Deductivo", "Experimental", "Aleatorio"], correcta: "Inductivo", explicacion: "Parte de observaciones concretas para encontrar patrones." },
          { pregunta: "El enfoque que trabaja con números y porcentajes es el:", opciones: ["Cuantitativo", "Cualitativo", "Histórico", "Literario"], correcta: "Cuantitativo", explicacion: "Mide y cuenta." },
          { pregunta: "Las entrevistas a profundidad son típicas del enfoque:", opciones: ["Cualitativo", "Cuantitativo", "Experimental", "Matemático"], correcta: "Cualitativo", explicacion: "Buscan comprender experiencias y significados." },
          { pregunta: "Un diseño en el que se observa la realidad sin manipularla es:", opciones: ["No experimental", "Experimental", "Imaginario", "Ficticio"], correcta: "No experimental", explicacion: "Es el más común en proyectos escolares de ciencias sociales." },
          { pregunta: "Estudiar cómo ha cambiado un río en 30 años usa el método:", opciones: ["Histórico", "Deductivo puro", "Experimental", "Ninguno"], correcta: "Histórico", explicacion: "Analiza el origen y la evolución del problema." }
        ]
      },
      {
        id: "li1-5",
        proposito: "Propósito formativo 3",
        titulo: "Diseño Metodológico: Población, Muestra y Caja de Herramientas",
        icono: "👥",
        imagen: "linear-gradient(135deg, #155e75, #0e7490)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> El <strong>diseño metodológico</strong> es el esquema que organiza cómo vas a investigar: con quién, cuántas personas, con qué técnicas y con qué instrumentos.
          </div>

          <h4>Elementos del diseño metodológico</h4>
          <table class="tabla-estudio">
            <tr><th>Elemento</th><th>Pregunta</th></tr>
            <tr><td>Paradigma</td><td>¿Desde qué mirada investigo? (positivista, interpretativo, crítico)</td></tr>
            <tr><td>Enfoque</td><td>¿Cuantitativo, cualitativo o mixto?</td></tr>
            <tr><td>Método</td><td>¿Inductivo, deductivo, comparativo, histórico?</td></tr>
            <tr><td>Sujetos de estudio</td><td>¿Quiénes me darán la información?</td></tr>
            <tr><td>Población y muestra</td><td>¿A cuántas personas estudiaré?</td></tr>
            <tr><td>Técnicas e instrumentos</td><td>¿Cómo y con qué recogeré los datos?</td></tr>
          </table>

          <h4>Población y muestra</h4>
          <p>La <strong>población</strong> es el total de personas que te interesan (por ejemplo, los 300 estudiantes del plantel). La <strong>muestra</strong> es la parte que realmente estudias (por ejemplo, 60 estudiantes).</p>
          <ul>
            <li><strong>Muestra aleatoria:</strong> todos tienen la misma probabilidad de ser elegidos (sorteo). Sirve para generalizar.</li>
            <li><strong>Muestra por conveniencia:</strong> eliges a quienes puedes contactar. Es más fácil, pero no representa a todos.</li>
          </ul>
          <details class="ejercicio-estudio">
            <summary>El plantel tiene 300 estudiantes y encuestarás a 60. ¿Qué porcentaje de la población es tu muestra?</summary>
            <div>60 ÷ 300 = 0.20 → 20% de la población.</div>
          </details>

          <h4>La caja de herramientas</h4>
          <p>Es el repertorio de recursos para comprender la realidad social: <strong>teorías, conceptos, métodos, técnicas, instrumentos y supuestos epistemológicos</strong> (ideas sobre qué es el conocimiento válido). Como una caja de herramientas real, eliges la adecuada para cada tarea.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Completa la tabla del diseño metodológico para tu proyecto. Define tu población, el tamaño de tu muestra y cómo elegirás a las personas participantes.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Si investigas el uso del agua en una comunidad de 120 familias, puedes elegir al azar 30 familias con papelitos en una bolsa: así cada familia tiene la misma oportunidad y tus resultados representan mejor a toda la comunidad.
          </div>
        `,
        actividades: [
          { pregunta: "La muestra es:", opciones: ["La parte de la población que realmente se estudia", "El total de personas del país", "El título de la investigación", "Una conclusión"], correcta: "La parte de la población que realmente se estudia", explicacion: "Se elige porque casi nunca se puede estudiar a toda la población." },
          { pregunta: "Si la población es de 300 estudiantes y la muestra de 60, la muestra representa el:", opciones: ["20%", "60%", "5%", "50%"], correcta: "20%", explicacion: "60 ÷ 300 = 0.20." },
          { pregunta: "En una muestra aleatoria:", opciones: ["Todos tienen la misma probabilidad de ser elegidos", "Solo eliges a tus amigos", "Eliges a quien te cae bien", "No eliges a nadie"], correcta: "Todos tienen la misma probabilidad de ser elegidos", explicacion: "Permite generalizar los resultados a la población." },
          { pregunta: "La caja de herramientas de la investigación incluye:", opciones: ["Teorías, conceptos, métodos, técnicas e instrumentos", "Martillos y desarmadores", "Solo libros de texto", "Únicamente encuestas"], correcta: "Teorías, conceptos, métodos, técnicas e instrumentos", explicacion: "Es el repertorio para comprender la realidad social." },
          { pregunta: "Elegir solo a quienes puedes contactar fácilmente es una muestra:", opciones: ["Por conveniencia", "Aleatoria", "Total", "Experimental"], correcta: "Por conveniencia", explicacion: "Es práctica, pero no representa a toda la población." }
        ]
      },
      {
        id: "li1-6",
        proposito: "Propósito formativo 4",
        titulo: "Marco Teórico, Estado del Arte y Normas APA",
        icono: "📚",
        imagen: "linear-gradient(135deg, #92400e, #4338ca)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Nadie investiga desde cero. El <strong>marco teórico</strong> y el <strong>estado del arte</strong> muestran lo que ya se sabe del tema y dan fundamento a tu trabajo.
          </div>

          <h4>Marco teórico</h4>
          <table class="tabla-estudio">
            <tr><th>Parte</th><th>Qué incluye</th><th>Ejemplo (abandono escolar)</th></tr>
            <tr><td>Conceptual</td><td>Definiciones de los conceptos clave.</td><td>¿Qué es abandono escolar?, ¿qué es desigualdad de género?</td></tr>
            <tr><td>Histórico</td><td>Origen y evolución del problema.</td><td>Cómo ha cambiado la escolaridad de las mujeres en México.</td></tr>
            <tr><td>Referencial</td><td>Datos e investigaciones sobre el contexto.</td><td>Estadísticas del INEGI y estudios sobre Chiapas.</td></tr>
          </table>

          <h4>Estado del arte</h4>
          <p>Es la revisión de <strong>investigaciones previas</strong> sobre tu tema: qué se ha estudiado, cómo, qué se encontró y qué falta por investigar. Te ayuda a no repetir y a encontrar tu aporte.</p>

          <h4>¿Dónde buscar fuentes confiables?</h4>
          <ul>
            <li><strong>Redalyc</strong> y <strong>SciELO</strong>: revistas científicas de acceso abierto en español.</li>
            <li><strong>Biblioteca Digital de la UNAM (BIDI)</strong>: libros y artículos.</li>
            <li><strong>INEGI</strong>: estadísticas oficiales de México.</li>
            <li><strong>Fuentes primarias:</strong> tus propias entrevistas y encuestas, documentos oficiales, fotografías.</li>
          </ul>

          <h4>Normas APA (7.ª edición)</h4>
          <p>Las normas APA indican cómo citar para dar crédito a los autores y evitar el plagio.</p>
          <div class="formula">Cita en el texto: (Rojas Soriano, 2013) · Referencia: Rojas Soriano, R. (2013). <em>Guía para realizar investigaciones sociales</em>. Plaza y Valdés.</div>
          <ul>
            <li><strong>Cita textual corta:</strong> entre comillas, con autor, año y página.</li>
            <li><strong>Paráfrasis:</strong> con tus palabras, indicando autor y año.</li>
            <li><strong>Lista de referencias:</strong> al final, en orden alfabético por apellido.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Busca en Redalyc o SciELO dos artículos sobre tu tema. Para cada uno anota: autor, año, qué estudió, qué encontró y su referencia en formato APA. Ese es el inicio de tu estado del arte.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Instituciones como la Universidad Autónoma de Chiapas, la UNICACH y El Colegio de la Frontera Sur (ECOSUR) publican investigaciones sobre la región. Buscar estudios hechos en Chiapas te da un marco referencial cercano a tu realidad.
          </div>
        `,
        actividades: [
          { pregunta: "El estado del arte es:", opciones: ["La revisión de investigaciones previas sobre el tema", "Una pintura famosa", "Las conclusiones del proyecto", "Una encuesta"], correcta: "La revisión de investigaciones previas sobre el tema", explicacion: "Muestra lo que ya se sabe y lo que falta investigar." },
          { pregunta: "Las definiciones de los conceptos clave forman el marco:", opciones: ["Conceptual", "Histórico", "Musical", "Geográfico"], correcta: "Conceptual", explicacion: "Aclara qué se entiende por cada término." },
          { pregunta: "Las normas APA sirven para:", opciones: ["Citar correctamente y evitar el plagio", "Hacer gráficas", "Elegir la muestra", "Diseñar el cronograma"], correcta: "Citar correctamente y evitar el plagio", explicacion: "Dan crédito a los autores de las ideas que usas." },
          { pregunta: "En APA, una cita en el texto se escribe así:", opciones: ["(Rojas Soriano, 2013)", "[Rojas, página web]", "Rojas dijo algo", "(2013, libro)"], correcta: "(Rojas Soriano, 2013)", explicacion: "Apellido del autor y año entre paréntesis." },
          { pregunta: "¿Cuál es una fuente académica confiable de acceso abierto?", opciones: ["Redalyc", "Un meme", "Un comentario anónimo", "Un video sin autor"], correcta: "Redalyc", explicacion: "Reúne revistas científicas de América Latina." }
        ]
      },
      {
        id: "li1-7",
        proposito: "Propósito formativo 5",
        titulo: "Recolección de Datos: Técnicas, Instrumentos y Ética",
        icono: "🎙️",
        imagen: "linear-gradient(135deg, #be123c, #6d28d9)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La <strong>técnica</strong> es el procedimiento (encuestar, entrevistar, observar) y el <strong>instrumento</strong> es la herramienta donde registras los datos (el cuestionario, la guía, el diario).
          </div>

          <h4>Técnicas e instrumentos</h4>
          <table class="tabla-estudio">
            <tr><th>Técnica</th><th>Instrumento</th><th>Enfoque</th></tr>
            <tr><td>Encuesta</td><td>Cuestionario con preguntas cerradas</td><td>Cuantitativo</td></tr>
            <tr><td>Entrevista</td><td>Guía de entrevista con preguntas abiertas</td><td>Cualitativo</td></tr>
            <tr><td>Observación</td><td>Lista de cotejo o diario de campo</td><td>Ambos</td></tr>
            <tr><td>Grupo focal</td><td>Guía de discusión y grabación</td><td>Cualitativo</td></tr>
          </table>

          <h4>Preguntas cerradas y abiertas</h4>
          <ul>
            <li><strong>Cerrada:</strong> «¿Cuántas horas usas el celular al día? a) menos de 2 · b) 2 a 4 · c) más de 4».</li>
            <li><strong>Abierta:</strong> «¿Cómo te sientes después de usar redes sociales mucho tiempo?».</li>
          </ul>

          <h4>Validez y confiabilidad</h4>
          <ul>
            <li><strong>Validez:</strong> el instrumento mide lo que dice medir. Si preguntas por autoestima, tus preguntas deben tratar de autoestima.</li>
            <li><strong>Confiabilidad:</strong> si aplicas el instrumento otra vez en condiciones similares, obtienes resultados parecidos.</li>
            <li>Haz una <strong>prueba piloto</strong>: aplica tu cuestionario a 3 o 4 personas para detectar preguntas confusas.</li>
          </ul>

          <h4>Etapas del procesamiento de datos</h4>
          <p>Recolección → organización → sistematización → análisis.</p>

          <h4>Ética con las personas participantes</h4>
          <ul>
            <li><strong>Consentimiento informado:</strong> explica para qué es la investigación y pide permiso.</li>
            <li><strong>Anonimato y confidencialidad:</strong> no publiques nombres ni datos personales.</li>
            <li><strong>Respeto:</strong> nadie está obligado a responder; agradece su tiempo.</li>
            <li>Si son menores de edad, pide también la autorización de su madre, padre o tutor.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Diseña tu instrumento: un cuestionario de 8 preguntas o una guía de entrevista de 6 preguntas. Haz una prueba piloto con tres compañeros y corrige lo que no se entendió.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Si entrevistas a personas que hablan tsotsil o tseltal, prepara tus preguntas con ayuda de alguien que hable la lengua y explica el consentimiento en su idioma. Investigar con respeto intercultural también da datos más confiables.
          </div>
        `,
        actividades: [
          { pregunta: "El cuestionario es el instrumento de la técnica de:", opciones: ["Encuesta", "Observación participante", "Análisis histórico", "Diagrama de Gantt"], correcta: "Encuesta", explicacion: "La técnica es encuestar; el instrumento es el cuestionario." },
          { pregunta: "Un instrumento es válido cuando:", opciones: ["Mide lo que dice medir", "Tiene muchas páginas", "Es muy largo", "Usa palabras difíciles"], correcta: "Mide lo que dice medir", explicacion: "Sus preguntas corresponden al tema que se investiga." },
          { pregunta: "El consentimiento informado consiste en:", opciones: ["Explicar la investigación y pedir permiso a los participantes", "Obligar a responder", "Publicar los nombres de todos", "Inventar respuestas"], correcta: "Explicar la investigación y pedir permiso a los participantes", explicacion: "Es un principio ético básico." },
          { pregunta: "Una pregunta abierta es:", opciones: ["¿Cómo te sientes después de usar redes sociales?", "¿Tienes celular? Sí / No", "¿Cuántos años tienes? a) 15 b) 16", "Marca una opción: A, B o C"], correcta: "¿Cómo te sientes después de usar redes sociales?", explicacion: "Permite responder con tus propias palabras." },
          { pregunta: "La prueba piloto sirve para:", opciones: ["Detectar preguntas confusas antes de aplicar el instrumento", "Publicar los resultados", "Elegir el título", "Pilotear un avión"], correcta: "Detectar preguntas confusas antes de aplicar el instrumento", explicacion: "Se aplica a pocas personas para mejorar el instrumento." }
        ]
      },
      {
        id: "li1-8",
        proposito: "Propósito formativo 6",
        titulo: "Análisis de Datos, Conclusiones y Propuestas",
        icono: "📊",
        imagen: "linear-gradient(135deg, #047857, #0e7490)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Los datos por sí solos no dicen nada: hay que <strong>organizarlos, interpretarlos</strong> y convertirlos en <strong>propuestas</strong> para mejorar la comunidad.
          </div>

          <h4>Analizar datos cuantitativos</h4>
          <p>Captura las respuestas en una hoja de cálculo (LibreOffice Calc), cuenta frecuencias, calcula porcentajes y haz gráficas.</p>
          <details class="ejercicio-estudio">
            <summary>De 60 estudiantes encuestados, 18 dicen que trabajan después de clases. ¿Qué porcentaje es?</summary>
            <div>18 ÷ 60 = 0.30 → 30% de los encuestados trabaja después de clases.</div>
          </details>

          <h4>Analizar datos cualitativos</h4>
          <ol>
            <li><strong>Transcribe</strong> las entrevistas.</li>
            <li><strong>Codifica:</strong> marca frases con etiquetas (por ejemplo, «falta de dinero», «apoyo familiar»).</li>
            <li><strong>Categoriza:</strong> agrupa los códigos parecidos en categorías.</li>
            <li><strong>Interpreta:</strong> ¿qué patrones aparecen?, ¿qué significan?</li>
          </ol>
          <p>Herramientas gratuitas: <strong>Taguette</strong> (software libre para codificar textos), <strong>Voyant Tools</strong> (nubes de palabras y frecuencias) y la versión gratuita de <strong>ATLAS.ti Web</strong>.</p>

          <h4>Conclusiones y recomendaciones</h4>
          <ul>
            <li>Responde tu pregunta de investigación.</li>
            <li>Di si tu hipótesis se confirmó o no, y por qué.</li>
            <li>Reconoce los <strong>alcances y limitaciones</strong>: ¿qué no pudiste estudiar?</li>
          </ul>

          <h4>Propuestas viables</h4>
          <p>Una buena propuesta es <strong>concreta, realista y contextualizada</strong>: dice qué hacer, quién lo haría, con qué recursos y cuándo. Por ejemplo: «Crear un círculo de estudio por las tardes para estudiantes que trabajan, coordinado por la sociedad de alumnos».</p>

          <h4>Tipos de productos de investigación</h4>
          <p>Informe de investigación, cartel científico, ensayo, monografía, video, podcast o coloquio.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Organiza tus datos en una tabla, haz al menos una gráfica y escribe tres hallazgos principales. Para cada hallazgo, propón una acción concreta.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Un equipo encontró que la mayoría de las familias de su comunidad quemaba la basura porque el camión no pasaba. Su propuesta fue concreta: un punto de acopio de reciclables en la escuela y una solicitud por escrito al ayuntamiento con los datos de su encuesta como respaldo.
          </div>
        `,
        actividades: [
          { pregunta: "Si 18 de 60 encuestados trabajan, el porcentaje es:", opciones: ["30%", "18%", "60%", "42%"], correcta: "30%", explicacion: "18 ÷ 60 = 0.30." },
          { pregunta: "Codificar en el análisis cualitativo significa:", opciones: ["Marcar frases con etiquetas que resumen su sentido", "Programar una computadora", "Borrar las entrevistas", "Contar letras"], correcta: "Marcar frases con etiquetas que resumen su sentido", explicacion: "Después los códigos se agrupan en categorías." },
          { pregunta: "Una propuesta viable debe ser:", opciones: ["Concreta, realista y contextualizada", "Imposible de cumplir", "Muy vaga", "Igual para cualquier lugar del mundo"], correcta: "Concreta, realista y contextualizada", explicacion: "Dice qué hacer, quién, con qué recursos y cuándo." },
          { pregunta: "En las conclusiones se debe:", opciones: ["Responder la pregunta de investigación", "Copiar el marco teórico", "Inventar datos nuevos", "Repetir el título"], correcta: "Responder la pregunta de investigación", explicacion: "También se dice si la hipótesis se confirmó." },
          { pregunta: "Taguette es una herramienta para:", opciones: ["Codificar textos en el análisis cualitativo", "Editar fotos", "Hacer videollamadas", "Calcular la muestra"], correcta: "Codificar textos en el análisis cualitativo", explicacion: "Es software libre." }
        ]
      },
      {
        id: "li1-9",
        proposito: "Propósito formativo 7",
        titulo: "Comunicar los Resultados a tu Comunidad",
        icono: "📢",
        imagen: "linear-gradient(135deg, #c2410c, #be123c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Una investigación termina cuando sus resultados <strong>regresan a la comunidad</strong>. Comunicar bien es parte del compromiso con quienes participaron.
          </div>

          <h4>Formas de presentar resultados</h4>
          <table class="tabla-estudio">
            <tr><th>Producto</th><th>Ideal para</th></tr>
            <tr><td>Cartel científico</td><td>Ferias escolares: título, pregunta, método, resultados con gráficas, conclusiones.</td></tr>
            <tr><td>Informe escrito</td><td>Presentar todo el proceso con detalle.</td></tr>
            <tr><td>Exposición o coloquio</td><td>Compartir con el grupo y responder preguntas.</td></tr>
            <tr><td>Video, podcast o infografía</td><td>Llegar a más personas de la comunidad.</td></tr>
            <tr><td>Asamblea o reunión comunitaria</td><td>Presentar propuestas a quien puede ponerlas en marcha.</td></tr>
          </table>

          <h4>Ética en la divulgación</h4>
          <ul>
            <li>Protege la identidad de las personas participantes.</li>
            <li>Presenta los datos tal como son, sin exagerarlos ni ocultar los que no te convienen.</li>
            <li>Cita las fuentes que usaste.</li>
            <li>Comparte los resultados con las personas que participaron.</li>
          </ul>

          <h4>Criterios para evaluar una investigación</h4>
          <ul>
            <li>¿La pregunta es clara y delimitada?</li>
            <li>¿El método y las técnicas fueron adecuados?</li>
            <li>¿Los datos se recogieron de forma ética y confiable?</li>
            <li>¿Las conclusiones responden a la pregunta?</li>
            <li>¿Las propuestas son viables?</li>
          </ul>

          <h4>Nuevas líneas de investigación</h4>
          <p>Toda investigación abre nuevas preguntas. Al final, escribe qué te gustaría investigar después: así otros equipos pueden continuar tu trabajo.</p>

          <h4>Reflexión final</h4>
          <p>Pregúntate: ¿qué aprendí sobre mi comunidad?, ¿qué habilidades desarrollé?, ¿qué haría diferente?, ¿cómo puede mi trabajo contribuir a transformar mi entorno?</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Elaboren un cartel científico de su proyecto y preséntenlo en una feria del plantel. Inviten a las personas que participaron y a alguna autoridad escolar o comunitaria.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Presentar los resultados en la lengua de la comunidad, en una asamblea o por la radio comunitaria, hace que la investigación sea útil para todos. Así el conocimiento no se queda en el salón, sino que regresa a quienes lo hicieron posible.
          </div>
        `,
        actividades: [
          { pregunta: "Una investigación termina cuando:", opciones: ["Sus resultados regresan a la comunidad", "Se entrega solo al docente y se olvida", "Se termina la encuesta", "Se elige el tema"], correcta: "Sus resultados regresan a la comunidad", explicacion: "Es un compromiso ético con quienes participaron." },
          { pregunta: "Un cartel científico incluye:", opciones: ["Título, pregunta, método, resultados y conclusiones", "Solo una foto", "Únicamente el nombre del equipo", "Chistes"], correcta: "Título, pregunta, método, resultados y conclusiones", explicacion: "Resume la investigación de forma visual." },
          { pregunta: "Un principio ético al divulgar resultados es:", opciones: ["Proteger la identidad de los participantes", "Publicar sus nombres y teléfonos", "Cambiar los datos para que se vean mejor", "Ocultar las fuentes"], correcta: "Proteger la identidad de los participantes", explicacion: "La confidencialidad se mantiene hasta el final." },
          { pregunta: "Las nuevas líneas de investigación son:", opciones: ["Preguntas que surgen para estudiar después", "Errores del proyecto", "Las líneas del cuaderno", "El cronograma"], correcta: "Preguntas que surgen para estudiar después", explicacion: "Permiten que otros continúen el trabajo." },
          { pregunta: "¿Cuál es un criterio para evaluar una investigación?", opciones: ["Que las conclusiones respondan a la pregunta", "Que tenga muchos colores", "Que sea muy larga", "Que no tenga datos"], correcta: "Que las conclusiones respondan a la pregunta", explicacion: "También se evalúan el método, la ética y las propuestas." }
        ]
      }
    ]
  }

};
