const categories = {
    docs: { title: "Documentos Disponíveis", items: [
        { name: "Declaração de Matrícula", icon: "📄", tag: "IMEDIATO" },
        { name: "Histórico Escolar (1ª Via)", icon: "📜", tag: "5 DIAS" },
        { name: "Certificado de Conclusão", icon: "🎓", tag: "7 DIAS" },
        { name: "Atestado de Frequência", icon: "🕒", tag: "IMEDIATO" }
    ]},
    ped: { title: "Setor Pedagógico", items: [
        { name: "Consulta de Boletim", icon: "📊", tag: "ONLINE" },
        { name: "Roteiro de Estudos", icon: "📘", tag: "PDF" },
        { name: "Calendário de Provas", icon: "📝", tag: "CONSULTAR" },
        { name: "Recuperação Paralela", icon: "🔄", tag: "SALA" }
    ]},
    agenda: { title: "Agendamentos Gerais", items: [
        { name: "Falar com Direção", icon: "🏢", tag: "MARCAR" },
        { name: "Psicólogo Escolar", icon: "🧠", tag: "AGENDAR" },
        { name: "Reunião de Pais", icon: "👨‍👩‍👧", tag: "AVISO" },
        { name: "Uso do Laboratório", icon: "🧪", tag: "RESERVA" }
    ]},
    matri: { title: "Matrículas e Vagas", items: [
        { name: "Renovação 2024", icon: "✍️", tag: "DISPONÍVEL" },
        { name: "Transferência Interna", icon: "✈️", tag: "ANÁLISE" },
        { name: "Lista de Espera", icon: "⏳", tag: "CONSULTA" }
    ]},
    sup: { title: "Suporte e Tecnologia", items: [
        { name: "Resetar Senha SED", icon: "🔑", tag: "TI" },
        { name: "Acesso Wi-Fi Aluno", icon: "📶", tag: "SUPORTE" },
        { name: "Problemas no Tablet", icon: "📱", tag: "TÉCNICO" },
        { name: "Ouvidoria", icon: "📣", tag: "MENSAGEM" }
    ]},
    carreira: { title: "Futuro e Carreira", items: [
        { name: "Jovem Aprendiz", icon: "💼", tag: "VAGAS" },
        { name: "Inscrição CIEE", icon: "📝", tag: "ESTÁGIO" },
        { name: "Cursos Gratuitos", icon: "🚀", tag: "CURSOS" },
        { name: "Simulado ENEM", icon: "✍️", tag: "ONLINE" }
    ]}
};

let currentSelection = [];

function changeCategory(catKey, el) {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
    
    const grid = document.getElementById('grid');
    const cat = categories[catKey];
    document.getElementById('cat-title').innerText = cat.title;

    grid.innerHTML = cat.items.map((item, i) => `
        <div class="service-card" style="animation: fadeIn 0.4s ease-out ${i*0.05}s backwards" onclick="addToCart('${item.name}', '${item.tag}')">
            <span class="icon">${item.icon}</span>
            <h3 style="color: #333; margin-bottom: 10px;">${item.name}</h3>
            <span style="background: #e0f7f9; color: #0097a7; padding: 5px 15px; border-radius: 10px; font-size: 0.7rem; font-weight: 800;">${item.tag}</span>
        </div>
    `).join('');
}

function addToCart(name, tag) {
    if(currentSelection.find(i => i.name === name)) return;
    currentSelection.push({ name, tag, id: Date.now() });
    updateSidebar();
}

function updateSidebar() {
    const list = document.getElementById('selected-list');
    const btn = document.getElementById('btn-confirm');
    
    if(currentSelection.length === 0) {
        list.innerHTML = `<div class="empty-cart"><span>🛒</span><p>Nenhum serviço selecionado</p></div>`;
        btn.disabled = true;
        return;
    }

    btn.disabled = false;
    list.innerHTML = currentSelection.map(i => `
        <div class="request-item">
            <div>
                <strong style="display:block; color: #333;">${i.name}</strong>
                <small style="color: var(--primary)">${i.tag}</small>
            </div>
            <button onclick="removeItem(${i.id})" style="border:none; background:#fff1f1; color:#ff5252; cursor:pointer; font-weight:800; width: 35px; height: 35px; border-radius: 10px;">✕</button>
        </div>
    `).join('');
}

function removeItem(id) {
    currentSelection = currentSelection.filter(i => i.id !== id);
    updateSidebar();
}

function confirmar() {
    const ticketId = "S-" + Math.floor(Math.random() * 8999 + 1000);
    document.getElementById('ticket-id').innerText = ticketId;
    document.getElementById('ticket-summary').innerText = currentSelection.map(i => i.name).join(' • ');
    document.getElementById('modal').style.display = 'flex';
}

function reset() {
    currentSelection = [];
    updateSidebar();
    document.getElementById('modal').style.display = 'none';
}

// Background Animado (Partículas)
function initParticles() {
    const bg = document.getElementById('bg');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random()*40 + 10;
        p.style.width = p.style.height = size + 'px';
        p.style.left = Math.random()*100+'vw';
        p.style.animationDuration = (Math.random()*15+10)+'s';
        p.style.animationDelay = Math.random()*5+'s';
        bg.appendChild(p);
    }
}

// Relógio
setInterval(() => {
    const now = new Date();
    document.getElementById('clock').innerText = now.toLocaleTimeString('pt-BR');
}, 1000);

window.onload = () => {
    initParticles();
    changeCategory('docs', document.querySelector('.nav-item'));
};