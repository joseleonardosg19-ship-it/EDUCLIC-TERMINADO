/* ============================================================
   EDUCLIC — script.js 
   ========================================================== */
/*loader cargando*/

function showLoader() {
  document.getElementById("loader").classList.remove("hidden");
}

function hideLoader() {
  document.getElementById("loader").classList.add("hidden");
}

/*botón salir */
function openLogoutModal() {
  document.getElementById("logout-modal").classList.remove("hidden");
}

function closeLogoutModal() {
  document.getElementById("logout-modal").classList.add("hidden");
}

function initLogoutModal() {
  const btnConfirmLogout = document.getElementById("btn-confirm-logout");
  const btnCancelLogout = document.getElementById("btn-cancel-logout");

  if (btnConfirmLogout) {
    btnConfirmLogout.addEventListener("click", function () {
      // Limpiar estado
      appState.loggedUser = "";
      appState.currentCategory = "";
      appState.currentCourse = null;
      loginAttempts = 0;

      // Cerrar modal y volver al login
      closeLogoutModal();
      showView("view-login");
      console.log("✅ Sesión cerrada");
    });
  }

  if (btnCancelLogout) {
    btnCancelLogout.addEventListener("click", function () {
      closeLogoutModal();
    });
  }
}
``

/*Funcion glenn*/
const API_URL = "https://6a14e37d91ff9a63de071b64.mockapi.io/api/v1/leccion";

async function cargarEquipo() {

  try {

    const response = await fetch(API_URL);

    const data = await response.json();

    console.log(data);

    const container =
      document.getElementById("api-cards-container");
    container.classList.add("courses-grid");

    container.innerHTML = data.map(persona => `

      <div class="course-card">

        <div class="course-main">

          <img 
            src="${persona.avatar}" 
            alt="${persona.Titulo}"
            width="120"
            style="border-radius: 12px;"
          >

          <h3>${persona.Titulo}</h3>

          <p>${persona.Contenido}</p>

          <span class="course-price">
            ⏱ ${persona.Duracion} min
          </span>

          <br><br>

          <a href="${persona.url}" target="_blank">
            Ver lección
          </a>

        </div>

      </div>

    `).join("");

  } catch (error) {

    console.error("Error cargando API:", error);

  }

}


/*funcion Tania*/
function renderUsuarios(data) {

  const container = document.getElementById("usuario-container");

  container.innerHTML = ""; // limpia

  container.className = "courses-grid"; // mismo diseño que Glenn

  data.forEach(persona => {

    const card = document.createElement("div");

    card.className = "course-card";

    card.innerHTML = `
      <div class="course-main">

        <span class="course-icon">
          👩‍💻
        </span>

        <h3>${persona.name}</h3>

        <p>${persona.email}</p>

        <span class="course-price">
          Role: ${persona.roleId}
        </span>

      </div>
    `;

    container.appendChild(card);

  });

}

/*funcion Jose*/

function renderJose(data) {

  const container = document.getElementById("jose-container");

  container.innerHTML = "";
  container.className = "courses-grid";

  data.forEach(item => {

    const card = document.createElement("div");
    const completado = Math.random() > 0.5;

    card.className = "course-card";

    card.innerHTML = `
      <div class="course-main">

        <span class="course-icon">
  ${completado
        ? "✅"
        : ["📘", "📗", "📙", "📒"][item.LeccionId.match(/\d+/)[0] % 4]

      }
</span>


      <h3>Lección ${item.LeccionId.split(" ").pop()}</h3>

        
<p>
 Estado: ${completado ? "✅ Completado" : "⏳ En progreso"}
</p>


        
<span class="course-price">
  ${item.Fech_Completado || "Sin fecha"}
</span>


      </div>
    `;

    container.appendChild(card);

  });

}
//esta es la función que llama la API de Jose
async function cargarJose() {

  try {

    const response = await fetch("https://6a10f43f3e35d0f37ee2e929.mockapi.io/Educlic/ProgresoLeccion");
    const data = await response.json();

    console.log("Datos Jose:", data);

    renderJose(data); // 👈 aquí conecta con tu render

  } catch (error) {
    console.error("Error al cargar Jose:", error);
  }

}
``


// ✅ ESTA ES LA FUNCIÓN QUE LLAMA LA API de Tania 
async function cargarUsuarios() {

  try {

    const response = await fetch("https://6a03dbbc2afe8349b4b58ebc.mockapi.io/api/v1/Usuario");
    const data = await response.json();

    console.log("Datos recibidos:", data);

    renderUsuarios(data); // 👈 esto pinta las cards

  } catch (error) {
    console.error("Error:", error);
  }

}


/* evento click  para traer la info de la api*/

const cardGlenn = document.getElementById("card-glenn");

if (cardGlenn) {
  cardGlenn.addEventListener("click", function () {
    showView("view-glenn");
  });
}

const cardTania = document.getElementById("card-tania");

if (cardTania) {
  cardTania.addEventListener("click", function () {

    console.log("CLICK TANIA ✅");

    showView("view-tania");

    cargarUsuarios(); // 👈 dispara todo

  });
}


const cardJose = document.getElementById("card-jose");

if (cardJose) {
  cardJose.addEventListener("click", function () {
    showView("view-jose");

    // 🔥 ESTO ES LO QUE TE FALTA
    cargarJose();

  });
}


/* boton para volver de las cards individuales a la vista del equipo */

const backFromGlenn =
  document.getElementById("back-from-glenn");
if (backFromGlenn) {

  backFromGlenn.addEventListener("click", function () {

    showView("view-equipo");

  });


  const backFromTania = document.getElementById("back-from-tania");

  if (backFromTania) {
    backFromTania.addEventListener("click", function () {
      showView("view-equipo");
    });
  }

  const backFromJose = document.getElementById("back-from-jose");

  if (backFromJose) {
    backFromJose.addEventListener("click", function () {
      showView("view-equipo");
    });
  }

}

/*boton para el fech */

const btnFetchApi =
  document.getElementById("btn-fetch-api");

if (btnFetchApi) {

  btnFetchApi.addEventListener("click", function () {

    cargarEquipo();

  });

}

/* pintar card Glen*/
function renderApiCards(data) {

  const container =
    document.getElementById("api-cards-container");

  container.innerHTML = "";

  data.forEach(persona => {

    const card = document.createElement("div");

    card.className = "course-card";

    card.innerHTML = `
      <div class="course-main">

        <span class="course-icon">
          👨‍💻
        </span>

        <h3>${persona.nombre}</h3>

        <p>${persona.rol}</p>

        <span class="course-price">
          ${persona.tecnologia}
        </span>

      </div>
    `;

    container.appendChild(card);

  });

}

/*Pintar card Tania*/

function renderUsuarios(data) {

  const container = document.getElementById("usuario-container");

  container.className = "courses-grid"; // mismo diseño

  container.innerHTML = "";

  data.forEach(persona => {

    const card = document.createElement("div");

    card.className = "course-card";

    card.innerHTML = `
      <div class="course-main">

       <img
  src="https://i.pravatar.cc/150?u=${persona.id}" 
  alt="avatar"
  class="user-avatar"
/>


        <h3>${generarNombreAleatorio()}</h3>

        <p>${persona.email}</p>

        <span class="course-price">
         ${obtenerRol(persona.roleId)}
        </span>

      </div>
    `;

    container.appendChild(card);

  });

}


/* puntar card Tania con estilos de nombres reales y tipos de rol*/

function generarNombreAleatorio() {
  const nombres = ["Juan", "Ana", "Carlos", "Laura", "Pedro", "Sofía", "Miguel", "Camila"];
  const apellidos = ["Gómez", "Pérez", "Rodríguez", "López", "Martínez", "Ramírez", "Torres"];

  const nombre = nombres[Math.floor(Math.random() * nombres.length)];
  const apellido = apellidos[Math.floor(Math.random() * apellidos.length)];

  return `${nombre} ${apellido}`;
}

function obtenerRol(roleId) {

  const roles = ["Admin", "Manager", "Developer", "QA", "Support"];

  return roles[roleId % roles.length];

}
/*Pintar card Jose*/




/* ============================================================
   1. DATOS — Credenciales y base de cursos
============================================================ */
const VALID_USER = "educlic";
const VALID_PASS = "1234";

const COURSES_DB = {
  dev: {
    title: "💻 Desarrollo de Software",
    courses: [
      {
        id: "html-css",
        name: "HTML y CSS",
        icon: "🌐",
        shortDesc: "Construye páginas web desde cero.",
        desc: "Aprende los fundamentos del desarrollo web: estructura con HTML5 y estilo con CSS3. Crearás layouts modernos, formularios y animaciones desde cero.",
        price: "$299.000 COP",
        video: "https://www.youtube.com/embed/iWfncDG3M90",
        teacher: {
          name: "Carlos Mendoza",
          bio: "Desarrollador frontend con 10 años de experiencia. Ha trabajado en startups de Silicon Valley y actualmente imparte cursos en universidades de América Latina.",
          img: ""
        }
      },
      {
        id: "javascript",
        name: "JavaScript",
        icon: "⚡",
        shortDesc: "Domina el lenguaje de la web.",
        desc: "Desde variables y funciones hasta manipulación del DOM, eventos y fetch. Al final construirás una aplicación web interactiva completa.",
        price: "$345.000 COP",
        video: "https://www.youtube.com/embed/W6NZfCO5SIk",
        teacher: {
          name: "Jose Lopez",
          bio: "Ingeniera de software especializada en JavaScript y Node.js. Contribuidora activa en proyectos open source y mentora en bootcamps de programación.",
          img: ""
        }
      },
      {
        id: "java",
        name: "Java",
        icon: "☕",
        shortDesc: "Programación orientada a objetos.",
        desc: "Domina uno de los lenguajes más demandados. Aprenderás POO, colecciones, excepciones y conexión con bases de datos usando JDBC.",
        price: "$399.000 COP",
        video: "https://www.youtube.com/embed/eIrMbAQSU34",
        teacher: {
          name: "Andrés Torres",
          bio: "Arquitecto de software con 15 años de experiencia en Java Enterprise. Certificado Oracle y conferencista en eventos internacionales de tecnología.",
          img: ""
        }
      },
      {
        id: "python",
        name: "Python",
        icon: "🐍",
        shortDesc: "Programación versátil y fácil de aprender.",
        desc: "Aprende Python desde cero: variables, estructuras, funciones y automatización. Ideal para backend, data y scripting.",
        price: "$320.000 COP",
        video: "https://www.youtube.com/embed/_uQrJ0TkZlc",
        teacher: {
          name: "Daniel Ramírez",
          bio: "Ingeniero de software con enfoque en automatización y ciencia de datos. Instructor con más de 80.000 estudiantes.",
          img: ""
        }
      },
      {
        id: "nodejs",
        name: "Node.js",
        icon: "🟢",
        shortDesc: "Backend con JavaScript.",
        desc: "Desarrolla APIs REST usando Node.js y Express. Aprende rutas, middleware, autenticación y conexión a bases de datos.",
        price: "$360.000 COP",
        video: "https://www.youtube.com/embed/Oe421EPjeBE",
        teacher: {
          name: "Luis Herrera",
          bio: "Backend developer especializado en Node.js y arquitecturas escalables.",
          img: ""
        }
      },
      {
        id: "react",
        name: "React",
        icon: "⚛️",
        shortDesc: "Construcción de interfaces modernas.",
        desc: "Aprende React desde componentes básicos hasta hooks, estado global y consumo de APIs.",
        price: "$420.000 COP",
        video: "https://www.youtube.com/embed/bMknfKXIFA8",
        teacher: {
          name: "Sofía Márquez",
          bio: "Frontend developer enfocada en React y experiencia de usuario.",
          img: ""
        }
      },
      {
        id: "git",
        name: "Git y GitHub",
        icon: "🔧",
        shortDesc: "Control de versiones profesional.",
        desc: "Aprende a manejar versiones de código, crear ramas, hacer merges y trabajar en equipo con GitHub.",
        price: "$180.000 COP",
        video: "https://www.youtube.com/embed/RGOj5yH7evk",
        teacher: {
          name: "Pedro Martínez",
          bio: "DevOps con experiencia en control de versiones y trabajo colaborativo.",
          img: ""
        }
      },
      {
        id: "springboot",
        name: "Spring Boot",
        icon: "🌱",
        shortDesc: "Desarrollo backend en Java.",
        desc: "Construye aplicaciones backend robustas con Spring Boot: REST APIs, seguridad y persistencia.",
        price: "$410.000 COP",
        video: "https://www.youtube.com/embed/9SGDpanrc8U",
        teacher: {
          name: "Ricardo Gómez",
          bio: "Arquitecto Java con experiencia en sistemas empresariales.",
          img: ""
        }
      },
      {
        id: "mongodb",
        name: "MongoDB",
        icon: "🍃",
        shortDesc: "Bases de datos NoSQL.",
        desc: "Aprende a trabajar con documentos y colecciones, consultas avanzadas y modelado NoSQL.",
        price: "$250.000 COP",
        video: "https://www.youtube.com/embed/-56x56UppqQ",
        teacher: {
          name: "Laura Sánchez",
          bio: "Especialista en bases de datos modernas y arquitecturas NoSQL.",
          img: ""
        }
      },
      {
        id: "api-rest",
        name: "APIs REST",
        icon: "🔗",
        shortDesc: "Comunicación entre sistemas.",
        desc: "Aprende a diseñar e implementar APIs RESTful, manejo de peticiones, respuestas y buenas prácticas.",
        price: "$290.000 COP",
        video: "https://www.youtube.com/embed/SLwpqD8n3d0",
        teacher: {
          name: "Camilo Herrera",
          bio: "Desarrollador backend especializado en microservicios.",
          img: ""
        }
      },
      {
        id: "typescript",
        name: "TypeScript",
        icon: "📘",
        shortDesc: "JavaScript con tipado fuerte.",
        desc: "Aprende TypeScript para escribir código más seguro y escalable en frontend y backend.",
        price: "$310.000 COP",
        video: "https://www.youtube.com/embed/BwuLxPH8IDs",
        teacher: {
          name: "Natalia Pérez",
          bio: "Frontend engineer especializada en aplicaciones escalables.",
          img: ""
        }
      },
      {
        id: "mysql",
        name: "MySQL",
        icon: "🗄️",
        shortDesc: "Gestión y consulta de bases de datos.",
        desc: "Aprende a diseñar bases de datos relacionales, escribir consultas SQL complejas, optimizar rendimiento y administrar usuarios y permisos.",
        price: "$247.000 COP",
        video: "https://www.youtube.com/embed/7S_tz1z_5bA",
        teacher: {
          name: "Mario Castillo",
          bio: "DBA certificada en MySQL y PostgreSQL. Con experiencia en empresas de e-commerce manejando bases de datos de millones de registros diarios.",
          img: ""
        }
      }
    ]
  },
  design: {
    title: "🎨 Diseño Gráfico",
    courses: [
      {
        id: "fundamentos",
        name: "Fundamentos de Diseño",
        icon: "🖼️",
        shortDesc: "Teoría del color, tipografía y composición.",
        desc: "Comprende los principios esenciales del diseño visual: jerarquía, contraste, ritmo, color y tipografía. La base para cualquier área del diseño.",
        price: "$190.000 COP",
        video: "https://www.youtube.com/embed/YqQx75OPRa0",
        teacher: {
          name: "Valentina Cruz",
          bio: "Diseñadora con maestría en Comunicación Visual. Ha trabajado para agencias creativas en Colombia y España, especializada en branding y diseño editorial.",
          img: "imagenes/Valentina-Cruz.svg"
        }
      },
      {
        id: "photoshop",
        name: "Photoshop",
        icon: "🖌️",
        shortDesc: "Edición profesional de imágenes.",
        desc: "Domina Photoshop desde cero: capas, máscaras, retoque fotográfico, composición y exportación para web y print. Proyectos reales en cada módulo.",
        price: "$293.000 COP",
        video: "https://www.youtube.com/embed/SU9CvRsECVQ",
        teacher: {
          name: "Miguel Rojas",
          bio: "Retocador fotográfico profesional con clientes en la industria de la moda y publicidad. Adobe Certified Expert y tutor con más de 50.000 estudiantes.",
          img: "imagenes/Miguel-Rojas.svg"
        }
      },
      {
        id: "illustrator",
        name: "Illustrator",
        icon: "✏️",
        shortDesc: "Ilustración vectorial profesional.",
        desc: "Crea logotipos, iconos, ilustraciones e infografías con Illustrator. Aprende a usar la pluma, trazados, degradados y tipografía vectorial.",
        price: "$240.000 COP",
        video: "https://www.youtube.com/embed/Ib8UBwu3yGA",
        teacher: {
          name: "Diana Morales",
          bio: "Ilustradora y diseñadora de identidad visual. Sus trabajos han sido publicados en revistas internacionales y ha creado marcas para más de 200 empresas.",
          img: "imagenes/Diana-Morales.svg"
        }
      },
      {
        id: "branding",
        name: "Branding",
        icon: "🏷️",
        shortDesc: "Construye marcas sólidas y memorables.",
        desc: "Aprende a crear identidades de marca desde cero: concepto, naming, logotipo, paleta de colores y aplicaciones visuales.",
        price: "$320.000 COP",
        video: "https://www.youtube.com/embed/Fq7kE3mRx5c?si=HQswYOlXAd4HUbW0",
        teacher: {
          name: "Laura Gómez",
          bio: "Especialista en branding con experiencia en startups tecnológicas y marcas internacionales. Ha liderado procesos de identidad para más de 100 empresas.",
          img: "imagenes/Laura-Gomez.svg"
        }
      },
      {
        id: "figma",
        name: "Figma",
        icon: "🧩",
        shortDesc: "Diseño colaborativo en la nube.",
        desc: "Domina Figma para diseñar interfaces modernas, crear prototipos interactivos y trabajar en equipo en tiempo real.",
        price: "$210.000 COP",
        video: "https://www.youtube.com/embed/jwCmIBJ8Jtc",
        teacher: {
          name: "Andrés Ruiz",
          bio: "Diseñador UI especializado en herramientas colaborativas. Ha trabajado en proyectos digitales para empresas fintech y startups.",
          img: "imagenes/Andres-Ruiz.svg"
        }
      },
      {
        id: "motion",
        name: "Motion Graphics",
        icon: "🎬",
        shortDesc: "Animación para contenido digital.",
        desc: "Aprende animación gráfica usando After Effects: transiciones, texto animado, motion branding y contenido para redes sociales.",
        price: "$380.000 COP",
        video: "https://www.youtube.com/embed/bXUfCy9kF94?si=TopA3zluXN072u1a",
        teacher: {
          name: "Sebastián Torres",
          bio: "Motion designer con proyectos en publicidad digital y televisión. Especialista en animación 2D y storytelling visual.",
          img: "imagenes/Sebastian-Torres.svg"
        }
      },
      {
        id: "tipografia",
        name: "Tipografía",
        icon: "🔤",
        shortDesc: "Diseño con letras y fuentes.",
        desc: "Explora el mundo de la tipografía: anatomía de letras, jerarquía tipográfica y combinaciones efectivas para diseño editorial y web.",
        price: "$180.000 COP",
        video: "https://www.youtube.com/embed/sByzHoiYFX0",
        teacher: {
          name: "Camila Herrera",
          bio: "Tipógrafa y diseñadora editorial con experiencia en publicaciones impresas y digitales. Conferencista en eventos de diseño.",
          img: "imagenes/Camila-Herrera.svg"
        }
      },
      {
        id: "fotografia",
        name: "Fotografía Digital",
        icon: "📸",
        shortDesc: "Captura y edita imágenes profesionales.",
        desc: "Aprende composición, iluminación, manejo de cámara y edición básica para crear fotografías impactantes.",
        price: "$260.000 COP",
        video: "https://www.youtube.com/embed/zwR8rZo5RYI?si=QQ7LeVvaACkL2TMI",
        teacher: {
          name: "Juan Pérez",
          bio: "Fotógrafo profesional con experiencia en moda, retrato y fotografía comercial. Ha trabajado con marcas reconocidas.",
          img: "imagenes/Juan-Perez.svg"
        }
      },
      {
        id: "diseno-web",
        name: "Diseño Web",
        icon: "🌐",
        shortDesc: "Diseña páginas modernas y funcionales.",
        desc: "Aprende principios de diseño web, layout responsive, tipografía digital y diseño centrado en el usuario.",
        price: "$300.000 COP",
        video: "https://www.youtube.com/embed/UB1O30fR-EE",
        teacher: {
          name: "Natalia Vargas",
          bio: "Diseñadora web enfocada en UX y accesibilidad. Ha trabajado con empresas de tecnología y educación online.",
          img: "imagenes/Natalia-Vargas.svg"
        }
      },
      {
        id: "packaging",
        name: "Diseño de Packaging",
        icon: "📦",
        shortDesc: "Diseña empaques atractivos y funcionales.",
        desc: "Aprende a diseñar envases y empaques que comuniquen valor de marca. Incluye conceptos de branding, materiales, impresión y experiencia del usuario.",
        price: "$270.000 COP",
        video: "https://www.youtube.com/embed/2JqltICJ-54?si=H7S9FaZwuBkK9Nzq",
        teacher: {
          name: "María Fernanda López",
          bio: "Diseñadora industrial con enfoque en packaging y experiencia en productos de consumo masivo. Ha desarrollado soluciones para marcas internacionales.",
          img: "imagenes/Maria-Lopez.svg"
        }
      },
      {
        id: "diseno-editorial",
        name: "Diseño Editorial",
        icon: "📚",
        shortDesc: "Maquetación de revistas y publicaciones digitales.",
        desc: "Aprende a diseñar revistas, libros y publicaciones digitales. Maneja retículas, jerarquía visual y herramientas como InDesign.",
        price: "$310.000 COP",
        video: "https://www.youtube.com/embed/FnTmhVC4vJE?si=ihK9cj7W78aeE4hZ",
        teacher: {
          name: "Alejandro Castro",
          bio: "Diseñador editorial con más de 10 años de experiencia en revistas, libros y medios digitales. Especialista en composición y narrativa visual.",
          img: "imagenes/Alejandro-Castro.svg"
        }
      },
      {
        id: "uxui",
        name: "UX/UI Design",
        icon: "📱",
        shortDesc: "Diseña experiencias digitales centradas en el usuario.",
        desc: "Aprende metodologías UX (investigación, wireframes, prototipos) y principios UI (sistemas de diseño, componentes, accesibilidad) usando Figma.",
        price: "$440.000 COP",
        video: "https://www.youtube.com/embed/c9Wg6Cb_YlU",
        teacher: {
          name: "Camilo Sánchez",
          bio: "UX Lead en una fintech con presencia en 12 países. Experto en Design Thinking y Lean UX, con certificaciones de Google e Interaction Design Foundation.",
          img: "imagenes/Camilo-Sanchez.svg"
        }
      }
    ]
  }
};


/* ============================================================
   2. ESTADO GLOBAL
============================================================ */
let appState = {
  loggedUser: "",
  currentCategory: "",
  currentCourse: null
};


/* ============================================================
   3. NAVEGACIÓN ENTRE VISTAS
   
   Además de mostrar/ocultar vistas, controlamos el botón
   flotante de WhatsApp: solo se muestra cuando el usuario
   está autenticado (cualquier vista excepto login).
============================================================ */
function showView(viewId) {
  // Seleccionamos todas las vistas y removemos "active"
  const allViews = document.querySelectorAll(".view");
  for (const view of allViews) {
    view.classList.remove("active");
  }

  // Activamos solo la vista destino
  document.getElementById(viewId).classList.add("active");

  // Mostramos el botón flotante de WhatsApp solo si no estamos en login
  const whatsappBtn = document.getElementById("whatsapp-float");
  whatsappBtn.classList.toggle("visible", viewId !== "view-login");

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ============================================================
   4. LOGO NAVEGABLE
   
   Usamos querySelectorAll para seleccionar TODOS los logos
   y con forEach les agregamos el mismo evento.
   Esto evita repetir addEventListener para cada topbar.
============================================================ */
function initLogoNav() {
  // Seleccionamos todos los elementos con clase .logo-nav
  const logoLinks = document.querySelectorAll(".logo-nav");

  logoLinks.forEach(function (logo) {
    logo.addEventListener("click", function () {
      // Solo navega al home si el usuario está autenticado
      if (appState.loggedUser) {
        // Si hay un video activo, lo pausamos al salir
        document.getElementById("detail-video").src = "";
        showView("view-home");
      }
    });
  });
}






/* ============================================================
   5. LOGIN — Máximo 3 intentos
   
   ✅ getElementById para capturar inputs
   ✅ addEventListener en el botón
   ✅ .value para leer los inputs
   ✅ .textContent para mostrar mensajes
============================================================ */
let loginAttempts = 0;
const MAX_ATTEMPTS = 3;

function initLogin() {

  const btnLogin = document.getElementById("btn-login");
  const inputUser = document.getElementById("input-user");
  const inputPass = document.getElementById("input-pass");
  const loginMsg = document.getElementById("login-message");

  console.log("🔍 initLogin ejecutándose...");
  console.log("btnLogin:", btnLogin);
  console.log("inputUser:", inputUser);
  console.log("inputPass:", inputPass);
  console.log("loginMsg:", loginMsg);

  // ✅ Validar que existan los elementos
  if (btnLogin && inputUser && inputPass && loginMsg) {
    console.log("✅ Todos los elementos encontrados");

    // ✅ CLICK LOGIN
    btnLogin.addEventListener("click", function () {
      console.log("🖱️ Botón login clickeado");
      console.log("Usuario ingresado:", inputUser.value.trim());
      console.log("Contraseña ingresada:", inputPass.value.trim());
      console.log("Usuario válido:", VALID_USER);
      console.log("Contraseña válida:", VALID_PASS);

      if (loginAttempts >= MAX_ATTEMPTS) return;

      const user = inputUser.value.trim();
      const pass = inputPass.value.trim();

      console.log("Comparando:", user, "===", VALID_USER, "=>", user === VALID_USER);
      console.log("Comparando:", pass, "===", VALID_PASS, "=>", pass === VALID_PASS);

      // ✅ LOGIN CORRECTO
      if (user === VALID_USER && pass === VALID_PASS) {
        console.log("✅ LOGIN EXITOSO");

        loginMsg.className = "login-msg success";
        loginMsg.textContent = `✅ ¡Bienvenido, ${user}!`;

        appState.loggedUser = user;
        loginAttempts = 0;

        setTimeout(() => {
          showView("view-home");
          renderHome();
        }, 800);

      } else {

        // ❌ LOGIN FALLIDO
        loginAttempts++;

        if (loginAttempts >= MAX_ATTEMPTS) {

          loginMsg.className = "login-msg blocked";
          loginMsg.textContent = "🔒 Acceso bloqueado. Demasiados intentos fallidos.";

          btnLogin.disabled = true;
          btnLogin.style.opacity = "0.5";
          inputUser.disabled = true;
          inputPass.disabled = true;

        } else {

          loginMsg.className = "login-msg error";
          loginMsg.textContent = `❌ Credenciales incorrectas. Intento ${loginAttempts} de ${MAX_ATTEMPTS}.`;

        }

        // ✅ limpiar input (SIEMPRE dentro del click)
        inputPass.value = "";
        inputUser.focus();
      }

    });

    // ✅ ✅ EVENTOS DE TECLADO (CORRECTO: dentro del IF, fuera del click)

    inputPass.addEventListener("keydown", function (e) {
      if (e.key === "Enter") btnLogin.click();
    });

    inputUser.addEventListener("keydown", function (e) {
      if (e.key === "Enter") btnLogin.click();
    });

  } // ✅ cierre del IF
  else {
    console.log("❌ ERROR: No se encontraron los elementos del login");
    console.log("btnLogin:", btnLogin);
    console.log("inputUser:", inputUser);
    console.log("inputPass:", inputPass);
    console.log("loginMsg:", loginMsg);
  }

}


/* ============================================================
   6. HOME — Bienvenida y selección de categoría
============================================================ */
function renderHome() {
  document.getElementById("home-welcome").textContent = `¡Bienvenido a ${appState.loggedUser}!`;
  document.getElementById("nav-username").textContent = `👤 ${appState.loggedUser}`;
}

function initHome() {
  // Botones de categoría — forEach con querySelectorAll
  const catBtns = document.querySelectorAll(".btn-cat");
  catBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cat = btn.getAttribute("data-cat");

      // NUEVA VISTA
      if (cat === "cont") {
        showView("view-equipo");
        return;
      }

      appState.currentCategory = cat;
      showView("view-courses");
      renderCourses(cat);
    });
  });

  // Logout: reinicia todo el estado
  document.getElementById("btn-logout").addEventListener("click", function () {

    openLogoutModal(); // ✅ SOLO ESTO

  });
}


/* ============================================================
   7. CURSOS — Renderizado dinámico con createElement
   
   ✅ document.createElement para crear tarjetas
   ✅ appendChild para agregarlas al DOM
   ✅ .innerHTML para el contenido interno
   ✅ addEventListener en cada tarjeta
============================================================ */
function renderCourses(categoryKey) {
  const category = COURSES_DB[categoryKey];

  // Actualizamos el título de la sección
  document.getElementById("courses-title").textContent = category.title;

  const grid = document.getElementById("courses-grid");
  // Insertar/actualizar switcher de categorías (permite cambiar entre dev/design con un clic)
  const coursesContent = document.querySelector("#view-courses .courses-content");
  let switcher = coursesContent.querySelector(".category-switcher");
  if (!switcher) {
    switcher = document.createElement("div");
    switcher.className = "category-switcher";
    coursesContent.insertBefore(switcher, grid);
  }

  // Rellenamos botones para cada categoría
  switcher.innerHTML = switcher.innerHTML = `
  <button class="btn-switch ${categoryKey === "dev" ? "active" : ""}" data-cat="dev">
    Desarrollo de Software
  </button>

  <button class="btn-switch ${categoryKey === "design" ? "active" : ""}" data-cat="design">
    Diseño Gráfico
  </button>

  <button class="btn-switch" data-cat="about">
    Sobre Nosotros
  </button>
`;

  // Eventos en los botones del switcher
  switcher.querySelectorAll(".btn-switch").forEach(function (btn) {

    btn.addEventListener("click", function () {

      const newCat = btn.getAttribute("data-cat");

      // NUEVA VISTA SOBRE NOSOTROS
      if (newCat === "about") {

        showView("view-equipo");
        cargarEquipo();

        return;
      }

      if (newCat === categoryKey) return;

      appState.currentCategory = newCat;

      renderCourses(newCat);

    });

  });

  grid.innerHTML = ""; // Limpiamos antes de renderizar

  // Ciclo FOR para crear una tarjeta por cada curso
  for (let i = 0; i < category.courses.length; i++) {
    const course = category.courses[i];

    const card = document.createElement("div");  // createElement
    card.className = "course-card";
    card.innerHTML = `
      <div class="course-main">
        <span class="course-icon">${course.icon}</span>
        <h3>${course.name}</h3>
        <p>${course.shortDesc}</p>
        <span class="course-price">${course.price}</span>
      </div>
      <div class="course-actions" aria-hidden="true">
        <button class="action-btn btn-detail">Ver detalle</button>
        <button class="action-btn btn-enroll-small">Inscribirme</button>
      </div>
    `;

    // Al hacer clic en la tarjeta → detalle del curso
    card.addEventListener("click", function () {
      appState.currentCourse = course;
      showView("view-detail");
      renderCourseDetail(course);
    });

    // Botones laterales (evitar que el click burbujee al card)
    const btnDetail = card.querySelector('.btn-detail');
    const btnEnrollSmall = card.querySelector('.btn-enroll-small');

    btnDetail.addEventListener('click', function (e) {
      e.stopPropagation();
      appState.currentCourse = course;
      showView('view-detail');
      renderCourseDetail(course);
    });

    btnEnrollSmall.addEventListener('click', function (e) {
      e.stopPropagation();
      appState.currentCourse = course;
      showView('view-payment');
      renderPayment();
    });

    grid.appendChild(card); // appendChild
  }
}

// Devuelve una imagen basada en el nombre: si el profesor tiene `img` la usa,
// si no, infiere género por el primer nombre (terminación en 'a' -> mujer)
// y retorna una imagen por defecto existente en la carpeta `imagenes/`.
function getImageForName(name) {
  if (!name) return 'imagenes/Andres-Torres.png';
  const first = name.split(' ')[0].toLowerCase();

  // Lista de imágenes disponibles (se revisaron los archivos en /imagenes)
  const defaultMale = 'imagenes/Andres-Torres.png';
  const defaultFemale = 'imagenes/Valentina-Cruz.png';

  // Heurística simple: si el nombre termina en 'a' -> femenino
  if (first.endsWith('a')) return defaultFemale;
  return defaultMale;
}

// Normaliza nombres: minusculas y sin acentos para comparar
function normalizeName(s) {
  if (!s) return '';
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z\s]/g, '')
    .trim();
}

// Asigna imágenes específicas a los profesores de la categoría 'design'
function assignDesignTeacherImages() {
  if (!COURSES_DB || !COURSES_DB.design) return;

  // Mapeo manual (usar los archivos disponibles en /imagenes)
  const mapping = {
    'valentina cruz': 'imagenes/Valentina-Cruz.png',
    'miguel rojas': 'imagenes/Miguel-Rojas.png',
    'diana morales': 'imagenes/Diana-Morales.png',
    'andres ruiz': 'imagenes/Andres-Torres.png',
    'sebastian torres': 'imagenes/Miguel-Rojas.png',
    'camila herrera': 'imagenes/Valentina-Cruz.png',
    'natalia vargas': 'imagenes/Valentina-Cruz.png',
    'maria fernanda lopez': 'imagenes/Valentina-Cruz.png',
    'alejandro castro': 'imagenes/Carlos-Mendoza.png',
    'juan perez': 'imagenes/Andres-Torres.png',
    'camilo sanchez': 'imagenes/Camilo-Sanchez.png'
  };

  const courses = COURSES_DB.design.courses;
  courses.forEach(c => {
    const tname = normalizeName(c.teacher && c.teacher.name);
    if (tname && mapping[tname]) {
      c.teacher.img = mapping[tname];
    } else {
      // fallback: inferir por género (si es femenino usar Valentina-Cruz)
      c.teacher.img = getImageForName(c.teacher && c.teacher.name);
    }
  });
}

function initCourses() {
  document.getElementById("back-from-equipo")
    .addEventListener("click", function () {
      showView("view-home");
    });

  document.getElementById("btn-change-equipo")
    .addEventListener("click", function () {
      showView("view-home");
    });
}


/* ============================================================
   8. DETALLE DEL CURSO
   
   ✅ Actualiza múltiples elementos del DOM con .textContent
   ✅ Modifica atributos (iframe src, img src/alt)
============================================================ */
function renderCourseDetail(course) {
  document.getElementById("detail-title").textContent = `${course.icon} ${course.name}`;
  document.getElementById("detail-desc").textContent = course.desc;
  document.getElementById("detail-video").src = course.video;
  document.getElementById("teacher-name").textContent = course.teacher.name;
  document.getElementById("teacher-bio").textContent = course.teacher.bio;

  // Asignar imagen del profesor desde la carpeta `imagenes/` si existe,
  // si no existe `teacher.img` se infiere por género con `getImageForName`.
  const teacherImg = document.getElementById("teacher-img");
  teacherImg.alt = course.teacher.name;
  teacherImg.onerror = null;
  const imgSrc = course.teacher.img && course.teacher.img.trim()
    ? course.teacher.img
    : getImageForName(course.teacher.name);
  teacherImg.src = imgSrc;
}

function initDetail() {
  // Botón "Volver" → lista de cursos (pausamos el video)
  document.getElementById("back-from-detail").addEventListener("click", function () {
    document.getElementById("detail-video").src = "";
    showView("view-courses");
  });

  // Botón "Inscribirme" → pasarela de pago
  document.getElementById("btn-enroll").addEventListener("click", function () {
    showView("view-payment");
    renderPayment();
  });
}


/* ============================================================
   9. PAGO SIMULADO — REFACTORIZADO
   
   ANTES: 3 bloques if-else repetidos con el mismo patrón.
   AHORA: Array de reglas → iteramos con find() para mostrar
          el primer error encontrado (Early Return Pattern).
   
   ✅ Captura de datos con .value
   ✅ Validación con array de reglas (sin if-else repetidos)
   ✅ Muestra resultado dinámico con .innerHTML
============================================================ */
function renderPayment() {
  const course = appState.currentCourse;
  document.getElementById("payment-course-name").textContent =
    `📘 Curso seleccionado: ${course.name} — ${course.price}`;

  // Ocultamos resultado previo y limpiamos campos
  const resultEl = document.getElementById("payment-result");
  resultEl.className = "payment-result";
  resultEl.innerHTML = "";

  ["pay-name", "pay-card", "pay-date", "pay-cvv"].forEach(function (id) {
    document.getElementById(id).value = "";
  });
}

function initPayment() {
  // Botón "Volver" → detalle del curso
  document.getElementById("back-from-payment").addEventListener("click", function () {
    showView("view-detail");
  });

  // Formateo automático del número de tarjeta (grupos de 4)
  document.getElementById("pay-card").addEventListener("input", function () {
    let val = this.value.replace(/\D/g, "").substring(0, 16);
    this.value = val.replace(/(.{4})/g, "$1 ").trim();
  });

  // Formateo automático de la fecha MM/AA
  document.getElementById("pay-date").addEventListener("input", function () {
    let val = this.value.replace(/\D/g, "").substring(0, 4);
    if (val.length >= 2) val = val.substring(0, 2) + "/" + val.substring(2);
    this.value = val;
  });

  // Botón "Pagar ahora"
  document.getElementById("btn-pay").addEventListener("click", function () {
    const name = document.getElementById("pay-name").value.trim();
    const card = document.getElementById("pay-card").value.replace(/\s/g, "");
    const date = document.getElementById("pay-date").value.trim();
    const cvv = document.getElementById("pay-cvv").value.trim();

    const resultEl = document.getElementById("payment-result");

    /* ---------------------------------------------------------
       REFACTORIZACIÓN: Array de reglas de validación.
       Cada regla es un objeto con:
         - test: función que devuelve true si HAY error
         - msg:  mensaje a mostrar si falla
       
       Usamos .find() para buscar la PRIMERA regla que falle.
       Esto reemplaza los 3 bloques if-else repetidos.
    --------------------------------------------------------- */
    const validationRules = [
      {
        test: () => !name || !card || !date || !cvv,
        msg: "⚠️ Por favor completa todos los campos."
      },
      {
        test: () => card.length !== 16,
        msg: "⚠️ El número de tarjeta debe tener 16 dígitos."
      },
      {
        test: () => cvv.length !== 3,
        msg: "⚠️ El CVV debe tener 3 dígitos."
      }
    ];

    // find() devuelve la primera regla que falle, o undefined si todo está bien
    const failedRule = validationRules.find(function (rule) {
      return rule.test();
    });

    // Si encontramos un error, lo mostramos y salimos
    if (failedRule) {
      resultEl.className = "payment-result error-pay";
      resultEl.innerHTML = failedRule.msg;
      return; // Early return: no continuamos si hay error
    }

    // ✅ Todas las validaciones pasaron — pago exitoso
    const course = appState.currentCourse;
    resultEl.className = "payment-result success";
    resultEl.innerHTML = `
      ✅ ¡Pago exitoso!<br>
      <small>
        Hola <strong>${name}</strong>, te has inscrito en
        <strong>${course.name}</strong>.<br>
        Recibirás acceso completo en tu correo. ¡A aprender!
      </small>
    `;

    // Deshabilitamos el botón para evitar pagos duplicados
    this.disabled = true;
    this.style.opacity = "0.5";
  });
}


/* ============================================================
   10. PUNTO DE ENTRADA — DOMContentLoaded
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  console.log("📌 DOMContentLoaded disparado - iniciando EDUCLIC...");

  try {
    initLogin();
    console.log("✅ initLogin completado");
  } catch (error) {
    console.error("❌ Error en initLogin:", error);
  }

  try {
    initLogoNav();   // NUEVO: logos navegables
    console.log("✅ initLogoNav completado");
  } catch (error) {
    console.error("❌ Error en initLogoNav:", error);
  }

  try {
    initHome();
    console.log("✅ initHome completado");
  } catch (error) {
    console.error("❌ Error en initHome:", error);
  }

  try {
    initCourses();   // incluye el botón "Cambiar categoría"
    console.log("✅ initCourses completado");
  } catch (error) {
    console.error("❌ Error en initCourses:", error);
  }

  try {
    initDetail();
    console.log("✅ initDetail completado");
  } catch (error) {
    console.error("❌ Error en initDetail:", error);
  }

  try {
    initPayment();
    console.log("✅ initPayment completado");
  } catch (error) {
    console.error("❌ Error en initPayment:", error);
  }

  try {
    initLogoutModal();
    console.log("✅ initLogoutModal completado");
  } catch (error) {
    console.error("❌ Error en initLogoutModal:", error);
  }

  try {
    removeTeamImages();
    console.log("✅ removeTeamImages completado");
  } catch (error) {
    console.error("❌ Error en removeTeamImages:", error);
  }
  try {
    assignDesignTeacherImages();
    console.log('✅ assignDesignTeacherImages completado');
  } catch (err) {
    console.error('❌ Error en assignDesignTeacherImages', err);
  }

  showView("view-login");
  console.log("✅ EDUCLIC inicializado correctamente.");
});

function irAEquipo() {
  showView("view-equipo");
  cargarEquipo();
}

// Inicia el switcher de la sección 'Sobre Nosotros': crea un select desplegable
function initEquipoSwitcher() {
  const switcher = document.querySelector('#view-equipo .category-switcher');
  if (!switcher) return;

  // Mostrar los botones existentes y añadir listeners para filtrar
  const btns = switcher.querySelectorAll('.btn-switch');
  btns.forEach(b => b.style.display = 'inline-block');

  const equipoContainer = document.getElementById('equipo-container');
  function updateVisibleCards(value) {
    if (!equipoContainer) return;
    const glenn = document.getElementById('card-glenn');
    const tania = document.getElementById('card-tania');
    const jose = document.getElementById('card-jose');

    if (value === 'dev') {
      if (glenn) glenn.style.display = '';
      if (tania) tania.style.display = 'none';
      if (jose) jose.style.display = 'none';
    } else if (value === 'design') {
      if (glenn) glenn.style.display = 'none';
      if (tania) tania.style.display = '';
      if (jose) jose.style.display = 'none';
    } else {
      if (glenn) glenn.style.display = '';
      if (tania) tania.style.display = '';
      if (jose) jose.style.display = '';
    }
  }

  // Asignar comportamiento a cada botón
  btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Evitar que el click alcance elementos debajo (cards)
      e.stopPropagation();
      e.preventDefault();

      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const text = btn.textContent.trim().toLowerCase();
      if (text.includes('desarrollo')) {
        // Navegar a la lista de cursos de Desarrollo
        appState.currentCategory = 'dev';
        showView('view-courses');
        renderCourses('dev');
      } else if (text.includes('diseño') || text.includes('diseno')) {
        // Navegar a la lista de cursos de Diseño
        appState.currentCategory = 'design';
        showView('view-courses');
        renderCourses('design');
      } else {
        // Mantener en Sobre Nosotros y mostrar todas las tarjetas
        updateVisibleCards('sobre');
      }
    });
  });

  // Inicializar mostrando todos (equivalente a 'Sobre Nosotros')
  updateVisibleCards('sobre');
}

// Llamar initEquipoSwitcher cuando el DOM esté listo (ya se llama a otros init en DOMContentLoaded)
document.addEventListener('DOMContentLoaded', function () {
  try { initEquipoSwitcher(); } catch (err) { console.error('initEquipoSwitcher error', err); }
});

// Inserta imágenes en las tarjetas del equipo (card-glenn, card-tania, card-jose)
function removeTeamImages() {
  // Elimina cualquier imagen añadida con la clase team-avatar en las tarjetas del equipo
  const imgs = document.querySelectorAll('.team-avatar');
  imgs.forEach(img => img.remove());
}

window.addEventListener("load", () => {

  showLoader(); // 👈 muestra loader

  setTimeout(() => {
    hideLoader(); // 👈 lo oculta después de 400ms
  }, 400);//

});

