const miNumero = "51925987621"; 
const fechaReencuentro = new Date("July 25, 2026 00:00:00").getTime();

const categorias = [
    {
        id: "refugio", icono: "🕊️", titulo: "Soporte y Refugio", desc: "Apoyo real para cuando tengas un mal día.", bloqueado: false,
        cupones: [
            "Atención plena: 🍷 Una hora de conversación donde mi celular estará en modo avión para escucharte al 100%.",
            "Válvula de escape: 🌙 Llámame solo para quejarte de tu día. Cero consejos, solo te escucharé y te daré la razón.",
            "Recarga de seguridad: 📜 Un audio recordándote lo que has logrado hasta ahora y lo orgulloso que estoy de ti.",
            "Silencio compartido: ☕ Videollamada trabajando o estudiando juntos. Acompañarnos sin la presión de hablar.",
            "Escudo anti-estrés: 🛡️ Cuando todo salga mal, me encargo de hacerte reír o distraerte con un tema absurdo.",
            "Razones objetivas: ✒️ Una lista directa y sincera de 10 cosas que respeto y admiro de tu forma de ser.",
            "Pausa mental: ⏸️ Nos desconectamos y pasamos la tarde hablando de cualquier cosa que no sea responsabilidades.",
            "Tregua incondicional: 🏳️ En nuestra próxima discusión, bajo las armas y buscamos una solución, sin orgullo.",
            "Sinceridad total: 🗝️ Hazme una pregunta difícil y te responderé con la verdad, sin rodeos ni adornos.",
            "Voz de fondo: 🎙️ Te leeré algo, te contaré mi día o hablaré bajito hasta que logres dormirte.",
            "Desahogo sin juicios: 🫂 Cuéntame ese error o problema que te da vergüenza. Prometo cero críticas.",
            "Guardia nocturna: 🦉 Si tienes insomnio por ansiedad, me quedo despierto contigo hasta que te calmes.",
            "Espacio propio: 🚪 Un vale para pedir 'tiempo a solas' sin que yo me ofenda ni haga preguntas.",
            "Perspectiva externa: 🧠 Cuando estés sobrepensando, te daré mi punto de vista más objetivo para ayudarte a ver claro.",
            "Validación garantizada: ✅ Un día donde valido tus emociones. Si estás enojada, tienes derecho a estarlo.",
            "Ayuda práctica: 📚 Si tienes un tema difícil que estudiar o resolver, te ayudo a investigar o repasarlo.",
            "Recordatorio de prioridades: ⚓ Un mensaje firme cuando te exijas demasiado: tu salud mental va primero.",
            "Abogado del diablo (a tu favor): ⚖️ Defenderé tu postura en cualquier conflicto que hayas tenido hoy con otros.",
            "Check-in emocional: 📝 Me detengo a mitad del día para preguntarte en serio '¿cómo te sientes?' y escuchar la respuesta real.",
            "Soporte médico: 🩺 Una 'consulta' con tu futuro doctor favorito para recetarte descanso obligatorio."
        ]
    },
    {
        id: "distancia", icono: "🕰️", titulo: "Acortando Kilómetros", desc: "Para que la distancia no joda tanto.", bloqueado: false,
        cupones: [
            "Contexto histórico: ⏪ Te contaré con honestidad qué pensé de ti esa primera vez que jugamos en noviembre de 2023.",
            "Mi vista en directo: 📸 Te enviaré una foto sin filtros de lo que estoy haciendo o viendo en este preciso momento.",
            "Expediente confidencial: 🤫 Te contaré una anécdota real de mi vida que no suelo compartir con nadie.",
            "Cine sincronizado: 🥂 Le damos play a una película al mismo tiempo y la vamos comentando por WhatsApp.",
            "Logística del futuro: 🗺️ Nos sentamos a planear con fechas y presupuesto nuestro primer fin de semana juntos.",
            "Interrupción justificada: ⏳ Me llamas y, sin importar qué esté estudiando, te contesto por 5 minutos.",
            "Mi entorno: 🏙️ Haré videollamada mientras camino por la calle para que conozcas mi ruta real.",
            "Buenos días asegurado: 🌅 Mañana te despertarás con un mensaje largo contándote mis planes de hoy.",
            "Archivo fotográfico: 🎞️ Buscaré una foto mía de hace años y te contaré la historia real detrás de ella.",
            "Intercambio musical: 🎵 Me pasas una canción que te guste mucho, la escucho y te digo sinceramente qué opino.",
            "Delivery a futuro: 🍕 Un vale por tu comida favorita, pagada por mí, apenas confíes en darme tu dirección o nos veamos.",
            "Tour de mi cuarto: 🧹 Te muestro en videollamada cómo es mi espacio de estudio y dónde paso mis días.",
            "Diario compartido: 📖 Te mandaré un resumen honesto de mi día: lo bueno, lo malo y lo aburrido.",
            "Despertador humano: ⏰ Me pides que te llame a una hora exacta mañana para que no te quedes dormida.",
            "Jugando en serio: 🎮 Una partida en Dúo donde mi único objetivo táctico es que tú ganes.",
            "Pantalla compartida: 📱 Te comparto mi pantalla para ver videos de YouTube o TikTok juntos un rato.",
            "Voz sin texto: 📞 Un día entero donde solo nos comunicaremos por notas de voz. Cero texto.",
            "Planes a mediano plazo: 🗓️ Hablamos seriamente de qué queremos lograr individualmente este año y cómo apoyarnos.",
            "Presentación oficial: 🙋‍♂️ Te cuento detalladamente sobre mis amigos o mi familia para que vayas conociéndolos.",
            "Cuenta regresiva: ⏱️ Revisamos juntos el calendario y tachamos los días que faltan para el 25 de julio."
        ]
    },
    {
        id: "caprichos", icono: "⚜️", titulo: "Detalles y Caprichos", desc: "Cediéndote el control por hoy.", bloqueado: false,
        cupones: [
            "Letra y papel: ✉️ Te escribiré una nota a mano, sin tanta poesía pero muy sincera, y te pasaré la foto.",
            "Cesión de control: 👑 Tú eliges el tema de conversación de hoy y qué hacemos durante la videollamada.",
            "Respuesta prioritaria: ⚡ Por las próximas dos horas, dejaré el celular a mano para responderte al instante.",
            "Código de vestimenta: 👔 Dime qué color o qué camisa quieres que use en nuestra próxima llamada y me la pongo.",
            "Concesión directa: 🍷 Pídeme algo razonable que quieras que haga hoy y lo haré sin quejarme.",
            "Un poco de esfuerzo: 🌹 Intentaré escribirte algo bonito con mis propias palabras, sin copiar de internet.",
            "Arte dudoso: 🎨 Pídeme que dibuje algo en papel. El resultado probablemente te dé mucha risa.",
            "Menos ego, más risa: 🎭 Cumpliré un reto gracioso en cámara, aunque me dé algo de vergüenza.",
            "Bombardeo de memes: 💌 Te enviaré de golpe todos los memes o tiktoks que guardé pensando en ti.",
            "Cambio de planes: ⏱️ Dejo lo que esté haciendo para quedarme platicando contigo un buen rato.",
            "Elección de cena: 🍔 Tú decides qué pido o qué cocino yo para cenar hoy aquí en mi casa.",
            "Canción en vivo: 🎤 Te canto en videollamada. Prometo no tomármelo demasiado en serio ni intentar afinar.",
            "Noche de trivia: 🧠 Hacemos un test de personalidad de internet juntos o jugamos a preguntas y respuestas.",
            "Sin filtros: 🤳 Te mando una foto mía ahora mismo, sin arreglarme, recién despertado o estudiando.",
            "Apuesta pendiente: 🎲 Si alguna vez me ganas en una discusión o juego, este cupón vale por pagar la apuesta.",
            "Maratón de serie: 📺 Vemos juntos 3 capítulos de esa serie que a ti te gusta y a mí no tanto.",
            "Tu hobby: 🧩 Me explicas algo que te apasione y yo te presto atención genuina y hago preguntas.",
            "Veto de tema: 🚫 Tienes derecho a prohibir que hablemos de un tema específico (estudios, estrés) por todo el día.",
            "Crítica honesta: 🤔 Me pides mi opinión sobre algo (ropa, idea) y te digo la verdad, pero con tacto.",
            "Cita de estudio: 📚 Nos conectamos, tú haces tus cosas, yo avanzo con Medicina_OS y compartimos la productividad."
        ]
    },
    {
        id: "tension", icono: "🔥", titulo: "Tensión y Deseo", desc: "Hablando claro y directo.", bloqueado: false,
        cupones: [
            "Audio directo: 🎙️ Te mando un audio explicándote sin rodeos qué quiero hacerte la próxima vez que hablemos a solas.",
            "Tres preguntas: 🎲 Hazme 3 preguntas íntimas. Te responderé con la verdad, sin evadirlas.",
            "Descriptivo: 👔 Te cuento por chat, paso a paso, cómo me voy desvistiendo después de un día largo.",
            "Llamada nocturna: 🌙 Para esas noches en las que no podemos dormir y queremos hablar de cosas privadas.",
            "Confesión real: 🔥 Te digo claramente cuál es la fantasía que más se me cruza por la cabeza contigo.",
            "La foto específica: 📸 Te confieso cuál de tus fotos he mirado más de dos veces y qué me gusta de ella.",
            "Dirección en vivo: 🎬 En videollamada, me dices qué quieres que haga, cómo me mueva o qué quieres ver.",
            "Reto aceptado: 😈 Ponme un reto atrevido para cumplir ahora mismo. Sin dudar, lo hago.",
            "Punto débil: ⛓️ Te explico qué tono de voz usas o qué dices que me quita la concentración por completo.",
            "Distracción planificada: 📩 Mándame algo que sepas que me va a dejar desconcentrado mientras estudio.",
            "Ropa interior: 🩲 Te describo o te muestro sutilmente qué llevo puesto debajo de la ropa hoy.",
            "Memoria visual: 🧠 Te recuerdo, con detalles, esa vez que me mandaste algo que me dejó loco.",
            "Juego de roles ligero: 🎭 Ponemos un escenario por texto y vemos hasta dónde llega la conversación.",
            "Orden directa: 🗣️ Me das una instrucción clara y atrevida por mensaje y tengo que cumplirla.",
            "Evaluación de daños: 🌡️ Te cuento qué tanto efecto físico tiene sobre mí cuando decides provocarme.",
            "Confesión de celos: 👀 Te admito algo que me dio un poco de celos y que me había guardado.",
            "Mi lugar favorito: 🎯 Te confieso cuál es la parte de tu cuerpo que más me atrae en lo físico y por qué.",
            "Tensión acumulada: 🔋 Hablamos abiertamente de cuántas ganas tenemos de vernos y qué es lo primero que haremos.",
            "Pregunta incómoda: ❓ Tienes derecho a hacerme una pregunta sobre mis preferencias y responderé frontalmente.",
            "Solo voz: 📞 Apagamos las cámaras, cerramos los ojos y dejamos que solo la voz lleve el ritmo."
        ]
    },
    {
        id: "reencuentro", icono: "🔒", titulo: "El Día Cero", desc: "La realidad del 25 de julio.", bloqueado: true,
        cupones: [
            "El primer abrazo: 🫂 Un abrazo largo, real y fuerte en cuanto nos veamos, para asimilar que estamos frente a frente.",
            "Conociendo tu piel: 🤚 Tiempo para simplemente tocarte, recorrer tu espalda y sentir que eres real.",
            "Cuello y hombros: 💋 Mis besos enfocados en tu cuello para ayudarte a relajar los nervios de los primeros minutos.",
            "Puertas cerradas: 🛏️ Una mañana sin alarmas, sin salir del cuarto, para recuperar el tiempo perdido.",
            "Masaje real: 💆‍♂️ Aceite y mis manos en tu espalda para quitarte la tensión del viaje y la espera.",
            "Compartiendo postre: 🍓 Compramos algo que te guste y lo comemos juntos, sentados y sin prisas.",
            "Toma la iniciativa: ♟️ El momento exacto en el que tú decides acorralarme y besarme primero.",
            "Cortar la charla: 🤫 Si estoy hablando puras tonterías por los nervios, acércate y bésame para que me calle.",
            "De la mano: 🤝 Caminar juntos por la calle agarrados de la mano. Simple, directo y real.",
            "A puertas cerradas: 🗝️ El momento en que cumplimos de verdad esa fantasía de la que tanto hablamos por chat.",
            "Miradas sin filtro: 👀 Sentarnos frente a frente y sostenernos la mirada por un minuto sin reírnos.",
            "Mi ropa es tuya: 🧥 Si hace frío, te presto mi casaca y por fin te veo usarla en persona.",
            "Despertar juntos: ☀️ Abrir los ojos y que lo primero que vea sea a ti durmiendo a mi lado en la cama.",
            "Cita normal: ☕ Ir a tomar un café o comer, como una pareja normal, sin el peso de la distancia encima.",
            "Fotos juntos: 📸 Tomarnos nuestra primera foto real, nada de capturas de pantalla de videollamadas.",
            "Dormir abrazados: 💤 Pasar la noche entera abrazados, sintiendo la respiración del otro.",
            "Beso robado: 💋 Un beso de imprevisto mientras estás distraída haciendo cualquier otra cosa.",
            "Cero celulares: 📵 Nuestras primeras 4 horas juntos sin mirar la pantalla del celular ni una sola vez.",
            "Reconocimiento: 🔍 Detallarte de cerca: ver si eres más alta de lo que creía, tu olor real, tu textura.",
            "La promesa de volver: 🗓️ Antes de despedirnos, dejar fijada de una vez la fecha realista de nuestro próximo encuentro."
        ]
    }
];

let cuponesReclamados = JSON.parse(localStorage.getItem('brenda_cupones_real')) || [];

function guardarReclamado(idCupon) {
    cuponesReclamados.push(idCupon);
    localStorage.setItem('brenda_cupones_real', JSON.stringify(cuponesReclamados));
}

const gridCategorias = document.getElementById('grid-categorias');
const listaCupones = document.getElementById('lista-cupones');
const pantallaCat = document.getElementById('pantalla-categorias');
const pantallaCup = document.getElementById('pantalla-cupones');
const tituloCat = document.getElementById('titulo-categoria');

function cargarCategorias() {
    gridCategorias.innerHTML = '';
    const ahora = new Date().getTime();
    
    categorias.forEach((cat, index) => {
        if (cat.id === "reencuentro" && ahora >= fechaReencuentro) {
            cat.bloqueado = false;
            cat.icono = "✈️"; // Cambia a un avión cuando llega el día del viaje/encuentro
        }

        const div = document.createElement('div');
        div.className = `tarjeta-cat ${cat.bloqueado ? 'bloqueada' : ''}`;
        
        if (cat.bloqueado) {
            div.onclick = () => alert("Paciencia, mi amor. Esto recién se abre el 25 de julio. Falta menos. 🔒❤️");
        } else {
            div.onclick = () => abrirCategoria(index);
        }

        div.innerHTML = `
            <h3>${cat.icono} ${cat.titulo}</h3>
            <p>${cat.desc}</p>
        `;
        gridCategorias.appendChild(div);
    });
}

function abrirCategoria(index) {
    const cat = categorias[index];
    tituloCat.innerHTML = `${cat.icono} ${cat.titulo}`;
    listaCupones.innerHTML = '';

    cat.cupones.forEach((texto, i) => {
        const cuponId = `${cat.id}-${i}`;
        const yaReclamado = cuponesReclamados.includes(cuponId);
        
        const div = document.createElement('div');
        div.className = `cupon ${yaReclamado ? 'reclamado' : ''}`;
        div.id = cuponId;

        const textoBtn = yaReclamado ? 'Cobrado ✔️' : 'Reclamar';

        div.innerHTML = `
            <div class="cupon-texto">${texto}</div>
            <button class="btn-cobrar" onclick="cobrarCupon(event, '${cuponId}', '${texto}')">${textoBtn}</button>
        `;
        listaCupones.appendChild(div);
    });

    pantallaCat.classList.remove('activo');
    pantallaCat.classList.add('oculto');
    pantallaCup.classList.remove('oculto');
    pantallaCup.classList.add('activo');
    window.scrollTo(0, 0);
}

function volverCategorias() {
    pantallaCup.classList.remove('activo');
    pantallaCup.classList.add('oculto');
    pantallaCat.classList.remove('oculto');
    pantallaCat.classList.add('activo');
}

function cobrarCupon(e, idCupon, textoCupon) {
    e.stopPropagation();
    lanzarConfeti();

    guardarReclamado(idCupon);
    const divCupon = document.getElementById(idCupon);
    divCupon.classList.add('reclamado');
    divCupon.querySelector('.btn-cobrar').innerText = "Cobrado ✔️";

    setTimeout(() => {
        const mensaje = `Hola. Voy a cobrar este cupón:\n\n✨ "${textoCupon}" ✨\n\nTe toca cumplir.`;
        const url = `https://wa.me/${miNumero}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank');
    }, 1500);
}

function lanzarConfeti() {
    var count = 150;
    var defaults = { origin: { y: 0.7 }, zIndex: 9999, colors: ['#722F37', '#D4AF37', '#FFFFFF'] }; 
    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * particleRatio) }));
    }
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}

cargarCategorias();