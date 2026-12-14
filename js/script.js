document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Lógica del Menú Móvil
    // ==========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (menuToggle && navMenu) {
        const setMenu = open => { menuToggle.classList.toggle('active', open); navMenu.classList.toggle('active', open); menuToggle.setAttribute('aria-expanded', String(open)); };
        menuToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
        navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
        document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    }

    // ==========================================
    // 2. Lógica del Agente Flotante (Chat)
    // ==========================================
    const agentBtn = document.getElementById('agentToggleBtn'); 
    const agentPanel = document.getElementById('agentPanel');
    const agentMinimize = document.getElementById('chatMinimizeFloat');
    
    if (agentBtn && agentPanel) {
        agentBtn.addEventListener('click', () => agentPanel.classList.toggle('active'));
    }
    if (agentMinimize) {
        agentMinimize.addEventListener('click', () => agentPanel.classList.remove('active'));
    }

    // ==========================================
    // 3. FUNCIÓN AUXILIAR PARA CERRAR VENTANAS
    // ==========================================
    function cerrarOtrasVentanas() {
        if (agentPanel) agentPanel.classList.remove('active');
        document.querySelectorAll('.modal-diapo').forEach(m => m.classList.remove('active'));
        
        document.querySelectorAll('.modal-overlay-iframe').forEach(m => {
            m.classList.remove('active');
            const iframe = m.querySelector('iframe');
            if (iframe) iframe.src = "about:blank"; 
        });

        const modalGuia = document.getElementById('modalGuia');
        if (modalGuia) modalGuia.classList.remove('active');
        const nubeLeccion = document.getElementById('nubeLeccion');
        if (nubeLeccion) nubeLeccion.classList.remove('active');
    }

    // ==========================================
    // 4. LÓGICA DE LOS JUEGOS (MODALES IFRAME)
    // ==========================================
    const juegos = [
        { btn: 'btnAbrirModalJuego', modal: 'modalJuego', cerrar: 'cerrarModalJuego', iframe: 'iframeJuego', src: '../games/juego.html' },
        { btn: 'btnAbrirModalJuego2', modal: 'modalJuego2', cerrar: 'cerrarModalJuego2', iframe: 'iframeJuego2', src: '../games/juego2.html' },
        { btn: 'btnAbrirModalJuego3', modal: 'modalJuego3', cerrar: 'cerrarModalJuego3', iframe: 'iframeJuego3', src: '../games/juego3.html' },
        { btn: 'btnAbrirModalJuego4', modal: 'modalJuego4', cerrar: 'cerrarModalJuego4', iframe: 'iframeJuego4', src: '../games/juego4.html' }
    ];

    juegos.forEach(juego => {
        const btn = document.getElementById(juego.btn);
        const modal = document.getElementById(juego.modal);
        const cerrar = document.getElementById(juego.cerrar);
        const iframe = document.getElementById(juego.iframe);

        if (btn && modal) {
            btn.addEventListener('click', () => {
                cerrarOtrasVentanas();
                if (iframe) iframe.src = juego.src; 
                modal.classList.add('active');
            });
        }
        
        if (cerrar && modal) {
            cerrar.addEventListener('click', () => {
                modal.classList.remove('active');
                if (iframe) iframe.src = "about:blank"; 
            });
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    if (iframe) iframe.src = "about:blank"; 
                }
            });
        }
    });

    // Guía: una sola lógica para abrir y cerrar.
    const guia = document.getElementById('modalGuia');
    const abrirGuia = document.getElementById('btnGuiaMenu');
    if (guia && abrirGuia) {
        abrirGuia.addEventListener('click', e => {
            e.preventDefault(); cerrarOtrasVentanas(); guia.classList.add('active');
        });
        ['cerrarGuia','cerrarGuiaBtn'].forEach(id => document.getElementById(id)?.addEventListener('click', () => guia.classList.remove('active')));
        guia.addEventListener('click', e => { if (e.target === guia) guia.classList.remove('active'); });
    }
    document.addEventListener('keydown', e => { if(e.key === 'Escape') cerrarOtrasVentanas(); });
    // Las siete unidades y los siete cuestionarios se gestionan en html/index.html.
    // Tutor local de respuestas predefinidas. No usa IA ni servicios externos.
    const input = document.getElementById('heroChatInput');
    const send = document.getElementById('heroChatSend');
    const messages = document.getElementById('heroChatMessages');
    function addMessage(role, text) {
        const div = document.createElement('div'); div.className = `message ${role}`;
        const avatar = document.createElement('div'); avatar.className = 'message-avatar';
        const icon = document.createElement('i'); icon.className = role === 'user' ? 'fas fa-user' : 'fas fa-robot'; avatar.append(icon);
        const bubble = document.createElement('div'); bubble.className = 'message-bubble';
        const paragraph = document.createElement('p'); paragraph.textContent = text; bubble.append(paragraph);
        div.append(avatar,bubble); messages.append(div); messages.scrollTop = messages.scrollHeight;
    }
    const topics = [
      [/newton|dinamica|inercia/, 'Primera ley: un cuerpo conserva su estado de reposo o movimiento uniforme si la fuerza neta es cero. Segunda: ΣF = m·a. Tercera: las fuerzas de acción y reacción son iguales y opuestas, y actúan sobre cuerpos distintos. Revisa la unidad de Leyes de Newton.'],
      [/circular|\bmcu\b|centripet/, 'En el movimiento circular uniforme, la rapidez es constante y cambia la dirección de la velocidad. ω = 2π/T, v = ωr y a_c = v²/r. Revisa la unidad de Movimiento Circular.'],
      [/circuito|ohm|corriente|voltaje/, 'La ley de Ohm relaciona voltaje, corriente y resistencia: V = I·R. Sus unidades son voltio, amperio y ohmio.'],
      [/energia|trabajo mecanico/, 'La energía cinética es Ec = ½mv² y la potencial gravitatoria cerca de la superficie terrestre es Ep = mgh. En ausencia de trabajo de fuerzas no conservativas, la energía mecánica se conserva.'],
      [/elastic|hooke|resorte/, 'La ley de Hooke describe la fuerza restauradora de un resorte ideal: F = −kx. Consulta la unidad de Fuerza Elástica.'],
      [/armonico|pendulo|oscilacion/, 'El movimiento armónico simple tiene una fuerza restauradora proporcional al desplazamiento y dirigida hacia el equilibrio. Para un resorte ideal, T = 2π√(m/k).'],
      [/vertical|caida libre|gravedad/, 'Si despreciamos la resistencia del aire, la aceleración gravitatoria es aproximadamente 9,8 m/s² hacia abajo. Con eje positivo hacia arriba: v = v₀ − gt y y = y₀ + v₀t − ½gt².'],
      [/parabolic|movimiento 2d|vectores/, 'En un lanzamiento parabólico sin resistencia del aire, el movimiento horizontal tiene velocidad constante y el vertical tiene aceleración gravitatoria. Se resuelven por componentes.'],
      [/\bmruv\b|aceleracion/, 'La aceleración media es a = Δv/Δt. Si es constante, v = v₀ + at y x = x₀ + v₀t + ½at².'],
      [/cinematica|rectilineo|\bmru\b|velocidad|movimiento/, 'La cinemática estudia el movimiento sin analizar las fuerzas que lo producen. En MRU, la velocidad es constante: x = x₀ + vt. Revisa Movimiento en Línea Recta.'],
      [/que es (la )?fisica|^fisica[? ]*$/, 'La física estudia la materia, la energía, el movimiento y sus interacciones. DeepFísica incluye recursos de movimiento y fuerza para segundo de Bachillerato.']
    ];
    function ask(raw) {
        const question = raw.trim(); if (!question || !messages) return;
        addMessage('user', question);
        const normalized = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
        const match = topics.find(([pattern]) => pattern.test(normalized));
        addMessage('bot', match ? match[1] : 'No tengo una respuesta predefinida para esta pregunta. Esta guía local se limita a conceptos de Física; el servicio de inteligencia artificial aún no está conectado. Explora las unidades o elige una sugerencia.');
    }
    if (input && send) {
        const submit = () => { const q = input.value; input.value = ''; ask(q); };
        send.addEventListener('click', submit);
        input.addEventListener('keydown', e => { if(e.key === 'Enter') { e.preventDefault(); submit(); } });
    }
    document.querySelectorAll('.suggestion-btn').forEach(b => b.addEventListener('click', () => ask(b.dataset.question || '')));
});
