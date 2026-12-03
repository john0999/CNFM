/* ==========================================================
   DATA - Ciencias Sociales I, II y III
   Alineado al Programa MCCEMS: se cursa en primero, segundo
   y cuarto semestre. El aula como laboratorio social: la vida
   cotidiana de las juventudes de Chiapas al centro del análisis.
========================================================== */

const CIENCIAS_SOCIALES = {
  1: {
    titulo: "Ciencias Sociales I",
    subtitulo: "Estado, ciudadanía y relaciones de poder",
    semestre: "Primer Semestre",
    clase: "s1",
    icono: "🏛️",
    descripcion: "Qué es el Estado, cómo garantiza los derechos humanos, qué significa ser ciudadana o ciudadano, cómo funcionan las normas y por qué la diversidad es parte de la democracia.",
    meta: "Problematice la ciudadanía como un derecho y su relación con el Estado, así como la construcción de la democracia.",
    contexto: "En Chiapas conviven las leyes del Estado mexicano y los sistemas normativos de los pueblos originarios: la asamblea, los cargos comunitarios y los acuerdos de la comunidad. Entender ambos te ayuda a defender tus derechos y a participar en las decisiones que te afectan.",
    temas: [
      {
        id: "cs1-1",
        proposito: "Propósito formativo 1",
        titulo: "¿Qué es el Estado? Elementos y Poderes",
        icono: "🏛️",
        imagen: "linear-gradient(135deg, #c2410c, #9a3412)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> El <strong>Estado</strong> es el conjunto de instituciones que toman las decisiones colectivas de orden público, las ejecutan y vigilan que se respete la ley. No es lo mismo que el gobierno: el gobierno cambia cada elección; el Estado permanece.
          </div>

          <h4>Elementos del Estado</h4>
          <table class="tabla-estudio">
            <tr><th>Elemento</th><th>Qué es</th><th>En México</th></tr>
            <tr><td>Población</td><td>Las personas que lo integran.</td><td>Más de 126 millones de habitantes, con 68 pueblos indígenas.</td></tr>
            <tr><td>Territorio</td><td>El espacio donde ejerce su poder.</td><td>32 entidades federativas, mar territorial y espacio aéreo.</td></tr>
            <tr><td>Gobierno</td><td>Las autoridades que lo dirigen.</td><td>Federal, estatal y municipal.</td></tr>
            <tr><td>Soberanía</td><td>El poder supremo para decidir sin depender de otro Estado.</td><td>Reside en el pueblo (artículo 39 de la Constitución).</td></tr>
          </table>

          <h4>México: una república federal</h4>
          <p>El artículo 40 de la Constitución dice que México es una república <strong>representativa, democrática, laica y federal</strong>, formada por estados libres y soberanos en su régimen interior.</p>

          <figure class="diagrama-quimica">
            <img src="images/ciencias-sociales/division-poderes.svg" alt="División de poderes: Ejecutivo, Legislativo y Judicial" loading="lazy">
            <figcaption>La división de poderes evita que una sola persona o grupo concentre todo el poder.</figcaption>
          </figure>

          <table class="tabla-estudio">
            <tr><th>Poder</th><th>Función</th><th>A nivel federal</th></tr>
            <tr><td>Ejecutivo</td><td>Aplica las leyes y administra.</td><td>Presidencia de la República</td></tr>
            <tr><td>Legislativo</td><td>Hace las leyes.</td><td>Congreso de la Unión: Cámara de Diputados (500) y Senado (128)</td></tr>
            <tr><td>Judicial</td><td>Interpreta las leyes y resuelve conflictos.</td><td>Suprema Corte de Justicia de la Nación y tribunales</td></tr>
          </table>
          <p>Desde la reforma judicial de 2024, las personas juzgadoras federales se eligen por voto popular; la primera elección fue en 2025.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Investiga quiénes ocupan hoy la presidencia municipal de tu municipio, la gubernatura de Chiapas y la Presidencia de la República. ¿A qué poder y a qué nivel de gobierno pertenece cada cargo?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Chiapas también tiene sus tres poderes: la gubernatura (Ejecutivo), el Congreso del Estado en Tuxtla Gutiérrez (Legislativo) y el Tribunal Superior de Justicia (Judicial). Y sus 124 municipios tienen un ayuntamiento que gobierna lo más cercano a tu vida diaria.
          </div>
        `,
        actividades: [
          { pregunta: "¿Cuál es la diferencia entre Estado y gobierno?", opciones: ["El gobierno cambia con las elecciones; el Estado permanece", "Son exactamente lo mismo", "El Estado cambia cada tres años", "El gobierno no tiene autoridades"], correcta: "El gobierno cambia con las elecciones; el Estado permanece", explicacion: "El gobierno es la parte del Estado que lo dirige durante un periodo." },
          { pregunta: "Según la Constitución, ¿en quién reside la soberanía nacional?", opciones: ["En el pueblo", "En el Presidente", "En el ejército", "En la Suprema Corte"], correcta: "En el pueblo", explicacion: "El artículo 39 dice que la soberanía reside esencial y originariamente en el pueblo." },
          { pregunta: "¿Qué poder se encarga de hacer las leyes?", opciones: ["El Legislativo", "El Ejecutivo", "El Judicial", "El municipal"], correcta: "El Legislativo", explicacion: "A nivel federal es el Congreso de la Unión: diputados y senadores." },
          { pregunta: "México es una república representativa, democrática, laica y:", opciones: ["Federal", "Monárquica", "Centralista", "Militar"], correcta: "Federal", explicacion: "Está formada por estados libres y soberanos en su régimen interior (artículo 40)." },
          { pregunta: "¿Para qué sirve la división de poderes?", opciones: ["Para evitar que una persona o grupo concentre todo el poder", "Para que haya más elecciones", "Para que el Presidente haga las leyes", "Para eliminar a los municipios"], correcta: "Para evitar que una persona o grupo concentre todo el poder", explicacion: "Cada poder vigila y equilibra a los otros." }
        ]
      },
      {
        id: "cs1-2",
        proposito: "Propósito formativo 1",
        titulo: "Derechos Humanos y Sistema Jurídico Mexicano",
        icono: "⚖️",
        imagen: "linear-gradient(135deg, #9a3412, #7c2d12)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Los <strong>derechos humanos</strong> son inherentes a todas las personas por el solo hecho de serlo. El Estado no los «regala»: tiene la obligación de <strong>promoverlos, respetarlos, protegerlos y garantizarlos</strong>.
          </div>

          <h4>La reforma de 2011</h4>
          <p>En 2011 se reformó el artículo 1.° de la Constitución. Desde entonces:</p>
          <ul>
            <li>Se reconocen los derechos humanos de la Constitución <strong>y de los tratados internacionales</strong> firmados por México.</li>
            <li>Se aplica el <strong>principio pro persona</strong>: ante dos normas, se elige la que más proteja a la persona.</li>
            <li>Los derechos son <strong>universales</strong> (para todas las personas), <strong>interdependientes e indivisibles</strong> (están conectados) y <strong>progresivos</strong> (solo pueden ampliarse, no retroceder).</li>
          </ul>

          <h4>El sistema jurídico mexicano</h4>
          <figure class="diagrama-quimica">
            <img src="images/ciencias-sociales/piramide-normativa.svg" alt="Pirámide de las normas jurídicas en México" loading="lazy">
            <figcaption>Ninguna norma inferior puede contradecir a la Constitución.</figcaption>
          </figure>
          <table class="tabla-estudio">
            <tr><th>Nivel</th><th>Ejemplos</th></tr>
            <tr><td>Constitución y tratados de derechos humanos</td><td>Constitución Política de los Estados Unidos Mexicanos</td></tr>
            <tr><td>Leyes federales y generales</td><td>Ley General de Educación, Ley General para la Igualdad entre Mujeres y Hombres</td></tr>
            <tr><td>Constituciones y leyes estatales</td><td>Constitución Política del Estado de Chiapas</td></tr>
            <tr><td>Reglamentos y bandos municipales</td><td>Bando de policía y buen gobierno de tu municipio</td></tr>
          </table>

          <h4>¿Y si violan mis derechos?</h4>
          <ul>
            <li><strong>Comisiones de derechos humanos:</strong> la nacional (CNDH) y la estatal reciben quejas contra autoridades. Es gratuito.</li>
            <li><strong>Juicio de amparo:</strong> protege a las personas frente a actos de autoridad que violan sus derechos.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Lee el artículo 1.° de la Constitución y subraya las cuatro obligaciones del Estado. Después elige un derecho (educación, salud, agua) y describe un ejemplo de tu comunidad en que se cumple y otro en que no.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> El derecho al agua está en el artículo 4.° de la Constitución, pero en muchas comunidades de Los Altos las familias, sobre todo mujeres y niñas, caminan para acarrearla. Reconocer un derecho en la ley es el primer paso; el reto es que se cumpla para todas las personas.
          </div>
        `,
        actividades: [
          { pregunta: "Según la reforma de 2011, el Estado tiene la obligación de:", opciones: ["Promover, respetar, proteger y garantizar los derechos humanos", "Conceder derechos solo a quienes votan", "Vender los derechos", "Decidir quién tiene derechos"], correcta: "Promover, respetar, proteger y garantizar los derechos humanos", explicacion: "Así lo establece el artículo 1.° de la Constitución." },
          { pregunta: "El principio pro persona consiste en:", opciones: ["Aplicar la norma que más proteja a la persona", "Aplicar siempre la ley más antigua", "Proteger solo a las autoridades", "Elegir la norma más castigadora"], correcta: "Aplicar la norma que más proteja a la persona", explicacion: "Ante varias normas, se elige la más favorable para la persona." },
          { pregunta: "¿Cuál es la norma de mayor jerarquía en México?", opciones: ["La Constitución", "Un reglamento municipal", "Una ley estatal", "Un bando de policía"], correcta: "La Constitución", explicacion: "Junto con los tratados de derechos humanos, está en la cima del sistema jurídico." },
          { pregunta: "Que los derechos humanos sean progresivos significa que:", opciones: ["Solo pueden ampliarse, no retroceder", "Se pierden con la edad", "Cambian cada año al azar", "Solo valen para personas adultas"], correcta: "Solo pueden ampliarse, no retroceder", explicacion: "El Estado no puede quitar protecciones ya reconocidas." },
          { pregunta: "Si una autoridad viola tus derechos, puedes presentar una queja ante:", opciones: ["Una comisión de derechos humanos", "Una tienda", "Un club deportivo", "Ninguna institución"], correcta: "Una comisión de derechos humanos", explicacion: "La CNDH y la comisión estatal reciben quejas de forma gratuita." }
        ]
      },
      {
        id: "cs1-3",
        proposito: "Propósito formativo 2",
        titulo: "Ciudadanía: Política, Civil, Económica y Cultural",
        icono: "🗳️",
        imagen: "linear-gradient(135deg, #b45309, #c2410c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La <strong>ciudadanía</strong> es el conjunto de derechos y deberes que te hacen parte de una comunidad política. No es algo fijo: se ha ampliado a lo largo de la historia gracias a las luchas de muchas personas.
          </div>

          <h4>¿Quién es ciudadana o ciudadano?</h4>
          <p>El artículo 34 de la Constitución dice que son ciudadanos los mexicanos que tengan <strong>18 años</strong> y un modo honesto de vivir. Pero la ciudadanía también se ejerce antes de los 18: opinando, organizándote y participando en tu escuela y comunidad.</p>

          <h4>Dimensiones de la ciudadanía</h4>
          <table class="tabla-estudio">
            <tr><th>Dimensión</th><th>Qué incluye</th><th>Ejemplo</th></tr>
            <tr><td>Civil</td><td>Libertades personales: expresión, creencias, igualdad ante la ley.</td><td>Expresar tu opinión sin ser castigado.</td></tr>
            <tr><td>Política</td><td>Votar, ser votado y participar en decisiones públicas.</td><td>Votar en las elecciones o en una consulta.</td></tr>
            <tr><td>Económica</td><td>Trabajo digno, salario justo, acceso a recursos.</td><td>Tener seguridad social en tu trabajo.</td></tr>
            <tr><td>Cultural</td><td>Ser reconocido con tu identidad, lengua y costumbres.</td><td>Recibir atención en tu lengua originaria.</td></tr>
          </table>

          <h4>Breve historia</h4>
          <ul class="linea-tiempo">
            <li><strong>1917:</strong> la Constitución reconoce derechos sociales: educación, tierra y trabajo.</li>
            <li><strong>1953:</strong> las mujeres obtienen el derecho a votar en elecciones federales.</li>
            <li><strong>1969:</strong> la ciudadanía se fija a los 18 años para todas las personas (antes eran 21 si no estabas casado).</li>
            <li><strong>2001:</strong> se reconocen los derechos de los pueblos indígenas (artículo 2.°).</li>
            <li><strong>2019:</strong> la reforma de «paridad en todo» exige la mitad de los cargos para mujeres.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Pregunta a una persona mayor de tu familia: ¿cuándo votó por primera vez?, ¿qué derechos tienes tú que ella no tuvo a tu edad? Comparte sus respuestas en clase.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> La ciudadanía cultural se vuelve muy concreta en Chiapas, donde se hablan lenguas como tsotsil, tseltal, ch'ol, tojolabal, zoque y mam. Tener intérprete en un juicio o recibir información de salud en tu lengua es un derecho, no un favor.
          </div>
        `,
        actividades: [
          { pregunta: "Según el artículo 34, en México se es ciudadano a partir de los:", opciones: ["18 años", "15 años", "21 años", "16 años"], correcta: "18 años", explicacion: "Además se requiere un modo honesto de vivir." },
          { pregunta: "Votar y ser votado forma parte de la ciudadanía:", opciones: ["Política", "Cultural", "Económica", "Deportiva"], correcta: "Política", explicacion: "La ciudadanía política se refiere a participar en las decisiones públicas." },
          { pregunta: "Recibir atención en tu lengua originaria es parte de la ciudadanía:", opciones: ["Cultural", "Política", "Económica", "Militar"], correcta: "Cultural", explicacion: "Reconoce la identidad, la lengua y las costumbres de las personas." },
          { pregunta: "¿En qué año las mujeres obtuvieron el voto en elecciones federales en México?", opciones: ["1953", "1917", "1810", "2001"], correcta: "1953", explicacion: "Fue una conquista de décadas de lucha de las mujeres." },
          { pregunta: "La ciudadanía se entiende como algo:", opciones: ["Que se ha ampliado con el tiempo gracias a luchas sociales", "Fijo que nunca cambia", "Que solo tienen las personas ricas", "Que se compra"], correcta: "Que se ha ampliado con el tiempo gracias a luchas sociales", explicacion: "Es una construcción dinámica e histórica." }
        ]
      },
      {
        id: "cs1-4",
        proposito: "Propósito formativo 2",
        titulo: "Democracia, Justicia Social y Políticas Públicas",
        icono: "🤝",
        imagen: "linear-gradient(135deg, #a16207, #b45309)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La <strong>democracia</strong> no es solo votar cada tres o seis años: también es participar, deliberar y vigilar a quienes gobiernan.
          </div>

          <h4>Democracia representativa y participativa</h4>
          <table class="tabla-estudio">
            <tr><th>Tipo</th><th>Cómo funciona</th><th>Ejemplos en México</th></tr>
            <tr><td>Representativa</td><td>El pueblo elige representantes que deciden por él.</td><td>Elecciones de diputaciones, presidencia municipal, gubernatura.</td></tr>
            <tr><td>Participativa</td><td>La ciudadanía decide o propone directamente.</td><td>Consulta popular, revocación de mandato, iniciativa ciudadana, presupuesto participativo.</td></tr>
            <tr><td>Deliberativa</td><td>Las decisiones se toman después de dialogar y argumentar.</td><td>Asambleas comunitarias, consejos escolares.</td></tr>
          </table>

          <h4>Justicia social</h4>
          <p>Es el principio que busca <strong>igualdad de derechos, oportunidades y recursos</strong> para todas las personas, sin importar su origen, género o condición económica. No basta con tratar a todos igual: a veces hay que dar más apoyo a quien parte con desventaja.</p>

          <h4>Políticas públicas y derechos</h4>
          <p>Una <strong>política pública</strong> es una acción del gobierno para atender un problema público. Ejemplos: becas para estudiantes de bachillerato, vacunación, programas de agua potable. Su ciclo es:</p>
          <ol>
            <li>Identificar el problema.</li>
            <li>Diseñar la solución.</li>
            <li>Ponerla en marcha.</li>
            <li>Evaluar si funcionó.</li>
          </ol>
          <p>La ciudadanía puede participar en todas las etapas: proponiendo, vigilando el uso del dinero público y exigiendo resultados.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Elige una beca o programa que conozcan en tu familia. Responde: ¿qué problema busca resolver?, ¿quién lo recibe?, ¿funciona bien en tu comunidad?, ¿qué mejorarías?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En muchas comunidades chiapanecas las decisiones importantes se toman en <strong>asamblea</strong>, después de escuchar a todos: es una forma de democracia deliberativa. En tu plantel, la sociedad de alumnos y el consejo escolar son espacios para practicarla.
          </div>
        `,
        actividades: [
          { pregunta: "Elegir representantes que decidan por la ciudadanía es democracia:", opciones: ["Representativa", "Participativa directa", "Monárquica", "Autoritaria"], correcta: "Representativa", explicacion: "Por ejemplo, al elegir diputaciones o la presidencia municipal." },
          { pregunta: "¿Cuál es un mecanismo de democracia participativa?", opciones: ["La consulta popular", "La herencia del poder", "Un decreto militar", "La compra de votos"], correcta: "La consulta popular", explicacion: "La ciudadanía decide directamente sobre un tema." },
          { pregunta: "La justicia social busca:", opciones: ["Igualdad de derechos, oportunidades y recursos para todas las personas", "Que gane siempre el más fuerte", "Que solo algunas personas tengan derechos", "Eliminar las leyes"], correcta: "Igualdad de derechos, oportunidades y recursos para todas las personas", explicacion: "Busca reducir las desigualdades y las barreras de acceso." },
          { pregunta: "Una política pública es:", opciones: ["Una acción del gobierno para atender un problema público", "Una opinión en redes sociales", "Una regla de un juego", "Un negocio privado"], correcta: "Una acción del gobierno para atender un problema público", explicacion: "Por ejemplo, un programa de becas o de vacunación." },
          { pregunta: "Una asamblea comunitaria que decide después de dialogar es ejemplo de democracia:", opciones: ["Deliberativa", "Hereditaria", "Autoritaria", "Virtual únicamente"], correcta: "Deliberativa", explicacion: "Da importancia al diálogo y a los argumentos antes de decidir." }
        ]
      },
      {
        id: "cs1-5",
        proposito: "Propósito formativo 3",
        titulo: "Normas Sociales, Usos y Costumbres e Instituciones",
        icono: "📜",
        imagen: "linear-gradient(135deg, #7c2d12, #92400e)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Nuestra vida está regulada por muchas normas: algunas están escritas en leyes y otras se transmiten por costumbre. Todas organizan la convivencia, pero también pueden reproducir desigualdades.
          </div>

          <h4>Tipos de normas</h4>
          <table class="tabla-estudio">
            <tr><th>Tipo</th><th>Quién la impone</th><th>Si no la cumples</th><th>Ejemplo</th></tr>
            <tr><td>Jurídica</td><td>El Estado</td><td>Sanción legal (multa, cárcel)</td><td>No robar</td></tr>
            <tr><td>Social</td><td>La comunidad</td><td>Rechazo o crítica</td><td>Saludar al llegar</td></tr>
            <tr><td>Moral</td><td>Tu conciencia</td><td>Remordimiento</td><td>Decir la verdad</td></tr>
            <tr><td>Religiosa</td><td>Una creencia</td><td>Sanción según la creencia</td><td>Ayunar en ciertas fechas</td></tr>
          </table>

          <h4>Normatividad consuetudinaria</h4>
          <p>Son las normas que surgen de la <strong>costumbre</strong> de una comunidad y se vuelven obligatorias por su práctica repetida. El artículo 2.° de la Constitución reconoce a los pueblos indígenas el derecho a aplicar sus <strong>sistemas normativos</strong> y a elegir autoridades según sus prácticas, siempre respetando los derechos humanos y la igualdad de las mujeres.</p>

          <h4>El contrato social, revisado</h4>
          <p>Filósofos como Hobbes, Locke y Rousseau imaginaron que el Estado nace de un <strong>acuerdo</strong> entre personas que ceden parte de su libertad a cambio de seguridad y derechos. Pero ¿quiénes firmaron ese contrato? Pensadoras como Carole Pateman señalaron que las mujeres quedaron fuera, y los pueblos indígenas tampoco fueron consultados. Hoy se busca un contrato social <strong>con perspectiva de género e intercultural</strong>.</p>

          <h4>Funciones de cada nivel de gobierno</h4>
          <table class="tabla-estudio">
            <tr><th>Nivel</th><th>Algunas funciones</th></tr>
            <tr><td>Federal</td><td>Moneda, defensa, relaciones exteriores, salud y educación a nivel nacional.</td></tr>
            <tr><td>Estatal</td><td>Educación y salud en el estado, seguridad estatal, carreteras estatales.</td></tr>
            <tr><td>Municipal (art. 115)</td><td>Agua potable, alumbrado, limpia, mercados, panteones, calles, seguridad pública.</td></tr>
          </table>

          <h4>🛠️ Manos a la obra</h4>
          <p>Haz una lista de 10 normas que sigues en un día (en casa, en el camino, en la escuela). Clasifícalas en jurídicas, sociales, morales o religiosas. ¿Alguna trata distinto a hombres y mujeres?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En Chiapas, el municipio de Oxchuc fue el primero en elegir a sus autoridades por su sistema normativo indígena, mediante asamblea, en lugar de por partidos políticos. Muchas comunidades también organizan el trabajo colectivo (faenas) y los cargos comunitarios según sus propias normas.
          </div>
        `,
        actividades: [
          { pregunta: "Una norma cuyo incumplimiento provoca una multa del Estado es:", opciones: ["Jurídica", "Social", "Moral", "De cortesía"], correcta: "Jurídica", explicacion: "Las normas jurídicas son impuestas por el Estado y tienen sanción legal." },
          { pregunta: "La normatividad consuetudinaria surge de:", opciones: ["La costumbre de una comunidad", "Un decreto presidencial", "Una empresa", "Las redes sociales"], correcta: "La costumbre de una comunidad", explicacion: "Se vuelve obligatoria por su práctica repetida." },
          { pregunta: "¿Qué artículo de la Constitución reconoce los sistemas normativos de los pueblos indígenas?", opciones: ["Artículo 2.°", "Artículo 123", "Artículo 27", "Artículo 130"], correcta: "Artículo 2.°", explicacion: "Siempre que respeten los derechos humanos y la igualdad de las mujeres." },
          { pregunta: "El servicio de agua potable y alumbrado público corresponde al gobierno:", opciones: ["Municipal", "Federal", "Internacional", "De otro país"], correcta: "Municipal", explicacion: "Así lo establece el artículo 115 de la Constitución." },
          { pregunta: "Un contrato social con perspectiva de género busca:", opciones: ["Incluir a las mujeres en los acuerdos que organizan la sociedad", "Excluir a las mujeres", "Eliminar las leyes", "Que solo decidan los hombres"], correcta: "Incluir a las mujeres en los acuerdos que organizan la sociedad", explicacion: "Reconoce que los acuerdos originales las dejaron fuera." }
        ]
      },
      {
        id: "cs1-6",
        proposito: "Propósito formativo 4",
        titulo: "Diversidad, Inclusión y Acciones Afirmativas",
        icono: "🌈",
        imagen: "linear-gradient(135deg, #be123c, #c2410c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Una democracia no se mide solo por sus elecciones, sino por si <strong>todas las personas</strong> pueden ejercer sus derechos en la práctica. La diversidad es parte del espacio democrático, no un problema.
          </div>

          <h4>Igualdad formal e igualdad sustantiva</h4>
          <p>La <strong>igualdad formal</strong> es que la ley diga que todos somos iguales. La <strong>igualdad sustantiva</strong> es que eso se cumpla en la realidad. Por ejemplo: todos tienen derecho a la educación, pero no es lo mismo estudiar con internet en casa que caminar dos horas a la escuela.</p>

          <h4>Acciones afirmativas</h4>
          <p>Son medidas <strong>temporales</strong> que dan preferencia a grupos históricamente excluidos para corregir la desigualdad. Deben retirarse cuando el problema se resuelve de forma sostenible.</p>
          <ul>
            <li><strong>Paridad de género:</strong> la mitad de las candidaturas deben ser para mujeres.</li>
            <li><strong>Candidaturas indígenas:</strong> lugares reservados en distritos con población indígena.</li>
            <li><strong>Becas focalizadas:</strong> apoyos para estudiantes en condiciones de desventaja.</li>
          </ul>

          <h4>El edadismo: discriminar por la edad</h4>
          <p>La Organización Mundial de la Salud llama <strong>edadismo</strong> a los estereotipos y la discriminación por la edad. Afecta a las personas mayores («ya no sirven») y también a las juventudes («no saben nada», «son flojos», «no los tomemos en cuenta»).</p>

          <h4>¿Derechos para todas las personas?</h4>
          <p>Hay <strong>accesos diferenciados</strong>: el mismo derecho llega distinto según dónde vivas, tu género, tu lengua, tu dinero o si tienes una discapacidad. Las <strong>claves de exclusión social</strong> son esas condiciones que dejan a algunas personas fuera.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Recorre tu plantel y anota qué barreras encontraría una persona en silla de ruedas, una persona que solo habla tsotsil o una estudiante embarazada. Propongan tres acciones concretas para eliminarlas.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En las asambleas de algunas comunidades, durante mucho tiempo solo hablaban los hombres adultos. Hoy muchas mujeres y jóvenes chiapanecas participan y ocupan cargos comunitarios: es un ejemplo de cómo la democracia se hace más incluyente desde abajo.
          </div>
        `,
        actividades: [
          { pregunta: "Las acciones afirmativas son medidas:", opciones: ["Temporales para corregir desigualdades históricas", "Permanentes para dar privilegios", "Para excluir a las mayorías", "Que prohíben votar"], correcta: "Temporales para corregir desigualdades históricas", explicacion: "Se retiran cuando el problema se resuelve de forma sostenible." },
          { pregunta: "El edadismo es la discriminación por:", opciones: ["La edad", "El color de ojos", "El equipo de futbol", "La estatura"], correcta: "La edad", explicacion: "Afecta tanto a personas mayores como a jóvenes." },
          { pregunta: "La igualdad sustantiva significa que:", opciones: ["La igualdad se cumple en la realidad, no solo en la ley", "Solo importa lo que dice la ley", "Todos deben ser idénticos", "Nadie tiene derechos"], correcta: "La igualdad se cumple en la realidad, no solo en la ley", explicacion: "Va más allá de la igualdad formal." },
          { pregunta: "La paridad de género en candidaturas es un ejemplo de:", opciones: ["Acción afirmativa", "Discriminación", "Edadismo", "Monarquía"], correcta: "Acción afirmativa", explicacion: "Busca corregir la histórica exclusión de las mujeres de los cargos públicos." },
          { pregunta: "Decir que las juventudes no deben opinar porque «no saben nada» es un ejemplo de:", opciones: ["Edadismo", "Justicia social", "Igualdad sustantiva", "Participación"], correcta: "Edadismo", explicacion: "Es un estereotipo por edad que excluye a las juventudes." }
        ]
      }
    ]
  },

  2: {
    titulo: "Ciencias Sociales II",
    subtitulo: "Organización, relaciones económicas y sociales",
    semestre: "Segundo Semestre",
    clase: "s2",
    icono: "⚖️",
    descripcion: "Necesidades y bienestar, formas de organización social, factores de producción, trabajo de cuidados, discriminación, interseccionalidad y relaciones de poder.",
    meta: "Comprenda la forma en que las personas participan en los procesos de organización social, producción y distribución, y analice el origen de las desigualdades económicas y sociales desde su entorno familiar y comunitario.",
    contexto: "Chiapas es uno de los estados más ricos en recursos naturales y, al mismo tiempo, el de mayor porcentaje de población en pobreza del país. Entender cómo se produce y se reparte la riqueza ayuda a explicar esa contradicción y a imaginar alternativas.",
    temas: [
      {
        id: "cs2-1",
        proposito: "Propósito formativo 1",
        titulo: "Necesidades, Satisfactores y Bienestar Social",
        icono: "🌽",
        imagen: "linear-gradient(135deg, #9f1239, #be123c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Las <strong>necesidades</strong> humanas son pocas y las mismas en todas las culturas; lo que cambia son los <strong>satisfactores</strong>, es decir, las formas de cubrirlas según el lugar, la época y la cultura.
          </div>

          <h4>Desarrollo a Escala Humana</h4>
          <p>Manfred Max-Neef, Antonio Elizalde y Martín Hopenhayn propusieron medir el desarrollo por la <strong>calidad de vida de las personas</strong>, no solo por el crecimiento económico. Distinguen nueve necesidades:</p>
          <table class="tabla-estudio">
            <tr><th>Necesidad</th><th>Ejemplo de satisfactor</th></tr>
            <tr><td>Subsistencia</td><td>Alimentación, vivienda, salud física</td></tr>
            <tr><td>Protección</td><td>Seguridad social, cuidados</td></tr>
            <tr><td>Afecto</td><td>Amistades, familia, expresar emociones</td></tr>
            <tr><td>Entendimiento</td><td>Escuela, lectura, conciencia crítica</td></tr>
            <tr><td>Participación</td><td>Derechos, cooperar, asambleas</td></tr>
            <tr><td>Ocio</td><td>Juegos, imaginación, espacios de encuentro</td></tr>
            <tr><td>Creación</td><td>Habilidades, talleres, inventiva</td></tr>
            <tr><td>Identidad</td><td>Costumbres, lengua, pertenencia</td></tr>
            <tr><td>Libertad</td><td>Autonomía, igualdad de derechos</td></tr>
          </table>
          <p>Cada satisfactor puede verse desde cuatro categorías: <strong>ser</strong> (atributos), <strong>tener</strong> (instituciones, normas), <strong>hacer</strong> (acciones) y <strong>estar</strong> (espacios).</p>

          <h4>Bienestar social desde los derechos</h4>
          <p>El <strong>bienestar social</strong> es el conjunto de condiciones que permiten a las personas y comunidades tener una buena calidad de vida. Desde el enfoque de derechos, satisfacer las necesidades básicas no es caridad: es una obligación del Estado y una tarea de toda la sociedad.</p>

          <h4>Dimensiones de la desigualdad</h4>
          <p>La desigualdad no es solo de ingresos: también es de <strong>acceso</strong> (salud, educación, agua), de <strong>tiempo</strong> (quién trabaja más horas sin paga), de <strong>voz</strong> (quién decide) y de <strong>trato</strong> (quién sufre discriminación).</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Construye tu propia matriz de necesidades: escribe las nueve necesidades y, junto a cada una, cómo la satisface tu familia. ¿Cuál está peor cubierta? ¿Por qué?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> La necesidad de subsistencia es universal, pero el satisfactor cambia: en una comunidad de Los Altos puede ser la milpa con maíz, frijol y calabaza; en Tuxtla, comprar en el supermercado. La necesidad es la misma; la forma de cubrirla depende de la cultura y del contexto.
          </div>
        `,
        actividades: [
          { pregunta: "Según Max-Neef, las necesidades humanas son:", opciones: ["Pocas, finitas y universales", "Infinitas y distintas en cada cultura", "Solo económicas", "Iguales a los satisfactores"], correcta: "Pocas, finitas y universales", explicacion: "Lo que cambia según la cultura son los satisfactores." },
          { pregunta: "La milpa en una comunidad es un ejemplo de:", opciones: ["Satisfactor de la necesidad de subsistencia", "Necesidad de ocio", "Una institución federal", "Una necesidad nueva"], correcta: "Satisfactor de la necesidad de subsistencia", explicacion: "Es una forma culturalmente situada de cubrir la alimentación." },
          { pregunta: "El enfoque de Desarrollo a Escala Humana mide el desarrollo por:", opciones: ["La calidad de vida de las personas", "Solo el crecimiento económico", "La cantidad de fábricas", "El número de autos"], correcta: "La calidad de vida de las personas", explicacion: "Pone a las personas en el centro, no solo a la economía." },
          { pregunta: "Desde el enfoque de derechos, satisfacer las necesidades básicas es:", opciones: ["Una obligación del Estado y de la sociedad", "Un acto de caridad opcional", "Responsabilidad solo de cada persona", "Algo imposible"], correcta: "Una obligación del Estado y de la sociedad", explicacion: "El bienestar social se vincula con el cumplimiento de derechos." },
          { pregunta: "¿Cuál es una dimensión de la desigualdad además del ingreso?", opciones: ["El tiempo dedicado a trabajo sin paga", "El color favorito", "El signo zodiacal", "La marca de ropa"], correcta: "El tiempo dedicado a trabajo sin paga", explicacion: "La desigualdad también se expresa en tiempo, acceso, voz y trato." }
        ]
      },
      {
        id: "cs2-2",
        proposito: "Propósito formativo 2",
        titulo: "Formas de Organización Social y Discriminación",
        icono: "🏘️",
        imagen: "linear-gradient(135deg, #be123c, #9f1239)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Las personas nos organizamos en familias, comunidades e instituciones para cubrir nuestras necesidades. Pero esas formas de organización también pueden excluir a algunos grupos.
          </div>

          <h4>Formas de organización social</h4>
          <table class="tabla-estudio">
            <tr><th>Forma</th><th>Cómo se organiza</th><th>Ejemplo</th></tr>
            <tr><td>Personal y familiar</td><td>Reparto de tareas, ingresos y cuidados en el hogar.</td><td>Quién trabaja fuera, quién cocina, quién cuida.</td></tr>
            <tr><td>Comunitaria</td><td>Acuerdos colectivos, trabajo común, bienes compartidos.</td><td>Ejidos, cooperativas, faenas, asambleas.</td></tr>
            <tr><td>Institucional</td><td>Reglas formales y jerarquías.</td><td>Escuela, empresa, gobierno, iglesia.</td></tr>
          </table>

          <h4>Discriminación y racismo</h4>
          <p>La <strong>discriminación</strong> es toda distinción, exclusión o restricción que impide ejercer derechos por el origen étnico, el sexo, la edad, una discapacidad, la condición social, la lengua, la religión, las preferencias sexuales u otra condición. El <strong>racismo</strong> es la discriminación basada en el origen étnico o el color de piel, y en México afecta especialmente a pueblos indígenas y afromexicanos.</p>
          <table class="tabla-estudio">
            <tr><th>Manifestación</th><th>Qué es</th><th>Ejemplo</th></tr>
            <tr><td>Subordinación</td><td>Un grupo queda por debajo de otro.</td><td>Pagar menos por el mismo trabajo.</td></tr>
            <tr><td>Exclusión</td><td>Se deja fuera a un grupo.</td><td>Negar la entrada a un lugar por la vestimenta.</td></tr>
            <tr><td>Dominación</td><td>Un grupo controla a otro.</td><td>Imponer decisiones sin consultar a una comunidad.</td></tr>
          </table>

          <h4>Disidencias, luchas y resistencias</h4>
          <p>Frente a la discriminación, muchos grupos se organizan para defender sus derechos: movimientos de mujeres, de pueblos indígenas, de campesinos, de personas con discapacidad o de la diversidad sexual. Estas <strong>resistencias</strong> han ampliado los derechos de todas las personas.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Busca en noticias o en tu comunidad un caso de discriminación. Identifica: ¿quién fue discriminado?, ¿por qué condición?, ¿fue subordinación, exclusión o dominación?, ¿qué podría hacerse?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Muchas jóvenes y muchos jóvenes indígenas que migran a las ciudades de Chiapas cuentan que les han negado un trabajo o se han burlado de su forma de hablar o de vestir. Reconocer el racismo cotidiano es el primer paso para combatirlo.
          </div>
        `,
        actividades: [
          { pregunta: "Un ejido o una cooperativa es un ejemplo de organización:", opciones: ["Comunitaria", "Militar", "Individual", "Internacional"], correcta: "Comunitaria", explicacion: "Se basa en acuerdos colectivos y bienes compartidos." },
          { pregunta: "Negar un empleo a alguien por su origen indígena es:", opciones: ["Discriminación por racismo", "Una norma moral", "Igualdad sustantiva", "Una acción afirmativa"], correcta: "Discriminación por racismo", explicacion: "Es una distinción basada en el origen étnico que impide ejercer un derecho." },
          { pregunta: "Pagar menos a un grupo por el mismo trabajo es una forma de:", opciones: ["Subordinación", "Resistencia", "Participación", "Autonomía"], correcta: "Subordinación", explicacion: "Coloca a un grupo por debajo de otro." },
          { pregunta: "Los movimientos que luchan contra la discriminación se llaman:", opciones: ["Disidencias y resistencias", "Normas jurídicas", "Satisfactores", "Factores de producción"], correcta: "Disidencias y resistencias", explicacion: "Han ampliado los derechos de todas las personas." },
          { pregunta: "Imponer un proyecto sin consultar a la comunidad que vive ahí es una forma de:", opciones: ["Dominación", "Inclusión", "Democracia participativa", "Solidaridad"], correcta: "Dominación", explicacion: "Un grupo controla decisiones que afectan a otro sin su participación." }
        ]
      },
      {
        id: "cs2-3",
        proposito: "Propósito formativo 3",
        titulo: "Factores de Producción y Trabajo de Cuidados",
        icono: "🏭",
        imagen: "linear-gradient(135deg, #881337, #9f1239)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Para producir cualquier bien se combinan varios <strong>factores de producción</strong>. Quién es dueño de cada uno explica, en buena parte, por qué la riqueza se reparte de forma desigual.
          </div>

          <h4>Factores de producción</h4>
          <table class="tabla-estudio">
            <tr><th>Factor</th><th>Qué es</th><th>Ejemplo en una cooperativa de café</th></tr>
            <tr><td>Tierra</td><td>Recursos naturales.</td><td>La parcela, el agua, el clima.</td></tr>
            <tr><td>Trabajo</td><td>El esfuerzo humano.</td><td>Cortar, despulpar y secar el café.</td></tr>
            <tr><td>Capital</td><td>Herramientas, máquinas y dinero.</td><td>La despulpadora, los costales, el préstamo.</td></tr>
            <tr><td>Organización</td><td>Cómo se coordina todo.</td><td>La asamblea de socios que decide a quién vender.</td></tr>
            <tr><td>Tiempo</td><td>Las horas dedicadas, pagadas o no.</td><td>El tiempo de las familias que cuidan a quienes trabajan.</td></tr>
          </table>

          <h4>Modos de producción y modelos de desarrollo</h4>
          <p>Un <strong>modo de producción</strong> es la forma en que una sociedad organiza quién produce, con qué medios y quién se queda con lo producido: economía comunitaria y de autoconsumo, economía de mercado capitalista, economía social y solidaria (cooperativas). Cada <strong>modelo de desarrollo</strong> tiene ganadores y perdedores.</p>

          <h4>El trabajo de cuidados</h4>
          <p>Cocinar, limpiar, cuidar a niñas, niños, personas enfermas y mayores es <strong>trabajo</strong>, aunque no se pague. Sin él, nadie podría ir a la escuela ni al empleo. El INEGI estima que el trabajo doméstico y de cuidados no remunerado equivale a alrededor de una cuarta parte del PIB de México, y que lo realizan sobre todo las mujeres. Por eso se diseñan <strong>sistemas de cuidados</strong> como política pública.</p>

          <h4>Intercambios desiguales: urbano y rural</h4>
          <p>El productor de café vende su grano barato y el café se revende caro en otras ciudades o países. Las regiones rurales suelen aportar materias primas y mano de obra, mientras las ganancias se concentran en otros lugares.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Durante un día, registra cuántas horas dedica cada integrante de tu familia a trabajo pagado y a trabajo de cuidados sin paga. Hagan una gráfica en el grupo y discutan los resultados.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Chiapas es de los principales productores de café de México, pero muchas familias cafetaleras viven en pobreza. Las cooperativas que exportan café orgánico y de comercio justo buscan que una mayor parte de la ganancia se quede en las comunidades.
          </div>
        `,
        actividades: [
          { pregunta: "La parcela y el agua son ejemplos del factor de producción:", opciones: ["Tierra", "Capital", "Trabajo", "Organización"], correcta: "Tierra", explicacion: "Incluye los recursos naturales." },
          { pregunta: "Una despulpadora de café es un ejemplo de:", opciones: ["Capital", "Tierra", "Tiempo", "Satisfactor de afecto"], correcta: "Capital", explicacion: "Son las herramientas y máquinas usadas para producir." },
          { pregunta: "El trabajo de cuidados no remunerado en México lo realizan principalmente:", opciones: ["Las mujeres", "Las empresas", "Los gobiernos", "Las máquinas"], correcta: "Las mujeres", explicacion: "Por eso se considera una dimensión clave de la desigualdad de género." },
          { pregunta: "¿Por qué se incluye el tiempo como factor de producción?", opciones: ["Para visibilizar el trabajo de cuidados y del hogar", "Porque los relojes son caros", "Porque no importa", "Para medir la velocidad de las máquinas"], correcta: "Para visibilizar el trabajo de cuidados y del hogar", explicacion: "Sin ese tiempo no remunerado la economía no funcionaría." },
          { pregunta: "Que el productor venda barato y el producto se revenda caro en otro lugar es un ejemplo de:", opciones: ["Intercambio desigual", "Justicia social", "Igualdad sustantiva", "Acción afirmativa"], correcta: "Intercambio desigual", explicacion: "Las ganancias se concentran lejos de quien produce." }
        ]
      },
      {
        id: "cs2-4",
        proposito: "Propósito formativo 4",
        titulo: "Relaciones de Poder e Interseccionalidad",
        icono: "🔀",
        imagen: "linear-gradient(135deg, #6b21a8, #9f1239)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> El <strong>poder</strong> está en todas las relaciones sociales: en la familia, la escuela, el trabajo y el gobierno. Analizarlo ayuda a entender por qué algunas personas deciden más que otras.
          </div>

          <h4>Instituciones y roles sociales</h4>
          <p>Las instituciones asignan <strong>roles</strong>: lo que se espera de una madre, un padre, una estudiante, un maestro, una autoridad. Muchos de esos roles se aprenden desde la infancia y parecen «naturales», pero son construcciones sociales que pueden cambiar.</p>

          <h4>Hegemonía, consenso y negociación</h4>
          <p>El pensador italiano Antonio Gramsci llamó <strong>hegemonía</strong> a la capacidad de un grupo para dirigir a la sociedad no solo por la fuerza, sino logrando que sus ideas parezcan «sentido común». El <strong>consenso</strong> es el acuerdo de la mayoría, y la <strong>negociación</strong> es el proceso para alcanzar acuerdos entre intereses distintos.</p>

          <h4>Interseccionalidad</h4>
          <figure class="diagrama-quimica">
            <img src="images/ciencias-sociales/interseccionalidad.svg" alt="Círculos de género, clase y origen étnico que se cruzan" loading="lazy">
            <figcaption>Las condiciones no se suman: se cruzan y producen experiencias distintas.</figcaption>
          </figure>
          <p>La jurista Kimberlé Crenshaw propuso este concepto en 1989. Una mujer indígena y pobre no vive tres discriminaciones separadas: vive una experiencia particular en la que el <strong>género</strong>, la <strong>clase social</strong> y el <strong>origen étnico</strong> se cruzan. También cuentan la edad, la orientación sexual o una discapacidad.</p>

          <h4>Desafíos demográficos y ambientales</h4>
          <ul>
            <li><strong>Procesos demográficos:</strong> migración, envejecimiento de la población, embarazo adolescente; cada uno tiene efectos económicos, sociales y políticos.</li>
            <li><strong>Sociedad y naturaleza:</strong> la deforestación, la contaminación de ríos o el despojo de tierras afectan más a quienes dependen directamente de la naturaleza.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Escribe, de forma anónima, una experiencia (tuya, de tu familia o de alguien que conozcas) de desigualdad o discriminación. Identifica qué condiciones se cruzaron: ¿género?, ¿edad?, ¿origen?, ¿dinero?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> La deforestación en la Selva Lacandona y la contaminación de ríos afectan primero a las comunidades que viven de la tierra. Y dentro de ellas, muchas veces son las mujeres quienes caminan más lejos por agua y leña: un ejemplo claro de interseccionalidad entre género, clase y territorio.
          </div>
        `,
        actividades: [
          { pregunta: "¿Quién propuso el concepto de interseccionalidad?", opciones: ["Kimberlé Crenshaw", "Antonio Gramsci", "Thomas Hobbes", "Max-Neef"], correcta: "Kimberlé Crenshaw", explicacion: "Lo propuso en 1989 para analizar la discriminación hacia mujeres afroestadounidenses." },
          { pregunta: "La interseccionalidad sostiene que las condiciones de desigualdad:", opciones: ["Se cruzan y producen experiencias distintas", "Se suman como números", "No existen", "Solo dependen del dinero"], correcta: "Se cruzan y producen experiencias distintas", explicacion: "No es una suma, sino una combinación que genera experiencias particulares." },
          { pregunta: "Para Gramsci, la hegemonía es:", opciones: ["La capacidad de dirigir haciendo que las ideas propias parezcan sentido común", "Solo el uso de la fuerza militar", "Una forma de votar", "Un factor de producción"], correcta: "La capacidad de dirigir haciendo que las ideas propias parezcan sentido común", explicacion: "Combina el consenso con la dirección de la sociedad." },
          { pregunta: "Los roles sociales que parecen «naturales» son en realidad:", opciones: ["Construcciones sociales que pueden cambiar", "Leyes de la naturaleza", "Imposibles de cambiar", "Decisiones individuales sin influencia social"], correcta: "Construcciones sociales que pueden cambiar", explicacion: "Se aprenden desde la infancia en la familia, la escuela y los medios." },
          { pregunta: "El envejecimiento de la población es un ejemplo de:", opciones: ["Proceso demográfico", "Factor de producción", "Norma moral", "Acción afirmativa"], correcta: "Proceso demográfico", explicacion: "Los cambios en la población tienen efectos económicos, sociales y políticos." }
        ]
      }
    ]
  },

  4: {
    titulo: "Ciencias Sociales III",
    subtitulo: "Las dinámicas de la realidad actual: la condición estudiantil al centro",
    semestre: "Cuarto Semestre",
    clase: "s4",
    icono: "🌎",
    descripcion: "Desigualdad y movilidad social, problemáticas actuales, actores nacionales e internacionales, migraciones y las juventudes como agentes de transformación.",
    meta: "Analice su papel en contextos de crisis y conflictividad social, para reconocerse con capacidad de transformación.",
    contexto: "Chiapas está en el centro de muchas dinámicas actuales: es frontera sur, ruta de migración, territorio de pueblos originarios y lugar donde miles de jóvenes deciden si estudiar, trabajar o migrar. En este curso tú y tu realidad están al centro del análisis.",
    temas: [
      {
        id: "cs4-1",
        proposito: "Propósito formativo 1",
        titulo: "Desigualdad de Oportunidades y Movilidad Social",
        icono: "🪜",
        imagen: "linear-gradient(135deg, #78350f, #92400e)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La <strong>movilidad social</strong> es el cambio en la condición socioeconómica de las personas a lo largo de su vida o entre generaciones. A mayor igualdad de oportunidades, mayor movilidad social.
          </div>

          <h4>Oportunidades y resultados</h4>
          <table class="tabla-estudio">
            <tr><th>Concepto</th><th>Qué significa</th><th>Ejemplo</th></tr>
            <tr><td>Desigualdad de oportunidades</td><td>Las personas no parten del mismo punto por circunstancias que no eligieron.</td><td>Nacer en una comunidad sin bachillerato cercano.</td></tr>
            <tr><td>Desigualdad de resultados</td><td>Diferencias en ingresos, salud o educación al final del camino.</td><td>Dos personas con el mismo esfuerzo y salarios muy distintos.</td></tr>
          </table>
          <p>Según los estudios del Centro de Estudios Espinosa Yglesias (CEEY), en México el origen familiar pesa mucho: quienes nacen en los hogares con menos recursos tienen pocas probabilidades de llegar a los de más recursos. La educación, la salud y el acceso a empleos dignos pueden cambiar eso.</p>

          <h4>Calidad de vida y bienestar</h4>
          <ul>
            <li><strong>Calidad de vida:</strong> condiciones materiales (vivienda, salud, ingresos, servicios).</li>
            <li><strong>Bienestar social:</strong> lo que la sociedad garantiza a todas las personas.</li>
            <li><strong>Bienestar subjetivo:</strong> cómo valora cada persona su propia vida (satisfacción, felicidad, sentido).</li>
          </ul>

          <h4>Políticas públicas: contradicciones y omisiones</h4>
          <p>Una política puede tener buenas intenciones y aun así dejar fuera a quienes más la necesitan: por ejemplo, un trámite solo en línea en comunidades sin internet, o una beca que exige documentos difíciles de conseguir. Analizar críticamente las políticas es parte de la ciudadanía.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Entra al simulador de movilidad social del CEEY (simulador.ceey.org.mx). Compara tus resultados con los de tus compañeros: ¿qué factores pesaron más?, ¿cuáles dependen de ti y cuáles no?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Para muchas juventudes de Chiapas, ser la primera persona de la familia en terminar el bachillerato ya es un gran paso de movilidad social. Los planteles EMSAD existen precisamente para llevar la educación media superior a comunidades donde antes no había.
          </div>
        `,
        actividades: [
          { pregunta: "La movilidad social es:", opciones: ["El cambio en la condición socioeconómica de las personas", "El transporte público de una ciudad", "Cambiarse de casa", "La migración de animales"], correcta: "El cambio en la condición socioeconómica de las personas", explicacion: "Puede ser a lo largo de la vida o entre generaciones." },
          { pregunta: "Nacer en una comunidad sin bachillerato cercano es un ejemplo de:", opciones: ["Desigualdad de oportunidades", "Bienestar subjetivo", "Igualdad sustantiva", "Movilidad ascendente"], correcta: "Desigualdad de oportunidades", explicacion: "Son circunstancias que la persona no eligió." },
          { pregunta: "Cómo valora cada persona su propia vida se llama:", opciones: ["Bienestar subjetivo", "Producto interno bruto", "Calidad del aire", "Factor de producción"], correcta: "Bienestar subjetivo", explicacion: "Incluye la satisfacción y el sentido de la vida." },
          { pregunta: "A mayor igualdad de oportunidades:", opciones: ["Mayor movilidad social", "Menor movilidad social", "No hay relación", "Desaparecen los derechos"], correcta: "Mayor movilidad social", explicacion: "Las personas pueden mejorar su situación con menos barreras." },
          { pregunta: "Un trámite solo en línea en comunidades sin internet es un ejemplo de:", opciones: ["Una omisión de la política pública", "Igualdad de oportunidades", "Bienestar subjetivo", "Democracia deliberativa"], correcta: "Una omisión de la política pública", explicacion: "Deja fuera a quienes más necesitan el apoyo." }
        ]
      },
      {
        id: "cs4-2",
        proposito: "Propósito formativo 1",
        titulo: "Problemáticas Sociales y Alternativas",
        icono: "🧭",
        imagen: "linear-gradient(135deg, #92400e, #a16207)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Los problemas sociales son <strong>multidimensionales</strong>: tienen causas económicas, políticas, ambientales y culturales al mismo tiempo. Por eso sus soluciones también requieren la participación de muchos actores.
          </div>

          <h4>Analizar un problema en varias dimensiones</h4>
          <table class="tabla-estudio">
            <tr><th>Dimensión</th><th>Pregunta guía</th></tr>
            <tr><td>Económica</td><td>¿Quién gana y quién pierde dinero con esta situación?</td></tr>
            <tr><td>Política</td><td>¿Qué autoridades deberían actuar? ¿Lo hacen?</td></tr>
            <tr><td>Ambiental</td><td>¿Qué daño hay a la naturaleza? ¿Es reversible?</td></tr>
            <tr><td>Cultural</td><td>¿Cómo afecta a la identidad y la convivencia?</td></tr>
            <tr><td>Juvenil</td><td>¿Cómo vive esto mi generación?</td></tr>
          </table>

          <h4>Responsabilidades de los actores</h4>
          <p>Frente a las juventudes, cada actor tiene responsabilidades: el <strong>Estado</strong> (garantizar derechos), la <strong>familia</strong> (cuidado y apoyo), la <strong>escuela</strong> (formación y escucha), las <strong>empresas</strong> (empleo digno), la <strong>comunidad</strong> (espacios de participación) y las propias <strong>juventudes</strong> (organización y propuestas).</p>

          <h4>Del diagnóstico a la propuesta</h4>
          <ol>
            <li>Elegir una problemática cercana.</li>
            <li>Investigar causas y consecuencias en varias dimensiones.</li>
            <li>Identificar a los actores y sus responsabilidades.</li>
            <li>Proponer alternativas realistas.</li>
            <li>Presentarlas a quien puede ponerlas en marcha.</li>
          </ol>

          <h4>🛠️ Manos a la obra</h4>
          <p>En equipo, elijan una problemática de su comunidad (basura, falta de agua, violencia, deserción escolar) y llenen la tabla de dimensiones. Cierren con tres propuestas: una que puedan hacer ustedes, otra para la escuela y otra para el ayuntamiento.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> La basura en los ríos de muchas cabeceras municipales es económica (falta presupuesto para recolección), política (responsabilidad municipal), ambiental (contaminación) y cultural (hábitos de consumo). Un proyecto escolar de separación de residuos puede atacar al menos una de esas dimensiones.
          </div>
        `,
        actividades: [
          { pregunta: "Que un problema social sea multidimensional significa que:", opciones: ["Tiene causas económicas, políticas, ambientales y culturales a la vez", "Solo tiene una causa", "Es imposible de resolver", "Solo afecta a una persona"], correcta: "Tiene causas económicas, políticas, ambientales y culturales a la vez", explicacion: "Por eso requiere soluciones desde varios frentes." },
          { pregunta: "¿Cuál es una responsabilidad del Estado hacia las juventudes?", opciones: ["Garantizar sus derechos", "Prohibirles opinar", "Decidir su futuro por ellas", "Ninguna"], correcta: "Garantizar sus derechos", explicacion: "Educación, salud, trabajo digno y participación." },
          { pregunta: "El primer paso para construir una alternativa a un problema es:", opciones: ["Elegir e investigar la problemática", "Publicar en redes sin investigar", "Culpar a alguien", "Esperar a que se resuelva solo"], correcta: "Elegir e investigar la problemática", explicacion: "Sin diagnóstico, las propuestas no atacan las causas." },
          { pregunta: "La recolección de basura en el municipio corresponde principalmente a:", opciones: ["El gobierno municipal", "La ONU", "Las embajadas", "El Senado"], correcta: "El gobierno municipal", explicacion: "El servicio de limpia es municipal según el artículo 115." },
          { pregunta: "Las juventudes, frente a los problemas sociales, pueden:", opciones: ["Organizarse y hacer propuestas", "Solo esperar a ser adultas", "No participar nunca", "Únicamente quejarse"], correcta: "Organizarse y hacer propuestas", explicacion: "Son agentes de transformación social." }
        ]
      },
      {
        id: "cs4-3",
        proposito: "Propósito formativo 2",
        titulo: "Conflictos Contemporáneos y Actores Internacionales",
        icono: "🕊️",
        imagen: "linear-gradient(135deg, #1e3a8a, #78350f)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Lo que pasa en el mundo afecta tu vida: el precio de lo que compras, la migración, el empleo y la seguridad. Analizar a los <strong>actores sociales</strong> ayuda a entender quién decide y quién resulta afectado.
          </div>

          <h4>Tipos de actores sociales</h4>
          <table class="tabla-estudio">
            <tr><th>Actor</th><th>Ejemplos</th></tr>
            <tr><td>Estados y gobiernos</td><td>México, Estados Unidos, Guatemala</td></tr>
            <tr><td>Organismos internacionales</td><td>ONU, OEA, Organización Mundial de la Salud, UNICEF</td></tr>
            <tr><td>Empresas transnacionales</td><td>Compañías tecnológicas, mineras, agroindustriales</td></tr>
            <tr><td>Sociedad civil</td><td>Organizaciones de derechos humanos, colectivos, movimientos sociales</td></tr>
            <tr><td>Actores ilegales</td><td>Grupos del crimen organizado</td></tr>
          </table>

          <h4>Organismos internacionales</h4>
          <p>La <strong>Organización de las Naciones Unidas (ONU)</strong>, fundada en 1945, reúne a 193 Estados para mantener la paz, proteger los derechos humanos y promover el desarrollo. Sus resoluciones dependen de que los Estados las cumplan, y su Consejo de Seguridad está dominado por cinco potencias con derecho a veto: una de sus principales críticas.</p>

          <h4>México en el mundo</h4>
          <p>El artículo 89 de la Constitución fija los principios de la política exterior mexicana:</p>
          <ul>
            <li>Autodeterminación de los pueblos y no intervención.</li>
            <li>Solución pacífica de controversias y rechazo al uso de la fuerza.</li>
            <li>Igualdad jurídica de los Estados y cooperación internacional para el desarrollo.</li>
            <li>Respeto, protección y promoción de los derechos humanos, y lucha por la paz.</li>
          </ul>

          <h4>Guerras y conflictos contemporáneos</h4>
          <p>Los conflictos actuales no siempre son entre países: también hay guerras civiles, conflictos por territorio y recursos, y violencia de grupos armados. Sus principales víctimas son la población civil, especialmente niñas, niños, mujeres y personas desplazadas.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Elige una noticia internacional reciente. Identifica a los actores involucrados, qué intereses tiene cada uno y cómo podría afectar a México o a Chiapas.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Chiapas comparte frontera con Guatemala. Lo que sucede en Centroamérica (crisis económicas, violencia, desastres) se refleja en Tapachula, Ciudad Hidalgo o Frontera Comalapa. Las decisiones de Estados Unidos sobre migración también cambian la vida en la frontera sur.
          </div>
        `,
        actividades: [
          { pregunta: "¿Cuántos Estados integran la ONU?", opciones: ["193", "50", "32", "500"], correcta: "193", explicacion: "Casi todos los países del mundo son miembros." },
          { pregunta: "Un principio de la política exterior mexicana es:", opciones: ["La no intervención", "La conquista de territorios", "La guerra preventiva", "La venta de armas"], correcta: "La no intervención", explicacion: "Está en el artículo 89 de la Constitución, junto con la autodeterminación de los pueblos." },
          { pregunta: "Una crítica frecuente a la ONU es que:", opciones: ["Cinco potencias tienen derecho a veto en el Consejo de Seguridad", "No tiene ningún país miembro", "Es una empresa privada", "Solo trata temas deportivos"], correcta: "Cinco potencias tienen derecho a veto en el Consejo de Seguridad", explicacion: "Eso limita que se tomen decisiones contra los intereses de esas potencias." },
          { pregunta: "Una organización de derechos humanos es un actor de tipo:", opciones: ["Sociedad civil", "Estado", "Empresa transnacional", "Organismo militar"], correcta: "Sociedad civil", explicacion: "Son organizaciones ciudadanas independientes del gobierno." },
          { pregunta: "En los conflictos armados actuales, las principales víctimas suelen ser:", opciones: ["La población civil", "Solo los gobernantes", "Únicamente los soldados profesionales", "Nadie"], correcta: "La población civil", explicacion: "Especialmente niñas, niños, mujeres y personas desplazadas." }
        ]
      },
      {
        id: "cs4-4",
        proposito: "Propósito formativo 2",
        titulo: "Migraciones, Globalización y Xenofobia",
        icono: "🧳",
        imagen: "linear-gradient(135deg, #0e7490, #1e3a8a)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Migrar es un derecho humano y una de las experiencias más antiguas de la humanidad. Las causas, los riesgos y la forma en que se trata a las personas migrantes son temas centrales de nuestra realidad.
          </div>

          <h4>Tipos de migración</h4>
          <table class="tabla-estudio">
            <tr><th>Tipo</th><th>Qué es</th><th>Ejemplo</th></tr>
            <tr><td>Interna</td><td>Dentro del mismo país.</td><td>Del campo a Tuxtla o a Cancún.</td></tr>
            <tr><td>Internacional</td><td>Hacia otro país.</td><td>De Chiapas a Estados Unidos.</td></tr>
            <tr><td>De tránsito</td><td>Cruzar un país para llegar a otro.</td><td>Personas centroamericanas que cruzan México.</td></tr>
            <tr><td>Forzada</td><td>Por violencia, conflictos o desastres.</td><td>Familias desplazadas de sus comunidades.</td></tr>
          </table>

          <h4>Causas</h4>
          <ul>
            <li><strong>De expulsión:</strong> pobreza, falta de empleo, violencia, desastres, cambio climático.</li>
            <li><strong>De atracción:</strong> trabajo, mejores salarios, reunificación familiar, estudios.</li>
          </ul>

          <h4>Globalización y crimen organizado</h4>
          <p>La <strong>globalización</strong> conecta economías, culturas y personas, pero también facilita redes ilegales. El narcotráfico es un negocio global: la demanda de drogas y el tráfico de armas cruzan fronteras, y uno de sus daños más graves en México es el <strong>reclutamiento de jóvenes</strong>. Conocer estos riesgos y tener opciones de estudio y trabajo digno es una forma de protección.</p>

          <h4>Discriminación, xenofobia y exclusión</h4>
          <p>La <strong>xenofobia</strong> es el rechazo u odio hacia las personas extranjeras. Las personas migrantes sufren con frecuencia discriminación, extorsión y abusos. En México, la Constitución protege los derechos humanos de todas las personas en su territorio, sin importar su situación migratoria.</p>

          <h4>Movilizaciones y justicia social</h4>
          <p>Albergues, casas del migrante, colectivos de madres que buscan a sus hijos y organizaciones de derechos humanos son ejemplos de movilizaciones sociales que defienden la dignidad de las personas migrantes.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Entrevista a alguien de tu comunidad que haya migrado o tenga familia migrante (con su permiso). Pregunta: ¿por qué se fue?, ¿qué fue lo más difícil?, ¿qué cambió en la familia y en la comunidad? Hagan un mural o un audio con los testimonios.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Chiapas vive la migración en todas sus formas: es punto de entrada de personas migrantes por Tapachula, origen de jóvenes que se van al norte del país o a Estados Unidos, y destino de trabajadores agrícolas guatemaltecos en las fincas cafetaleras del Soconusco.
          </div>
        `,
        actividades: [
          { pregunta: "Las personas centroamericanas que cruzan México para llegar a Estados Unidos realizan una migración:", opciones: ["De tránsito", "Interna", "Turística", "Escolar"], correcta: "De tránsito", explicacion: "Atraviesan un país para llegar a otro." },
          { pregunta: "La xenofobia es:", opciones: ["El rechazo u odio hacia las personas extranjeras", "El amor por los viajes", "Un tipo de migración", "Una política exterior"], correcta: "El rechazo u odio hacia las personas extranjeras", explicacion: "Es una forma de discriminación." },
          { pregunta: "La violencia y la falta de empleo son causas de migración:", opciones: ["De expulsión", "De atracción", "Turística", "Voluntaria por gusto"], correcta: "De expulsión", explicacion: "Empujan a las personas a salir de su lugar de origen." },
          { pregunta: "En México, los derechos humanos de las personas migrantes:", opciones: ["Están protegidos sin importar su situación migratoria", "No existen", "Solo aplican con pasaporte", "Dependen de su dinero"], correcta: "Están protegidos sin importar su situación migratoria", explicacion: "La Constitución protege a todas las personas en el territorio nacional." },
          { pregunta: "Uno de los daños más graves del crimen organizado para las juventudes es:", opciones: ["El reclutamiento de jóvenes", "El aumento de becas", "La mejora de las escuelas", "El acceso a la salud"], correcta: "El reclutamiento de jóvenes", explicacion: "Por eso son clave las opciones de estudio y trabajo digno." }
        ]
      },
      {
        id: "cs4-5",
        proposito: "Propósito formativo 3",
        titulo: "Juventudes: Identidades, Cuerpo y Redes",
        icono: "🧑‍🤝‍🧑",
        imagen: "linear-gradient(135deg, #7e22ce, #c2410c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> No existe una sola «juventud», sino muchas <strong>juventudes</strong>: no es lo mismo ser joven en el campo que en la ciudad, ser hombre o mujer, hablar una lengua originaria o tener o no internet.
          </div>

          <h4>¿Qué es ser joven?</h4>
          <p>Más que una edad (en México el IMJUVE considera jóvenes a quienes tienen de 12 a 29 años), la juventud es una <strong>construcción social</strong>: cada sociedad decide qué se espera de las personas jóvenes, qué pueden decidir y qué responsabilidades tienen.</p>

          <h4>Cultura e identidades</h4>
          <p>Las juventudes crean sus propias formas de expresión: música, vestimenta, lenguaje, arte urbano, deportes. Muchas juventudes indígenas mezclan su identidad comunitaria con expresiones nuevas, como el rap o el rock en lenguas originarias.</p>

          <h4>Diversidades sexogenéricas, cuerpo y afectividades</h4>
          <ul>
            <li>Las personas tienen distintas <strong>identidades de género</strong> y <strong>orientaciones sexuales</strong>; todas merecen respeto y los mismos derechos.</li>
            <li>El <strong>cuerpo</strong> también es un espacio de derechos: decidir sobre él, recibir información de salud sexual y vivir libre de violencia.</li>
            <li>Las <strong>afectividades</strong> sanas se basan en el respeto, el consentimiento y la comunicación, nunca en el control.</li>
          </ul>

          <h4>Redes sociales y brecha digital</h4>
          <p>Las redes sociales son un espacio para expresarse, organizarse y aprender, pero también de acoso, desinformación y presión por la imagen. Y no todas las juventudes tienen el mismo acceso: la <strong>brecha digital</strong> separa a quien tiene internet en casa de quien depende de datos limitados o de un ciber.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Hagan una lluvia de ideas con la pregunta «¿qué es la juventud?». Después, por equipos, elaboren un collage con recortes, dibujos o materiales reciclados que muestre cómo viven las juventudes de su comunidad.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En Chiapas hay bandas de rock y grupos de rap que cantan en tsotsil y tseltal. Muestran que se puede ser joven, conectado con el mundo y orgulloso de la propia lengua al mismo tiempo: identidades que se mezclan en lugar de excluirse.
          </div>
        `,
        actividades: [
          { pregunta: "Hablar de «juventudes» en plural significa que:", opciones: ["Hay muchas formas de ser joven según el contexto", "Todos los jóvenes son iguales", "Solo existe una juventud", "La juventud no existe"], correcta: "Hay muchas formas de ser joven según el contexto", explicacion: "Influyen el lugar, el género, la lengua, el dinero y más." },
          { pregunta: "Según el IMJUVE, en México se considera joven a quien tiene entre:", opciones: ["12 y 29 años", "5 y 10 años", "30 y 50 años", "18 y 19 años"], correcta: "12 y 29 años", explicacion: "Aunque la juventud es sobre todo una construcción social." },
          { pregunta: "Una relación afectiva sana se basa en:", opciones: ["El respeto, el consentimiento y la comunicación", "El control del celular de la pareja", "Los celos", "Prohibir amistades"], correcta: "El respeto, el consentimiento y la comunicación", explicacion: "El control y los celos son señales de violencia." },
          { pregunta: "La brecha digital entre juventudes se refiere a:", opciones: ["Las diferencias en el acceso y uso de internet", "La diferencia de edad entre hermanos", "Una aplicación nueva", "Un tipo de música"], correcta: "Las diferencias en el acceso y uso de internet", explicacion: "No todas las juventudes tienen las mismas condiciones de conexión." },
          { pregunta: "Las diversidades sexogenéricas merecen:", opciones: ["Respeto y los mismos derechos", "Ser ocultadas", "Burlas", "Menos derechos"], correcta: "Respeto y los mismos derechos", explicacion: "La no discriminación por orientación sexual o identidad de género es un derecho humano." }
        ]
      },
      {
        id: "cs4-6",
        proposito: "Propósito formativo 3",
        titulo: "Derechos y Participación de las Juventudes",
        icono: "📣",
        imagen: "linear-gradient(135deg, #c2410c, #be123c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Las juventudes no son «el futuro»: son el <strong>presente</strong>. Tienen derechos que exigir y capacidad para transformar su realidad.
          </div>

          <h4>Derechos clave de las juventudes</h4>
          <table class="tabla-estudio">
            <tr><th>Derecho</th><th>Qué implica</th><th>Desafío actual</th></tr>
            <tr><td>Educación</td><td>La media superior es obligatoria desde 2012.</td><td>Abandono escolar por falta de recursos o por tener que trabajar.</td></tr>
            <tr><td>Salud</td><td>Atención médica, salud sexual y salud mental.</td><td>Embarazo adolescente, ansiedad, adicciones.</td></tr>
            <tr><td>Trabajo digno</td><td>Salario justo, seguridad social, sin explotación.</td><td>Empleos informales y mal pagados.</td></tr>
            <tr><td>Participación</td><td>Opinar, organizarse y decidir en lo que les afecta.</td><td>Edadismo: no tomar en serio sus propuestas.</td></tr>
          </table>

          <h4>Políticas públicas para juventudes</h4>
          <ul>
            <li><strong>Instituto Mexicano de la Juventud (IMJUVE)</strong> e institutos estatales de la juventud.</li>
            <li><strong>Beca Universal Benito Juárez</strong> para estudiantes de educación media superior pública.</li>
            <li><strong>Jóvenes Construyendo el Futuro</strong>: capacitación en el trabajo para jóvenes de 18 a 29 años que no estudian ni trabajan.</li>
          </ul>
          <p>Analizarlas críticamente implica preguntar: ¿llegan a todas las juventudes?, ¿resuelven las causas o solo los síntomas?</p>

          <h4>Formas de participación juvenil</h4>
          <ul>
            <li><strong>Escolar:</strong> sociedad de alumnos, consejo escolar, proyectos comunitarios.</li>
            <li><strong>Comunitaria:</strong> asambleas, grupos culturales y deportivos, brigadas.</li>
            <li><strong>Política:</strong> votar a partir de los 18, consultas, cabildos abiertos.</li>
            <li><strong>Digital:</strong> campañas en redes, peticiones, difusión de información verificada.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Organicen un «parlamento juvenil» en el grupo: cada equipo presenta un problema que afecte a las juventudes de su comunidad y una propuesta. Voten las tres mejores y escriban una carta al ayuntamiento o a la dirección del plantel.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En muchas comunidades de Chiapas, jóvenes organizan brigadas para reforestar, limpiar ríos o enseñar a leer a personas mayores. Son ejemplos de cómo las juventudes ejercen su ciudadanía sin esperar a cumplir 18 años.
          </div>
        `,
        actividades: [
          { pregunta: "¿Desde qué año es obligatoria la educación media superior en México?", opciones: ["2012", "1917", "1990", "2024"], correcta: "2012", explicacion: "Una reforma constitucional la hizo obligatoria." },
          { pregunta: "El programa Jóvenes Construyendo el Futuro está dirigido a:", opciones: ["Jóvenes de 18 a 29 años que no estudian ni trabajan", "Niñas y niños de primaria", "Personas jubiladas", "Empresas extranjeras"], correcta: "Jóvenes de 18 a 29 años que no estudian ni trabajan", explicacion: "Ofrece capacitación en centros de trabajo." },
          { pregunta: "La sociedad de alumnos es una forma de participación:", opciones: ["Escolar", "Militar", "Internacional", "Religiosa"], correcta: "Escolar", explicacion: "Permite a las y los estudiantes organizarse y proponer." },
          { pregunta: "Un trabajo digno incluye:", opciones: ["Salario justo y seguridad social", "Jornadas sin descanso", "Pago solo en especie sin acuerdo", "Ningún derecho"], correcta: "Salario justo y seguridad social", explicacion: "Además de condiciones seguras y sin explotación." },
          { pregunta: "Decir que las juventudes son «el presente» significa que:", opciones: ["Ya tienen derechos y capacidad de transformar su realidad", "Deben esperar a ser adultas para participar", "No pueden opinar", "Solo importan en el futuro"], correcta: "Ya tienen derechos y capacidad de transformar su realidad", explicacion: "Son agentes de transformación social ahora." }
        ]
      }
    ]
  }

};
