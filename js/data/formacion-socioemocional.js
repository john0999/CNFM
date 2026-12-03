/* ==========================================================
   DATA - Currículum Ampliado: Formación Socioemocional
   Programa MCCEMS. No se divide por semestres: cada curso es
   uno de los 5 ámbitos, con un tema por propósito formativo.
========================================================== */

const FORMACION_SOCIOEMOCIONAL = {
  1: {
    titulo: "Práctica y Colaboración Ciudadana",
    subtitulo: "Formación Socioemocional",
    semestre: "Ámbito 1",
    clase: "s1",
    icono: "🤲",
    descripcion: "Conoce tus derechos, entiende las violencias de tu entorno, cuida el ambiente y aprende a dialogar para resolver problemas en equipo.",
    meta: "Valore la importancia de la construcción de ciudadanía a partir del análisis de las condiciones de vida de su comunidad, para involucrarse como agente de transformación social en la atención de necesidades y problemas desde un enfoque de derechos humanos y perspectiva de juventudes.",
    contexto: "En muchas comunidades de Chiapas los problemas se platican en asamblea y se resuelven con tequio o trabajo colectivo. Esa experiencia es ciudadanía: no hay que esperar a cumplir 18 años para participar.",
    temas: [
      {
        id: "fs1-1",
        proposito: "Propósito formativo 1",
        titulo: "Derechos Humanos y Juventudes",
        icono: "⚖️",
        imagen: "linear-gradient(135deg, #be185d, #9d174d)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Los <strong>derechos humanos</strong> son los derechos que tienes por el solo hecho de ser persona. No te los regala el gobierno: su deber es respetarlos, protegerlos y hacerlos cumplir.
          </div>

          <figure class="diagrama-quimica">
            <img src="images/socioemocional/ambitos.svg" alt="Los cinco ámbitos de la Formación Socioemocional" loading="lazy">
            <figcaption>Los cinco ámbitos que trabajarás en esta materia.</figcaption>
          </figure>

          <h4>Características</h4>
          <ul>
            <li><strong>Universales:</strong> son de todas las personas.</li>
            <li><strong>Inalienables:</strong> no se pueden vender ni quitar.</li>
            <li><strong>Indivisibles e interdependientes:</strong> se sostienen unos a otros; sin salud es difícil estudiar.</li>
            <li><strong>Progresivos:</strong> deben avanzar y no retroceder.</li>
          </ul>

          <h4>Documentos que los protegen</h4>
          <table class="tabla-estudio">
            <tr><th>Documento</th><th>Qué protege</th></tr>
            <tr><td>Constitución Mexicana, artículo 1.°</td><td>Reconoce los derechos humanos y prohíbe la discriminación.</td></tr>
            <tr><td>Declaración Universal de Derechos Humanos (1948)</td><td>Derechos básicos de toda persona.</td></tr>
            <tr><td>Convención sobre los Derechos del Niño (1989)</td><td>Derechos de las personas menores de 18 años.</td></tr>
            <tr><td>Ley General de los Derechos de Niñas, Niños y Adolescentes (2014)</td><td>Derechos en México; son adolescentes quienes tienen de 12 años a menos de 18.</td></tr>
          </table>

          <h4>De los derechos a las acciones</h4>
          <p>Las becas, las clínicas y las escuelas públicas son formas de cumplir un derecho. Si el derecho es la educación, el gobierno federal, el estatal y el municipal deben crear condiciones para que puedas estudiar.</p>

          <h4>Plan de acción colectivo</h4>
          <ul>
            <li>Elegir un problema.</li>
            <li>Decir qué derecho está en juego.</li>
            <li>Definir qué haremos, quién, cuándo y con qué.</li>
            <li>Revisar los resultados.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>En equipo elijan un problema del plantel, relaciónenlo con un derecho y llenen una tabla: qué haremos, quién, cuándo y con qué recursos.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> El tequio y la asamblea permiten organizar soluciones colectivas, como limpiar un camino o cuidar un manantial. Si una autoridad viola tus derechos, puedes acudir a la <strong>Comisión Estatal de los Derechos Humanos</strong>.
          </div>
        `,
        actividades: [
          { pregunta: "Los derechos humanos se tienen:", opciones: ["Por el hecho de ser persona", "Al cumplir 18 años", "Al pagar impuestos", "Solo si los da una autoridad"], correcta: "Por el hecho de ser persona", explicacion: "Nacemos con ellos." },
          { pregunta: "Que los derechos sean progresivos significa que:", opciones: ["Deben avanzar y no retroceder", "Se pierden con el tiempo", "Solo valen en la ciudad", "Cambian según la persona"], correcta: "Deben avanzar y no retroceder", explicacion: "El Estado debe mejorar su protección." },
          { pregunta: "¿Qué artículo de la Constitución reconoce los derechos humanos y prohíbe la discriminación?", opciones: ["Artículo 1.°", "Artículo 40", "Artículo 90", "Artículo 130"], correcta: "Artículo 1.°", explicacion: "Es la base de la protección en México." },
          { pregunta: "Según la ley mexicana, son adolescentes quienes tienen:", opciones: ["De 12 años a menos de 18", "De 5 a 10 años", "De 18 a 29 años", "De 20 a 25 años"], correcta: "De 12 años a menos de 18", explicacion: "Así lo marca la Ley General de 2014." },
          { pregunta: "El primer paso de un plan de acción colectivo es:", opciones: ["Elegir un problema", "Evaluar los resultados", "Repartir premios", "Buscar culpables"], correcta: "Elegir un problema", explicacion: "Sin un problema claro no se puede planear." }
        ]
      },
      {
        id: "fs1-2",
        proposito: "Propósito formativo 2",
        titulo: "Violencia, Seguridad y Cultura de Paz",
        icono: "🕊️",
        imagen: "linear-gradient(135deg, #9d174d, #be185d)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La violencia <strong>no es natural ni inevitable</strong>: tiene causas y se puede prevenir. La paz no es solo que no haya golpes, sino que haya justicia, diálogo y cuidado.
          </div>

          <h4>Tipos de violencia</h4>
          <table class="tabla-estudio">
            <tr><th>Tipo</th><th>Ejemplo</th></tr>
            <tr><td>Física</td><td>Empujar, golpear.</td></tr>
            <tr><td>Psicológica</td><td>Humillar, amenazar, aislar.</td></tr>
            <tr><td>Económica</td><td>Quitar el dinero o controlar los gastos.</td></tr>
            <tr><td>Sexual</td><td>Tocar u obligar sin consentimiento.</td></tr>
            <tr><td>Digital</td><td>Difundir fotos íntimas sin permiso, acosar en redes.</td></tr>
          </table>

          <h4>Algunas causas</h4>
          <ul>
            <li>Desigualdad y falta de oportunidades.</li>
            <li>Aprender que los conflictos se arreglan a golpes.</li>
            <li>Machismo y discriminación.</li>
            <li>Falta de espacios seguros y de atención.</li>
          </ul>

          <h4>Fuero común y fuero federal</h4>
          <table class="tabla-estudio">
            <tr><th>Fuero</th><th>Afecta sobre todo a</th><th>Ejemplos</th></tr>
            <tr><td>Común</td><td>Las personas y sus bienes; lo atiende la fiscalía del estado.</td><td>Robo a casa, lesiones, violencia familiar, abuso sexual.</td></tr>
            <tr><td>Federal</td><td>A la nación en su conjunto; lo atiende la Fiscalía General de la República.</td><td>Tráfico de armas, robo de combustible.</td></tr>
          </table>

          <h4>Sustancias psicoactivas</h4>
          <table class="tabla-estudio">
            <tr><th>Grupo</th><th>Ejemplos</th><th>Efecto general</th></tr>
            <tr><td>Estimulantes</td><td>Cafeína, nicotina, cocaína, anfetaminas</td><td>Aceleran el sistema nervioso.</td></tr>
            <tr><td>Depresoras</td><td>Alcohol</td><td>Lo hacen más lento.</td></tr>
            <tr><td>Otras</td><td>Mariguana</td><td>Alteran la percepción, la memoria y la atención.</td></tr>
          </table>

          <p>La adolescencia es una etapa de mayor riesgo porque el cerebro sigue madurando. El consumo también puede afectar a la familia y la escuela.</p>

          <h4>Participar para prevenir y crear espacios seguros</h4>
          <ul>
            <li>Reconocer las zonas de riesgo y avisar.</li>
            <li>Acordar reglas de convivencia.</li>
            <li>Regresar acompañados.</li>
            <li>Pedir ayuda: <strong>911</strong> (emergencias), <strong>089</strong> (denuncia anónima), <strong>800 911 2000</strong> (Línea de la Vida).</li>
          </ul>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> No te pongas en riesgo para investigar o enfrentar un delito. Habla con una persona adulta de confianza.
          </div>

          <h4>🛠️ Manos a la obra</h4>
          <p>Dibujen un croquis del plantel y sus alrededores. Marquen con verde los lugares seguros y con rojo los que preocupan. Propongan una mejora para un punto rojo.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En varias comunidades, los conflictos entre familias se resuelven con mediación: las partes dialogan ante una autoridad comunitaria hasta llegar a un acuerdo. Los delitos graves, como la violencia sexual, <strong>deben denunciarse</strong> y no se negocian.
          </div>
        `,
        actividades: [
          { pregunta: "Difundir fotos íntimas sin permiso es violencia:", opciones: ["Digital", "Económica", "Ninguna", "Deportiva"], correcta: "Digital", explicacion: "Ocurre por medios digitales y es delito." },
          { pregunta: "El robo a una casa suele ser un delito del fuero:", opciones: ["Común", "Federal", "Militar", "Internacional"], correcta: "Común", explicacion: "Afecta a personas y bienes; lo atiende la fiscalía estatal." },
          { pregunta: "El alcohol es una sustancia:", opciones: ["Depresora", "Estimulante", "Nutritiva", "Sin efectos"], correcta: "Depresora", explicacion: "Hace más lento el sistema nervioso." },
          { pregunta: "La cultura de paz busca:", opciones: ["Justicia, diálogo y cuidado", "Callar los problemas", "Responder con golpes", "Que nadie opine"], correcta: "Justicia, diálogo y cuidado", explicacion: "La paz es más que la ausencia de golpes." },
          { pregunta: "El número de emergencias en México es:", opciones: ["911", "040", "123", "555"], correcta: "911", explicacion: "Es gratuito en todo el país." }
        ]
      },
      {
        id: "fs1-3",
        proposito: "Propósito formativo 3",
        titulo: "Género y Violencia de Género",
        icono: "💜",
        imagen: "linear-gradient(135deg, #be185d, #9d174d)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> El <strong>género</strong> es lo que cada sociedad espera de las personas por ser mujeres u hombres. Como se aprende, también se puede cambiar.
          </div>

          <h4>Conceptos</h4>
          <table class="tabla-estudio">
            <tr><th>Concepto</th><th>Significado</th><th>Ejemplo</th></tr>
            <tr><td>Rol de género</td><td>Tarea que se asigna según el sexo.</td><td>«Las mujeres lavan, los hombres trabajan fuera».</td></tr>
            <tr><td>Estereotipo</td><td>Idea fija sobre un grupo.</td><td>«Los hombres no lloran».</td></tr>
            <tr><td>Violencia de género</td><td>Daño que se ejerce contra alguien por su género, su identidad o su orientación.</td><td>Golpear a una mujer por «desobedecer».</td></tr>
          </table>

          <h4>Violencia que se ve y que no se ve</h4>
          <ul>
            <li><strong>Visible:</strong> golpes, gritos, amenazas, feminicidio.</li>
            <li><strong>Menos visible:</strong> chistes, control del celular, celos, ignorar.</li>
            <li><strong>Simbólica:</strong> ideas que hacen ver la desigualdad como «normal».</li>
          </ul>

          <h4>Diversidades sexogenéricas</h4>
          <p>Las personas lesbianas, gays, bisexuales, trans y de otras identidades también sufren violencia por prejuicios: burlas, expulsión del hogar o agresiones. Tienen los mismos derechos que cualquiera.</p>

          <h4>Un dato para pensar</h4>
          <p>Según la ENDIREH 2021 del INEGI, cerca de 7 de cada 10 mujeres de 15 años y más en México han vivido al menos un tipo de violencia en su vida.</p>

          <h4>Diagnóstico en el plantel</h4>
          <ul>
            <li>Encuesta <strong>anónima</strong> y voluntaria.</li>
            <li>Preguntas sobre situaciones, sin pedir nombres.</li>
            <li>Acompañamiento docente.</li>
            <li>Resultados para proponer mejoras, no para señalar.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Durante un día anota quién hace cada tarea en tu casa y cuánto tarda. ¿El reparto es justo? Propón un cambio que empiece por ti.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Grupos de mujeres de Chiapas, como <strong>FOMMA</strong> (Fortaleza de la Mujer Maya), de San Cristóbal, han usado el teatro para hablar de la violencia y de los derechos de las mujeres indígenas.
          </div>
        `,
        actividades: [
          { pregunta: "Los roles de género son:", opciones: ["Tareas asignadas por la sociedad según el sexo", "Rasgos con los que nacemos", "Leyes de la física", "Un tipo de deporte"], correcta: "Tareas asignadas por la sociedad según el sexo", explicacion: "Se aprenden, por eso pueden cambiar." },
          { pregunta: "«Los hombres no lloran» es un:", opciones: ["Estereotipo", "Derecho", "Delito federal", "Dato científico"], correcta: "Estereotipo", explicacion: "Es una idea fija que limita a las personas." },
          { pregunta: "La violencia simbólica:", opciones: ["Hace ver la desigualdad como normal", "Siempre deja golpes", "Solo ocurre en internet", "No existe"], correcta: "Hace ver la desigualdad como normal", explicacion: "Actúa con ideas y costumbres, sin fuerza física." },
          { pregunta: "Revisar el celular de tu pareja para controlarla es:", opciones: ["Una forma de violencia", "Una prueba de amor", "Un derecho", "Una obligación"], correcta: "Una forma de violencia", explicacion: "El control no es amor." },
          { pregunta: "Una encuesta sobre violencia en el plantel debe ser:", opciones: ["Anónima y voluntaria", "Con nombre y foto", "Obligatoria y pública", "Leída en voz alta"], correcta: "Anónima y voluntaria", explicacion: "Así se protege a quien responde." }
        ]
      },
      {
        id: "fs1-4",
        proposito: "Propósito formativo 4",
        titulo: "Consumo, Producción y Cambio Climático",
        icono: "🌎",
        imagen: "linear-gradient(135deg, #9d174d, #be185d)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> <strong>Somos naturaleza</strong>: lo que le hacemos al agua, al suelo y al aire nos lo hacemos a nosotros. Cada forma de producir y consumir deja una huella.
          </div>

          <h4>¿Qué es el desarrollo sustentable?</h4>
          <p>Es cubrir las necesidades de hoy sin quitar a las generaciones futuras la posibilidad de cubrir las suyas. Busca equilibrio entre ambiente, sociedad y economía.</p>

          <h4>¿Qué es el cambio climático?</h4>
          <p>Es el cambio duradero del clima. El actual se debe sobre todo a los gases de efecto invernadero que producen actividades humanas, como quemar combustibles y deforestar.</p>

          <h4>Compromisos de México</h4>
          <ul>
            <li><strong>Ley General de Cambio Climático</strong> (2012).</li>
            <li><strong>Acuerdo de París</strong> (2015): reducir emisiones y limitar el calentamiento.</li>
            <li>Planes nacionales que se actualizan cada cierto tiempo.</li>
          </ul>

          <h4>Contaminación</h4>
          <table class="tabla-estudio">
            <tr><th>Medio rural</th><th>Medio urbano</th></tr>
            <tr><td>Agroquímicos en ríos y suelos</td><td>Humo de vehículos e industrias</td></tr>
            <tr><td>Quema de basura y de terrenos</td><td>Grandes cantidades de basura</td></tr>
            <tr><td>Drenajes hacia arroyos</td><td>Ruido y aguas residuales</td></tr>
          </table>

          <h4>Producir sin destruir</h4>
          <table class="tabla-estudio">
            <tr><th>Sistema</th><th>En qué consiste</th></tr>
            <tr><td>Sistemas Agroforestales (SAF)</td><td>Combinan árboles con cultivos o animales. Ejemplo: café bajo sombra.</td></tr>
            <tr><td>Milpa Intercalada con Árboles Frutales (MIAF)</td><td>Maíz, frijol y árboles frutales juntos; ayuda a frenar la erosión en laderas.</td></tr>
            <tr><td>Huertos familiares</td><td>Alimentos y plantas medicinales junto a la casa.</td></tr>
          </table>

          <h4>🛠️ Manos a la obra</h4>
          <p>Anota lo que consume tu familia en un día y la basura que genera. Elige un cambio posible y llévalo a cabo una semana. Compara.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> El <strong>café de sombra</strong> de la Sierra y Los Altos conserva árboles, aves y suelo. La milpa y el traspatio son ejemplos locales de producción diversa.
          </div>
        `,
        actividades: [
          { pregunta: "El desarrollo sustentable busca:", opciones: ["Cubrir lo de hoy sin dañar a las generaciones futuras", "Producir sin límites", "Dejar de producir", "Beneficiar solo a empresas"], correcta: "Cubrir lo de hoy sin dañar a las generaciones futuras", explicacion: "Equilibra ambiente, sociedad y economía." },
          { pregunta: "El cambio climático actual se debe sobre todo a:", opciones: ["Gases de efecto invernadero de actividades humanas", "La Luna", "Los volcanes de Chiapas", "Las mareas"], correcta: "Gases de efecto invernadero de actividades humanas", explicacion: "Quemar combustibles y deforestar son causas principales." },
          { pregunta: "MIAF significa:", opciones: ["Milpa Intercalada con Árboles Frutales", "Maíz Industrial de Alta Fuerza", "Mercado Interno de Alimentos", "Medida Internacional de Fruta"], correcta: "Milpa Intercalada con Árboles Frutales", explicacion: "Combina maíz, frijol y frutales." },
          { pregunta: "El café bajo sombra es un ejemplo de:", opciones: ["Sistema agroforestal", "Monocultivo sin árboles", "Minería", "Contaminación urbana"], correcta: "Sistema agroforestal", explicacion: "Combina árboles con cultivo." },
          { pregunta: "El Acuerdo de París trata sobre:", opciones: ["Cambio climático", "Deporte", "Idiomas", "Moneda única"], correcta: "Cambio climático", explicacion: "Los países acuerdan reducir emisiones." }
        ]
      },
      {
        id: "fs1-5",
        proposito: "Propósito formativo 5",
        titulo: "Diálogo, Escucha y Trabajo Colaborativo",
        icono: "🗣️",
        imagen: "linear-gradient(135deg, #be185d, #9d174d)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Dialogar no es ganar una discusión: es <strong>construir entendimiento</strong>. Se empieza por escuchar.
          </div>

          <h4>Dos tipos de relación</h4>
          <table class="tabla-estudio">
            <tr><th>Relación</th><th>Con quién</th><th>Ejemplo</th></tr>
            <tr><td>Intrapersonal</td><td>Contigo: reconocer lo que sientes y piensas.</td><td>«Siento enojo porque no me avisaron».</td></tr>
            <tr><td>Interpersonal</td><td>Con otras personas.</td><td>Platicarlo con tu equipo.</td></tr>
          </table>

          <h4>Formas de comunicarse</h4>
          <table class="tabla-estudio">
            <tr><th>Estilo</th><th>Cómo suena</th></tr>
            <tr><td>Pasivo</td><td>«Está bien, como quieran» (aunque te moleste).</td></tr>
            <tr><td>Agresivo</td><td>«¡Ustedes nunca hacen nada!»</td></tr>
            <tr><td>Asertivo</td><td>«Me preocupa el plazo; propongo repartir las tareas».</td></tr>
          </table>

          <h4>Escucha activa</h4>
          <ul>
            <li>Mirar y atender sin interrumpir.</li>
            <li>Preguntar para entender.</li>
            <li>Repetir con tus palabras: «¿Quieres decir que…?».</li>
            <li>No preparar tu respuesta mientras la otra persona habla.</li>
          </ul>

          <h4>Mediación</h4>
          <p>Una tercera persona <strong>neutral</strong> ayuda a que las partes lleguen a un acuerdo. No decide por ellas ni da la razón a nadie. No se usa cuando hay violencia grave.</p>

          <h4>Trabajo colaborativo</h4>
          <ul>
            <li>Meta común.</li>
            <li>Roles claros.</li>
            <li>Todas las voces cuentan.</li>
            <li>Se revisa cómo trabajó el equipo.</li>
          </ul>

          <h4>Organizar un debate</h4>
          <ul>
            <li>Elegir un tema del plantel.</li>
            <li>Investigar argumentos a favor y en contra.</li>
            <li>Nombrar moderación y tiempos.</li>
            <li>Criticar ideas, no personas.</li>
            <li>Cerrar con conclusiones.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Por parejas: una persona cuenta algo durante dos minutos y la otra solo escucha y luego lo repite con sus palabras. Cambien. ¿Qué tan bien se escucharon?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En la lengua <strong>tojolabal</strong> se distinguen el decir y el escuchar como partes iguales del diálogo, según estudió Carlos Lenkersdorf. Escuchar también es una forma de hacer comunidad.
          </div>
        `,
        actividades: [
          { pregunta: "La comunicación asertiva consiste en:", opciones: ["Decir lo que piensas con respeto", "Gritar para convencer", "Callar siempre", "Burlarse"], correcta: "Decir lo que piensas con respeto", explicacion: "Expresa lo tuyo sin dañar." },
          { pregunta: "Reconocer lo que tú sientes es una relación:", opciones: ["Intrapersonal", "Interpersonal", "Comercial", "Internacional"], correcta: "Intrapersonal", explicacion: "Es contigo." },
          { pregunta: "La persona mediadora:", opciones: ["Es neutral y ayuda a llegar a un acuerdo", "Decide quién gana", "Castiga", "Defiende a su amistad"], correcta: "Es neutral y ayuda a llegar a un acuerdo", explicacion: "Las partes construyen el acuerdo." },
          { pregunta: "Es parte de la escucha activa:", opciones: ["Repetir con tus palabras para confirmar", "Interrumpir", "Ver el celular", "Preparar tu respuesta"], correcta: "Repetir con tus palabras para confirmar", explicacion: "Así compruebas que entendiste." },
          { pregunta: "En un debate se critican:", opciones: ["Las ideas, no las personas", "La ropa", "Las familias", "Los acentos"], correcta: "Las ideas, no las personas", explicacion: "El respeto permite pensar juntos." }
        ]
      }
    ]
  },
  2: {
    titulo: "Educación para la Salud",
    subtitulo: "Formación Socioemocional",
    semestre: "Ámbito 2",
    clase: "s2",
    icono: "🌿",
    descripcion: "Cuida tu cuerpo, tu mente y tus vínculos: hábitos, alimentación, descanso, prevención de adicciones y relaciones sanas.",
    meta: "Cuide su salud a partir de la reflexión y transformación de prácticas cotidianas vinculadas con la alimentación, las relaciones interpersonales y la prevención de riesgos, para convertirse en agente activo del bienestar personal y colectivo, capaz de ejercer su libertad con responsabilidad y compromiso hacia una vida digna.",
    contexto: "En Chiapas, la salud también se cuida en comunidad: parteras, plantas medicinales, la milpa y la clínica. Pero el acceso a agua limpia, alimentos y servicios no es igual para todas las familias. La salud es un derecho, no solo una decisión personal.",
    temas: [
      {
        id: "fs2-1",
        proposito: "Propósito formativo 1",
        titulo: "Autoconocimiento y Cuidado de Sí",
        icono: "🧘",
        imagen: "linear-gradient(135deg, #15803d, #166534)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Cuidarte no es egoísmo: es una forma de respetar tu vida y la de los demás. La <strong>salud</strong> es bienestar físico, mental y social, no solo no estar enfermo.
          </div>

          <h4>Cuatro dimensiones del bienestar</h4>
          <table class="tabla-estudio">
            <tr><th>Dimensión</th><th>Práctica de cuidado</th></tr>
            <tr><td>Física</td><td>Dormir, moverte, comer, higiene.</td></tr>
            <tr><td>Emocional</td><td>Nombrar lo que sientes y expresarlo.</td></tr>
            <tr><td>Mental</td><td>Descansar la mente, aprender, pedir ayuda.</td></tr>
            <tr><td>Social</td><td>Convivir, apoyar y dejarte apoyar.</td></tr>
          </table>

          <h4>El cuerpo te habla</h4>
          <p>El dolor de estómago antes de un examen o el nudo en la garganta son señales. Tu cuerpo siente, piensa y actúa: escucharlo es parte de conocerte.</p>

          <h4>Reconocer una emoción</h4>
          <ul>
            <li>¿Qué siento? (ponle nombre)</li>
            <li>¿Dónde lo siento en el cuerpo?</li>
            <li>¿Qué pasó antes?</li>
            <li>¿Qué necesito?</li>
          </ul>

          <h4>No todo depende de ti</h4>
          <p>Agua limpia, vivienda, ingresos, clínica cercana, ambiente y cultura son <strong>determinantes sociales de la salud</strong>. Por eso la salud se cuida también organizándose.</p>

          <h4>¿Cuándo pedir ayuda?</h4>
          <ul>
            <li>Tristeza o ansiedad que dura dos semanas o más.</li>
            <li>No dormir o no comer bien por varios días.</li>
            <li>Pensar en hacerte daño: pide ayuda <strong>hoy mismo</strong>.</li>
          </ul>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> La <strong>Línea de la Vida 800 911 2000</strong> es gratuita y atiende las 24 horas. En una emergencia marca 911. Pedir ayuda es valiente.
          </div>

          <h4>🛠️ Manos a la obra</h4>
          <p>Lleva una bitácora de tres días: horas de sueño, comida, movimiento, emoción principal. ¿Qué patrón encuentras? Elige un hábito pequeño para cambiar.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> La partería y la medicina tradicional de los pueblos mayas entienden la salud como equilibrio entre la persona, la comunidad y la naturaleza. Puede dialogar con la clínica; ante síntomas graves acude siempre a un servicio médico.
          </div>
        `,
        actividades: [
          { pregunta: "La salud es:", opciones: ["Bienestar físico, mental y social", "Solo no tener fiebre", "Tener mucho dinero", "No descansar"], correcta: "Bienestar físico, mental y social", explicacion: "Es más que no estar enfermo." },
          { pregunta: "Un determinante social de la salud es:", opciones: ["El acceso a agua limpia", "El color favorito", "El signo zodiacal", "La marca del celular"], correcta: "El acceso a agua limpia", explicacion: "Las condiciones de vida influyen en la salud." },
          { pregunta: "El primer paso para reconocer una emoción es:", opciones: ["Ponerle nombre", "Esconderla", "Culpar a alguien", "Ignorar el cuerpo"], correcta: "Ponerle nombre", explicacion: "Nombrarla ayuda a entenderla." },
          { pregunta: "Si alguien piensa en hacerse daño, conviene:", opciones: ["Pedir ayuda ese mismo día", "Esperar un año", "Guardar el secreto", "Burlarse"], correcta: "Pedir ayuda ese mismo día", explicacion: "Hay ayuda: Línea de la Vida 800 911 2000 o 911." },
          { pregunta: "El cuidado colectivo significa:", opciones: ["Cuidarnos entre todas las personas", "Que cada quien se las arregle", "Que solo cuiden las mujeres", "No pedir ayuda"], correcta: "Cuidarnos entre todas las personas", explicacion: "La salud se sostiene en comunidad." }
        ]
      },
      {
        id: "fs2-2",
        proposito: "Propósito formativo 2",
        titulo: "Alimentación Consciente y Justa",
        icono: "🌽",
        imagen: "linear-gradient(135deg, #166534, #15803d)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Comer es un acto de <strong>cuidado</strong>, pero también cultural, ecológico y político: importa qué comes, de dónde viene y quién puede pagarlo.
          </div>

          <h4>Base de una comida balanceada</h4>
          <table class="tabla-estudio">
            <tr><th>Grupo</th><th>Ejemplos locales</th></tr>
            <tr><td>Verduras y frutas</td><td>Chipilín, hierba mora, chayote, mango.</td></tr>
            <tr><td>Cereales, de preferencia integrales</td><td>Tortilla, pozol, avena.</td></tr>
            <tr><td>Leguminosas</td><td>Frijol, haba, lenteja.</td></tr>
            <tr><td>Alimentos de origen animal</td><td>Huevo, pollo, pescado, en menor cantidad.</td></tr>
            <tr><td>Agua simple</td><td>La bebida principal.</td></tr>
          </table>

          <h4>Cultura del consumo</h4>
          <p>La publicidad hace ver el refresco como algo normal. Los <strong>sellos negros</strong> avisan de exceso de calorías, azúcares, sodio o grasas. Consumir estos productos a menudo aumenta el riesgo de diabetes, hipertensión y caries.</p>

          <h4>Soberanía alimentaria</h4>
          <p>Es el derecho de los pueblos a decidir qué producen y comen, con alimentos sanos y de su cultura. Se relaciona con conservar semillas nativas y tener precios justos.</p>

          <h4>Elegir con conciencia</h4>
          <ul>
            <li>Preferir lo local y de temporada.</li>
            <li>Leer los sellos.</li>
            <li>No desperdiciar.</li>
            <li>Compartir la tarea de cocinar.</li>
            <li>Evitar burlas sobre el cuerpo o la comida de otros.</li>
          </ul>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> Las dietas extremas, saltarse comidas o provocarse el vómito dañan la salud. Si la comida o tu cuerpo te causan angustia, habla con personal de salud.
          </div>

          <h4>🛠️ Manos a la obra</h4>
          <p>Elige un producto con sellos y una comida local. Compara ingredientes, precio, basura y de dónde viene. ¿Cuál conviene y por qué?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> La <strong>milpa</strong> (maíz, frijol, calabaza) da una comida nutritiva: el maíz y el frijol juntos forman una proteína más completa. El <strong>pozol</strong> sin azúcar es una buena alternativa al refresco.
          </div>
        `,
        actividades: [
          { pregunta: "Los sellos negros advierten:", opciones: ["Exceso de calorías, azúcares, sodio o grasas", "Que es nutritivo", "Que es local", "Que es gratis"], correcta: "Exceso de calorías, azúcares, sodio o grasas", explicacion: "Ayudan a decidir mejor." },
          { pregunta: "La soberanía alimentaria es:", opciones: ["El derecho de los pueblos a decidir qué producen y comen", "Importar todo", "Comer solo en restaurantes", "Prohibir el maíz"], correcta: "El derecho de los pueblos a decidir qué producen y comen", explicacion: "Incluye alimentos sanos y de la propia cultura." },
          { pregunta: "La bebida principal debe ser:", opciones: ["Agua simple", "Refresco", "Bebida energética", "Jugo con azúcar"], correcta: "Agua simple", explicacion: "Hidrata sin azúcar añadida." },
          { pregunta: "Maíz y frijol juntos:", opciones: ["Forman una proteína más completa", "Se anulan", "Son dañinos", "Solo aportan grasa"], correcta: "Forman una proteína más completa", explicacion: "Sus aminoácidos se complementan." },
          { pregunta: "Saltarse comidas para bajar de peso rápido:", opciones: ["Puede dañar la salud", "Es lo más sano", "Es obligatorio", "Mejora las notas"], correcta: "Puede dañar la salud", explicacion: "Ante dudas, acude a personal de salud." }
        ]
      },
      {
        id: "fs2-3",
        proposito: "Propósito formativo 3",
        titulo: "Hábitos, Descanso y Prevención de Adicciones",
        icono: "🛡️",
        imagen: "linear-gradient(135deg, #15803d, #166534)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Cuidarte es también <strong>decir no</strong> a lo que te daña. La libertad consiste en poder decidir, y una adicción reduce esa libertad.
          </div>

          <h4>Hábitos que afectan</h4>
          <ul>
            <li>Dormir poco.</li>
            <li>Muchas horas seguidas de pantalla.</li>
            <li>No moverse.</li>
            <li>Alcohol, tabaco, vapeadores u otras sustancias.</li>
          </ul>

          <h4>Dormir es salud</h4>
          <p>En la adolescencia se recomiendan <strong>de 8 a 10 horas</strong>. Higiene del sueño: horario fijo, cuarto oscuro, sin celular antes de dormir y sin café por la tarde.</p>

          <h4>Juego y recreación</h4>
          <p>Jugar, descansar y convivir no es perder el tiempo: baja el estrés, ayuda a aprender y fortalece los vínculos.</p>

          <h4>Del uso a la adicción</h4>
          <table class="tabla-estudio">
            <tr><th>Etapa</th><th>Qué ocurre</th></tr>
            <tr><td>Uso experimental</td><td>Se prueba por curiosidad o presión.</td></tr>
            <tr><td>Uso frecuente</td><td>Se repite y empieza a ocupar un lugar.</td></tr>
            <tr><td>Consumo problemático</td><td>Hay daños en escuela, salud o relaciones.</td></tr>
            <tr><td>Dependencia</td><td>Cuesta dejarlo aunque dañe. Es un problema de salud.</td></tr>
          </table>

          <p>No todas las personas pasan por estas etapas, pero ningún consumo en la adolescencia está libre de riesgo. La adicción se trata; no es falta de voluntad ni motivo para juzgar.</p>

          <h4>Factores</h4>
          <table class="tabla-estudio">
            <tr><th>De riesgo</th><th>De protección</th></tr>
            <tr><td>Presión del grupo</td><td>Amistades que respetan</td></tr>
            <tr><td>Soledad, violencia</td><td>Familia o adulto de confianza</td></tr>
            <tr><td>Falta de espacios</td><td>Deporte, arte, proyecto de vida</td></tr>
          </table>

          <h4>Formas de decir no</h4>
          <ul>
            <li>«No, gracias, no quiero».</li>
            <li>Cambiar de tema o de lugar.</li>
            <li>Tener un plan para volver a casa.</li>
            <li>Apoyarte en una amistad.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>En equipo representen una situación de presión para consumir y ensayen tres respuestas asertivas. ¿Cuál funcionó mejor?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Una cancha, una marimba escolar o un grupo de jóvenes que limpia el río son <strong>entornos protectores</strong>. En muchas fiestas hay alcohol; se puede celebrar sin presionar a nadie a beber.
          </div>
        `,
        actividades: [
          { pregunta: "En la adolescencia se recomienda dormir:", opciones: ["De 8 a 10 horas", "3 horas", "5 horas", "14 horas"], correcta: "De 8 a 10 horas", explicacion: "El sueño ayuda a la memoria y al ánimo." },
          { pregunta: "La adicción es:", opciones: ["Un problema de salud que se puede tratar", "Falta de voluntad", "Un chiste", "Una moda"], correcta: "Un problema de salud que se puede tratar", explicacion: "Requiere apoyo, no juicio." },
          { pregunta: "Es un factor de protección:", opciones: ["Contar con un adulto de confianza", "La soledad", "La presión del grupo", "La violencia en casa"], correcta: "Contar con un adulto de confianza", explicacion: "El apoyo reduce riesgos." },
          { pregunta: "Mejora la higiene del sueño:", opciones: ["No usar el celular antes de dormir", "Tomar café en la noche", "Cambiar de horario cada día", "Dormir con luz fuerte"], correcta: "No usar el celular antes de dormir", explicacion: "La luz y los avisos quitan el sueño." },
          { pregunta: "El juego y la recreación:", opciones: ["Son parte del bienestar", "Son pérdida de tiempo", "Solo son para la niñez", "Dañan la memoria"], correcta: "Son parte del bienestar", explicacion: "Bajan el estrés y unen." }
        ]
      },
      {
        id: "fs2-4",
        proposito: "Propósito formativo 4",
        titulo: "Relaciones que Cuidan",
        icono: "🤗",
        imagen: "linear-gradient(135deg, #166534, #15803d)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La forma en que tratas a otros es parte del cuidado de ti. Un buen vínculo te hace crecer; uno dañino <strong>te quita calma y libertad</strong>.
          </div>

          <figure class="diagrama-quimica">
            <img src="images/socioemocional/semaforo-relaciones.svg" alt="Semáforo de las relaciones: verde respeto, amarillo alerta, rojo violencia" loading="lazy">
            <figcaption>El semáforo sirve para relaciones de amistad, pareja y familia.</figcaption>
          </figure>

          <h4>Tipos de relación</h4>
          <table class="tabla-estudio">
            <tr><th>Tipo</th><th>Señales</th></tr>
            <tr><td>De cuidado</td><td>Confianza, respeto, acuerdos, libertad.</td></tr>
            <tr><td>De dependencia</td><td>Miedo a estar sin la otra persona, dejar de ser tú.</td></tr>
            <tr><td>Violenta</td><td>Control, humillación, golpes, amenazas.</td></tr>
          </table>

          <h4>Ciclo de la violencia</h4>
          <ul>
            <li><strong>Tensión:</strong> celos, gritos, miedo.</li>
            <li><strong>Agresión:</strong> golpe, humillación.</li>
            <li><strong>Reconciliación:</strong> disculpas y promesas… hasta que vuelve a empezar.</li>
          </ul>

          <h4>Resolver conflictos</h4>
          <ul>
            <li>Esperar a estar en calma.</li>
            <li>Hablar desde el «yo»: «yo siento…, cuando…, necesito…».</li>
            <li>Escuchar a la otra parte.</li>
            <li>Buscar una solución que sirva a ambas.</li>
            <li>Cumplir lo acordado.</li>
          </ul>

          <h4>Límites</h4>
          <p>Un límite es decir hasta dónde sí y hasta dónde no. Poner límites no es dejar de querer.</p>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> Si hay violencia, la culpa <strong>nunca</strong> es de quien la recibe. Busca a un adulto de confianza o marca 911. No intentes resolverla a solas.
          </div>

          <h4>🛠️ Manos a la obra</h4>
          <p>Convierte tres frases agresivas en mensajes con «yo». Ejemplo: «¡Nunca me escuchas!» → «Yo me siento mal cuando ves el celular; necesito que me escuches».</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> El concepto tseltal y tsotsil de <strong>lekil kuxlejal</strong> (vida buena o digna) une bienestar personal, comunidad y naturaleza: nadie está bien si sus relaciones están rotas.
          </div>
        `,
        actividades: [
          { pregunta: "Una relación de cuidado tiene:", opciones: ["Confianza, respeto y libertad", "Control del celular", "Miedo", "Humillaciones"], correcta: "Confianza, respeto y libertad", explicacion: "Permite crecer a ambas personas." },
          { pregunta: "En el ciclo de la violencia, después de la agresión suele venir:", opciones: ["La reconciliación con promesas", "El fin definitivo", "Una fiesta", "La denuncia automática"], correcta: "La reconciliación con promesas", explicacion: "Y luego el ciclo puede volver a empezar." },
          { pregunta: "«Yo me siento mal cuando me gritas» es:", opciones: ["Un mensaje con yo", "Una amenaza", "Un insulto", "Un estereotipo"], correcta: "Un mensaje con yo", explicacion: "Expresa lo que sientes sin atacar." },
          { pregunta: "Poner límites es:", opciones: ["Cuidarte y decir hasta dónde", "Dejar de querer", "Ser violento", "Una falta de respeto"], correcta: "Cuidarte y decir hasta dónde", explicacion: "Los límites sanos cuidan el vínculo." },
          { pregunta: "La culpa de la violencia es de:", opciones: ["Quien la ejerce", "Quien la recibe", "La escuela siempre", "Nadie"], correcta: "Quien la ejerce", explicacion: "Nada justifica la violencia." }
        ]
      }
    ]
  },
  3: {
    titulo: "Actividades Físicas y Deportivas",
    subtitulo: "Formación Socioemocional",
    semestre: "Ámbito 3",
    clase: "s3",
    icono: "⚽",
    descripcion: "Muévete, juega y convive: el juego y el deporte como derechos, con emociones, respeto e inclusión.",
    meta: "Desarrolle hábitos conscientes y reflexivos en torno a la actividad física y deportiva, como medio para el desarrollo integral, una conciencia crítica y el compromiso con el bienestar colectivo.",
    contexto: "En muchas comunidades de Chiapas hay una cancha donde se juega y se convive. Pero no siempre juegan todas las personas: ¿quién ocupa la cancha y quién se queda mirando? Aquí pensarás el movimiento como un derecho de todos.",
    temas: [
      {
        id: "fs3-1",
        proposito: "Propósito formativo 1",
        titulo: "El Juego: Derecho y Cultura",
        icono: "🪁",
        imagen: "linear-gradient(135deg, #c2410c, #9a3412)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Jugar es un <strong>derecho humano</strong> y una de las formas más antiguas de crear cultura. Se juega por gusto y en libertad.
          </div>

          <h4>El juego como derecho</h4>
          <p>El artículo 31 de la Convención sobre los Derechos del Niño reconoce el derecho al descanso, al juego y a la vida cultural hasta los 18 años.</p>

          <h4>Homo ludens</h4>
          <p>El historiador Johan Huizinga llamó así al ser humano «que juega». Para él, el juego es libre, tiene reglas propias, ocurre en un tiempo y un espacio y ayuda a formar la cultura.</p>

          <h4>Juego y deporte</h4>
          <table class="tabla-estudio">
            <tr><th>Juego</th><th>Deporte</th></tr>
            <tr><td>Reglas flexibles</td><td>Reglas fijas y oficiales</td></tr>
            <tr><td>El fin es disfrutar</td><td>Suele haber competencia</td></tr>
            <tr><td>Participa cualquiera</td><td>Puede requerir entrenamiento</td></tr>
            <tr><td>Ejemplo: la traes</td><td>Ejemplo: baloncesto</td></tr>
          </table>

          <h4>Juegos tradicionales</h4>
          <ul>
            <li>Trompo, canicas, balero, papalote.</li>
            <li>Encantados, la rayuela o el avión.</li>
            <li>Lotería.</li>
          </ul>

          <h4>Qué aprendemos al jugar</h4>
          <ul>
            <li>Acordar reglas.</li>
            <li>Ganar y perder.</li>
            <li>Crear e imaginar.</li>
            <li>Pertenecer a un grupo.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Pregunta a una persona mayor a qué jugaba. Escribe las reglas, enséñalo en clase y propón una regla nueva para que todas las personas participen.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Los mayas practicaban el <strong>juego de pelota</strong>. Hay canchas en Toniná y otros sitios, y el <strong>disco de Chinkultic</strong> muestra a un jugador de pelota.
          </div>
        `,
        actividades: [
          { pregunta: "El derecho al juego aparece en:", opciones: ["La Convención sobre los Derechos del Niño", "El reglamento de tránsito", "El himno nacional", "La tabla periódica"], correcta: "La Convención sobre los Derechos del Niño", explicacion: "Está en su artículo 31." },
          { pregunta: "Homo ludens significa:", opciones: ["El ser humano que juega", "El ser humano que duerme", "El ser humano que vende", "El deportista profesional"], correcta: "El ser humano que juega", explicacion: "Es la idea de Johan Huizinga." },
          { pregunta: "Una diferencia del deporte frente al juego es que:", opciones: ["Tiene reglas fijas y oficiales", "No tiene reglas", "No hay movimiento", "Nunca hay competencia"], correcta: "Tiene reglas fijas y oficiales", explicacion: "El juego es más flexible." },
          { pregunta: "Es un juego tradicional:", opciones: ["El trompo", "El videojuego en línea", "El cine", "La bolsa de valores"], correcta: "El trompo", explicacion: "Pasa de generación en generación." },
          { pregunta: "El disco de Chinkultic representa a:", opciones: ["Un jugador de pelota", "Un músico", "Un pescador", "Un soldado español"], correcta: "Un jugador de pelota", explicacion: "Es muestra del juego de pelota maya." }
        ]
      },
      {
        id: "fs3-2",
        proposito: "Propósito formativo 2",
        titulo: "El Deporte como Derecho",
        icono: "🏃",
        imagen: "linear-gradient(135deg, #9a3412, #c2410c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> En México, toda persona tiene derecho a la <strong>cultura física y al deporte</strong> (artículo 4.° de la Constitución). No es solo para quienes ganan medallas.
          </div>

          <h4>¿Cuánto moverse?</h4>
          <p>La OMS recomienda a personas de 5 a 17 años un promedio de <strong>60 minutos diarios</strong> de actividad moderada a intensa. Cuentan caminar rápido, bailar, ir en bici o trabajar en el campo.</p>

          <h4>Beneficios</h4>
          <table class="tabla-estudio">
            <tr><th>Área</th><th>Beneficio</th></tr>
            <tr><td>Física</td><td>Corazón, huesos y músculos fuertes.</td></tr>
            <tr><td>Emocional</td><td>Menos estrés, mejor ánimo y sueño.</td></tr>
            <tr><td>Mental</td><td>Más atención y memoria.</td></tr>
            <tr><td>Social</td><td>Amistad, cooperación, pertenencia.</td></tr>
          </table>

          <h4>Partes de una sesión</h4>
          <ul>
            <li><strong>Calentamiento:</strong> 5 a 10 minutos.</li>
            <li><strong>Parte principal:</strong> juego, carrera, baile o fuerza.</li>
            <li><strong>Vuelta a la calma:</strong> caminar, respirar y estirar.</li>
            <li>Hidratación.</li>
          </ul>

          <h4>Diversidad que enriquece</h4>
          <p>No hay un solo cuerpo «deportista». Cuerpos, culturas, lenguas e identidades distintas aportan formas distintas de moverse y jugar.</p>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> Detente si sientes dolor en el pecho, mareo o falta de aire fuerte, y pide ayuda. No uses esteroides ni suplementos sin orientación médica.
          </div>

          <h4>🛠️ Manos a la obra</h4>
          <p>Diseña una rutina de 20 minutos sin material, con sus tres partes, que pueda hacer cualquier persona de tu grupo.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Muy cerca, en Yucatán, las <strong>Amazonas de Yaxunah</strong>, equipo de softbol de mujeres mayas, juegan con hipil y descalzas: muestran que el deporte puede vivirse desde la propia cultura. ¿Qué equipos de mujeres hay en tu municipio de Chiapas?
          </div>
        `,
        actividades: [
          { pregunta: "El derecho al deporte está en la Constitución, artículo:", opciones: ["4.°", "27", "89", "115"], correcta: "4.°", explicacion: "Reconoce la cultura física y la práctica del deporte." },
          { pregunta: "La OMS recomienda a adolescentes un promedio diario de:", opciones: ["60 minutos de actividad", "5 minutos", "6 horas", "Ninguna"], correcta: "60 minutos de actividad", explicacion: "Puede repartirse durante el día." },
          { pregunta: "La primera parte de una sesión es:", opciones: ["El calentamiento", "El estiramiento final", "La competencia", "El descanso"], correcta: "El calentamiento", explicacion: "Prepara el cuerpo y reduce lesiones." },
          { pregunta: "Un beneficio emocional del deporte es:", opciones: ["Reducir el estrés", "Dormir menos", "Aislarse", "Enojarse más"], correcta: "Reducir el estrés", explicacion: "Mejora el ánimo y el sueño." },
          { pregunta: "Sobre el cuerpo y el deporte:", opciones: ["Cuerpos diversos pueden participar", "Solo sirve un tipo de cuerpo", "Es solo para jóvenes", "Es solo para hombres"], correcta: "Cuerpos diversos pueden participar", explicacion: "La diversidad enriquece." }
        ]
      },
      {
        id: "fs3-3",
        proposito: "Propósito formativo 3",
        titulo: "Emociones y Movimiento",
        icono: "💓",
        imagen: "linear-gradient(135deg, #c2410c, #9a3412)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> En la cancha sentimos alegría, enojo, miedo y orgullo. El deporte es un buen lugar para <strong>reconocer emociones y pensar sobre ellas</strong>.
          </div>

          <h4>Emociones en juego</h4>
          <table class="tabla-estudio">
            <tr><th>Emoción</th><th>Señal en el cuerpo</th><th>Qué puedes hacer</th></tr>
            <tr><td>Enojo</td><td>Puños apretados, calor</td><td>Respirar, alejarte un momento.</td></tr>
            <tr><td>Nervios</td><td>Manos sudorosas</td><td>Respirar lento, pensar en tu tarea.</td></tr>
            <tr><td>Frustración</td><td>Ganas de renunciar</td><td>Recordar tu avance, pedir consejo.</td></tr>
            <tr><td>Alegría</td><td>Energía</td><td>Compartirla sin humillar al rival.</td></tr>
          </table>

          <h4>Respiración 4-6</h4>
          <p>Inhala contando 4 y exhala contando 6, cinco veces. Exhalar más lento ayuda a calmar el cuerpo.</p>

          <h4>¿Para qué sirven las reglas?</h4>
          <p>Cuidan a quienes juegan, hacen justo el partido y dan un cauce a las emociones. El juego limpio incluye aceptar un error propio.</p>

          <h4>Decisiones saludables</h4>
          <ul>
            <li>El deporte ocupa el tiempo libre y crea redes.</li>
            <li>Es un factor de protección ante adicciones y violencia.</li>
            <li>No basta por sí solo: también importan el apoyo y el ambiente.</li>
          </ul>

          <h4>Capacidades psicomotrices</h4>
          <table class="tabla-estudio">
            <tr><th>Capacidad</th><th>Ejemplo</th></tr>
            <tr><td>Coordinación</td><td>Botar un balón mientras corres.</td></tr>
            <tr><td>Equilibrio</td><td>Pararte en un pie.</td></tr>
            <tr><td>Ritmo</td><td>Bailar marimba.</td></tr>
            <tr><td>Ubicación espacial</td><td>Saber dónde está tu equipo.</td></tr>
          </table>

          <h4>🛠️ Manos a la obra</h4>
          <p>Juega diez minutos y después anota dos emociones, qué las causó y cómo reaccionaste. ¿Qué harías distinto?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En un torneo entre comunidades, perder puede sentirse muy fuerte porque se representa al pueblo. Un saludo al final y un arbitraje respetado evitan que el juego termine en pleito.
          </div>
        `,
        actividades: [
          { pregunta: "Ante el enojo en un partido, conviene:", opciones: ["Respirar y alejarte un momento", "Golpear al rival", "Insultar al árbitro", "Romper el balón"], correcta: "Respirar y alejarte un momento", explicacion: "Da tiempo para pensar." },
          { pregunta: "Las reglas sirven para:", opciones: ["Cuidar y hacer justo el juego", "Aburrir", "Que gane siempre el mismo", "Evitar que jueguen mujeres"], correcta: "Cuidar y hacer justo el juego", explicacion: "También dan un cauce a las emociones." },
          { pregunta: "Botar un balón mientras corres requiere sobre todo:", opciones: ["Coordinación", "Silencio", "Lectura", "Memoria de fechas"], correcta: "Coordinación", explicacion: "Es una capacidad psicomotriz." },
          { pregunta: "El deporte frente a las adicciones es:", opciones: ["Un factor de protección", "Una garantía total", "Un factor de riesgo siempre", "Algo sin relación"], correcta: "Un factor de protección", explicacion: "Ayuda, junto con apoyo y buen ambiente." },
          { pregunta: "Reconocer un error propio es parte de:", opciones: ["El juego limpio", "La trampa", "La derrota segura", "El reglamento de tránsito"], correcta: "El juego limpio", explicacion: "Es respeto y honestidad." }
        ]
      },
      {
        id: "fs3-4",
        proposito: "Propósito formativo 4",
        titulo: "Deporte sin Discriminación ni Violencia",
        icono: "🚫",
        imagen: "linear-gradient(135deg, #9a3412, #c2410c)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Nadie debe quedar fuera ni ser humillado por su cuerpo, género, color de piel u origen. <strong>Una burla «de juego» también duele.</strong>
          </div>

          <h4>Discriminación en el deporte</h4>
          <table class="tabla-estudio">
            <tr><th>Forma</th><th>Ejemplo</th></tr>
            <tr><td>Por género</td><td>«Corres como niña».</td></tr>
            <tr><td>Por cuerpo</td><td>Escoger al final a quien tiene sobrepeso.</td></tr>
            <tr><td>Por origen</td><td>Burlarse de una lengua o del color de piel.</td></tr>
            <tr><td>Por orientación o identidad</td><td>Gritos homofóbicos.</td></tr>
            <tr><td>Por discapacidad</td><td>No adaptar la actividad.</td></tr>
          </table>

          <h4>Formas de violencia</h4>
          <ul>
            <li>Golpes y faltas hechas con intención.</li>
            <li>Insultos desde la tribuna.</li>
            <li>Novatadas.</li>
            <li>Acoso o abuso por una persona con poder.</li>
          </ul>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> Un entrenador o entrenadora no debe tocarte de forma que te incomode, pedirte secretos ni fotos íntimas. Cuéntalo a un adulto de confianza.
          </div>

          <h4>Comunicación asertiva en la cancha</h4>
          <p>Fórmula: <strong>hecho + lo que siento + lo que pido</strong>. «Cuando se burlan de mi forma de correr, me siento mal; les pido que paren».</p>

          <h4>Ser testigo activo</h4>
          <ul>
            <li>No reír ni repetir.</li>
            <li>Apoyar a la persona agredida.</li>
            <li>Avisar a un adulto.</li>
            <li>Proponer acuerdos del equipo.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Redacten el «código de la cancha» de su grupo: cinco acuerdos contra la discriminación y qué se hará si no se cumplen.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En muchos partidos juegan personas tsotsiles, tseltales, zoques y mestizas. Respetar la lengua en que el equipo se comunica es una forma concreta de no discriminar.
          </div>
        `,
        actividades: [
          { pregunta: "«Corres como niña» es una frase que discrimina por:", opciones: ["Género", "Edad", "Discapacidad", "Religión"], correcta: "Género", explicacion: "Usa a las mujeres como insulto." },
          { pregunta: "La fórmula asertiva es:", opciones: ["Hecho, lo que siento y lo que pido", "Grito, golpe y huida", "Burla y silencio", "Culpa y castigo"], correcta: "Hecho, lo que siento y lo que pido", explicacion: "Expresa el problema con respeto." },
          { pregunta: "Un testigo activo:", opciones: ["Apoya y avisa a un adulto", "Se ríe", "Graba para burlarse", "No hace nada"], correcta: "Apoya y avisa a un adulto", explicacion: "Su actitud puede detener la agresión." },
          { pregunta: "Las novatadas son:", opciones: ["Una forma de violencia", "Un deporte", "Un derecho", "Una tradición sana"], correcta: "Una forma de violencia", explicacion: "Humillar no crea equipo." },
          { pregunta: "Si un entrenador pide fotos íntimas, hay que:", opciones: ["Contarlo a un adulto de confianza", "Guardar el secreto", "Obedecer", "Culparse"], correcta: "Contarlo a un adulto de confianza", explicacion: "Es abuso de poder y puede ser delito." }
        ]
      },
      {
        id: "fs3-5",
        proposito: "Propósito formativo 5",
        titulo: "Deporte Incluyente",
        icono: "🦽",
        imagen: "linear-gradient(135deg, #c2410c, #9a3412)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Incluir no es «dejar jugar»: es <strong>cambiar el juego</strong> para que todas las personas participen de verdad.
          </div>

          <h4>Igualdad y equidad</h4>
          <table class="tabla-estudio">
            <tr><th>Idea</th><th>En la cancha</th></tr>
            <tr><td>Igualdad</td><td>Dar lo mismo a todas las personas.</td></tr>
            <tr><td>Equidad</td><td>Dar a cada quien lo que necesita para participar.</td></tr>
          </table>

          <h4>Barreras</h4>
          <ul>
            <li>Físicas: escalones, terreno disparejo.</li>
            <li>De ideas: «el fut es de hombres».</li>
            <li>De reglas: no se aceptan adaptaciones.</li>
            <li>De recursos: solo hay balones para un equipo.</li>
          </ul>

          <h4>Adaptar un juego</h4>
          <table class="tabla-estudio">
            <tr><th>Qué cambiar</th><th>Ejemplo</th></tr>
            <tr><td>Espacio</td><td>Cancha más pequeña.</td></tr>
            <tr><td>Material</td><td>Balón con sonido, más ligero o grande.</td></tr>
            <tr><td>Reglas</td><td>Permitir dos botes; tiempo extra.</td></tr>
            <tr><td>Equipos</td><td>Mixtos y rotativos.</td></tr>
          </table>

          <h4>Deportes adaptados</h4>
          <ul>
            <li>Baloncesto en silla de ruedas.</li>
            <li><strong>Goalball:</strong> para personas con discapacidad visual, con pelota sonora.</li>
            <li>Voleibol sentado.</li>
          </ul>

          <h4>Mujeres y diversidades</h4>
          <p>Durante años se limitó a las mujeres en el deporte. La Liga MX Femenil comenzó apenas en 2017. Repartir horarios de cancha, uniformes y apoyos es una medida de justicia. Las personas de la diversidad sexogenérica también tienen derecho a jugar sin burlas.</p>

          <h4>Crítica a los estereotipos</h4>
          <p>Pregunta siempre: ¿quién no está jugando?, ¿por qué?, ¿qué podemos cambiar?</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Elijan un juego y adáptenlo para alguien que no ve, alguien que usa silla de ruedas y alguien que nunca lo ha jugado. Pruébenlo.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En muchas comunidades hay una sola cancha. Un horario compartido entre mujeres, hombres, niñas y niños, acordado en asamblea, es una forma sencilla de inclusión.
          </div>
        `,
        actividades: [
          { pregunta: "La equidad consiste en:", opciones: ["Dar a cada quien lo que necesita para participar", "Dar lo mismo siempre", "Elegir al más fuerte", "Quitar reglas"], correcta: "Dar a cada quien lo que necesita para participar", explicacion: "Toma en cuenta las diferencias." },
          { pregunta: "El goalball usa una pelota:", opciones: ["Con sonido", "De fuego", "Invisible", "De vidrio"], correcta: "Con sonido", explicacion: "Lo juegan personas con discapacidad visual." },
          { pregunta: "«El fut es de hombres» es una barrera:", opciones: ["De ideas", "Física", "Del clima", "De transporte"], correcta: "De ideas", explicacion: "Es un estereotipo." },
          { pregunta: "La Liga MX Femenil comenzó en:", opciones: ["2017", "1950", "1970", "1990"], correcta: "2017", explicacion: "Muestra lo reciente de la apertura." },
          { pregunta: "Incluir en el deporte es:", opciones: ["Cambiar el juego para que todas las personas participen", "Solo mirar", "Separar por cuerpos", "Premiar al mejor"], correcta: "Cambiar el juego para que todas las personas participen", explicacion: "La actividad se adapta a las personas." }
        ]
      }
    ]
  },
  4: {
    titulo: "Educación Integral en Sexualidad y Género",
    subtitulo: "Formación Socioemocional",
    semestre: "Ámbito 4",
    clase: "s4",
    icono: "🌈",
    descripcion: "Información clara y respetuosa sobre identidad, derechos, vínculos, prevención y proyecto de vida.",
    meta: "Cuide su salud y proteja su integridad al desarrollar relaciones sociales y sexuales constructivas e igualitarias, fincadas en conductas de respeto e inclusión, advirtiendo cómo sus elecciones y decisiones afectan su propio bienestar y el de las demás personas. Entienda, proteja y ejerza su sexualidad con libertad y responsabilidad para la construcción de su proyecto de vida.",
    contexto: "En muchas familias de Chiapas cuesta hablar de sexualidad, y el embarazo adolescente es uno de los grandes retos del estado. Informarse con respeto y con base en la ciencia ayuda a cuidarse y a decidir.",
    temas: [
      {
        id: "fs4-1",
        proposito: "Propósito formativo 1",
        titulo: "Identidad, Diversidad y Vínculos Afectivos",
        icono: "🧑‍🤝‍🧑",
        imagen: "linear-gradient(135deg, #7e22ce, #6b21a8)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Las personas somos diversas en nuestro cuerpo, en cómo nos identificamos y en quién nos atrae. <strong>Todas merecemos respeto.</strong>
          </div>

          <h4>Conceptos que no son lo mismo</h4>
          <table class="tabla-estudio">
            <tr><th>Concepto</th><th>Significado</th></tr>
            <tr><td>Sexo</td><td>Características biológicas del cuerpo.</td></tr>
            <tr><td>Identidad de género</td><td>Cómo se vive y se reconoce cada persona.</td></tr>
            <tr><td>Expresión de género</td><td>Cómo lo muestra: ropa, gestos, nombre.</td></tr>
            <tr><td>Orientación sexual</td><td>Hacia quién siente atracción afectiva o sexual.</td></tr>
          </table>

          <h4>LGBTIQ+</h4>
          <p>Lesbianas, gays, bisexuales, trans, intersex, queer y otras identidades. Ser parte de la diversidad <strong>no es una enfermedad</strong>: la OMS retiró la homosexualidad de su lista de enfermedades en 1990.</p>

          <h4>Derechos</h4>
          <ul>
            <li>No ser discriminado (artículo 1.° de la Constitución).</li>
            <li>Estudiar y recibir atención médica con respeto.</li>
            <li>El matrimonio entre personas adultas del mismo sexo es posible en todo el país desde 2022.</li>
            <li>Las llamadas «terapias de conversión» son delito federal desde 2024.</li>
          </ul>

          <h4>Responsabilidad afectiva</h4>
          <ul>
            <li>Hablar con claridad de lo que sientes y buscas.</li>
            <li>Cumplir acuerdos.</li>
            <li>No jugar con los sentimientos.</li>
            <li>Terminar con respeto.</li>
          </ul>

          <h4>Relaciones de poder</h4>
          <p>Hay desigualdad cuando alguien usa su edad, dinero, fuerza o cargo para decidir por la otra persona. Nadie debe revelar la orientación o identidad de otra sin su permiso.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Analiza una canción o serie que te guste: ¿muestra una relación con responsabilidad afectiva o con control? Da dos pruebas.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En el Istmo de Tehuantepec, Oaxaca, vecino de Chiapas, existen las <strong>muxes</strong>, reconocidas en la cultura zapoteca. Es un ejemplo de que cada cultura entiende el género de forma distinta.
          </div>
        `,
        actividades: [
          { pregunta: "La orientación sexual se refiere a:", opciones: ["Hacia quién se siente atracción", "La ropa que se usa", "La edad", "El lugar de origen"], correcta: "Hacia quién se siente atracción", explicacion: "Es distinta de la identidad de género." },
          { pregunta: "La identidad de género es:", opciones: ["Cómo se vive y se reconoce cada persona", "La talla", "Un trámite médico", "Un deporte"], correcta: "Cómo se vive y se reconoce cada persona", explicacion: "Es una vivencia personal." },
          { pregunta: "La homosexualidad:", opciones: ["No es una enfermedad", "Se cura", "Es un delito en México", "Se contagia"], correcta: "No es una enfermedad", explicacion: "La OMS la retiró de su lista en 1990." },
          { pregunta: "La responsabilidad afectiva incluye:", opciones: ["Hablar con claridad y cumplir acuerdos", "Mentir para no herir", "Desaparecer sin avisar", "Controlar"], correcta: "Hablar con claridad y cumplir acuerdos", explicacion: "Cuida los sentimientos de ambas partes." },
          { pregunta: "Contar sin permiso la orientación de alguien es:", opciones: ["Una falta a su privacidad", "Un favor", "Un deber", "Un juego"], correcta: "Una falta a su privacidad", explicacion: "Cada persona decide si lo dice, cuándo y a quién." }
        ]
      },
      {
        id: "fs4-2",
        proposito: "Propósito formativo 2",
        titulo: "Dimensiones de la Sexualidad y Derechos",
        icono: "📘",
        imagen: "linear-gradient(135deg, #6b21a8, #7e22ce)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> La sexualidad es <strong>más que las relaciones sexuales</strong>: incluye afectos, identidad, cuerpo, placer, reproducción y cultura.
          </div>

          <figure class="diagrama-quimica">
            <img src="images/socioemocional/dimensiones-sexualidad.svg" alt="Cuatro dimensiones de la sexualidad: género, vínculos afectivos, erotismo y reproductividad" loading="lazy">
            <figcaption>Modelo de los cuatro holones, de Eusebio Rubio Aurioles.</figcaption>
          </figure>

          <h4>Cuatro dimensiones</h4>
          <table class="tabla-estudio">
            <tr><th>Dimensión</th><th>De qué trata</th></tr>
            <tr><td>Género</td><td>Ideas sobre ser mujer, hombre u otra identidad.</td></tr>
            <tr><td>Vínculos afectivos</td><td>Amor, cariño, amistad, apego.</td></tr>
            <tr><td>Erotismo</td><td>Deseo y placer.</td></tr>
            <tr><td>Reproductividad</td><td>La posibilidad de tener o no hijas e hijos.</td></tr>
          </table>

          <h4>Cartilla de los Derechos Sexuales de Adolescentes y Jóvenes</h4>
          <p>En México esta cartilla reúne <strong>14 derechos</strong>. Entre ellos: decidir sobre tu cuerpo, vivir sin violencia, la privacidad, la información veraz, la educación integral en sexualidad y los servicios de salud.</p>

          <h4>Mito y realidad</h4>
          <table class="tabla-estudio">
            <tr><th>Mito</th><th>Realidad</th></tr>
            <tr><td>«La primera vez no hay embarazo»</td><td>Sí puede haberlo.</td></tr>
            <tr><td>«Hablar de sexualidad provoca que empiecen antes»</td><td>La educación integral ayuda a decidir mejor y no adelanta el inicio.</td></tr>
            <tr><td>«La menstruación ensucia»</td><td>Es un proceso natural del cuerpo.</td></tr>
            <tr><td>«Dos condones protegen más»</td><td>La fricción puede romperlos; se usa uno.</td></tr>
          </table>

          <h4>Tabúes y cultura</h4>
          <p>Un tabú es algo de lo que «no se habla». Respetar la cultura no significa aceptar prácticas que dañan, como obligar a casarse.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Haz un buzón anónimo de dudas con tu grupo. Con tu docente o personal de salud, clasifiquen: ¿mito, hecho o no sabemos?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Los centros de salud tienen personal para orientar a adolescentes. La norma <strong>NOM-047</strong> señala que puedes recibir consejería sobre salud sexual aun si vas sin compañía de un adulto. Pide, si lo necesitas, alguien que hable tu lengua.
          </div>
        `,
        actividades: [
          { pregunta: "La sexualidad incluye:", opciones: ["Afectos, identidad, cuerpo y cultura", "Solo la reproducción", "Solo a las personas adultas", "Solo lo biológico"], correcta: "Afectos, identidad, cuerpo y cultura", explicacion: "Es una dimensión amplia de la persona." },
          { pregunta: "«La primera vez no hay embarazo» es:", opciones: ["Un mito", "Una ley", "Un hecho", "Un derecho"], correcta: "Un mito", explicacion: "Puede ocurrir desde la primera relación." },
          { pregunta: "La Cartilla de los Derechos Sexuales de Adolescentes y Jóvenes contiene:", opciones: ["14 derechos", "2 derechos", "50 derechos", "100 derechos"], correcta: "14 derechos", explicacion: "Incluye información, privacidad y vida sin violencia." },
          { pregunta: "Amor, cariño y apego son parte de la dimensión de:", opciones: ["Vínculos afectivos", "Reproductividad", "Tránsito", "Deporte"], correcta: "Vínculos afectivos", explicacion: "Se refiere a los lazos con otras personas." },
          { pregunta: "La educación integral en sexualidad:", opciones: ["Ayuda a tomar mejores decisiones", "Adelanta el inicio sexual", "Está prohibida", "Es solo para mujeres"], correcta: "Ayuda a tomar mejores decisiones", explicacion: "Da información y herramientas de cuidado." }
        ]
      },
      {
        id: "fs4-3",
        proposito: "Propósito formativo 3",
        titulo: "Roles de Género, Decisiones y Prevención del Embarazo",
        icono: "🧭",
        imagen: "linear-gradient(135deg, #7e22ce, #6b21a8)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Decidir con información es un derecho, y <strong>prevenir es tarea de las dos personas</strong>, no solo de la mujer.
          </div>

          <h4>Dos formas de vivir la masculinidad</h4>
          <table class="tabla-estudio">
            <tr><th>Tradicional</th><th>No hegemónica (alternativa)</th></tr>
            <tr><td>No mostrar emociones</td><td>Expresar lo que se siente</td></tr>
            <tr><td>Probar hombría con riesgos</td><td>Cuidarse y cuidar</td></tr>
            <tr><td>Dejar la prevención a ella</td><td>Compartir la responsabilidad</td></tr>
            <tr><td>Mandar en la pareja</td><td>Dialogar como iguales</td></tr>
          </table>

          <h4>¿Cómo influyen los roles?</h4>
          <p>Si se cree que una mujer que pide condón «es fácil» o que un hombre «siempre debe querer», es difícil decidir con libertad. También se vale <strong>no tener relaciones</strong> o esperar.</p>

          <h4>Métodos anticonceptivos</h4>
          <table class="tabla-estudio">
            <tr><th>Método</th><th>Dato</th></tr>
            <tr><td>Condón externo o interno</td><td>Previene embarazo y reduce el riesgo de ITS.</td></tr>
            <tr><td>Implante y DIU</td><td>Muy eficaces, duran años y son reversibles; los coloca personal de salud.</td></tr>
            <tr><td>Pastillas, parche, inyección</td><td>Requieren uso constante.</td></tr>
            <tr><td>Pastilla de emergencia</td><td>Lo antes posible, hasta 5 días según el tipo; no es para uso habitual ni protege de ITS.</td></tr>
          </table>

          <h4>Doble protección</h4>
          <p>Condón más otro método: cuida del embarazo y de las infecciones.</p>

          <h4>Si hay un embarazo o violencia</h4>
          <ul>
            <li>Acudir pronto a un servicio de salud.</li>
            <li>La escuela no puede expulsarte por embarazo.</li>
            <li>En caso de violencia sexual, la <strong>NOM-046</strong> establece atención médica de urgencia.</li>
            <li>La <strong>ENAPEA</strong> es la estrategia nacional de prevención del embarazo adolescente.</li>
          </ul>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> Si una persona mucho mayor busca una relación con alguien menor de edad, hay abuso de poder y puede ser delito. El matrimonio de menores de 18 años está prohibido en México.
          </div>

          <h4>🛠️ Manos a la obra</h4>
          <p>Escribe una línea del tiempo de tu vida de hoy a los 25 años. ¿Cómo cambiaría con un embarazo no planeado, para ella y para él? ¿Qué decisiones te ayudan?</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> El embarazo adolescente es un reto importante en Chiapas. En los centros de salud públicos los métodos anticonceptivos son <strong>gratuitos</strong>; puedes preguntar por los servicios amigables para adolescentes.
          </div>
        `,
        actividades: [
          { pregunta: "La prevención del embarazo es responsabilidad de:", opciones: ["Las dos personas", "Solo la mujer", "Solo el hombre", "La escuela"], correcta: "Las dos personas", explicacion: "Es corresponsabilidad." },
          { pregunta: "El método que además reduce el riesgo de ITS es:", opciones: ["El condón", "La pastilla diaria", "El implante", "El DIU"], correcta: "El condón", explicacion: "Los demás no protegen de infecciones." },
          { pregunta: "La doble protección es:", opciones: ["Usar condón y otro método", "Usar dos condones", "Usar dos pastillas", "No informarse"], correcta: "Usar condón y otro método", explicacion: "Cuida de embarazo e ITS." },
          { pregunta: "Una masculinidad alternativa:", opciones: ["Expresa emociones y comparte el cuidado", "Prohíbe llorar", "Exige mandar", "Busca riesgos"], correcta: "Expresa emociones y comparte el cuidado", explicacion: "Permite relaciones más justas." },
          { pregunta: "El matrimonio de menores de 18 años en México está:", opciones: ["Prohibido", "Permitido a los 12", "Permitido con regalo", "Recomendado"], correcta: "Prohibido", explicacion: "Protege los derechos de niñas y adolescentes." }
        ]
      },
      {
        id: "fs4-4",
        proposito: "Propósito formativo 4",
        titulo: "Cuerpo, Autonomía y Consentimiento",
        icono: "✋",
        imagen: "linear-gradient(135deg, #6b21a8, #7e22ce)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> <strong>Tu cuerpo es tuyo.</strong> Nadie puede tocarlo ni exhibirlo sin tu permiso.
          </div>

          <h4>Consentimiento</h4>
          <p>Es un sí libre y claro. Debe ser <strong>libre, informado, específico y reversible</strong>: puedes cambiar de opinión en cualquier momento.</p>

          <h4>¿Hay consentimiento?</h4>
          <table class="tabla-estudio">
            <tr><th>Situación</th><th>Respuesta</th></tr>
            <tr><td>Dijo que sí, sin presión y con claridad</td><td>Puede haberlo.</td></tr>
            <tr><td>Se quedó en silencio</td><td>No: callar no es decir sí.</td></tr>
            <tr><td>Está alcoholizada o dormida</td><td>No.</td></tr>
            <tr><td>Insistieron hasta que aceptó</td><td>No: es presión.</td></tr>
            <tr><td>Aceptó ayer</td><td>No vale para hoy.</td></tr>
          </table>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> Un «sí» de una persona menor de edad a una persona adulta no hace válida la relación: hay desigualdad de poder y la ley protege a quien es menor.
          </div>

          <h4>Binarismo</h4>
          <p>Es la idea de que solo existen dos formas opuestas de ser: muy masculino o muy femenina. Deja fuera a muchas personas y limita a todas.</p>

          <h4>Normas que dañan</h4>
          <ul>
            <li>Cuerpos «perfectos» de la publicidad y filtros.</li>
            <li>Culpar a la víctima por su ropa.</li>
            <li>«Si te cela es porque te quiere».</li>
          </ul>

          <h4>Placer y bienestar</h4>
          <p>Sentirse bien con el propio cuerpo, sin culpa ni miedo, es parte de la salud. Siempre va unido al respeto, al consentimiento y a la edad y el momento de cada persona.</p>

          <h4>Violencia sexual y digital</h4>
          <p>Incluye acoso, tocamientos y difundir imágenes íntimas. La <strong>Ley Olimpia</strong> (un conjunto de reformas) sanciona difundirlas sin permiso. La culpa nunca es de la víctima.</p>

          <h4>Si te ocurre</h4>
          <ul>
            <li>Busca un lugar seguro y a alguien de confianza.</li>
            <li>Guarda pruebas, como capturas.</li>
            <li>Acude a un servicio de salud cuanto antes.</li>
            <li>Llama al <strong>911</strong> o al <strong>079</strong> (atención a mujeres).</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>En equipo hagan un cartel con cinco frases que muestran consentimiento y cinco que no. Colóquenlo en un lugar visible.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Robar o «juntar» a una muchacha sin su voluntad no es una costumbre protegida: el artículo 2.° de la Constitución pone como límite de los sistemas normativos los <strong>derechos humanos y la dignidad de las mujeres</strong>.
          </div>
        `,
        actividades: [
          { pregunta: "El consentimiento debe ser:", opciones: ["Libre, informado, específico y reversible", "Obligado", "Para siempre", "Por silencio"], correcta: "Libre, informado, específico y reversible", explicacion: "Se puede retirar en cualquier momento." },
          { pregunta: "Si una persona guarda silencio:", opciones: ["No hay consentimiento", "Aceptó", "Le da igual", "Firmó un contrato"], correcta: "No hay consentimiento", explicacion: "Callar no es decir sí." },
          { pregunta: "Si alguien aceptó ayer:", opciones: ["Hoy también necesita decidir", "Vale para siempre", "Está obligada", "No puede opinar"], correcta: "Hoy también necesita decidir", explicacion: "El consentimiento es específico." },
          { pregunta: "La Ley Olimpia sanciona:", opciones: ["Difundir imágenes íntimas sin permiso", "Usar el celular", "Tomar paisajes", "Jugar en línea"], correcta: "Difundir imágenes íntimas sin permiso", explicacion: "Combate la violencia digital." },
          { pregunta: "El límite de los usos y costumbres son:", opciones: ["Los derechos humanos", "Los horarios", "Los precios", "Los deportes"], correcta: "Los derechos humanos", explicacion: "Así lo señala el artículo 2.° de la Constitución." }
        ]
      },
      {
        id: "fs4-5",
        proposito: "Propósito formativo 5",
        titulo: "Ciudadanía Sexual, Salud y Proyecto de Vida",
        icono: "🌱",
        imagen: "linear-gradient(135deg, #7e22ce, #6b21a8)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Ejercer tu <strong>ciudadanía sexual</strong> es conocer tus derechos, usar los servicios de salud y construir un proyecto de vida libre de violencia.
          </div>

          <h4>ITS y ETS</h4>
          <table class="tabla-estudio">
            <tr><th>Término</th><th>Significado</th></tr>
            <tr><td>ITS</td><td>Infección de Transmisión Sexual; puede no dar síntomas.</td></tr>
            <tr><td>ETS</td><td>Enfermedad de Transmisión Sexual: cuando la infección ya produce síntomas o daño.</td></tr>
          </table>

          <h4>Algunas infecciones</h4>
          <table class="tabla-estudio">
            <tr><th>Infección</th><th>Causa</th><th>Atención</th></tr>
            <tr><td>Sífilis, gonorrea, clamidia</td><td>Bacterias</td><td>Se curan con antibiótico recetado.</td></tr>
            <tr><td>VPH</td><td>Virus</td><td>Vacuna y revisión médica.</td></tr>
            <tr><td>Herpes</td><td>Virus</td><td>Se controla.</td></tr>
            <tr><td>VIH</td><td>Virus</td><td>Tratamiento antirretroviral gratuito.</td></tr>
          </table>

          <h4>VIH: sin miedo</h4>
          <p>No se transmite por abrazos, besos, saludos ni compartir platos. Con tratamiento, una persona con <strong>carga viral indetectable no lo transmite por vía sexual</strong>. La prueba es la única forma de saber. Discriminar por VIH está prohibido.</p>

          <h4>Prevenir</h4>
          <ul>
            <li>Condón.</li>
            <li>Vacuna contra VPH y hepatitis B.</li>
            <li>Pruebas.</li>
            <li>No compartir agujas.</li>
            <li>No automedicarse.</li>
          </ul>

          <h4>Derechos</h4>
          <table class="tabla-estudio">
            <tr><th>Personas menstruantes</th><th>Personas gestantes</th></tr>
            <tr><td>Información sin vergüenza</td><td>Atención digna, sin violencia obstétrica</td></tr>
            <tr><td>Agua, baños y productos</td><td>Seguir estudiando</td></tr>
            <tr><td>No recibir burlas</td><td>Decidir con información</td></tr>
          </table>

          <h4>Proyecto de vida</h4>
          <ul>
            <li>¿Quién soy y qué valoro?</li>
            <li>¿Qué quiero lograr en uno, cinco y diez años?</li>
            <li>¿Qué apoyos y obstáculos tengo?</li>
            <li>¿Qué decido hoy para cuidarme?</li>
          </ul>

          <h4>Entornos seguros</h4>
          <p>Una escuela segura tiene protocolos, baños dignos y personas de confianza, y no permite burlas ni acoso.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Haz un directorio de ayuda de tu municipio: centro de salud, DIF, instancia de la mujer, escuela. Escribe dirección, horario y qué ofrecen. Compártelo.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> En comunidades alejadas puede ser difícil ir a una clínica. Las parteras, las promotoras de salud y las brigadas pueden orientar y canalizar. Pregunta por atención en tsotsil, tseltal, ch’ol, zoque o tojolabal.
          </div>
        `,
        actividades: [
          { pregunta: "Una ITS:", opciones: ["Puede no dar síntomas", "Siempre se nota", "Solo afecta a adultos", "Se quita sola siempre"], correcta: "Puede no dar síntomas", explicacion: "Por eso importan las pruebas." },
          { pregunta: "El VIH no se transmite por:", opciones: ["Abrazos", "Relaciones sin protección", "Agujas compartidas", "Parto sin tratamiento"], correcta: "Abrazos", explicacion: "La convivencia diaria es segura." },
          { pregunta: "Una persona con VIH y carga viral indetectable:", opciones: ["No lo transmite por vía sexual", "Lo transmite al saludar", "No necesita tratamiento", "Está curada"], correcta: "No lo transmite por vía sexual", explicacion: "Debe seguir con su tratamiento." },
          { pregunta: "Contra el VPH existe:", opciones: ["Una vacuna", "Un antibiótico", "Un té que cura", "Nada"], correcta: "Una vacuna", explicacion: "La vacuna previene los tipos más peligrosos." },
          { pregunta: "Una estudiante embarazada tiene derecho a:", opciones: ["Seguir estudiando", "Ser expulsada", "Perder su lugar", "Ocultarse"], correcta: "Seguir estudiando", explicacion: "Expulsarla sería discriminación." }
        ]
      }
    ]
  },
  5: {
    titulo: "Actividades Artísticas y Culturales",
    subtitulo: "Formación Socioemocional",
    semestre: "Ámbito 5",
    clase: "s5",
    icono: "🎨",
    descripcion: "Expresa emociones e ideas con el arte, descubre artistas que cambiaron su realidad y valora la cultura de tu comunidad.",
    meta: "Desarrolle sensibilidad estética y ética mediante el disfrute y el goce del arte como forma de comunicar ideas, experiencias, emociones y necesidades, así como para reconocerse junto con otros como personas que comparten un contexto.",
    contexto: "La marimba, los textiles de Los Altos, los parachicos, la laca de Chiapa de Corzo y los murales de Bonampak cuentan quiénes somos. El arte de Chiapas está vivo y tú también puedes crearlo.",
    temas: [
      {
        id: "fs5-1",
        proposito: "Propósito formativo 1",
        titulo: "Arte para Expresar y Recordar",
        icono: "🎭",
        imagen: "linear-gradient(135deg, #0f766e, #115e59)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> El arte permite decir lo que a veces <strong>no cabe en las palabras</strong>. También guarda la memoria de un pueblo.
          </div>

          <h4>Lenguajes del arte</h4>
          <table class="tabla-estudio">
            <tr><th>Lenguaje</th><th>Con qué se expresa</th></tr>
            <tr><td>Plástico y visual</td><td>Color, forma, imagen.</td></tr>
            <tr><td>Musical</td><td>Sonido, ritmo, silencio.</td></tr>
            <tr><td>Literario</td><td>Palabra.</td></tr>
            <tr><td>Escénico</td><td>Cuerpo, voz, espacio.</td></tr>
            <tr><td>Audiovisual</td><td>Imagen en movimiento y sonido.</td></tr>
          </table>

          <h4>Emociones y recursos</h4>
          <table class="tabla-estudio">
            <tr><th>Emoción</th><th>Posibles recursos</th></tr>
            <tr><td>Calma</td><td>Líneas suaves, música lenta.</td></tr>
            <tr><td>Enojo</td><td>Trazos fuertes, golpes de tambor.</td></tr>
            <tr><td>Alegría</td><td>Colores vivos, ritmo rápido.</td></tr>
            <tr><td>Tristeza</td><td>Silencios, tonos oscuros.</td></tr>
          </table>

          <p>No hay reglas fijas: un mismo color puede significar cosas distintas según la cultura.</p>

          <h4>Memoria colectiva</h4>
          <p>Es el recuerdo que comparte un grupo. Une, da identidad y ayuda a transformar: recordar una injusticia sirve para que no se repita.</p>

          <h4>Pasos para crear</h4>
          <ul>
            <li>Sentir y observar.</li>
            <li>Elegir un lenguaje.</li>
            <li>Probar y equivocarse.</li>
            <li>Compartir.</li>
            <li>Conversar sobre lo que provocó.</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Pinta o compón, sin palabras, una emoción de esta semana. Que tu grupo diga qué siente antes de que tú lo expliques.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> La <strong>marimba</strong> acompaña fiestas y despedidas. A Corazón de Jesús Borraz Moreno, de Venustiano Carranza, se le atribuye la marimba de doble teclado (1897), que permite tocar todas las notas, como las teclas blancas y negras del piano.
          </div>
        `,
        actividades: [
          { pregunta: "El teatro es un lenguaje:", opciones: ["Escénico", "Plástico", "Numérico", "Químico"], correcta: "Escénico", explicacion: "Usa cuerpo, voz y espacio." },
          { pregunta: "La memoria colectiva es:", opciones: ["El recuerdo que comparte un grupo", "Un examen", "La memoria del celular", "Un olvido"], correcta: "El recuerdo que comparte un grupo", explicacion: "Da identidad y permite transformar." },
          { pregunta: "El significado de un color en el arte:", opciones: ["Cambia según la cultura", "Es siempre igual", "No existe", "Lo decide la ley"], correcta: "Cambia según la cultura", explicacion: "No hay reglas fijas." },
          { pregunta: "La marimba de doble teclado se atribuye a:", opciones: ["Corazón de Jesús Borraz Moreno", "Diego Rivera", "Jaime Sabines", "José Guadalupe Posada"], correcta: "Corazón de Jesús Borraz Moreno", explicacion: "La creó en Chiapas, hacia 1897." },
          { pregunta: "Equivocarse al crear:", opciones: ["Es parte del proceso", "Es motivo de burla", "Está prohibido", "Arruina todo"], correcta: "Es parte del proceso", explicacion: "Probar es aprender." }
        ]
      },
      {
        id: "fs5-2",
        proposito: "Propósito formativo 2",
        titulo: "Arte, Realidad y Expresión Política",
        icono: "📢",
        imagen: "linear-gradient(135deg, #115e59, #0f766e)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Expresión política no es propaganda de un partido: es <strong>tomar postura</strong> ante lo que afecta a tu comunidad.
          </div>

          <h4>Arte y realidad</h4>
          <p>Todo arte nace en una época. Puede mostrar, criticar, celebrar o imaginar otra forma de vivir.</p>

          <h4>Formas de expresión</h4>
          <table class="tabla-estudio">
            <tr><th>Forma</th><th>Ejemplo</th></tr>
            <tr><td>Mural</td><td>Pared que cuenta la historia del agua.</td></tr>
            <tr><td>Cartel y grabado</td><td>Campaña contra la violencia.</td></tr>
            <tr><td>Rap y son</td><td>Letra en lengua materna.</td></tr>
            <tr><td>Teatro foro</td><td>El público propone otro final.</td></tr>
            <tr><td>Fotografía y video</td><td>Mostrar un problema de la comunidad.</td></tr>
            <tr><td>Performance</td><td>Acción con el cuerpo en un lugar público.</td></tr>
          </table>

          <h4>Interacción social</h4>
          <p>El arte reúne, abre preguntas y permite hablar de lo difícil. En el <strong>teatro foro</strong>, creado por Augusto Boal, quien mira puede pasar a escena y cambiar la historia.</p>

          <h4>Planear una intervención artística</h4>
          <ul>
            <li>¿Qué problema nos importa?</li>
            <li>¿A quién hablamos?</li>
            <li>¿Qué queremos que piense o haga?</li>
            <li>¿Qué lenguaje usaremos?</li>
            <li>¿Tenemos permiso y es seguro?</li>
          </ul>

          <div class="nota-estudio alerta">
            <strong>⚠️ Cuidado:</strong> Pide permiso para pintar un muro o fotografiar personas. No expongas a víctimas ni te pongas en riesgo.
          </div>

          <h4>🛠️ Manos a la obra</h4>
          <p>En equipo diseñen un mural, un cartel o un rap sobre un problema local. Presenten el boceto y expliquen qué mensaje transmite.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Hay jóvenes de Chiapas que hacen rock y rap en <strong>tsotsil</strong>. El grupo Sak Tzevul, de Zinacantán, fusiona rock con música tradicional. Cantar en la propia lengua también es una postura.
          </div>
        `,
        actividades: [
          { pregunta: "La expresión política en el arte es:", opciones: ["Tomar postura ante lo que afecta a la comunidad", "Solo propaganda de partido", "Vender cuadros", "No opinar"], correcta: "Tomar postura ante lo que afecta a la comunidad", explicacion: "Puede criticar, celebrar o imaginar." },
          { pregunta: "El teatro foro fue creado por:", opciones: ["Augusto Boal", "Frida Kahlo", "Johan Huizinga", "Martha Nussbaum"], correcta: "Augusto Boal", explicacion: "El público participa en la escena." },
          { pregunta: "Antes de pintar un muro hay que:", opciones: ["Pedir permiso", "Esconderse", "Borrar la escuela", "Cobrar"], correcta: "Pedir permiso", explicacion: "Cuida a las personas y a la obra." },
          { pregunta: "Sak Tzevul es conocido por:", opciones: ["Fusionar rock con música tradicional tsotsil", "Jugar futbol", "Hacer películas mudas", "Vender café"], correcta: "Fusionar rock con música tradicional tsotsil", explicacion: "Es un grupo de Zinacantán." },
          { pregunta: "Una performance usa principalmente:", opciones: ["El cuerpo y la acción", "Solo texto impreso", "Fórmulas", "Números"], correcta: "El cuerpo y la acción", explicacion: "Ocurre en un lugar y un momento." }
        ]
      },
      {
        id: "fs5-3",
        proposito: "Propósito formativo 3",
        titulo: "Artistas que Transformaron su Realidad",
        icono: "🖼️",
        imagen: "linear-gradient(135deg, #0f766e, #115e59)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Muchas personas usaron su obra para <strong>denunciar injusticias</strong>. Recrear su obra ayuda a entender su tiempo y el tuyo.
          </div>

          <h4>Artistas y su contexto</h4>
          <table class="tabla-estudio">
            <tr><th>Artista</th><th>Contexto</th><th>Qué mostró</th></tr>
            <tr><td>José Guadalupe Posada</td><td>Porfiriato</td><td>Grabados críticos y calaveras.</td></tr>
            <tr><td>Rivera, Orozco y Siqueiros</td><td>Después de la Revolución</td><td>Murales sobre historia y pueblo.</td></tr>
            <tr><td>Taller de Gráfica Popular</td><td>Desde 1937</td><td>Carteles de causas sociales.</td></tr>
            <tr><td>Rosario Castellanos</td><td>México del siglo XX</td><td>La discriminación a mujeres e indígenas.</td></tr>
            <tr><td>FOMMA</td><td>Chiapas, desde los años noventa</td><td>Teatro de mujeres mayas.</td></tr>
          </table>

          <h4>Enfoque interseccional</h4>
          <p>Para entender una obra pregunta cómo se cruzan <strong>género, clase, origen étnico, edad o discapacidad</strong>: ¿quién habla?, ¿a quién muestra?, ¿quién falta?</p>

          <h4>Recrear no es copiar</h4>
          <ul>
            <li>Conocer la obra y su época.</li>
            <li>Encontrar la idea principal.</li>
            <li>Traerla a tu presente.</li>
            <li>Citar a su autora o autor.</li>
          </ul>

          <h4>Patrimonio vivo</h4>
          <p>El patrimonio incluye monumentos y también fiestas, lenguas, música y saberes. Cuidarlo no es congelarlo: puede renovarse para incluir a quienes antes quedaban fuera.</p>

          <h4>Respeto cultural</h4>
          <p>Copiar diseños de un pueblo para vender sin permiso ni pago es una injusticia. Los diseños tienen autoría colectiva.</p>

          <h4>🛠️ Manos a la obra</h4>
          <p>Elige una obra de la tabla y recréala con un tema actual de tu comunidad. Escribe cinco líneas: autor, época, idea original y tu cambio.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> <strong>Rosario Castellanos</strong> creció en Comitán y escribió <em>Balún Canán</em> (1957). Los <strong>parachicos</strong> de Chiapa de Corzo son Patrimonio Cultural Inmaterial de la Humanidad desde 2010.
          </div>
        `,
        actividades: [
          { pregunta: "José Guadalupe Posada es conocido por sus:", opciones: ["Grabados y calaveras", "Novelas", "Marimbas", "Películas"], correcta: "Grabados y calaveras", explicacion: "Criticó a la sociedad de su época." },
          { pregunta: "Balún Canán fue escrita por:", opciones: ["Rosario Castellanos", "Jaime Sabines", "Diego Rivera", "Elena Garro"], correcta: "Rosario Castellanos", explicacion: "Muestra la discriminación en Chiapas." },
          { pregunta: "El enfoque interseccional observa:", opciones: ["Cómo se cruzan género, clase, origen y otras condiciones", "Solo el color", "El precio de la obra", "El tamaño del cuadro"], correcta: "Cómo se cruzan género, clase, origen y otras condiciones", explicacion: "Ayuda a ver desigualdades." },
          { pregunta: "Recrear una obra es:", opciones: ["Traer su idea a tu presente citando al autor", "Copiarla y firmarla", "Romperla", "Venderla"], correcta: "Traer su idea a tu presente citando al autor", explicacion: "Implica comprensión y reconocimiento." },
          { pregunta: "Los parachicos son reconocidos por la UNESCO desde:", opciones: ["2010", "1910", "1950", "2022"], correcta: "2010", explicacion: "Son patrimonio cultural inmaterial." }
        ]
      },
      {
        id: "fs5-4",
        proposito: "Propósito formativo 4",
        titulo: "Arte para Conocerte",
        icono: "🪞",
        imagen: "linear-gradient(135deg, #115e59, #0f766e)",
        contenido: `
          <div class="nota-estudio">
            <strong>💡 Idea clave:</strong> Al crear descubres <strong>quién eres</strong>, de dónde vienes y cómo te relacionas con los demás.
          </div>

          <h4>Formas de explorar</h4>
          <table class="tabla-estudio">
            <tr><th>Expresión</th><th>Prueba esto</th></tr>
            <tr><td>Movimiento o danza</td><td>Muévete como el agua de tu río.</td></tr>
            <tr><td>Dibujo</td><td>Autorretrato sin ver el papel.</td></tr>
            <tr><td>Voz y sonido</td><td>Percusión con el cuerpo.</td></tr>
            <tr><td>Artes escénicas</td><td>Improvisar una escena sin palabras.</td></tr>
            <tr><td>De tu entorno</td><td>Bordado, marimba, tallado, cuento oral.</td></tr>
          </table>

          <h4>Identidad</h4>
          <p>Es lo que te hace ser tú: emociones, valores, lengua, familia, gustos, tradiciones. <strong>No es fija</strong>: cambia con tu historia y con tu época.</p>

          <h4>Dos caras de la identidad</h4>
          <table class="tabla-estudio">
            <tr><th>Personal</th><th>Cultural</th></tr>
            <tr><td>Mis gustos y emociones</td><td>Mi lengua y mi pueblo</td></tr>
            <tr><td>Mis metas</td><td>Fiestas y tradiciones</td></tr>
            <tr><td>Mis valores</td><td>Historia compartida</td></tr>
          </table>

          <h4>El cuerpo comunica</h4>
          <p>La postura, el gesto, la mirada y la distancia dicen mucho. En la danza y el teatro el cuerpo es la herramienta principal.</p>

          <h4>Crear en un ambiente seguro</h4>
          <ul>
            <li>Participar es voluntario.</li>
            <li>Nadie se burla.</li>
            <li>Se comenta la obra, no a la persona.</li>
            <li>Lo íntimo no se difunde sin permiso.</li>
          </ul>

          <h4>Para tu bitácora artística</h4>
          <ul>
            <li>¿Qué sentí al crear?</li>
            <li>¿Qué descubrí?</li>
            <li>¿Qué parte de mi cultura aparece?</li>
          </ul>

          <h4>🛠️ Manos a la obra</h4>
          <p>Arma un collage «Quién soy»: de un lado lo personal, del otro lo cultural y al centro lo que los une. Preséntalo solo si quieres.</p>
        `,
        ejemploChiapas: `
          <div class="ejemplo">
            <strong>📍 Contexto Chiapas:</strong> Los textiles de <strong>Los Altos</strong> guardan símbolos del cosmos, la milpa y los animales. Cada bordadora combina la tradición con su propia creatividad: identidad cultural y personal en una misma tela.
          </div>
        `,
        actividades: [
          { pregunta: "La identidad:", opciones: ["Cambia con tu historia y tu época", "Nunca cambia", "La decide otra persona", "Es solo un documento"], correcta: "Cambia con tu historia y tu época", explicacion: "Se construye durante la vida." },
          { pregunta: "La lengua y las fiestas son parte de la identidad:", opciones: ["Cultural", "Química", "Deportiva", "Digital"], correcta: "Cultural", explicacion: "Se comparten con un pueblo." },
          { pregunta: "En la danza, la herramienta principal es:", opciones: ["El cuerpo", "El lápiz", "La cámara", "El libro"], correcta: "El cuerpo", explicacion: "Comunica con movimiento." },
          { pregunta: "Para crear en un ambiente seguro:", opciones: ["Se comenta la obra, no a la persona", "Se permiten burlas", "Se obliga a todos", "Se publica todo"], correcta: "Se comenta la obra, no a la persona", explicacion: "Así hay confianza para expresarse." },
          { pregunta: "Los textiles de Los Altos:", opciones: ["Guardan símbolos del cosmos y la milpa", "No tienen significado", "Son de fábrica extranjera", "Son todos idénticos"], correcta: "Guardan símbolos del cosmos y la milpa", explicacion: "Unen tradición y creatividad." }
        ]
      }
    ]
  }
};
