/* ============================================
   DATOS DE LAS GENERACIONES
   ============================================ */
const generationsData = {
    gen1: {
        title: "Primera Generación",
        years: "1972 — 1983",
        description: `Los pioneros absolutos de los videojuegos domésticos. Antes de los cartuchos, 
            antes de los joysticks complejos, existían simples circuitos dedicados que proyectaban 
            puntos de luz en una pantalla de televisión. Esta generación sentó las bases de lo 
            que hoy conocemos como la industria de los videojuegos, demostrando que el entretenimiento 
            interactivo en casa era viable y deseable.`,
        image: "img/modal-gen1.jpg",
        consoles: [
            "Magnavox Odyssey (1972) — Primera consola doméstica de la historia",
            "Atari Pong (1975) — Popularizó los juegos arcade en el hogar",
            "Coleco Telstar (1976) — Competencia directa con múltiples variantes",
            "Binatone TV Master (1976) — Éxito en Europa con juegos integrados"
        ],
        games: [
            "Pong — El juego que lo inició todo",
            "Table Tennis (Odyssey) — Precursor del Pong",
            "Hockey (Odyssey) — Primeros juegos deportivos digitales",
            "Simon Says — Juegos de memoria electrónica"
        ],
        features: [
            "Gráficos en blanco y negro o muy pocos colores",
            "Sin microprocesador: circuitos lógicos dedicados",
            "Juegos integrados, sin posibilidad de cambio",
            "Controles simples con perillas o diales",
            "Conexión directa a antena de televisión"
        ]
    },
    gen2: {
        title: "Segunda Generación",
        years: "1976 — 1992",
        description: `La revolución de los cartuchos intercambiables cambió todo. Por primera vez, 
            una sola consola podía ofrecer decenas de juegos diferentes. El Atari 2600 dominó 
            los hogares estadounidenses, pero la saturación del mercado con títulos de baja calidad 
            provocó el crash de 1983, casi destruyendo la industria recién nacida.`,
        image: "img/modal-gen2.jpg",
        consoles: [
            "Atari 2600 (1977) — La consola más icónica de la era",
            "Intellivision (1980) — Primera consola de 16 bits",
            "ColecoVision (1982) — Gráficos arcade de calidad",
            "Atari 5200 (1982) — Sucesor potente del 2600",
            "Vectrex (1982) — Única consola con pantalla vectorial integrada"
        ],
        games: [
            "Pac-Man — La conversión más esperada (y decepcionante)",
            "Space Invaders — Definió el género shooter",
            "Pitfall! — El primer platformer moderno",
            "Adventure — Pionero de los juegos de mundo abierto",
            "E.T. the Extra-Terrestrial — Símbolo del exceso que causó el crash"
        ],
        features: [
            "Cartuchos intercambiables por primera vez",
            "Gráficos de 8 bits con paletas de colores limitadas",
            "Joystick de un solo botón como estándar",
            "Resolución de 160x192 píxeles típica",
            "Síntesis de sonido básica con chips POKEY y TIA"
        ]
    },
    gen3: {
        title: "Tercera Generación",
        years: "1983 — 2003",
        description: `Nintendo no solo salvó la industria del videojuego tras el crash de 1983: 
            la redefinió por completo. Con controles de cruceta direccional, botones A/B y juegos 
            de calidad inmaculada, el NES estableció estándares que aún hoy se siguen. Surgieron 
            franquicias que se convertirían en pilares culturales globales.`,
        image: "img/modal-gen3.jpg",
        consoles: [
            "Nintendo Entertainment System (1983) — Salvó la industria del videojuego",
            "Sega Master System (1985) — Fuerte en Europa, Brasil y Australia",
            "Atari 7800 (1986) — Último intento de Atari en consolas",
            "Nintendo Famicom (1983) — Versión japonesa del NES"
        ],
        games: [
            "Super Mario Bros. — El platformer que definió un género",
            "The Legend of Zelda — Primer mundo abierto en consola",
            "Metroid — Innovó con exploración no lineal",
            "Mega Man 2 — Perfeccionó la acción de desplazamiento lateral",
            "Final Fantasy — Inició la saga RPG más longeva"
        ],
        features: [
            "Cruceta direccional (D-pad) como estándar",
            "Botones A y B con funciones diferenciadas",
            "Bloqueo de licencias de terceros por Nintendo",
            "Gráficos de 8 bits con scroll suave",
            "Bandas sonoras memorables con chips de sonido dedicados"
        ]
    },
    gen4: {
        title: "Cuarta Generación",
        years: "1987 — 2004",
        description: `La guerra de las 16 bits fue el período más competitivo y creativo de la historia 
            de los videojuegos. SNES y Mega Drive se enfrentaron en una batalla épica por el mercado, 
            impulsando a los desarrolladores a crear obras maestras que aún hoy se consideran insuperables. 
            Fue la edad dorada de los RPGs japoneses y los platformers.`,
        image: "img/modal-gen4.jpg",
        consoles: [
            "Sega Mega Drive / Genesis (1988) — 'Genesis does what Nintendon't'",
            "Super Nintendo (1990) — Potencia técnica con Modo 7",
            "Neo Geo AES (1990) — Consola arcade de lujo en casa",
            "Sega CD / Mega CD (1991) — Primeros intentos con CDs",
            "PC Engine / TurboGrafx-16 (1987) — Popular en Japón"
        ],
        games: [
            "Sonic the Hedgehog — La respuesta de Sega a Mario",
            "Super Mario World — Platformer perfecto en 16 bits",
            "The Legend of Zelda: A Link to the Past — Obra maestra del diseño",
            "Final Fantasy VI — Narrativa madura en 2D",
            "Chrono Trigger — Viajes en el tiempo perfectamente ejecutados",
            "Street Fighter II — Revolucionó los juegos de lucha"
        ],
        features: [
            "Procesadores de 16 bits con mayor potencia",
            "Modo 7 del SNES para rotación y escalado",
            "Sonido estéreo de alta calidad (SNES)",
            "Cartuchos con chips adicionales (Super FX, SA-1)",
            "Marketing agresivo: 'Blast Processing' vs 'Play It Loud'"
        ]
    },
    gen5: {
        title: "Quinta Generación",
        years: "1993 — 2006",
        description: `El salto del 2D al 3D fue el cambio más radical en la historia de los videojuegos. 
            PlayStation demostró que los CDs eran el futuro con capacidad masiva y cinemáticas 
            de calidad. Nintendo 64 innovó con el joystick analógico y el multijugador local de 4 jugadores. 
            Surgieron géneros enteros que antes eran imposibles.`,
        image: "img/modal-gen5.jpg",
        consoles: [
            "Sony PlayStation (1994) — El gigante que cambió todo",
            "Nintendo 64 (1996) — Joystick analógico y 4 jugadores",
            "Sega Saturn (1994) — Potente pero compleja arquitectura",
            "3DO Interactive Multiplayer (1993) — Consola multimedia adelantada",
            "Atari Jaguar (1993) — Publicitada como primera consola de 64 bits"
        ],
        games: [
            "Final Fantasy VII — Popularizó los RPGs japoneses en Occidente",
            "Super Mario 64 — Definió los controles en 3D",
            "The Legend of Zelda: Ocarina of Time — Considerado el mejor juego de la historia",
            "Metal Gear Solid — Cinemáticas como películas",
            "Resident Evil — Inventó el survival horror moderno",
            "GoldenEye 007 — Revolucionó los shooters en consola"
        ],
        features: [
            "Transición del 2D al 3D poligonal",
            "CD-ROM: mayor capacidad y cinemáticas FMV",
            "Joystick analógico (Nintendo 64)",
            "Rumble Pak y force feedback",
            "Memoria interna para guardar partidas"
        ]
    },
    gen6: {
        title: "Actualidad",
        years: "2005 — Presente",
        description: `Los videojuegos se convirtieron en el entretenimiento más grande del planeta, 
            superando al cine y la música combinados. La actualidad abarca desde la séptima generación 
            (Xbox 360, PS3, Wii) hasta la novena (PS5, Xbox Series X/S, Switch). Hoy conviven el hardware 
            de última generación con el cloud gaming, la realidad virtual y los eSports como fenómeno global.`,
        image: "img/modal-gen6.jpg",
        consoles: [
            "PlayStation 5 (2020) — SSD ultrarrápido y ray tracing",
            "Xbox Series X/S (2020) — Potencia bruta y Game Pass",
            "Nintendo Switch (2017) — Híbrido portátil/sobremesa",
            "Steam Deck (2022) — PC gaming portátil",
            "Meta Quest 3 (2023) — VR accesible y mixto"
        ],
        games: [
            "The Legend of Zelda: Tears of the Kingdom — Libertad creativa absoluta",
            "Elden Ring — Open world de dificultad legendaria",
            "God of War Ragnarök — Narrativa cinematográfica",
            "Baldur's Gate 3 — RPG occidental de profundidad sin precedentes",
            "Minecraft — El juego más vendido de la historia",
            "Fortnite — El battle royale que definió una generación"
        ],
        features: [
            "Resoluciones 4K y 8K con ray tracing en tiempo real",
            "SSD ultrarrápidos que eliminan pantallas de carga",
            "Cloud gaming: juega sin hardware potente",
            "Realidad Virtual y Mixed Reality inmersivos",
            "Juegos como servicio, eSports y contenido en vivo",
            "Cross-play entre plataformas diferentes"
        ]
    }
};

/* ============================================
   CARRUSEL
   ============================================ */
const track = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const dotsContainer = document.getElementById('carouselDots');

let currentSlide = 0;
const totalSlides = slides.length;
let autoPlayInterval;

// Crear dots
slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Ir a slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateCarousel() {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoPlay();
}

function moveSlide(dir) {
    currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
    updateCarousel();
    resetAutoPlay();
}

function startAutoPlay() {
    autoPlayInterval = setInterval(() => moveSlide(1), 5000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

btnPrev.addEventListener('click', () => moveSlide(-1));
btnNext.addEventListener('click', () => moveSlide(1));

// Touch support para móvil
let touchStartX = 0;
track.addEventListener('touchstart', e => touchStartX = e.touches[0].clientX);
track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) moveSlide(diff > 0 ? 1 : -1);
});

updateCarousel();
startAutoPlay();

/* ============================================
   MODALES
   ============================================ */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalConsoles = document.getElementById('modalConsoles');
const modalGames = document.getElementById('modalGames');
const modalFeatures = document.getElementById('modalFeatures');

function openModal(genKey) {
    const data = generationsData[genKey];
    if (!data) return;

    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalBadge.textContent = data.years;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalConsoles.innerHTML = data.consoles.map(c => `<li>${c}</li>`).join('');
    modalGames.innerHTML = data.games.map(g => `<li>${g}</li>`).join('');
    modalFeatures.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Abrir modal al hacer clic en tarjeta o botón
document.querySelectorAll('.gen-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.gen));
});

// Cerrar modal
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
});

// Cerrar con Escape
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});