// ========================================
// MODO DARK / LIGHT
// ========================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    const html = document.documentElement;

    if (html.getAttribute("data-theme") === "dark") {

        html.setAttribute("data-theme", "light");

        themeToggle.innerHTML = "☀️";

    } else {

        html.setAttribute("data-theme", "dark");

        themeToggle.innerHTML = "🌙";
    }
});

// ========================================
// FILTROS DE PROYECTOS
// ========================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        projectItems.forEach(item => {

            if (
                filter === "all" ||
                item.classList.contains(filter)
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";
            }

        });

    });

});

// ========================================
// EFECTO MATRIX CYBERPUNK
// ========================================

const canvas = document.getElementById("matrixCanvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
    "01ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/*-+=#@$%";

const fontSize = 16;

const columns =
    Math.floor(canvas.width / fontSize);

const drops = [];

for (let i = 0; i < columns; i++) {

    drops[i] = 1;
}

function drawMatrix() {

    const theme =
        document.documentElement.getAttribute("data-theme");

    if (theme === "dark") {

        ctx.fillStyle = "rgba(0,0,0,0.05)";

    } else {

        ctx.fillStyle = "rgba(255,255,255,0.05)";
    }

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "#00ff88";

    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {

        const text =
            letters.charAt(
                Math.floor(
                    Math.random() * letters.length
                )
            );

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if (
            drops[i] * fontSize > canvas.height &&
            Math.random() > 0.975
        ) {

            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// ========================================
// RESPONSIVE MATRIX
// ========================================

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;
});

// ========================================
// SCROLL SUAVE
// ========================================

document.querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            document.querySelector(
                this.getAttribute("href")
            ).scrollIntoView({

                behavior: "smooth"
            });

        });

    });

// ========================================
// BOTON VOLVER ARRIBA
// ========================================

const backTop =
    document.getElementById("backTop");

if (backTop) {

    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"
        });

    });
}

// ========================================
// FORMULARIO DE CONTACTO
// ========================================

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit",
        function (e) {

            e.preventDefault();

            const nombre =
                document.getElementById("nombre").value;

            const correo =
                document.getElementById("correo").value;

            const telefono =
                document.getElementById("telefono").value;

            const mensaje =
                document.getElementById("mensaje").value;

            if (
                nombre === "" ||
                correo === "" ||
                telefono === "" ||
                mensaje === ""
            ) {

                alert(
                    "Por favor complete todos los campos."
                );

                return;
            }

            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(correo)) {

                alert(
                    "Ingrese un correo válido."
                );

                return;
            }

            document.getElementById(
                "successMessage"
            ).style.display = "block";

            contactForm.reset();

        });
}

// ========================================
// EMAILJS
// ========================================

// PASO 1:
// https://www.emailjs.com

// PASO 2:
// Crear cuenta gratuita

// PASO 3:
// Crear Service

// PASO 4:
// Crear Template

// PASO 5:
// Reemplazar estos datos

/*
emailjs.init("TU_PUBLIC_KEY");

contactForm.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();

        emailjs.sendForm(
            "TU_SERVICE_ID",
            "TU_TEMPLATE_ID",
            this
        )
        .then(() => {

            document.getElementById(
                "successMessage"
            ).style.display = "block";

            this.reset();

        })
        .catch(error => {

            console.error(error);

            alert(
                "Error enviando mensaje."
            );
        });

    }
);
*/

// ========================================
// ANIMACIÓN AL HACER SCROLL
// ========================================

const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
            }

        });

    });

document
    .querySelectorAll(
        ".tech-card, .project-card, .exp-card, .video-card"
    )
    .forEach(el => {

        observer.observe(el);

    });

// ========================================
// EFECTO DE ESCRITURA HERO
// ========================================

const heroTitle =
    document.querySelector(".hero h1");

if (heroTitle) {

    const text =
        heroTitle.textContent;

    heroTitle.textContent = "";

    let i = 0;

    function typingEffect() {

        if (i < text.length) {

            heroTitle.textContent += text.charAt(i);

            i++;

            setTimeout(
                typingEffect,
                70
            );
        }
    }

    typingEffect();
}