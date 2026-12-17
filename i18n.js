// Spanish lives in index.html. English text is looked up by the Spanish
// string (whitespace collapsed); blocks with inline markup use data-i18n-html.

export const meta = {
  es: {
    labels: {
      home: "Inicio",
      projects: "Proyectos",
      "about-me": "Sobre mí",
      contact: "Contacto",
    },
    titles: {
      home: "Julian Castellanos | Desarrollador Unity y XR",
      projects: "Proyectos | Julian Castellanos",
      "about-me": "Sobre mí | Julian Castellanos",
      contact: "Contacto | Julian Castellanos",
    },
    descriptions: {
      home: "Portafolio de Julian Castellanos, desarrollador de videojuegos y realidad extendida (VR, AR, MR) con Unity y C# en Bogotá.",
      projects:
        "Videojuegos de Julian Castellanos en game jams y prototipos (Don´t look behind you, Swappy and Switch, Dungeon Onslaught y más), además de proyectos web.",
      "about-me":
        "Perfil, experiencia y habilidades de Julian Castellanos, desarrollador Unity con experiencia en videojuegos, realidad extendida y desarrollo web.",
      contact:
        "Contacta a Julian Castellanos por GitHub, LinkedIn o correo electrónico.",
    },
  },
  en: {
    labels: {
      home: "Home",
      projects: "Projects",
      "about-me": "About me",
      contact: "Contact",
    },
    titles: {
      home: "Julian Castellanos | Unity & XR Developer",
      projects: "Projects | Julian Castellanos",
      "about-me": "About me | Julian Castellanos",
      contact: "Contact | Julian Castellanos",
    },
    descriptions: {
      home: "Portfolio of Julian Castellanos, a game and extended reality (VR, AR, MR) developer working with Unity and C# in Bogotá.",
      projects:
        "Games by Julian Castellanos from game jams and prototypes (Don´t look behind you, Swappy and Switch, Dungeon Onslaught and more), plus web projects.",
      "about-me":
        "Profile, experience and skills of Julian Castellanos, a Unity developer with experience in games, extended reality and web development.",
      contact: "Reach Julian Castellanos on GitHub, LinkedIn or by email.",
    },
  },
};

const text = {
  // Navigation and shared controls
  "Saltar al contenido": "Skip to content",
  "Navegación principal": "Main navigation",
  "Sección anterior": "Previous section",
  "Sección siguiente": "Next section",
  Inicio: "Home",
  Proyectos: "Projects",
  "Sobre mí": "About me",
  Contacto: "Contact",
  Idioma: "Language",

  // Home
  "GitHub de Julian Castellanos": "Julian Castellanos on GitHub",
  "LinkedIn de Julian Castellanos": "Julian Castellanos on LinkedIn",
  "Juegos de Julian Castellanos en itch.io": "Julian Castellanos's games on itch.io",
  "1.er puesto en Realidad Extendida, SENASOFT 2024":
    "1st place in Extended Reality, SENASOFT 2024",

  // Projects
  "Tipo de proyecto": "Project type",
  Videojuegos: "Games",
  "Todo en itch.io": "All on itch.io",
  "Proyectos web": "Web projects",
  Destacado: "Featured",
  "Rol:": "Role:",
  "Programación · equipo de 3": "Programming · team of 3",
  "Ver en itch.io": "View on itch.io",
  "Ver repositorio": "View repository",
  "Proyecto anterior": "Previous project",
  "Proyecto siguiente": "Next project",
  plataformas: "platformer",
  cooperativo: "co-op",
  "prueba técnica": "technical test",
  inventario: "inventory",
  guardado: "save system",
  aventura: "adventure",
  "multijugador local": "local multiplayer",

  "Plataformero runner de misterio en pixel art 2.5D: un niño debe apagar todas las luces de su casa antes de llegar a la cama mientras un monstruo lo acecha en la oscuridad. Hecho en 100 horas con arte, música y sonido 100% propios.":
    "Mystery runner platformer in 2.5D pixel art: a boy must switch off every light in his house before reaching his bed while a monster stalks him in the dark. Made in 100 hours with 100% original art, music and sound.",
  "Juego multijugador cooperativo para dos personas en el mismo teclado: cada personaje salta y cambia de máscara para avanzar.":
    "Two-player co-op game on a shared keyboard: each character jumps and swaps masks to move forward.",
  "Prototipo de combate por oleadas hecho en 48 horas como prueba técnica para una entrevista, con inventario funcional y sistema de guardado que persiste los objetos recogidos.":
    "Wave-based combat prototype built in 48 hours as a technical test for a job interview, with a working inventory and a save system that keeps collected items.",
  "Aventura caótica y con humor: lleva a un personaje ebrio a su trabajo a tiempo, esquivando autos y trampas por la ciudad con controles torpes a propósito.":
    "Chaotic, funny adventure: get a drunk character to work on time, dodging cars and traps across the city with deliberately clumsy controls.",
  "Multijugador local hecho en 24 horas: recoge burbujas para crecer y saca a tu oponente de la bañera.":
    "Local multiplayer game made in 24 hours: collect bubbles to grow and knock your opponent out of the bathtub.",
  "Un ratón atrapado en una lavadora debe enfrentarse a un pato de hule, armado solo con un botón y una aguja, para escapar.":
    "A mouse trapped in a washing machine must face a rubber duck, armed only with a button and a needle, to escape.",
  "E-commerce de equipos de seguridad, proyecto final en grupo del bootcamp de Generation Colombia, con carrito de compras, autenticación y panel de administración.":
    "Safety equipment e-commerce, the team capstone project of the Generation Colombia bootcamp, with a shopping cart, authentication and an admin dashboard.",
  "Landing page de comida japonesa con temática anime, creada en una hackatón de 8 horas.":
    "Anime-themed Japanese food landing page, built in an 8-hour hackathon.",

  "Captura de Don´t look behind you: un niño en una calle nocturna pixel art mientras una sombra lo acecha":
    "Don´t look behind you screenshot: a boy on a pixel art street at night while a shadow stalks him",
  "Portada de Swappy and Switch con dos personajes enmascarados":
    "Swappy and Switch cover art with two masked characters",
  "Pantalla de inicio de Dungeon Onslaught: un caballero pixel art con un hacha en una mazmorra":
    "Dungeon Onslaught title screen: a pixel art knight with an axe in a dungeon",
  "Portada de Last Shot, I Swear con un personaje pixel art frente a una calle de Bogotá":
    "Last Shot, I Swear cover art with a pixel art character on a Bogotá street",
  "Portada de Bubble Duck con un pato de hule coronado y una esponja":
    "Bubble Duck cover art with a crowned rubber duck and a sponge",
  "Portada de Little Jack con pedazos de queso": "Little Jack cover art with pieces of cheese",
  "Interfaz de Safety for People en computadora, tablet y celular":
    "Safety for People interface on desktop, tablet and phone",
  "Landing page Sailor Food en laptop, tablet y celular":
    "Sailor Food landing page on laptop, tablet and phone",

  // About me
  "• Nombre": "• Name",
  "Desarrollador Unity y XR": "Unity & XR developer",
  "• Perfil": "• Profile",
  "• Ubicación": "• Location",
  "Secciones de sobre mí": "About me sections",
  Perfil: "Profile",
  Experiencia: "Experience",
  Habilidades: "Skills",
  "Perfil en formato HTML": "Profile as HTML",
  "Experiencia en formato Markdown": "Experience as Markdown",
  "Perfil: página anterior": "Profile: previous page",
  "Perfil: página siguiente": "Profile: next page",
  "Experiencia: página anterior": "Experience: previous page",
  "Experiencia: página siguiente": "Experience: next page",
  "Habilidades: página anterior": "Skills: previous page",
  "Habilidades: página siguiente": "Skills: next page",
  "Habilidades técnicas": "Technical skills",
  Habilidad: "Skill",
  Nivel: "Level",
  Categoría: "Category",
  Avanzado: "Advanced",
  Intermedio: "Intermediate",
  Datos: "Data",

  // Contact
  "Contactos anteriores": "Previous contacts",
  "Contactos siguientes": "Next contacts",
};

export const en = {
  text,
  html: {
    "profileCode": "<pre class=\"code sm:hidden\"><span class=\"code-line\"><span class=\"text-blue-400\">&lt;div</span> <span class=\"text-cyan-200\">class=</span><span class=\"text-orange-300\">\"about-me\"</span><span class=\"text-blue-400\">&gt;</span><span class=\"text-blue-400\">&lt;p&gt;</span></span><span class=\"code-line\"> I'm a software developer</span><span class=\"code-line\"> focused on building</span><span class=\"code-line\"> functional, intuitive</span><span class=\"code-line\"> and engaging digital</span><span class=\"code-line\"> products, from web</span><span class=\"code-line\"> applications to</span><span class=\"code-line\"> interactive environments.</span><span class=\"code-line\"> What sets me apart is</span><span class=\"code-line\"> understanding the why</span><span class=\"code-line\"> behind the technologies</span><span class=\"code-line\"> I use, which lets me</span><span class=\"code-line\"> learn quickly and adapt</span><span class=\"code-line\"> to new tools and</span><span class=\"code-line\"> environments. I enjoy</span><span class=\"code-line\"> solving problems,</span><span class=\"code-line\"> weighing alternatives</span><span class=\"code-line\"> and turning ideas into</span><span class=\"code-line\"> digital products that</span><span class=\"code-line\"> create value, whether</span><span class=\"code-line\"> as an application or as</span><span class=\"code-line\"> an interactive experience.</span><span class=\"code-line\"><span class=\"text-blue-400\">&lt;/p&gt;&lt;/div&gt;</span></span></pre><pre class=\"code hidden sm:block\"><span class=\"code-line\"><span class=\"text-blue-400\">&lt;div</span> <span class=\"text-cyan-200\">class=</span><span class=\"text-orange-300\">\"about-me\"</span><span class=\"text-blue-400\">&gt;</span></span><span class=\"code-line\">  <span class=\"text-blue-400\">&lt;p&gt;</span></span><span class=\"code-line\">    I'm a software developer focused on building</span><span class=\"code-line\">    functional, intuitive and engaging digital</span><span class=\"code-line\">    products, from web applications to interactive</span><span class=\"code-line\">    environments.</span><span class=\"code-line\">    What sets me apart is understanding the why</span><span class=\"code-line\">    behind the technologies I use, which lets me</span><span class=\"code-line\">    learn quickly and adapt to new tools and</span><span class=\"code-line\">    environments.</span><span class=\"code-line\">    I enjoy solving problems, weighing alternatives</span><span class=\"code-line\">    and turning ideas into digital products that</span><span class=\"code-line\">    create value, whether as an application</span><span class=\"code-line\">    or as an interactive experience.</span><span class=\"code-line\">  <span class=\"text-blue-400\">&lt;/p&gt;</span></span><span class=\"code-line\"><span class=\"text-blue-400\">&lt;/div&gt;</span></span></pre>",
    "experienceCode": "<pre class=\"code sm:hidden\"><span class=\"code-line\"><span class=\"text-red-400\"># Work Experience</span></span><span class=\"code-line\"><span class=\"text-yellow-400\">### Unity Developer</span></span><span class=\"code-line\"><span class=\"text-yellow-400\">**Innovatech VR** |</span></span><span class=\"code-line\"><span class=\"text-yellow-400\">*Sep 2025 – Jun 2026*</span></span><span class=\"code-line\">- Built VR, AR and MR</span><span class=\"code-line\">  apps for occupational</span><span class=\"code-line\">  safety training.</span><span class=\"code-line\">- Implemented reusable</span><span class=\"code-line\">  systems integrated</span><span class=\"code-line\">  with Meta XR.</span><span class=\"code-line\">- Worked in a</span><span class=\"code-line\">  multidisciplinary team</span><span class=\"code-line\">  with Git and agile.</span><span class=\"code-line\">---</span><span class=\"code-line\"><span class=\"text-yellow-400\">### Game Developer</span></span><span class=\"code-line\"><span class=\"text-yellow-400\">**Disruptive IT** |</span></span><span class=\"code-line\"><span class=\"text-yellow-400\">*Jul 2024 – May 2025*</span></span><span class=\"code-line\">- Created a multiplayer</span><span class=\"code-line\">  educational card game</span><span class=\"code-line\">  for math.</span><span class=\"code-line\">- Produced a 2D game</span><span class=\"code-line\">  focused on</span><span class=\"code-line\">  environmental education.</span><span class=\"code-line\">- Technical coordination</span><span class=\"code-line\">  with Git and agile.</span><span class=\"code-line\"><span class=\"text-red-300\">*SENASOFT 2024:*</span></span><span class=\"code-line\"><span class=\"text-red-300\">1st place in the</span></span><span class=\"code-line\"><span class=\"text-red-300\">Extended Reality category.</span></span></pre><pre class=\"code hidden sm:block\"><span class=\"code-line\"><span class=\"text-red-400\"># Work Experience</span></span><span class=\"code-line\"></span><span class=\"code-line\"><span class=\"text-yellow-400\">### Unity Developer</span></span><span class=\"code-line\"><span class=\"text-yellow-400\">**Innovatech VR** | *Sep 2025 – Jun 2026*</span></span><span class=\"code-line\">- Built VR, AR and MR applications for occupational</span><span class=\"code-line\">  health and safety training.</span><span class=\"code-line\">- Implemented reusable systems integrated with</span><span class=\"code-line\">  Meta XR.</span><span class=\"code-line\">- Worked in a multidisciplinary team using Git and</span><span class=\"code-line\">  agile methodologies.</span><span class=\"code-line\"></span><span class=\"code-line\">---</span><span class=\"code-line\"></span><span class=\"code-line\"><span class=\"text-yellow-400\">### Game Developer</span></span><span class=\"code-line\"><span class=\"text-yellow-400\">**Disruptive IT** | *Jul 2024 – May 2025*</span></span><span class=\"code-line\">- Created a multiplayer educational card game for</span><span class=\"code-line\">  math.</span><span class=\"code-line\">- Produced a 2D game focused on environmental</span><span class=\"code-line\">  education.</span><span class=\"code-line\">- Technical coordination with Git and agile</span><span class=\"code-line\">  methodologies.</span><span class=\"code-line\"></span><span class=\"code-line\"><span class=\"text-red-300\">*SENASOFT 2024:* 1st place in the Extended Reality</span></span><span class=\"code-line\"><span class=\"text-red-300\">category.</span></span></pre>",
    "homeTitle": "Hi! I'm Julian<span class=\"sr-only\">, Unity and XR developer, Bogotá, Colombia</span>",
    "intro": "Developer of games and <span class=\"text-accent\">virtual, augmented and mixed reality</span> experiences with <span class=\"text-accent\">Unity</span> and <span class=\"text-accent\">C#</span>. Experienced in XR apps with Meta XR, educational games and game jams, with a background in web development. Bogotá, Colombia.",
    "banner": "<span class=\"text-accent\">@@@  @@@  @@@  @@@  @@@  @@@@@@@  @@@ @@@              @@@     @@@  @@@  @@@@@@@\n@@@  @@@  @@@@ @@@  @@@  @@@@@@@  @@@ @@@             @@@      @@@  @@@  @@@@@@@@\n@@!  @@@  @@!@!@@@  @@!    @@!    @@! !@@            @@!       @@!  !@@  @@!  @@@\n!@!  @!@  !@!!@!@!  !@!    !@!    !@! @!!           !@!        !@!  @!!  !@!  @!@\n@!@  !@!  @!@ !!@!  !!@    @!!     !@!@!           @!!          !@@!@!   @!@!!@!\n!@!  !!!  !@!  !!!  !!!    !!!      @!!!          !!!            @!!!    !!@!@!\n!!:  !!!  !!:  !!!  !!:    !!:      !!:          !!:            !: :!!   !!: :!!\n:!:  !:!  :!:  !:!  :!:    :!:      :!:         ::!            :!:  !:!  :!:  !:!\n::::: ::   ::   ::   ::     ::       ::         ::              ::  :::  ::   :::\n : :  :   ::    :   :       :        :        : :               :   ::    :   : :\n</span>\n@@@@@@@   @@@@@@@@  @@@  @@@  @@@@@@@@  @@@        @@@@@@   @@@@@@@   @@@@@@@@  @@@@@@@\n@@@@@@@@  @@@@@@@@  @@@  @@@  @@@@@@@@  @@@       @@@@@@@@  @@@@@@@@  @@@@@@@@  @@@@@@@@\n@@!  @@@  @@!       @@!  @@@  @@!       @@!       @@!  @@@  @@!  @@@  @@!       @@!  @@@\n!@!  @!@  !@!       !@!  @!@  !@!       !@!       !@!  @!@  !@!  @!@  !@!       !@!  @!@\n@!@  !@!  @!!!:!    @!@  !@!  @!!!:!    @!!       @!@  !@!  @!@@!@!   @!!!:!    @!@!!@!\n!@!  !!!  !!!!!:    !@!  !!!  !!!!!:    !!!       !@!  !!!  !!@!!!    !!!!!:    !!@!@!\n!!:  !!!  !!:       :!:  !!:  !!:       !!:       !!:  !!!  !!:       !!:       !!: :!!\n:!:  !:!  :!:        ::!!:!   :!:        :!:      :!:  !:!  :!:       :!:       :!:  !:!\n :::: ::   :: ::::    ::::     :: ::::   :: ::::  ::::: ::   ::        :: ::::  ::   :::\n:: :  :   : :: ::      :      : :: ::   : :: : :   : :  :    :        : :: ::    :   : :\n"
  },
};
