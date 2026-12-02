// navidad.js - Motor navideño automático para Giupi (activo en diciembre)
(function () {
    const hoy = new Date();
    const params = new URLSearchParams(window.location.search);
    const esNavidad = hoy.getMonth() === 11 || params.get('navidad') === '1';

    if (!esNavidad) return;

    const esPantallaSorpresa = !!document.getElementById('visor-videos');

    // 1. Inyectar estilos navideños sutiles y elegantes
    const estilo = document.createElement('style');
    estilo.id = 'estilo-navidad-giupi';
    estilo.textContent = `
        body.tema-navidad {
            background: radial-gradient(circle at 50% 0%, #1c0c13 0%, #071a15 48%, #020617 100%) !important;
        }
        body.tema-navidad .pantalla-ingreso {
            background: radial-gradient(circle at 50% 20%, #1f0d14 0%, #071a15 50%, #020617 100%) !important;
        }
        body.tema-navidad .cajon-premium,
        body.tema-navidad .tarjeta-recuerdo,
        body.tema-navidad .contenedor-progreso {
            border-top-color: rgba(251, 191, 36, 0.25) !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(251, 191, 36, 0.12) !important;
        }
        body.tema-navidad .carta-frente {
            border-color: rgba(251, 191, 36, 0.28) !important;
            background: linear-gradient(145deg, rgba(22, 46, 38, 0.45), rgba(15, 23, 42, 0.45)) !important;
        }
        body.tema-navidad .barra-llena {
            background: linear-gradient(90deg, #dc2626, #fbbf24, #10b981) !important;
        }
        body.tema-navidad .anillo-energia {
            border-color: rgba(251, 191, 36, 0.45) !important;
            box-shadow: 0 0 50px rgba(220, 38, 38, 0.2), inset 0 0 30px rgba(251, 191, 36, 0.15) !important;
        }

        /* Guirnalda superior minimalista */
        .guirnalda-navidad {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 22px;
            display: flex;
            justify-content: space-around;
            align-items: flex-start;
            pointer-events: none;
            z-index: 950;
            border-top: 1.5px solid rgba(251, 191, 36, 0.25);
        }
        .foco-nav {
            width: 7px;
            height: 11px;
            border-radius: 50% 50% 55% 55%;
            margin-top: 2px;
            animation: parpadeo-nav 2.4s infinite ease-in-out alternate;
        }
        .foco-oro   { background: #fbbf24; box-shadow: 0 0 10px #fbbf24; }
        .foco-rojo  { background: #ef4444; box-shadow: 0 0 10px #ef4444; animation-delay: 0.6s; }
        .foco-verde { background: #10b981; box-shadow: 0 0 10px #10b981; animation-delay: 1.2s; }
        .foco-nieve { background: #fef3c7; box-shadow: 0 0 10px #fef3c7; animation-delay: 1.8s; }

        @keyframes parpadeo-nav {
            0% { opacity: 0.35; transform: scale(0.9); }
            100% { opacity: 1; transform: scale(1.1); }
        }

        /* Canvas de nieve */
        #nieve-navidad {
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 900;
        }
    `;
    document.head.appendChild(estilo);

    // En sorpresa.html dejamos el fondo negro cinematográfico, en el resto aplicamos el fondo navideño
    if (!esPantallaSorpresa) {
        document.body.classList.add('tema-navidad');

        const guirnalda = document.createElement('div');
        guirnalda.className = 'guirnalda-navidad';
        const colores = ['foco-oro', 'foco-rojo', 'foco-verde', 'foco-nieve'];
        for (let i = 0; i < 12; i++) {
            const foco = document.createElement('span');
            foco.className = `foco-nav ${colores[i % colores.length]}`;
            guirnalda.appendChild(foco);
        }
        document.body.appendChild(guirnalda);
    }

    // 2. Motor ligero de nieve en Canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'nieve-navidad';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let ancho, alto;
    function ajustarCanvas() {
        ancho = canvas.width = window.innerWidth;
        alto = canvas.height = window.innerHeight;
    }
    ajustarCanvas();
    window.addEventListener('resize', ajustarCanvas);

    const cantidad = esPantallaSorpresa ? 20 : 32;
    const copos = Array.from({ length: cantidad }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        r: Math.random() * 2.2 + 1,
        vy: Math.random() * 0.7 + 0.35,
        vx: (Math.random() - 0.5) * 0.4,
        fase: Math.random() * Math.PI * 2,
        opacidad: Math.random() * 0.45 + 0.25
    }));

    function animarNieve() {
        if (!document.hidden) {
            ctx.clearRect(0, 0, ancho, alto);
            for (const c of copos) {
                c.y += c.vy;
                c.fase += 0.015;
                c.x += Math.sin(c.fase) * 0.35 + c.vx;

                if (c.y > alto + 5) {
                    c.y = -5;
                    c.x = Math.random() * ancho;
                }
                if (c.x > ancho + 5) c.x = -5;
                if (c.x < -5) c.x = ancho + 5;

                ctx.beginPath();
                ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(248, 250, 252, ${c.opacidad})`;
                ctx.fill();
            }
        }
        requestAnimationFrame(animarNieve);
    }
    requestAnimationFrame(animarNieve);
})();
