// ==============================================================================
// 🎨 HISTORIAL DIARIO Y CONFIGURACIÓN - "HOLA NICKY" ❤️
// ==============================================================================
// Este archivo guarda la historia completa de todas las sorpresas diarias para Nicky.
//
// 📌 REGLA DE ORO PARA AGENTES Y DESARROLLADORES:
// - ¡NUNCA BORRES NI SOBRESCRIBAS DÍAS ANTERIORES!
// - Cada nuevo día se agrega como un nuevo objeto al final del arreglo `HISTORIAL_DIAS`.
// - De este modo, Nicky siempre ve la sorpresa más reciente al entrar ("HOY"), pero
//   puede presionar "⏪ Anterior" o abrir la "Cápsula de Recuerdos" para revivir
//   cualquier día anterior que le hayas dedicado.
// ==============================================================================

const CONFIG_MUSEO = {
  dedicadoA: "Nicky",
  artista: "Con todo mi amor",
  coleccion: "Galería de Momentos",
  lugar: "Un rincón solo para ti"
};

const HISTORIAL_DIAS = [
  // ----------------------------------------------------------------------------
  // 🏛️ DÍA 1: Declaración de Museo
  // ----------------------------------------------------------------------------
  {
    id: "dia-1",
    numero: 1,
    fecha: "2026-10-25",
    fechaLegible: "25 de Octubre, 2026",
    icono: "🏛️",
    badge: "Galería de Museo",
    titulo: "Declaración N° 1",
    experiencia: "museo", // Tipo de interfaz: Galería con marco realista
    tipo: "texto",
    textoPrincipal: "TE AMO",
    subtitulo: "Hoy, mañana y todos los días de mi vida.",
    tecnica: "Amor puro sobre lienzo digital",
    mensajeSecreto: "Eres lo más hermoso que me ha pasado en la vida. Gracias por existir ❤️",
    efectosSonoros: true,
    temaColor: "rose"
  },

  // ----------------------------------------------------------------------------
  // 🎟️ DÍA 2: Tarjeta Mágica de Raspar (Scratch-off Golden Ticket)
  // ----------------------------------------------------------------------------
  {
    id: "dia-2",
    numero: 2,
    fecha: "2026-10-26",
    fechaLegible: "26 de Octubre, 2026",
    icono: "🎟️",
    badge: "Ticket Dorado de Amor",
    titulo: "Raspa y Gana tu Sorpresa",
    experiencia: "raspa-y-gana", // Tipo de interfaz: Tarjeta interactiva de raspar
    subtitulo: "Desliza tu dedo sobre el billete dorado para rasparlo y descubrir tu sorpresa",
    instruccion: "Frota la zona dorada con tu dedo",
    tecnica: "Foil dorado interactivo y confeti de amor",
    premio: {
      badge: "✨ VALE OFICIAL DE AMOR CANJEABLE ✨",
      titulo: "UNA CITA MÁGICA Y CONSENTIMIENTO TOTAL",
      descripcion: "Válido por: Tu comida favorita + Un masaje relajante infinito + Todos los besos y abrazos que quieras hoy y siempre 💕",
      validez: "Vigencia: Ilimitada • Canjeable cuando tú quieras",
      codigo: "NICKY-AMOR-2026-INFINITO"
    },
    mensajeSecreto: "Te mereces el universo entero, mi vida. Este vale no tiene fecha de vencimiento y puedes cobrarlo cuantas veces quieras. Te amo con todo mi ser ❤️",
    efectosSonoros: true,
    temaColor: "gold"
  },

  // ----------------------------------------------------------------------------
  // 🫂 DÍA 3: Frasco de Besos & Abrazos Infinitos
  // ----------------------------------------------------------------------------
  {
    id: "dia-3",
    numero: 3,
    fecha: "2026-10-30",
    fechaLegible: "30 de Octubre, 2026",
    icono: "🫂",
    badge: "Frasco de Amor Infinito",
    titulo: "Frasco de Besos & Abrazos",
    experiencia: "frasco-abrazos", // Tipo de interfaz: Dispensador táctil de besos y abrazos
    subtitulo: "Hoy nada comprado con dinero: solo mis brazos, mis besos y mi cariño infinito para ti.",
    tecnica: "Ternura ilimitada, presencia y calor de hogar",
    mimos: [
      {
        icono: "🫂",
        titulo: "El Abrazo Refugio",
        descripcion: "Apoya tu cabecita en mi pecho, respira profundo y deja que yo te cuide y te mime un rato.",
        tipo: "abrazo"
      },
      {
        icono: "🌸",
        titulo: "Beso Suave en la Frente",
        descripcion: "Un beso tierno para borrar cualquier preocupación, cansancio o estrés que hayas tenido hoy.",
        tipo: "beso"
      },
      {
        icono: "🐻",
        titulo: "Abrazo de Oso Apapachador",
        descripcion: "De esos apretaditos que te juntan todas las piezas, te reinician el corazón y te hacen suspirar de alivio.",
        tipo: "abrazo"
      },
      {
        icono: "💋",
        titulo: "Lluvia de Besitos en la Cara",
        descripcion: "10 besitos rápidos seguidos en los cachetes y la nariz hasta hacerte sonreír.",
        tipo: "beso"
      },
      {
        icono: "🤍",
        titulo: "Mimo Silencioso de Cama",
        descripcion: "Estar acostados tapaditos en silencio, abrazados piel con piel, sintiendo que no hace falta nada más en el mundo.",
        tipo: "abrazo"
      },
      {
        icono: "💆‍♀️",
        titulo: "Caricias en el Cabello",
        descripcion: "Pasar mis dedos suavemente por tu pelo hasta que te dé sueño y te quedes en paz absoluta.",
        tipo: "mimo"
      },
      {
        icono: "🦥",
        titulo: "Abrazo de Koala",
        descripcion: "Subirte a upa o rodearme con tus brazos y quedarte pegadita a mí todo el tiempo que quieras.",
        tipo: "abrazo"
      },
      {
        icono: "✨",
        titulo: "Beso en los Ojos Cerrados",
        descripcion: "Un beso suave en cada párpado para que descanses tranquila sabiendo que estoy cuidándote.",
        tipo: "beso"
      },
      {
        icono: "🕊️",
        titulo: "Abrazo de Paz Profunda",
        descripcion: "Un abrazo largo sin apuro, donde el mundo exterior se apaga y solo existimos tú y yo.",
        tipo: "abrazo"
      },
      {
        icono: "💖",
        titulo: "Beso en la Mano Mirándote",
        descripcion: "Tomar tu manito, darle un beso tierno en los nudillos y recordarte lo hermosa que eres.",
        tipo: "beso"
      }
    ],
    mensajeSecreto: "Hoy no quiero invitarte a ningún lugar ni darte nada que se compre con dinero. Hoy quiero regalarte lo más valioso y sincero que tengo: mis brazos cuando necesites calma, mis besos para recordarte lo hermosa que eres, y mi amor incondicional para cuidarte siempre. Te amo con toda mi alma ❤️",
    efectosSonoros: true,
    temaColor: "warm-rose"
  },

  // ----------------------------------------------------------------------------
  // 🎃 DÍA 4: Noche de Halloween - El Caldero Encantado de Amor
  // ----------------------------------------------------------------------------
  {
    id: "dia-4",
    numero: 4,
    fecha: "2026-10-31",
    fechaLegible: "31 de Octubre, 2026",
    icono: "🎃",
    badge: "Noche de Brujas & Hechizos",
    titulo: "El Caldero Encantado",
    experiencia: "halloween-caldero", // Tipo de interfaz: Caldero interactivo y Dulce o Travesura
    subtitulo: "Revuelve la poción para revelar un hechizo o elige tu Dulce o Travesura",
    tecnica: "Poción mágica de amor, misterio y mimos nocturnos",
    hechizos: [
      {
        icono: "🦇",
        titulo: "Protección Contra Sustos",
        descripcion: "Si vemos una película espeluznante o escuchas un ruido en la oscuridad, tienes pase libre para saltar a mis brazos y esconder tu carita en mi cuello.",
        tipo: "hechizo"
      },
      {
        icono: "🎃",
        titulo: "Embrujo de Besitos de Calabaza",
        descripcion: "Un hechizo inevitable: quedas formalmente condenada a recibir besos en las mejillas y la nariz hasta que no des más de la risa.",
        tipo: "hechizo"
      },
      {
        icono: "👻",
        titulo: "Fantasmita de Mimos",
        descripcion: "Me aparezco misteriosamente a tu lado solo para abrazarte por la espalda, envolverte en una manta y darte calorcito.",
        tipo: "hechizo"
      },
      {
        icono: "🔮",
        titulo: "El Oráculo del Destino",
        descripcion: "Miro mi bola de cristal y veo con total claridad... que estás destinada a ser la persona más cuidada, mimada y amada de toda esta noche.",
        tipo: "hechizo"
      },
      {
        icono: "🕯️",
        titulo: "Refugio a la Luz de las Velas",
        descripcion: "Estar juntitos entre sábanas abrigadas, hablando en susurros y sintiendo que ningún fantasma ni monstruo se atreve a molestarte.",
        tipo: "hechizo"
      },
      {
        icono: "🍬",
        titulo: "Poción Dulce Antiestrés",
        descripcion: "Ingredientes: un masaje suave en los hombros, caricias en las manos y una dosis infinita de tranquilidad solo para ti.",
        tipo: "hechizo"
      },
      {
        icono: "🌙",
        titulo: "Hechizo de Luna Llena",
        descripcion: "No importa qué tan oscura esté la noche: mis brazos siempre van a ser tu rincón más seguro, luminoso y lleno de paz.",
        tipo: "hechizo"
      },
      {
        icono: "🕷️",
        titulo: "Telaraña de Cariño",
        descripcion: "Quedas atrapada en una red de abrazos apretaditos de la que es absolutamente imposible escapar hoy.",
        tipo: "hechizo"
      }
    ],
    dulces: [
      "🍬 ¡Dulce otorgado! Eres más dulce que una tonelada de caramelos.",
      "🍫 Chocolate mágico: Válido por 10 besitos sorpresa sin aviso previo.",
      "🍭 Chupetín de amor: Tienes garantizada una sonrisa mía cada vez que me mires.",
      "🧁 Pastelito encantado: Te ganaste un apapacho extra largo hoy."
    ],
    travesuras: [
      "🎃 ¡Buuu! La travesura es que estoy irremediablemente embrujado de ti y no hay antídoto que me salve.",
      "🦇 ¡Susto tierno! Un murciélago mensajero acaba de robarte un beso volador.",
      "👻 ¡Aparición sorpresa! Prometo espantar a cualquier monstruo que intente quitarte la paz.",
      "🕸️ ¡Caíste en la trampa! Ahora tienes que darme un abrazo largo de oso."
    ],
    mensajeSecreto: "Dicen que en Halloween los espíritus buscan un refugio en el mundo terrenal, pero yo ya encontré el mío hace tiempo: tu sonrisa y tus abrazos. No hay truco ni brujería en este mundo que se compare con la magia que siento cada vez que estoy contigo. Si alguna vez te da miedo la oscuridad, acuérdate de que siempre voy a estar acá para cuidarte, abrazarte bien fuerte y recordarte que eres mi persona favorita en todo el universo. Feliz noche de Halloween, mi brujita hermosa. Te amo eternamente ❤️🎃",
    efectosSonoros: true,
    temaColor: "halloween"
  },

  // ----------------------------------------------------------------------------
  // 🥂 DÍA 5: Aniversario 2 Años y 10 Meses - Nuestra Historia en 3 Momentos
  // ----------------------------------------------------------------------------
  {
    id: "dia-5",
    numero: 5,
    fecha: "2026-11-01",
    fechaLegible: "1 de Noviembre, 2026",
    icono: "🥂",
    badge: "2 Años y 10 Meses Juntos",
    titulo: "Nuestra Historia en 3 Momentos",
    experiencia: "album-aniversario", // Tipo de interfaz: Álbum Polaroid interactivo de 1 a 3
    subtitulo: "34 meses caminando a la par... Tocá del 1 al 3 para revivir nuestra historia.",
    tecnica: "Fotografía, complicidad y 2 años y 10 meses de amor incondicional",
    momentos: [
      {
        numero: 1,
        etiqueta: "1. Donde arrancó todo",
        foto: "./assets/images/1_1_11.jpg",
        pieFoto: "El comienzo de la historia más linda",
        titulo: "Mirá lo que éramos y todo lo que empezó acá",
        mensaje: "Parece que fue ayer cuando empezamos a escribir esto juntos. Desde las primeras miradas, las primeras charlas y esas sonrisas cómplices, supe que con vos todo iba a ser distinto. Gracias por regalarme este comienzo tan perfecto.",
        fechaMomento: "El punto de partida"
      },
      {
        numero: 2,
        etiqueta: "2. Creciendo a la par",
        foto: "./assets/images/2_1_11.jpg",
        pieFoto: "Compañeros de vida en cada paso",
        titulo: "Cada momento al lado tuyo es un golazo",
        mensaje: "Pasaron los meses y cada día me enamoro un poco más de vos. De tu forma de mirarme, de tus mates, de tus abrazos que me reinician la vida y de cómo nos bancamos en cada una. No hay equipo más lindo ni mejor refugio que estar con vos.",
        fechaMomento: "Construyendo nuestro mundo"
      },
      {
        numero: 3,
        etiqueta: "3. ¡Felices 2 años y 10 meses!",
        foto: "./assets/images/3_1_11.jpg",
        pieFoto: "34 meses juntos y una vida por delante",
        titulo: "¡Felices 2 años y 10 meses, amor de mi vida!",
        mensaje: "¡2 años y 10 meses, mi reina hermosa! 34 meses eligiéndote todos los días. Sos mi hogar, mi cable a tierra y la mujer de mi vida. Brindo por todo lo que construimos, por cada risa compartida y por el futuro hermoso que nos espera. Te amo con el alma entera ❤️🥂",
        fechaMomento: "Hoy y para siempre"
      }
    ],
    mensajeSecreto: "Felices 2 años y 10 meses, amor de mi vida. No te das una idea de lo feliz que me hace tenerte al lado todos los días. Sos mi compañera de vida, mi refugio y lo más lindo que me pasó en el universo. Gracias por cada beso, por cada charla hasta tarde, por bancarme siempre y por hacerme sentir el tipo más afortunado del planeta. Te amo con todo mi corazón y con toda mi alma, hoy y siempre ❤️🥂",
    efectosSonoros: true,
    temaColor: "anniversary"
  },

  // ----------------------------------------------------------------------------
  // 🌌 DÍA 6: 500+ KM DE DISTANCIA - El Mismo Cielo Estrellado
  // ----------------------------------------------------------------------------
  {
    id: "dia-6",
    numero: 6,
    fecha: "2026-11-10",
    fechaLegible: "10 de Noviembre, 2026",
    icono: "🌌",
    badge: "500+ KM • EL MISMO CIELO",
    titulo: "El Puente de Estrellas",
    experiencia: "cielo-distancia", // Interfaz interactiva de constelación estelar a 500+ km
    subtitulo: "Nos separan más de 500 km, pero levantá la mirada: estamos bajo el mismo cielo azul noche.",
    tecnica: "Noche estrellada, señales cósmicas y amor a prueba de kilómetros",
    kmDistancia: "500+",
    mensajesEstelares: [
      {
        icono: "💫",
        titulo: "El Mismo Cielo",
        texto: "Mirá para arriba un segundo: esa misma luna y las estrellas que ves vos desde allá, las estoy mirando yo acá pensando en vos."
      },
      {
        icono: "🚀",
        titulo: "500 km No Son Nada",
        texto: "Son más de 500 kilómetros de ruta, pero en mi cabeza y en mi corazón estás acá al lado mío todo el día."
      },
      {
        icono: "💌",
        titulo: "Beso Teledirigido",
        texto: "Acaba de salir un beso volando a la velocidad de la luz. Calculo que en 0.2 segundos te impacta en los labios."
      },
      {
        icono: "🫂",
        titulo: "Abrazo Satelital",
        texto: "Cerrá los ojos e imaginate que te estoy envolviendo fuerte en mis brazos. Ninguna distancia nos puede quitar eso."
      },
      {
        icono: "✨",
        titulo: "Un Día Menos",
        texto: "Cada hora que pasa es un pasito más cerca de volver a tenerte enfrente, abrazarte y no soltarte por horas."
      },
      {
        icono: "🌌",
        titulo: "Noche Estrellada Para Vos",
        texto: "Elegí el azul más profundo del universo para recordarte que sos la estrella que más brilla en mi vida, che hermosa."
      }
    ],
    mensajeSecreto: "Che mi amor, sé que hoy nos separan más de 500 kilómetros y que la distancia a veces se hace sentir, pero quiero que te acuerdes siempre de algo: no hay ruta, mapa ni kilómetros en este planeta que puedan alejarte de mí. Cada vez que me extrañes, mirá este cielo azul noche... estamos respirando el mismo aire, compartiendo las mismas estrellas y latiendo al mismo ritmo. Falta menos para vernos y llenarte de besos. Te amo con toda mi alma, hoy más que nunca ❤️🌌",
    efectosSonoros: true,
    temaColor: "midnight-stars"
  },

  // ----------------------------------------------------------------------------
  // ⚡ DÍA 7: ¡Volví! Reactivando el Amor Acumulado
  // ----------------------------------------------------------------------------
  {
    id: "dia-7",
    numero: 7,
    fecha: "2026-11-26",
    fechaLegible: "26 de Noviembre, 2026",
    icono: "⚡",
    badge: "¡VOLVÍ! • AMOR ACUMULADO",
    titulo: "Reactivando el Amor",
    experiencia: "reactivacion-amor", // Interfaz de recarga de batería de amor y compensación de mimos
    subtitulo: "Pasaron varios días sin sorpresa por acá, ¡pero el amor acumulado está al 1000%!",
    tecnica: "Cero excusas, ganas acumuladas y amor incondicional",
    descargas: [
      {
        icono: "🥰",
        titulo: "Perdón por la colgada, che",
        texto: "Pasaron unos días sin sorpresa nueva en la web, ¡pero mirá si me iba a olvidar de mi persona favorita en el universo!"
      },
      {
        icono: "💭",
        titulo: "Te pensé todos los días",
        texto: "La página habrá estado en pausa, pero en mi cabeza y en mi corazón estuviste presente."
      },
      {
        icono: "📈",
        titulo: "Intereses Acumulados",
        texto: "Por ley del corazón, cada día que no hubo sorpresa suma el doble de besos, abrazos y mimos para cobrar cuando quieras."
      },
      {
        icono: "🔋",
        titulo: "Batería al 1000%",
        texto: "Tengo tantas ganas de verte, de darte un abrazo apretado y de llenarte la cara de besos que ya no me entran en el pecho."
      },
      {
        icono: "💖",
        titulo: "Compensación Oficial",
        texto: "Vale por una dosis extra de atención, paciencia infinita y recordarte lo hermosa que sos todo el tiempo."
      },
      {
        icono: "🚀",
        titulo: "Sistema Reactivado",
        texto: "Volvimos y no nos frena nadie. Gracias por bancarme siempre con esa sonrisa que me desarma por completo."
      }
    ],
    mensajeSecreto: "Che mi amor, sé que pasaron varios días sin que te prepare una sorpresa nueva por acá y te pido perdón por la colgada. Pero te juro que no hubo un solo día, ni una sola hora, en la que no estuvieras en mi cabeza y en mi corazón. Esta paginita puede haber estado en pausa unos días, pero lo que siento por vos no frena nunca: al revés, cada día que pasa te amo más, te elijo más y tengo más ganas de abrazarte bien fuerte. Gracias por ser tan compañera, por tu paciencia y por hacerme tan feliz. Te amo con locura, hoy y siempre ❤️⚡",
    efectosSonoros: true,
    temaColor: "reactivacion-blue"
  },

  // ----------------------------------------------------------------------------
  // 🎼 DÍA 8: 2 Años y 11 Meses — "Sinfonía en Azul Noche" (Arte, Pintura & Música)
  // ----------------------------------------------------------------------------
  {
    id: "dia-8",
    numero: 8,
    fecha: "2026-12-01",
    fechaLegible: "1 de Diciembre, 2026",
    icono: "🎼",
    badge: "2 AÑOS Y 11 MESES • SINFONÍA EN AZUL NOCHE",
    titulo: "Sinfonía en Azul Noche",
    experiencia: "sinfonia-nocturna",
    subtitulo: "2 años y 11 meses pintando nuestro propio cielo",
    movimientos: [
      {
        numeroRomano: "I",
        tempo: "Adagio con amor",
        titulo: "Preludio en tu Mirada",
        foto: "./assets/images/pareja1.jpg",
        texto: "Hay pinceladas que no necesitan explicación. Desde que llegaste, le pusiste color al cielo entero y me enseñaste que el hogar no es un lugar, sos vos.",
        acorde: [293.66, 369.99, 440.00, 587.33] // D Major arpeggio
      },
      {
        numeroRomano: "II",
        tempo: "Allegretto",
        titulo: "Vals de Nuestras Risas",
        foto: "./assets/images/pareja2.jpg",
        texto: "Cada charla eterna, cada risa que nos sale sin querer y cada abrazo que nos reinicia el alma. Si nuestra historia fuera música, sería mi canción favorita en loop.",
        acorde: [246.94, 293.66, 369.99, 493.88] // Bm7 arpeggio
      },
      {
        numeroRomano: "III",
        tempo: "Andante cantabile",
        titulo: "Bajo el Mismo Azul Noche",
        foto: "./assets/images/pareja3.jpg",
        texto: "En tu azul noche favorito, ahí donde brillan todas nuestras noches juntos. No importa qué tan oscuro esté afuera: con vos al lado siempre hay luz.",
        acorde: [196.00, 246.94, 293.66, 440.00] // Gmaj9 arpeggio
      },
      {
        numeroRomano: "IV",
        tempo: "Finale maestoso",
        titulo: "Crescendo: 2 Años y 11 Meses",
        foto: "./assets/images/2_1_11.jpg",
        texto: "Treinta y cinco meses eligiéndonos, bancándonos y creciendo juntos. Y lo más lindo de esta obra es que recién estamos por el primer acto. Te amo con locura.",
        acorde: [220.00, 277.18, 329.63, 440.00, 587.33] // A -> D resolution
      }
    ],
    mensajeSecreto: "Felices 2 años y 11 meses!! Gracias por ser mi compañera. Ya falta nada para los 3 años!! Te amo ❤️🎼🌌",
    efectosSonoros: true,
    temaColor: "sinfonia-noche"
  }
];

// Compatibilidad retroactiva por si algún script antiguo accede a CONFIG_OBRAS
const CONFIG_OBRAS = {
  museo: CONFIG_MUSEO,
  obraDeHoy: HISTORIAL_DIAS[HISTORIAL_DIAS.length - 1],
  obrasPorFecha: {}
};

// Exportar al objeto global de ventana
window.CONFIG_MUSEO = CONFIG_MUSEO;
window.HISTORIAL_DIAS = HISTORIAL_DIAS;
window.CONFIG_OBRAS = CONFIG_OBRAS;
