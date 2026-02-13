const points = [
    {
        id: 1,
        phase: 1,
        phaseName: "Preparação Básica",
        title: "Ambiente de Escrita",
        content: "Ambiente físico propício para a atividade literária<br><br>O ambiente de escrita não precisa ser bonito, silencioso ou perfeito. Ele precisa ser reconhecível. Um lugar que o seu cérebro associe automaticamente com “agora eu escrevo”.<br><br>Pode ser uma mesa simples, um canto do quarto, a mesa da cozinha à noite. O importante é que esse espaço reduza distrações e facilite o início. Quanto menos esforço você precisa para começar, maior a chance de continuar.<br><br>Ambiente não é luxo. É estratégia contra a procrastinação. Crie um esconderijo que tem essa aura, ela irá propiciar a atividade de escrita, a ideia é: Poucos itens para sua mente não ter tantos estímulos visuais.",
        why: "Você consegue fazer 50 flexões no exército, talvez até diariamente, mas em casa — talvez — teria dificuldade em fazer 5 por dia; você tem mais facilidade em estudar dentro de uma biblioteca, do que no quintal de casa. O ambiente importa! A energia desses ambientes propiciam a atividade, de maneira que ela acontece naturalmente, sem muito esforço!",
        completionPhrase: "Seu esconderijo está pronto – agora, as distrações somem!"
    },
    {
        id: 2,
        phase: 1,
        phaseName: "Preparação Básica",
        title: "Alinhamento de Mentalidade",
        content: "A — Você já tem tudo que precisa para começar<br>B — Compromisso com a existência, não com a perfeição<br><br>Você não está travado porque falta talento, estudo ou inspiração.<br><br>Você está travado porque acredita que ainda não está pronto. Esse checklist existe para quebrar essa mentira.<br><br>O compromisso aqui não é escrever bem. É escrever algo que exista.<br><br>Perfeição é um problema da revisão, não da criação. Histórias boas só nascem depois que histórias imperfeitas existem.<br><br>Enquanto você tentar acertar de primeira, você não começa.<br><br>Quando você aceita escrever mal no início, você avança.",
        why: "",
        completionPhrase: "Você já tem tudo – comece imperfeito e avance!"
    },
    {
        id: 3,
        phase: 1,
        phaseName: "Preparação Básica",
        title: "Rotina de Escrita Bloqueada na Agenda",
        content: "Se a escrita não tem horário, ela vira desejo abstrato.<br><br>Bloquear um horário na agenda é um ato de respeito com a sua história.<br><br>Não precisa ser longo: 20 ou 30 minutos já funcionam. O importante é que esse horário exista e seja tratado como compromisso real, não como “se sobrar tempo”.<br><br>Escritores não escrevem quando dá vontade. Escrevem quando chega a hora.",
        why: "",
        completionPhrase: "Horário marcado é promessa cumprida – escreva quando chega a hora."
    },
    {
        id: 4,
        phase: 1,
        phaseName: "Preparação Básica",
        title: "Metas de Escrita",
        content: "Metas não existem para te pressionar, e sim para te orientar.<br><br>Sem meta, você nunca sabe se avançou ou não.<br><br>Defina algo simples e mensurável:<br>– número de palavras<br>– número de páginas<br>– ou tempo escrevendo<br><br>Meta pequena, cumprida com constância, vence qualquer explosão ocasional de motivação.",
        why: "",
        completionPhrase: "Pequenas metas constroem grandes histórias – você avançou hoje!"
    },
    {
        id: 5,
        phase: 1,
        phaseName: "Preparação Básica",
        title: "Organização de Arquivos",
        content: "Arquivo perdido gera frustração. Frustração gera abandono.<br><br>Crie uma pasta clara para o seu livro. Dentro dela, separe rascunhos, anotações e versões. Isso reduz o caos mental e evita aquela sensação de “não sei onde parei”.<br><br>Organização aqui não é estética. É proteção contra desistência.",
        why: "",
        completionPhrase: "Caos evitado – sua história está segura e acessível."
    },
    {
        id: 6,
        phase: 1,
        phaseName: "Preparação Básica",
        title: "Lista de Inspirações",
        content: "De que obras a sua obra bebe?<br><br>Nenhuma história nasce do nada.<br><br>Listar suas inspirações te ajuda a entender o tipo de experiência que você quer criar no leitor.<br><br>Não é para copiar. É para se orientar.<br><br>Quando você sabe o que te emociona como leitor, fica mais fácil escrever algo que emocione como autor.<br><br>Essa lista funciona como um norte emocional.",
        why: "",
        completionPhrase: "Suas inspirações guiam – emocione como você foi emocionado."
    },
    {
        id: 7,
        phase: 1,
        phaseName: "Preparação Básica",
        title: "Ambientação do Mundo Imaginada",
        content: "Você não precisa criar um mundo inteiro agora.<br><br>Precisa apenas imaginar o suficiente para escrever a primeira cena.<br><br>Onde a história acontece?<br>Qual o clima?<br>Que tipo de mundo é esse?<br><br>Clareza mínima gera segurança máxima para começar.",
        why: "",
        completionPhrase: "Mundo esboçado – agora, entre nele com segurança."
    },
    {
        id: 8,
        phase: 2,
        phaseName: "Criação Essencial",
        title: "Escolha de Imagens e Músicas Inspiracionais",
        content: "Imagens e músicas funcionam como atalhos emocionais.<br><br>Elas te colocam rapidamente no clima da história sem exigir esforço racional.<br><br>Não é distração. É preparação emocional.<br><br>Use referências visuais e sonoras que te façam sentir o livro antes de escrevê-lo.<br><br>Sentimento vem antes da técnica.",
        why: "",
        completionPhrase: "Atalhos emocionais ativados – sinta a história antes de escrevê-la."
    },
    {
        id: 9,
        phase: 2,
        phaseName: "Criação Essencial",
        title: "Escolha das Cenas Importantes",
        content: "Faróis que fazem você querer continuar<br><br>Essas cenas são os momentos que fazem você pensar:<br>“Eu preciso escrever isso.”<br><br>Elas não precisam estar detalhadas agora. Basta saber que existem.<br><br>Elas funcionam como faróis no meio da neblina — você não vê o caminho inteiro, mas sabe para onde está indo.<br><br>Ter cenas desejadas evita abandonar a história no meio.",
        why: "",
        completionPhrase: "Faróis acesos – você sabe para onde ir na neblina."
    },
    {
        id: 10,
        phase: 2,
        phaseName: "Criação Essencial",
        title: "Personagens Principais Criados",
        content: "Você não precisa saber tudo sobre eles.<br><br>Precisa apenas saber quem são, o que querem e o que os machuca.<br><br>Personagens claros facilitam decisões narrativas.<br><br>Quando você sabe quem está na cena, escrever deixa de ser um esforço abstrato.<br><br>Histórias avançam quando personagens têm desejo.",
        why: "",
        completionPhrase: "Personagens com desejos – agora, a história se move sozinha."
    },
    {
        id: 11,
        phase: 2,
        phaseName: "Criação Essencial",
        title: "Utilização de IA",
        content: "A IA não substitui sua história. Ela apoia o processo.<br><br>Use para destravar ideias, organizar pensamentos, testar possibilidades ou reduzir insegurança técnica. Não use para terceirizar sua voz.<br><br>A IA é uma ferramenta. O coração da história continua sendo seu.",
        why: "",
        completionPhrase: "Ferramenta ao seu lado – sua voz continua no comando."
    },
    {
        id: 12,
        phase: 2,
        phaseName: "Criação Essencial",
        title: "Sinopse",
        content: "A sinopse é a história contada sem enfeite.<br><br>Ela te ajuda a enxergar se a ideia se sustenta.<br><br>Não é para vender o livro ainda.<br><br>É para você entender o que está escrevendo e não se perder no caminho.<br><br>Quem não sabe explicar a própria história, se perde ao escrevê-la.",
        why: "",
        completionPhrase: "História explicada – você não se perderá no caminho."
    },
    {
        id: 13,
        phase: 2,
        phaseName: "Criação Essencial",
        title: "Conhecimento Básico da Proposta do Livro",
        content: "Estudo breve sobre o tema<br><br>Você não precisa ser especialista.<br><br>Precisa apenas não se sentir completamente perdido.<br><br>Esse estudo é limitado e funcional.<br><br>Ele serve para dar segurança suficiente para escrever, não para adiar o começo.<br><br>Pesquisa que impede escrita é fuga disfarçada.",
        why: "",
        completionPhrase: "Base de conhecimento formada – escreva com autoridade."
    },
    {
        id: 14,
        phase: 2,
        phaseName: "Criação Essencial",
        title: "Escolha do Conflito Central / Vilão",
        content: "Toda história anda por causa de um problema.<br><br>Definir o conflito central evita que o livro vire uma sequência solta de cenas.<br><br>O vilão nem sempre é uma pessoa. Pode ser uma situação, uma ideia, um sistema ou um medo interno.<br><br>Sem conflito, não há avanço narrativo.",
        why: "",
        completionPhrase: "Conflito definido – sua história ganha movimento real."
    },
    {
        id: 15,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Desenvolvimento de Personagens",
        content: "Aqui você começa a aprofundar motivações, contradições e falhas.<br><br>Personagens interessantes não são perfeitos — são humanos.<br><br>Esse desenvolvimento não precisa estar completo agora.<br><br>Ele evolui junto com a escrita.<br><br>Personagem cresce enquanto a história avança.",
        why: "",
        completionPhrase: "Personagens humanos – eles crescem com você."
    },
    {
        id: 16,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Escolha do Tipo de Narrador",
        content: "Primeira pessoa, terceira pessoa, narrador observador…<br><br>Essa escolha muda completamente a experiência do leitor.<br><br>Escolha o tipo que te faz escrever com menos resistência.<br><br>O melhor narrador é aquele que você consegue sustentar.<br><br>Facilidade aqui é estratégia, não preguiça.",
        why: "",
        completionPhrase: "Narrador escolhido – escreva com fluidez natural."
    },
    {
        id: 17,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Estrutura de Enredo",
        content: "Escolha de qual será utilizada<br><br>Estrutura não engessa criatividade. Ela organiza.<br><br>Escolher uma estrutura te dá um mapa básico: começo, meio e fim.<br><br>Você não precisa segui-la à risca, mas precisa de um esqueleto.<br><br>Criatividade sem estrutura vira abandono.",
        why: "",
        completionPhrase: "Esqueleto pronto – criatividade agora tem base."
    },
    {
        id: 18,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Clímax",
        content: "O que é e como usar<br><br>O clímax é o ponto de maior tensão da história.<br><br>É quando vários problemas explodem ao mesmo tempo e algo precisa mudar.<br><br>Aqui, você não resolve tudo com calma.<br><br>Você pressiona o personagem até o limite.<br><br>Histórias são lembradas pelo clímax.",
        why: "",
        completionPhrase: "Tensão máxima – sua história será inesquecível."
    },
    {
        id: 19,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Sinopse Expandida",
        content: "Agora você amplia a sinopse inicial.<br><br>Mais detalhes, mais causa e consequência, mais clareza do arco.<br><br>Essa versão serve como guia durante a escrita.<br><br>Quando você se perder, ela te puxa de volta.<br><br>Não é prisão. É orientação.",
        why: "",
        completionPhrase: "Guia ampliado – volte aqui quando precisar."
    },
    {
        id: 20,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Escolha do Formato de Início da História",
        content: "Onde o leitor entra na sua história?<br>No meio da ação, antes do conflito, após um evento marcante?<br><br>Essa decisão influencia diretamente o engajamento inicial.<br><br>Escolha um começo que te dê vontade de continuar escrevendo.<br><br>Se você não quer seguir, o leitor também não vai.",
        why: "",
        completionPhrase: "Início engajante – você e o leitor querem continuar."
    },
    {
        id: 21,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Revisões",
        content: "Revisar não é corrigir tudo de uma vez.<br><br>É um processo em camadas.<br><br>Primeiro estrutura, depois cenas, depois linguagem.<br><br>Nunca misture revisão com escrita inicial.<br><br>Revisão é para depois que o texto existe.",
        why: "",
        completionPhrase: "Camadas polidas – o texto existe, agora refine."
    },
    {
        id: 22,
        phase: 3,
        phaseName: "Finalização e Lançamento",
        title: "Publicação",
        content: "Publicar não é o fim. É a consequência de não desistir.<br><br>Aqui você decide formato, caminho e expectativas realistas.<br><br>Não precisa ser perfeito, famoso ou grandioso.<br><br>Publicar é declarar: essa história existe.",
        why: "",
        completionPhrase: "História declarada – você não desistiu, e isso é vitória!"
    }
];

const motivationalPhrases = [
    "Escreva mal, mas escreva – a perfeição vem depois.",
    "O mais assustador é a página em branco. – Stephen King",
    "A primeira versão de qualquer coisa é um rascunho. – Ernest Hemingway",
    "Você não pode editar uma página em branco. – Jodi Picoult",
    "Escrever é a pintura da voz. – Voltaire",
    "A inspiração existe, mas ela tem que te encontrar trabalhando. – Pablo Picasso",
    "Não espere. O tempo nunca será o ideal. – Napoleon Hill",
    "Cada palavra escrita é uma vitória sobre o silêncio.",
    "Sua história merece ser contada.",
    "O segredo de avançar é começar. – Mark Twain",
    "Escrever é um ato de coragem.",
    "Um passo de cada vez, uma palavra de cada vez.",
    "Confie no processo, a clareza virá.",
    "O rascunho é apenas você contando a história para si mesmo. – Terry Pratchett",
    "Não tenha medo de falhar, tenha medo de não tentar.",
    "A disciplina é a ponte entre metas e realizações.",
    "Sua voz é única. Use-a.",
    "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
    "Foco no progresso, não na perfeição.",
    "Hoje é um ótimo dia para escrever uma página."
];

// State Management
let state = {
    checks: JSON.parse(localStorage.getItem('checks')) || Array(22).fill(false),
    notes: JSON.parse(localStorage.getItem('notes')) || Array(22).fill(""),
    currentPointId: null
};

function saveState() {
    localStorage.setItem('checks', JSON.stringify(state.checks));
    localStorage.setItem('notes', JSON.stringify(state.notes));
    updateProgress();
}

// Navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    window.scrollTo(0, 0);
    
    if (screenId === 'screen-dashboard') {
        renderDashboard();
    } else if (screenId === 'screen-list') {
        renderList();
    }
}

// Progress Calculation
function updateProgress() {
    const completedCount = state.checks.filter(c => c).length;
    const percentage = Math.round((completedCount / 22) * 100);
    
    const fillElements = [
        document.getElementById('dashboard-progress-fill'),
        document.getElementById('list-progress-fill')
    ];
    
    fillElements.forEach(el => {
        if (el) el.style.width = `${percentage}%`;
    });
    
    const textEl = document.getElementById('dashboard-progress-text');
    if (textEl) {
        textEl.innerText = `${completedCount}/22 pontos desbloqueados (${percentage}%)`;
    }
}

// Dashboard Rendering
function renderDashboard() {
    const phraseEl = document.getElementById('daily-phrase');
    const randomPhrase = motivationalPhrases[Math.floor(Math.random() * motivationalPhrases.length)];
    phraseEl.innerText = `"${randomPhrase}"`;
    updateProgress();
}

// List Rendering
function renderList() {
    const container = document.getElementById('checklist-items');
    container.innerHTML = '';
    
    let currentPhase = 0;
    
    points.forEach((point, index) => {
        if (point.phase !== currentPhase) {
            currentPhase = point.phase;
            const header = document.createElement('div');
            header.className = 'phase-header';
            header.innerHTML = `<img src="icone-fase${currentPhase}.png" alt="Ícone Fase ${currentPhase}" width="50" height="50"> Fase ${currentPhase}: ${point.phaseName}`;
            container.appendChild(header);
        }
        
        const card = document.createElement('div');
        card.className = 'point-card';
        card.onclick = () => showDetails(point.id);
        
        const isChecked = state.checks[index];
        
        card.innerHTML = `
            <img src="icone-ponto.png" alt="Ícone Ponto" width="50" height="50">
            <div class="point-title">${point.title}</div>
            <div class="custom-checkbox ${isChecked ? 'checked' : ''}"></div>
        `;
        
        container.appendChild(card);
    });
    updateProgress();
}

// Details Rendering
function showDetails(id) {
    state.currentPointId = id;
    const point = points.find(p => p.id === id);
    const index = id - 1;
    const isChecked = state.checks[index];
    const note = state.notes[index];
    
    const container = document.getElementById('details-view');
    container.innerHTML = `
        <div class="details-header">
            <img src="icone-ponto.png" alt="Ícone Ponto" width="50" height="50">
            <h2>${point.title}</h2>
        </div>
        <div class="details-content">
            <p>${point.content}</p>
            ${point.why ? `<strong>Por quê?</strong><p>${point.why}</p>` : ''}
            
            <label class="large-checkbox-container">
                <input type="checkbox" class="large-checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCheck(${id}, this.checked)">
                <span>Marcar como concluído</span>
            </label>
            
            <textarea class="notes-area" placeholder="Minhas ideias para este ponto..." oninput="saveNote(${id}, this.value)">${note}</textarea>
        </div>
    `;
    
    showScreen('screen-details');
}

// Actions
function toggleCheck(id, isChecked) {
    const index = id - 1;
    state.checks[index] = isChecked;
    saveState();
    
    if (isChecked) {
        const point = points.find(p => p.id === id);
        showModal(point.completionPhrase);
    }
}

function saveNote(id, value) {
    const index = id - 1;
    state.notes[index] = value;
    saveState();
}

function showModal(phrase) {

    const modal = document.getElementById('modal');
    const phraseEl = document.getElementById('modal-phrase');
    phraseEl.innerText = phrase;
    modal.classList.add('active');
    
    setTimeout(() => {
        modal.classList.remove('active');
    }, 3000);
}

function resetProgress() {
    if (confirm("Tem certeza que deseja resetar todo o seu progresso? Isso apagará todos os checks e anotações.")) {
        state.checks = Array(22).fill(false);
        state.notes = Array(22).fill("");
        saveState();
        renderDashboard();
        alert("Progresso resetado com sucesso!");
    }
}

function exportNotes() {
    let text = "CHECKLIST ESCRITOR DESTRAVADO EM 48H - RELATÓRIO DE PROGRESSO\n";
    text += "============================================================\n\n";
    
    points.forEach((point, index) => {
        const status = state.checks[index] ? "[CONCLUÍDO]" : "[PENDENTE]";
        text += `${point.id}. ${point.title} ${status}\n`;
        text += `Anotações: ${state.notes[index] || "Nenhuma anotação."}\n`;
        text += "------------------------------------------------------------\n";
    });
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meu-progresso-escritor.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Initialize
window.onload = () => {
    renderDashboard();
};
