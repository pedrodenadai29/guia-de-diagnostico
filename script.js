/* Dados sintéticos de demonstração. Não representam sistemas, ativos ou procedimentos de uma empresa real. */
const DIAGNOSTICOS = [
  {
    id: "demo-hardware-01",
    familia: "Hardware & Terminal",
    familiaKey: "hardware",
    subFamilia: "Terminal de demonstração não inicia",
    sintoma: "O terminal de demonstração não liga ou não conclui a inicialização.",
    diagnostico: "A causa pode estar na alimentação, no cabo externo, na bateria ou no próprio equipamento.",
    solucao1: "Confirme se a fonte e o cabo externos estão conectados corretamente e se a tomada está funcionando.",
    solucao2: "Se houver equipamento reserva autorizado, compare o comportamento com o terminal de demonstração.",
    solucao3: "Se a falha persistir, registre o modelo e a mensagem apresentada e encaminhe o equipamento para avaliação técnica.",
    keywords: ["terminal", "hardware", "nao liga", "inicializacao", "alimentacao", "bateria"]
  },
  {
    id: "demo-cnc-01",
    familia: "CNC / Sensoriamento",
    familiaKey: "cnc",
    subFamilia: "Equipamento CNC não atualiza o estado",
    sintoma: "O painel de demonstração não atualiza o estado de uma máquina CNC.",
    diagnostico: "A origem pode estar no sensor, na comunicação, no serviço de coleta ou no estado do equipamento.",
    solucao1: "Registre o horário e a mensagem observada, sem alterar parâmetros da máquina.",
    solucao2: "Compare o estado apresentado no painel com a indicação local do equipamento.",
    solucao3: "Solicite à equipe técnica autorizada a verificação dos sensores e da interface de comunicação.",
    keywords: ["cnc", "sensor", "sensoriamento", "estado", "sinal", "coleta"]
  },
  {
    id: "demo-apontamento-01",
    familia: "Apontamento & Ordens",
    familiaKey: "apontamento",
    subFamilia: "Registro de produção não aparece",
    sintoma: "Um registro de produção de demonstração não aparece na consulta.",
    diagnostico: "A causa pode estar no filtro aplicado, no estado do registro, na conexão ou na sincronização.",
    solucao1: "Confira o período, a ordem e os filtros selecionados.",
    solucao2: "Verifique se o registro foi confirmado e se a conexão estava disponível no momento do envio.",
    solucao3: "Se continuar ausente, encaminhe o identificador de demonstração e o horário para análise técnica.",
    keywords: ["apontamento", "registro", "ordem", "producao", "sincronizacao", "nao aparece"]
  },
  {
    id: "demo-rede-01",
    familia: "Rede & Conectividade",
    familiaKey: "rede",
    subFamilia: "Conexão de rede instável",
    sintoma: "O dispositivo perde a conexão de rede durante a utilização.",
    diagnostico: "A causa pode estar no sinal, no ponto de acesso, no cabo ou na disponibilidade do serviço.",
    solucao1: "Verifique se outros dispositivos apresentam o mesmo comportamento no local.",
    solucao2: "Registre o horário e o ponto aproximado em que a conexão falhou.",
    solucao3: "Solicite à equipe de rede a análise da cobertura e dos equipamentos de conectividade.",
    keywords: ["rede", "wifi", "wi-fi", "conexao", "offline", "sinal", "cabo"]
  },
  {
    id: "demo-integracao-01",
    familia: "Integração & Dados",
    familiaKey: "integracao",
    subFamilia: "Dados não sincronizam",
    sintoma: "Uma informação enviada pelo aplicativo de demonstração não aparece no destino.",
    diagnostico: "A falha pode ocorrer na origem, na fila de processamento, na integração ou na validação dos dados.",
    solucao1: "Confirme se o registro foi salvo na origem e anote seu identificador de demonstração.",
    solucao2: "Verifique a conectividade e se existem mensagens de erro ou pendências de processamento.",
    solucao3: "Encaminhe o identificador e o horário para análise dos logs de integração, sem reenviar em duplicidade.",
    keywords: ["integracao", "dados", "sincronizacao", "fila", "processamento", "duplicidade"]
  },
  {
    id: "demo-instalacao-01",
    familia: "Instalação & Configuração",
    familiaKey: "instalacao",
    subFamilia: "Aplicativo não inicia após atualização",
    sintoma: "O aplicativo de demonstração fecha ou não inicia após uma atualização.",
    diagnostico: "Pode haver incompatibilidade de versão, cache antigo ou recurso local incompleto.",
    solucao1: "Registre a versão instalada e a mensagem apresentada.",
    solucao2: "Feche e abra novamente o aplicativo; limpe apenas o cache quando o procedimento local permitir.",
    solucao3: "Se persistir, solicite a reinstalação controlada pela equipe responsável.",
    keywords: ["instalacao", "configuracao", "atualizacao", "aplicativo", "versao", "cache"]
  },
  {
    id: "demo-usuarios-01",
    familia: "Usuários & Acesso",
    familiaKey: "usuarios",
    subFamilia: "Usuário não consegue acessar",
    sintoma: "O usuário de demonstração não consegue entrar no aplicativo.",
    diagnostico: "A causa pode ser credencial incorreta, conta inativa, perfil sem permissão ou indisponibilidade do serviço de autenticação.",
    solucao1: "Confira se o usuário está digitando a credencial correta, sem compartilhar a senha.",
    solucao2: "Verifique com o administrador se a conta está ativa e se o perfil possui o acesso necessário.",
    solucao3: "Se o problema continuar, encaminhe o horário e a mensagem de erro ao suporte autorizado.",
    keywords: ["usuario", "login", "senha", "acesso", "permissao", "conta", "perfil"]
  },
  {
    id: "demo-infra-01",
    familia: "Infraestrutura",
    familiaKey: "infra",
    subFamilia: "Serviço de demonstração indisponível",
    sintoma: "A página de demonstração não carrega ou apresenta erro de servidor.",
    diagnostico: "O serviço pode estar parado, sem recursos disponíveis ou com falha de conectividade.",
    solucao1: "Atualize a página e confirme se o endereço utilizado está correto.",
    solucao2: "Verifique se o serviço local está em execução e se a porta configurada está disponível.",
    solucao3: "Se a indisponibilidade persistir, registre a mensagem e encaminhe para análise técnica.",
    keywords: ["infraestrutura", "servidor", "servico", "indisponivel", "pagina", "porta", "erro"]
  }
];

const FAMILIAS_CONFIG = {
  hardware:    { label: 'Hardware & Terminal',      icon: 'monitor',         color: 'hardware' },
  cnc:         { label: 'CNC / Sensoriamento',      icon: 'cpu',             color: 'cnc' },
  apontamento: { label: 'Apontamento & Ordens',     icon: 'clipboard-list',  color: 'apontamento' },
  rede:        { label: 'Rede & Conectividade',     icon: 'wifi',            color: 'rede' },
  integracao:  { label: 'Integração & Dados',       icon: 'git-merge',       color: 'integracao' },
  instalacao:  { label: 'Instalação & Configuração',icon: 'settings',        color: 'instalacao' },
  usuarios:    { label: 'Usuários & Acesso',        icon: 'user',            color: 'usuarios' },
  infra:       { label: 'Infraestrutura',           icon: 'package',         color: 'infra' }
};

/* Tokens de cor mapeados para cada família */
const FAMILIA_STYLE = {
  hardware:    { color: 'var(--color-hardware)',    bg: 'var(--color-hardware-soft)' },
  cnc:         { color: 'var(--color-cnc)',         bg: 'var(--color-cnc-soft)' },
  apontamento: { color: 'var(--color-apontamento)', bg: 'var(--color-apontamento-soft)' },
  rede:        { color: 'var(--color-rede)',         bg: 'var(--color-rede-soft)' },
  integracao:  { color: 'var(--color-integracao)',  bg: 'var(--color-integracao-soft)' },
  instalacao:  { color: 'var(--color-instalacao)',  bg: 'var(--color-instalacao-soft)' },
  usuarios:    { color: 'var(--color-usuarios)',    bg: 'var(--color-usuarios-soft)' },
  infra:       { color: 'var(--color-infra)',       bg: 'var(--color-infra-soft)' }
};

/* Sinônimos — ajudam a encontrar resultados com termos alternativos */
const SINONIMOS = {
  'tablet':       ['tablet', 'tabletes', 'tela', 'display'],
  'cnc':          ['cnc', 'maquina', 'maquinas', 'equipamento'],
  'laser':        ['laser', 'las', 'corte', 'sensoriamento'],
  'wifi':         ['wifi', 'wi-fi', 'internet', 'rede', 'conexao', 'conectividade'],
  'serial':       ['serial', 'usb', 'cabo', 'conector'],
  'apontamento':  ['apontamento', 'apontar', 'lancamento', 'registrar'],
  'ordem':        ['ordem', 'op', 'producao', 'pedido'],
  'usuario':      ['usuario', 'login', 'acesso', 'senha', 'matricula'],
  'integracao':   ['integracao', 'integrar', 'totvs', 'erp', 'lantek'],
  'travado':      ['travado', 'trava', 'travando', 'lento', 'lentidao', 'demora', 'devagar'],
  'instalar':     ['instalar', 'instalacao', 'configurar', 'configuracao', 'setup'],
  'parada':       ['parada', 'parado', 'parar', 'motivo de parada'],
  'infraestrutura': ['infraestrutura', 'cabo', 'hub', 'switch', 'rj45', 'rede'],
};

/* ══════════════════════════════════════════
   3. ESTADO DA APLICAÇÃO
══════════════════════════════════════════ */
const state = {
  query:           '',
  familiaAtiva:    'all',
  itemSelecionado: null,
  resultados:      [],
  voiceAtivo:      false,
  recognition:     null,
};

// R8 — abertura cinematografica. Nao bloqueia a renderizacao do conteudo do guia;
// sai somente depois da inicializacao do app, do CSS e da sequencia minima de entrada.
const openingScreen = document.getElementById('opening-screen');
let openingAppReady = false;
let openingDepartureScheduled = false;
let openingFirstFrameAt = null;
let openingSequenceComplete = false;
const openingReduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
function finishOpeningWhenReady() {
  if (!openingScreen || openingDepartureScheduled || !openingAppReady || !openingSequenceComplete ||
      document.documentElement.dataset.stylesReady !== '1') return;

  openingDepartureScheduled = true;
  const started = openingFirstFrameAt || Number(window.__teepOpeningSeenAt) || Number(window.__teepBootStart) || performance.now();
  const minimumDuration = openingReduceMotion ? 350 : 2350;
  const remaining = Math.max(0, minimumDuration - (performance.now() - started));

  setTimeout(() => {
    openingScreen.classList.add('is-ready');
    const label = document.getElementById('opening-status-label');
    const indicator = document.getElementById('opening-progress-numeral');
    if (label) label.textContent = 'Pronto para consulta';
    if (indicator) indicator.textContent = 'PRONTO';
    setTimeout(() => {
      requestAnimationFrame(() => {
        openingScreen.classList.add('is-leaving');
        setTimeout(() => {
          openingScreen.classList.add('is-gone');
          document.documentElement.classList.remove('is-loading');
        }, openingReduceMotion ? 60 : 620);
      });
    }, openingReduceMotion ? 20 : 260);
  }, remaining);
}
document.addEventListener('teep:styles-ready', finishOpeningWhenReady);
// O encerramento respeita a conclusao REAL da animacao da barra — mesmo em
// maquinas lentas. Reserva segura para navegadores que suprimam animationend.
function watchOpeningSequence() {
  if (openingReduceMotion) {
    openingSequenceComplete = true;
    finishOpeningWhenReady();
    return;
  }
  const progressBar = document.querySelector('#opening-screen .opening-bar');
  if (!progressBar) {
    openingSequenceComplete = true;
    finishOpeningWhenReady();
    return;
  }
  progressBar.addEventListener('animationend', (event) => {
    if (event.target !== progressBar || event.animationName !== 'op-progress') return;
    openingSequenceComplete = true;
    finishOpeningWhenReady();
  });
  setTimeout(() => {
    if (!openingSequenceComplete) {
      openingSequenceComplete = true;
      finishOpeningWhenReady();
    }
  }, 6000);
}

/* ══════════════════════════════════════════
   R8 — PARTICULAS DE CENARIO (canvas de baixo custo)
   30 fps, DPR limitado; somente durante a abertura.
══════════════════════════════════════════ */
function initOpeningCanvas() {
  const canvas = document.getElementById('opening-canvas');
  const screen = document.getElementById('opening-screen');
  if (!canvas || !screen || openingReduceMotion) return;
  const ctx = canvas.getContext('2d', {alpha:true});
  if (!ctx) return;

  let W = 0, H = 0, points = [], frameId = 0, lastDraw = 0, active = true;
  const fraction = (n) => {
    const a = Math.sin(n * 127.1 + 12.3) * 43758.5453;
    return a - Math.floor(a);
  };
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    points = Array.from({length:W < 700 ? 29 : 55},(_,i)=>({
      x:fraction(i+1) * W,
      y:fraction(i+141) * H,
      speed:2.4 + fraction(i+251) * 6,
      phase:fraction(i+371) * Math.PI * 2,
      radius:0.6 + fraction(i+451) * 0.9
    }));
  }
  function draw(time) {
    if (!active) return;
    frameId = requestAnimationFrame(draw);
    if (document.hidden || time - lastDraw < 34) return;
    lastDraw = time;
    const seconds = time / 1000;
    ctx.clearRect(0,0,W,H);
    for (let i=0; i<points.length; i++) {
      const p=points[i];
      const x=p.x + Math.sin(seconds*.36+p.phase)*p.speed;
      const y=p.y + Math.cos(seconds*.28+p.phase)*p.speed;
      const alpha=.12 + .18 * (.5 + .5 * Math.sin(seconds*1.9+p.phase));
      ctx.fillStyle=`rgba(255,65,90,${alpha.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x,y,p.radius,0,Math.PI*2);ctx.fill();
      if (i % 10 === 0) {
        ctx.strokeStyle=`rgba(255,48,75,${(alpha*.38).toFixed(3)})`;
        ctx.lineWidth=.65;
        ctx.beginPath();ctx.moveTo(x-22,y);ctx.lineTo(x+27,y);ctx.stroke();
      }
    }
  }
  const observer = new MutationObserver(() => {
    if (screen.classList.contains('is-leaving') || screen.classList.contains('is-gone')) stop();
  });
  function stop() {
    if (!active) return;
    active=false;
    cancelAnimationFrame(frameId);
    window.removeEventListener('resize',resize);
    observer.disconnect();
  }
  observer.observe(screen,{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',resize,{passive:true});
  resize(); frameId=requestAnimationFrame(draw);
}

/* ══════════════════════════════════════════
   4. INICIALIZAÇÃO
══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  watchOpeningSequence();
  initOpeningCanvas();
  renderFilterChips();

  state.resultados = [
    ...DIAGNOSTICOS
  ];

  renderCards(
    state.resultados
  );

  if (window.lucide) {
    lucide.createIcons();
  }

  initEvents();
  initTheme();
  initClock();
  renderHistory();
  initSincronizacaoAlturaDetalhe();
  initHomeNavigation();
  openingAppReady = true;
  // Marca o tempo ao ganhar um frame real de renderizacao, nao durante o parsing.
  // O usuario vera toda a sequencia mesmo se o computador demorar a pintar a tela.
  requestAnimationFrame(() => {
    openingFirstFrameAt = performance.now();
    finishOpeningWhenReady();
  });
});

/* ══════════════════════════════════════════
   5. RENDERIZAÇÃO — FILTROS
══════════════════════════════════════════ */
function renderFilterChips() {
  const nav = document.getElementById('filter-nav');

  Object.entries(FAMILIAS_CONFIG).forEach(([key, cfg]) => {
    const count = DIAGNOSTICOS.filter(d => d.familiaKey === key).length;
    const btn = document.createElement('button');
    btn.className = 'filter-chip';
    btn.dataset.family = key;
    btn.dataset.familyColor = key;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `Filtrar por ${cfg.label} — ${count} problemas`);
    btn.innerHTML = `<i data-lucide="${cfg.icon}"></i>${cfg.label}`;
    btn.addEventListener('click', () => setFamiliaAtiva(key));
    nav.appendChild(btn);
  });
}

/* ══════════════════════════════════════════
   6. RENDERIZAÇÃO — CARDS
══════════════════════════════════════════ */
function renderCards(lista, query) {
  const ul = document.getElementById('results-list');
  const emptyState = document.getElementById('empty-state');
  const resultsCount = document.getElementById('results-count');

  ul.innerHTML = '';

  // Força reset de visibilidade antes de qualquer decisão
  emptyState.hidden = true;
  ul.style.display = '';

  if (lista.length === 0) {
    const temBusca  = state.query && state.query.trim().length > 0;
    const temFiltro = state.familiaAtiva && state.familiaAtiva !== 'all';

    if (!temBusca && !temFiltro) {
      if (window.lucide) lucide.createIcons();
      return;
    }

    ul.style.display = 'none';
    emptyState.hidden = false;
    resultsCount.textContent = 'Nenhum resultado';
    if (window.lucide) lucide.createIcons();
    return;
  }

  const plural = lista.length === 1 ? 'problema' : 'problemas';
  resultsCount.textContent = `${lista.length} ${plural} encontrado${lista.length === 1 ? '' : 's'}`;

  lista.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'problem-card animate-in';
    li.style.animationDelay = `${index * 30}ms`;
    li.dataset.id = item.id;
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    li.setAttribute('aria-label', item.subFamilia);

    if (item.id === state.itemSelecionado) li.classList.add('is-active');

    const style = FAMILIA_STYLE[item.familiaKey];
    li.style.setProperty('--card-accent', style.color);

    const tituloHL  = query ? highlight(item.subFamilia, query)  : escHTML(item.subFamilia);
    const sintomaHL = query ? highlight(item.sintoma, query)     : escHTML(item.sintoma);

    li.innerHTML = `
      <span class="card-family-chip" style="color:${style.color};background:${style.bg}">
        <i data-lucide="${FAMILIAS_CONFIG[item.familiaKey].icon}"></i>
        ${escHTML(FAMILIAS_CONFIG[item.familiaKey].label)}
        <span class="card-arrow"><i data-lucide="chevron-right"></i></span>
      </span>
      <span class="card-titulo">${tituloHL}</span>
      <span class="card-sintoma">${sintomaHL}</span>
    `;

    li.addEventListener('click', () => selecionarItem(item.id));
    li.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selecionarItem(item.id); }
    });

    ul.appendChild(li);
  });

  if (window.lucide) lucide.createIcons();
}

/* ══════════════════════════════════════════
   7. RENDERIZAÇÃO — DETALHE
══════════════════════════════════════════ */
function selecionarItem(id) {
  const item = DIAGNOSTICOS.find(d => d.id === id);
  if (!item) return;

  state.itemSelecionado = id;

  document.querySelectorAll('.problem-card').forEach(card => {
    card.classList.toggle('is-active', card.dataset.id === id);
  });

  const style = FAMILIA_STYLE[item.familiaKey];
  const cfg = FAMILIAS_CONFIG[item.familiaKey];

  const chip = document.getElementById('detail-family-chip');

  if (chip) {
    chip.textContent = cfg.label;
    chip.style.color = style.color;
    chip.style.background = style.bg;
  }

  setText('detail-title', item.subFamilia);
  setText('detail-sintoma', item.sintoma);
  setText('detail-diagnostico', item.diagnostico);

  renderDetalheSolucoes(item);
  renderMidias(item);

  const detailEmpty = document.getElementById('detail-empty');
  const detailContent = document.getElementById('detail-content');

  if (detailEmpty) {
    detailEmpty.style.display = 'none';
  }

  if (detailContent) {
    detailContent.hidden = false;
  }

  const panel = document.getElementById('detail-panel');

  if (panel) {
    panel.classList.add('is-open');
    panel.scrollTop = 0;
  }

  agendarSincronizacaoAlturaDetalhe();

  if (window.lucide) {
    lucide.createIcons();
  }
}

function renderDetalheSolucoes(item) {
  const container = document.querySelector('.detail-solutions');
  if (!container) return;

  /* ──────────────────────────────────────
     MODELO 1 — MÚLTIPLOS MOTIVOS
     Cada motivo possui sua própria tratativa
  ────────────────────────────────────── */
  const temSolucaoDiversa =
    item.solucaoDiversa &&
    Array.isArray(item.solucaoDiversa.itens) &&
    item.solucaoDiversa.itens.some(itemSolucao => {
      const motivo = String(itemSolucao?.motivo || '').trim();
      const acao = String(itemSolucao?.acao || '').trim();

      return motivo || acao;
    });

  if (temSolucaoDiversa) {
    renderSolucoesDiversas(container, item.solucaoDiversa);
    return;
  }

  /*
   * Quando o usuário sai de um diagnóstico com solucaoDiversa,
   * precisamos reconstruir os 3 cards originais antes de
   * renderizar uma solução padrão ou faseada.
   */
  renderEstruturaPadraoSolucoes(container);

  const card1 = container.querySelector('.solution-card--1');
  const card2 = container.querySelector('.solution-card--2');
  const card3 = container.querySelector('.solution-card--3');

  const role1 = card1?.querySelector('.solution-role');
  const role2 = card2?.querySelector('.solution-role');
  const role3 = card3?.querySelector('.solution-role');

  const step1 = card1?.querySelector('.solution-step');
  const step2 = card2?.querySelector('.solution-step');
  const step3 = card3?.querySelector('.solution-step');

  const text1 = document.getElementById('detail-s1');
  const text2 = document.getElementById('detail-s2');
  const text3 = document.getElementById('detail-s3');

  if (
    !card1 ||
    !card2 ||
    !card3 ||
    !role1 ||
    !role2 ||
    !role3 ||
    !step1 ||
    !step2 ||
    !step3 ||
    !text1 ||
    !text2 ||
    !text3
  ) {
    return;
  }

  /* ──────────────────────────────────────
     MODELO 2 — SOLUÇÃO FASEADA
     Utilizado quando existe um fluxo sequencial
  ────────────────────────────────────── */
  const temSolucaoFaseada =
    item.solucaoFaseada &&
    Array.isArray(item.solucaoFaseada.etapas) &&
    item.solucaoFaseada.etapas.some(etapa => {
      return String(etapa || '').trim();
    });

  if (temSolucaoFaseada) {
    const etapasValidas = item.solucaoFaseada.etapas.filter(etapa => {
      return String(etapa || '').trim();
    });

    aplicarModoFaseado(
      card1,
      step1,
      role1,
      text1,
      'Início do fluxo',
      montarTextoFaseado(etapasValidas, 0, 2)
    );

    aplicarModoFaseado(
      card2,
      step2,
      role2,
      text2,
      'Andamento do fluxo',
      montarTextoFaseado(etapasValidas, 2, 2)
    );

    aplicarModoFaseado(
      card3,
      step3,
      role3,
      text3,
      'Conclusão e validação',
      montarTextoFaseado(etapasValidas, 4, 99)
    );

    return;
  }

  /* ──────────────────────────────────────
     MODELO 3 — SOLUÇÃO PADRÃO
     Estrutura tradicional de 3 tratativas
  ────────────────────────────────────── */
  aplicarModoPadrao(
    card1,
    step1,
    role1,
    text1,
    'Operador — ação imediata',
    item.solucao1,
    '1'
  );

  aplicarModoPadrao(
    card2,
    step2,
    role2,
    text2,
    'Operador — se persistir',
    item.solucao2,
    '2'
  );

  aplicarModoPadrao(
    card3,
    step3,
    role3,
    text3,
    'Acionar suporte técnico',
    item.solucao3,
    null,
    true
  );
}

/* ══════════════════════════════════════════
   RECONSTRÓI A ESTRUTURA PADRÃO
   DOS 3 CARDS DE SOLUÇÃO

   Necessário porque o modelo solucaoDiversa
   substitui dinamicamente o conteúdo interno
   de .detail-solutions.
══════════════════════════════════════════ */
function renderEstruturaPadraoSolucoes(container) {
  container.setAttribute(
    'aria-label',
    'Soluções recomendadas'
  );

  container.innerHTML = `
    <div class="solutions-label">
      <i data-lucide="wrench" aria-hidden="true"></i>
      O que fazer
    </div>

    <div class="solution-card solution-card--1">
      <div
        class="solution-step"
        aria-label="Passo 1"
      >
        1
      </div>

      <div class="solution-body">
        <div class="solution-role">
          Operador — ação imediata
        </div>

        <p
          id="detail-s1"
          class="solution-text"
        ></p>
      </div>
    </div>

    <div class="solution-card solution-card--2">
      <div
        class="solution-step"
        aria-label="Passo 2"
      >
        2
      </div>

      <div class="solution-body">
        <div class="solution-role">
          Operador — se persistir
        </div>

        <p
          id="detail-s2"
          class="solution-text"
        ></p>
      </div>
    </div>

    <div class="solution-card solution-card--3">
      <div
        class="solution-step solution-step--tech"
        aria-label="Passo 3 — técnico"
      >
        <i
          data-lucide="settings-2"
          aria-hidden="true"
        ></i>
      </div>

      <div class="solution-body">
        <div class="solution-role solution-role--tech">
          Acionar suporte técnico
        </div>

        <p
          id="detail-s3"
          class="solution-text"
        ></p>
      </div>
    </div>
  `;
}

/* ══════════════════════════════════════════
   SOLUÇÃO DIVERSA
   Vários motivos independentes, cada um
   com sua própria análise e tratativa
══════════════════════════════════════════ */
function renderSolucoesDiversas(container, configuracao) {
  const itens = configuracao.itens.filter(itemSolucao => {
    const motivo = String(itemSolucao?.motivo || '').trim();
    const acao = String(itemSolucao?.acao || '').trim();

    return motivo || acao;
  });

  const titulo =
    String(configuracao.titulo || '').trim() ||
    'Possíveis motivos e verificações';

  container.setAttribute(
    'aria-label',
    'Possíveis motivos do problema e respectivas verificações'
  );

  container.innerHTML = `
    <div class="solutions-label solutions-label--multi">
      <i data-lucide="list-checks" aria-hidden="true"></i>
      ${escHTML(titulo)}
    </div>

    <div
      class="solution-reasons"
      role="list"
    >
      ${itens.map((itemSolucao, index) => {
        const motivo = String(itemSolucao?.motivo || '').trim();
        const acao = String(itemSolucao?.acao || '').trim();
        const numero = index + 1;

        return `
          <article
            class="solution-reason-card"
            role="listitem"
            aria-label="Motivo ${numero}: ${escHTML(motivo)}"
          >
            <div class="solution-reason-header">

              <span class="solution-reason-index">
                Motivo ${numero}
              </span>

              <h3 class="solution-reason-title">
                ${escHTML(motivo)}
              </h3>

            </div>

            <div class="solution-reason-action">

              <div class="solution-reason-action-label">
                <i data-lucide="wrench" aria-hidden="true"></i>
                O que fazer
              </div>

              <p class="solution-reason-text">
                ${escHTML(acao)}
              </p>

            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

/* ══════════════════════════════════════════
   SOLUÇÃO PADRÃO
══════════════════════════════════════════ */
function aplicarModoPadrao(
  card,
  stepEl,
  roleEl,
  textEl,
  titulo,
  descricao,
  numero = null,
  tecnico = false
) {
  const descricaoLimpa = String(descricao || '').trim();

  if (!descricaoLimpa) {
    card.style.display = 'none';
    textEl.textContent = '';
    return;
  }

  card.style.display = '';

  card.classList.remove(
    'solution-card--flow',
    'solution-card--flow-1',
    'solution-card--flow-2',
    'solution-card--flow-3'
  );

  if (tecnico) {
    card.classList.add('solution-card--3');
  } else if (numero === '1') {
    card.classList.add('solution-card--1');
  } else {
    card.classList.add('solution-card--2');
  }

  stepEl.className = tecnico
    ? 'solution-step solution-step--tech'
    : 'solution-step';

  stepEl.innerHTML = tecnico
    ? '<i data-lucide="settings-2" aria-hidden="true"></i>'
    : numero;

  roleEl.className = tecnico
    ? 'solution-role solution-role--tech'
    : 'solution-role';

  roleEl.textContent = titulo;
  textEl.textContent = descricaoLimpa;
}

/* ══════════════════════════════════════════
   SOLUÇÃO FASEADA
══════════════════════════════════════════ */
function aplicarModoFaseado(
  card,
  stepEl,
  roleEl,
  textEl,
  titulo,
  descricao
) {
  const descricaoLimpa = String(descricao || '').trim();

  if (!descricaoLimpa) {
    card.style.display = 'none';
    textEl.textContent = '';
    return;
  }

  const isCard1 = card.classList.contains('solution-card--1');
  const isCard2 = card.classList.contains('solution-card--2');
  const isCard3 = card.classList.contains('solution-card--3');

  let icon = 'play';

  if (isCard2) {
    icon = 'workflow';
  }

  if (isCard3) {
    icon = 'flag';
  }

  card.style.display = '';

  card.classList.remove(
    'solution-card--flow-1',
    'solution-card--flow-2',
    'solution-card--flow-3'
  );

  card.classList.add('solution-card--flow');

  if (isCard1) {
    card.classList.add('solution-card--flow-1');
  }

  if (isCard2) {
    card.classList.add('solution-card--flow-2');
  }

  if (isCard3) {
    card.classList.add('solution-card--flow-3');
  }

  stepEl.className = 'solution-step solution-step--flow';

  stepEl.innerHTML = `
    <i
      data-lucide="${icon}"
      aria-hidden="true"
    ></i>
  `;

  roleEl.className = 'solution-role solution-role--flow';
  roleEl.textContent = titulo;

  textEl.textContent = descricaoLimpa;
}

/* ══════════════════════════════════════════
   MONTA TEXTO DAS ETAPAS DO FLUXO
══════════════════════════════════════════ */
function montarTextoFaseado(etapas, inicio, quantidade) {
  return etapas
    .slice(inicio, inicio + quantidade)
    .map(etapa => String(etapa || '').trim())
    .filter(Boolean)
    .join('\n\n');
}

/* ══════════════════════════════════════════
   CONFIGURAÇÃO GENÉRICA DE CARD

   Mantida para compatibilidade com a
   estrutura atual do script.
══════════════════════════════════════════ */
function configurarCardSolucao(
  card,
  roleEl,
  textEl,
  titulo,
  descricao,
  numero
) {
  const descricaoLimpa = String(descricao || '').trim();

  if (!descricaoLimpa) {
    card.style.display = 'none';
    textEl.textContent = '';
    return;
  }

  card.style.display = '';
  roleEl.textContent = titulo;
  textEl.textContent = `${numero}. ${descricaoLimpa}`;
}

/* ══════════════════════════════════════════
   FECHAR DETALHE
══════════════════════════════════════════ */
function fecharDetalhe() {
  const panel = document.getElementById('detail-panel');

  if (panel) {
    panel.classList.remove('is-open');
  }

  state.itemSelecionado = null;

  document.querySelectorAll('.problem-card').forEach(card => {
    card.classList.remove('is-active');
  });
}


/* ══════════════════════════════════════════
   SINCRONIZAÇÃO DE ALTURA —
   LISTA DE PROBLEMAS / DIAGNÓSTICO

   Desktop e tablet:
   a coluna esquerda utiliza a mesma altura
   do diagnóstico selecionado. Caso existam
   mais cards, a lista mantém scroll próprio.
══════════════════════════════════════════ */
let observadorAlturaDetalhe = null;
let frameSincronizacaoAltura = null;

function sincronizarAlturaColunasDetalhe() {
  const mainContent = document.getElementById('main-content');
  const detailContent = document.getElementById('detail-content');

  if (!mainContent) {
    return;
  }

  /*
   * A área principal agora permanece sempre limitada à
   * viewport. Não sincronizamos mais a altura das colunas
   * com o tamanho total do diagnóstico, pois essa abordagem
   * fazia a página inteira crescer e criava uma segunda
   * camada de scroll.
   *
   * Cada painel possui seu próprio scroll vertical:
   * - lista de problemas à esquerda;
   * - diagnóstico à direita.
   */
  const emEstadoInicial =
    !state.itemSelecionado ||
    !detailContent ||
    detailContent.hidden;

  mainContent.classList.toggle(
    'is-home-state',
    emEstadoInicial
  );

  mainContent.style.removeProperty(
    '--detail-panel-height'
  );
}

function agendarSincronizacaoAlturaDetalhe() {
  if (frameSincronizacaoAltura) {
    cancelAnimationFrame(
      frameSincronizacaoAltura
    );
  }

  frameSincronizacaoAltura = requestAnimationFrame(() => {
    frameSincronizacaoAltura = null;
    sincronizarAlturaColunasDetalhe();
  });
}

/* ══════════════════════════════════════════
   TRANSFERÊNCIA IMEDIATA DE SCROLL
   LISTA DE PROBLEMAS → DIAGNÓSTICO

   Desktop/tablet:
   se a lista da esquerda já estiver no limite,
   o mesmo gesto continua o diagnóstico da direita.
   Isso elimina a sensação de precisar rolar/arrastar
   duas vezes para o movimento começar.
══════════════════════════════════════════ */
function initScrollWorkspace() {
  const resultsList = document.getElementById('results-list');
  const detailPanel = document.getElementById('detail-panel');

  if (!resultsList || !detailPanel) {
    return;
  }

  if (resultsList.dataset.scrollWorkspaceReady === 'true') {
    return;
  }

  resultsList.dataset.scrollWorkspaceReady = 'true';

  function podeTransferirParaDetalhe(deltaY) {
    if (
      window.innerWidth < 768 ||
      !state.itemSelecionado ||
      deltaY === 0
    ) {
      return false;
    }

    const limiteLista = Math.max(
      0,
      resultsList.scrollHeight - resultsList.clientHeight
    );

    const noTopo = resultsList.scrollTop <= 1;
    const noFim = resultsList.scrollTop >= limiteLista - 1;

    return (
      (deltaY < 0 && noTopo) ||
      (deltaY > 0 && noFim) ||
      limiteLista <= 1
    );
  }

  function transferirScrollParaDetalhe(deltaY) {
    const limiteDetalhe = Math.max(
      0,
      detailPanel.scrollHeight - detailPanel.clientHeight
    );

    if (limiteDetalhe <= 1) {
      return false;
    }

    const anterior = detailPanel.scrollTop;

    detailPanel.scrollTop = Math.min(
      limiteDetalhe,
      Math.max(
        0,
        anterior + deltaY
      )
    );

    return Math.abs(
      detailPanel.scrollTop - anterior
    ) > 0.5;
  }

  resultsList.addEventListener(
    'wheel',
    event => {
      if (!podeTransferirParaDetalhe(event.deltaY)) {
        return;
      }

      if (transferirScrollParaDetalhe(event.deltaY)) {
        event.preventDefault();
      }
    },
    { passive: false }
  );

  let ultimoTouchY = null;

  resultsList.addEventListener(
    'touchstart',
    event => {
      if (event.touches.length !== 1) {
        ultimoTouchY = null;
        return;
      }

      ultimoTouchY = event.touches[0].clientY;
    },
    { passive: true }
  );

  resultsList.addEventListener(
    'touchmove',
    event => {
      if (
        event.touches.length !== 1 ||
        ultimoTouchY === null
      ) {
        return;
      }

      const atualY = event.touches[0].clientY;
      const deltaY = ultimoTouchY - atualY;
      ultimoTouchY = atualY;

      if (!podeTransferirParaDetalhe(deltaY)) {
        return;
      }

      if (transferirScrollParaDetalhe(deltaY)) {
        event.preventDefault();
      }
    },
    { passive: false }
  );

  resultsList.addEventListener(
    'touchend',
    () => {
      ultimoTouchY = null;
    },
    { passive: true }
  );

  resultsList.addEventListener(
    'touchcancel',
    () => {
      ultimoTouchY = null;
    },
    { passive: true }
  );
}

function initSincronizacaoAlturaDetalhe() {
  const detailContent = document.getElementById('detail-content');
  const detailEmpty = document.getElementById('detail-empty');

  if ('ResizeObserver' in window) {
    observadorAlturaDetalhe = new ResizeObserver(() => {
      agendarSincronizacaoAlturaDetalhe();
    });

    if (detailContent) {
      observadorAlturaDetalhe.observe(
        detailContent
      );
    }

    if (detailEmpty) {
      observadorAlturaDetalhe.observe(
        detailEmpty
      );
    }
  }

  window.addEventListener(
    'resize',
    agendarSincronizacaoAlturaDetalhe
  );

  agendarSincronizacaoAlturaDetalhe();
}

/* ══════════════════════════════════════════
   RETORNO AO ESTADO INICIAL PELO CABEÇALHO
══════════════════════════════════════════ */
function voltarAoEstadoInicial() {
  const searchInput = document.getElementById('search-input');
  const btnClear = document.getElementById('btn-clear');
  const mainContent = document.getElementById('main-content');
  const detailPanel = document.getElementById('detail-panel');
  const detailEmpty = document.getElementById('detail-empty');
  const detailContent = document.getElementById('detail-content');
  const mediaSection = document.getElementById('detail-media-section');
  const resultsList = document.getElementById('results-list');

  /*
   * O retorno ao início precisa ocorrer antes da
   * sincronização de altura. O comportamento suave
   * anterior fazia a posição intermediária do scroll
   * participar do cálculo e podia deixar a Home mais
   * baixa do que no carregamento inicial.
   */
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'auto'
  });

  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  if (
    state.voiceAtivo &&
    typeof pararVoice === 'function'
  ) {
    pararVoice();
  }

  state.query = '';
  state.familiaAtiva = 'all';
  state.itemSelecionado = null;
  state.resultados = [
    ...DIAGNOSTICOS
  ];

  if (mainContent) {
    mainContent.classList.add('is-home-state');
    mainContent.style.removeProperty('--detail-panel-height');
  }

  if (searchInput) {
    searchInput.value = '';
  }

  if (btnClear) {
    btnClear.hidden = true;
  }

  document
    .querySelectorAll('.filter-chip')
    .forEach(chip => {
      const isAll = chip.dataset.family === 'all';

      chip.classList.toggle(
        'active',
        isAll
      );

      chip.setAttribute(
        'aria-pressed',
        String(isAll)
      );
    });

  renderCards(
    state.resultados
  );

  if (detailPanel) {
    detailPanel.classList.remove('is-open');
    detailPanel.style.transform = '';
    detailPanel.style.transition = '';
    detailPanel.scrollTop = 0;
  }

  if (detailContent) {
    detailContent.hidden = true;
  }

  if (detailEmpty) {
    detailEmpty.style.display = '';
  }

  if (mediaSection) {
    mediaSection.hidden = true;
  }

  if (resultsList) {
    resultsList.scrollTop = 0;
  }

  /*
   * Aguarda o DOM restaurar o estado vazio e só
   * então mede novamente a área principal.
   */
  requestAnimationFrame(() => {
    agendarSincronizacaoAlturaDetalhe();
  });

  if (window.lucide) {
    lucide.createIcons();
  }
}

function initHomeNavigation() {
  const homeButton = document.getElementById('btn-home');

  if (!homeButton) {
    return;
  }

  if (
    homeButton.dataset.homeReady === 'true'
  ) {
    return;
  }

  homeButton.dataset.homeReady = 'true';

  homeButton.addEventListener(
    'click',
    voltarAoEstadoInicial
  );
}

/* ══════════════════════════════════════════
   8. BUSCA AVANÇADA
   — Normaliza texto (remove acentos)
   — Busca por fragmento (prefixo parcial)
   — Expande sinônimos
   — Ordena por relevância
══════════════════════════════════════════ */
function normalizar(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // remove acentos
    .replace(/[^a-z0-9\s]/g, ' ')    // remove símbolos
    .replace(/\s+/g, ' ')
    .trim();
}

function expandirSinonimos(termos) {
  const expandido = new Set(termos);
  termos.forEach(t => {
    Object.values(SINONIMOS).forEach(grupo => {
      if (grupo.includes(t)) grupo.forEach(s => expandido.add(s));
    });
  });
  return [...expandido];
}

function calcularScore(item, termos) {
  let score = 0;

  const campos = [
    { texto: item.subFamilia, peso: 6 },
    { texto: item.familia, peso: 5 },
    { texto: item.sintoma, peso: 4 },
    { texto: item.diagnostico, peso: 3 },
    { texto: item.keywords.join(' '), peso: 3 }
  ];

  termos.forEach(termo => {
    campos.forEach(({ texto, peso }) => {
      const norm = normalizar(texto);

      if (norm.includes(termo)) {
        score += peso;
      }

      if (new RegExp(`\\b${termo}`).test(norm)) {
        score += peso * 0.5;
      }
    });
  });

  return score;
}

function buscar(query) {
  const norm   = normalizar(query);
  if (!norm) return [...DIAGNOSTICOS];

  const termos = expandirSinonimos(norm.split(' ').filter(t => t.length >= 2));
  if (termos.length === 0) return [...DIAGNOSTICOS];

  const comScore = DIAGNOSTICOS
    .map(item => ({ item, score: calcularScore(item, termos) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  return comScore.map(({ item }) => item);
}

function highlight(texto, query) {
  const norm = normalizar(query);
  const termos = norm.split(' ').filter(t => t.length >= 2);
  if (!termos.length) return escHTML(texto);

  let result = escHTML(texto);
  termos.forEach(termo => {
    // Regex que ignora acentos ao buscar o highlight
    try {
      const re = new RegExp(`(${termo})`, 'gi');
      result = result.replace(re, '<mark class="search-highlight">$1</mark>');
    } catch (_) {}
  });
  return result;
}

/* ══════════════════════════════════════════
   9. RECONHECIMENTO DE VOZ (Web Speech API)
══════════════════════════════════════════ */
function initVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    const btn = document.getElementById('btn-voice');
    btn.title = 'Reconhecimento de voz não suportado neste navegador';
    btn.style.opacity = '0.4';
    btn.disabled = true;
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;
  state.recognition = recognition;

  const btnVoice    = document.getElementById('btn-voice');
  const voiceStatus = document.getElementById('voice-status');
  const voiceText   = document.getElementById('voice-status-text');
  const searchInput = document.getElementById('search-input');
  const btnClear    = document.getElementById('btn-clear');

  let voiceTimeout = null; // ← timer de 10 segundos

  recognition.onstart = () => {
    state.voiceAtivo = true;
    btnVoice.classList.add('is-listening');
    btnVoice.setAttribute('aria-pressed', 'true');
    voiceStatus.classList.add('is-active');
    voiceText.textContent = 'Ouvindo...';

    // ── Fecha automaticamente após 10s sem áudio ──
    voiceTimeout = setTimeout(() => {
      if (state.voiceAtivo) {
        showToast('Nenhuma fala detectada. Microfone encerrado.');
        pararVoice();
      }
    }, 10000);
  };

  recognition.onresult = (event) => {
    // Cancela o timeout ao detectar fala
    clearTimeout(voiceTimeout);

    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript = event.results[i][0].transcript;
    }
    voiceStatus.classList.remove('is-active');
    searchInput.value = transcript;
    btnClear.hidden = transcript.length === 0; // ← mostra o X
    aplicarBusca(transcript);
  };

  recognition.onerror = (event) => {
    clearTimeout(voiceTimeout);
    const msgs = {
      'no-speech':     'Nenhuma fala detectada. Tente novamente.',
      'audio-capture': 'Microfone não encontrado.',
      'not-allowed':   'Permissão de microfone negada. Habilite nas configurações.',
      'network':       'Erro de rede no reconhecimento de voz.',
    };
    showToast(msgs[event.error] || `Erro: ${event.error}`);
    pararVoice();
  };

  recognition.onend = () => {
    clearTimeout(voiceTimeout);
    pararVoice();
    if (searchInput.value.trim()) {
      saveHistory(searchInput.value);
      showToast(`Pesquisando: "${searchInput.value}"`);
    }
  };
}

function toggleVoice() {
  if (!state.recognition) return;
  state.voiceAtivo ? pararVoice() : iniciarVoice();
}

function iniciarVoice() {
  try {
    state.recognition.start();
  } catch (e) {
    showToast('Erro ao iniciar o microfone.');
  }
}

function pararVoice() {
  state.voiceAtivo = false;
  const btnVoice    = document.getElementById('btn-voice');
  const voiceStatus = document.getElementById('voice-status');
  const voiceText   = document.getElementById('voice-status-text');

  voiceStatus.classList.remove('is-active');
  voiceText.textContent = 'Ouvindo...';

  btnVoice.classList.remove('is-listening');
  btnVoice.setAttribute('aria-pressed', 'false');

  if (state.recognition) {
    try { state.recognition.stop(); } catch (_) {}
  }
}

/* ══════════════════════════════════════════
   HISTÓRICO DE BUSCAS
══════════════════════════════════════════ */
const HISTORY_KEY = 'teep_search_history';
const HISTORY_MAX = 5;

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveHistory(query) {
  const q = query.trim();
  if (!q || q.length < 2) return;

  let history = getHistory().filter(h => h !== q); // remove duplicata
  history.unshift(q);                               // adiciona no topo
  history = history.slice(0, HISTORY_MAX);          // mantém máximo 5
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const wrapper = document.getElementById('search-history');
  const list    = document.getElementById('search-history-list');
  if (!wrapper || !list) return;

  const history = getHistory();

  if (history.length === 0) {
    wrapper.hidden = true;
    return;
  }

  list.innerHTML = '';
  history.forEach(q => {
    const btn = document.createElement('button');
    btn.className = 'search-history-btn';
    btn.innerHTML = `<i data-lucide="clock"></i> ${escHTML(q)}`;
    btn.addEventListener('click', () => {
      const searchInput = document.getElementById('search-input');
      searchInput.value = q;
      document.getElementById('btn-clear').hidden = false;
      aplicarBusca(q);
      searchInput.focus();
    });
    list.appendChild(btn);
  });

  wrapper.hidden = false;
  if (window.lucide) lucide.createIcons();
}

/* ══════════════════════════════════════════
   NAVEGAÇÃO POR SETAS NOS CARDS
══════════════════════════════════════════ */
function initCardNavigation() {
  const ul = document.getElementById('results-list');

  document.addEventListener('keydown', e => {
    // Só ativa com setas quando o foco está no campo de busca ou num card
    const cards = [...ul.querySelectorAll('.problem-card')];
    if (!cards.length) return;

    const focused = document.activeElement;
    const currentIndex = cards.indexOf(focused);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentIndex === -1) {
        // Nenhum card focado — foca no primeiro
        cards[0].focus();
      } else {
        // Avança para o próximo, para no último
        const next = Math.min(currentIndex + 1, cards.length - 1);
        cards[next].focus();
      }
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentIndex > 0) {
        cards[currentIndex - 1].focus();
      } else {
        // Volta para o campo de busca
        document.getElementById('search-input').focus();
      }
    }
  });
}

/* ══════════════════════════════════════════
   10. EVENTOS E INTERAÇÕES
══════════════════════════════════════════ */
function initEvents() {
  const searchInput = document.getElementById('search-input');
  const btnClear = document.getElementById('btn-clear');

  if (!searchInput || !btnClear) return;

  // Pesquisa em tempo real
  searchInput.addEventListener('input', () => {
    const val = searchInput.value;

    btnClear.hidden = val.length === 0;
    aplicarBusca(val);
  });

  // Salva no histórico ao pressionar Enter
  searchInput.addEventListener('keydown', event => {
    if (
      event.key === 'Enter' &&
      searchInput.value.trim().length >= 2
    ) {
      saveHistory(searchInput.value);
    }
  });

  // Limpar pesquisa
  btnClear.addEventListener('click', () => {
    searchInput.value = '';
    btnClear.hidden = true;

    aplicarBusca('');
    searchInput.focus();
  });

  // Controle global por teclado
  document.addEventListener('keydown', event => {
    const mediaViewer = document.getElementById('media-viewer');
    const mediaSourceModal = document.getElementById('media-source-modal');
    const deleteDialog = document.getElementById('media-delete-confirm');
    const btnHelp = document.getElementById('btn-help');

    const mediaAberta = mediaViewer && !mediaViewer.hidden;
    const fonteMidiaAberta = mediaSourceModal && !mediaSourceModal.hidden;
    const exclusaoAberta = deleteDialog && !deleteDialog.hidden;
    const ajudaAberta =
      btnHelp &&
      btnHelp.getAttribute('aria-expanded') === 'true';

    // Escape
    if (event.key === 'Escape') {
      /*
       * Visualizador, confirmação de exclusão e ajuda
       * possuem seus próprios handlers de Escape.
       */
      if (mediaAberta || fonteMidiaAberta || exclusaoAberta || ajudaAberta) {
        return;
      }

      if (state.voiceAtivo) {
        pararVoice();
      }

      if (window.innerWidth < 768) {
        fecharDetalhe();
      }

      return;
    }

    /*
     * Enquanto algum componente modal estiver aberto,
     * não direciona a digitação para a pesquisa.
     */
    if (mediaAberta || fonteMidiaAberta || exclusaoAberta || ajudaAberta) {
      return;
    }

    /*
     * Não rouba foco de campos editáveis.
     */
    const activeElement = document.activeElement;
    const tagName = activeElement?.tagName?.toLowerCase();

    const campoEditavel =
      activeElement === searchInput ||
      tagName === 'input' ||
      tagName === 'textarea' ||
      tagName === 'select' ||
      activeElement?.isContentEditable;

    if (campoEditavel) return;

    // Ignora atalhos do sistema/navegador
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.altKey
    ) {
      return;
    }

    // Somente caracteres digitáveis
    if (event.key.length !== 1) {
      return;
    }

    searchInput.focus();
  });

  // ── Botão voz ──────────────────────────
  document
    .getElementById('btn-voice')
    ?.addEventListener('click', toggleVoice);

  // ── Botão reset ────────────────────────
  document
    .getElementById('btn-reset-search')
    ?.addEventListener('click', () => {
      searchInput.value = '';
      btnClear.hidden = true;

      aplicarBusca('');
      setFamiliaAtiva('all');

      searchInput.focus();
    });

  // ── Fechar detalhe ─────────────────────
  document
    .getElementById('btn-close-detail')
    ?.addEventListener('click', fecharDetalhe);

  // ── Atualizar sistema ──────────────────
  document
    .getElementById('btn-hard-refresh')
    ?.addEventListener('click', hardRefreshApp);

  // ── Filtro Todas ───────────────────────
  document
    .getElementById('filter-nav')
    ?.querySelector('[data-family="all"]')
    ?.addEventListener('click', () => {
      setFamiliaAtiva('all');
    });

  // ── Inicializações auxiliares ──────────
  initVoice();
  initFullscreen();
  initSwipeToClose();
  initScrollWorkspace();
  initCardNavigation();
  initServiceWorkerUpdater();
  initHelpWidget();
  initMediaViewer();
  initMediaManager();
  initMediaDeleteConfirm();
  initFeedbackDeleteConfirm();
  initFeedbackCenter();
}

/* ══════════════════════════════════════════
   AJUDA RÁPIDA — orientação ao colaborador
══════════════════════════════════════════ */
function initHelpWidget() {
  const widget = document.getElementById('help-widget');
  const btnHelp = document.getElementById('btn-help');
  const panel = document.getElementById('help-panel');
  const btnClose = document.getElementById('btn-close-help');

  if (!widget || !btnHelp || !panel || !btnClose) {
    return;
  }

  function abrirAjuda() {
    panel.hidden = false;

    btnHelp.setAttribute(
      'aria-expanded',
      'true'
    );

    btnClose.focus();
  }

  function fecharAjuda({
    devolverFoco = false
  } = {}) {
    panel.hidden = true;

    btnHelp.setAttribute(
      'aria-expanded',
      'false'
    );

    if (devolverFoco) {
      btnHelp.focus();
    }
  }

  function toggleAjuda() {
    const estaAberto =
      btnHelp.getAttribute('aria-expanded') === 'true';

    if (estaAberto) {
      fecharAjuda();
      return;
    }

    abrirAjuda();
  }

  btnHelp.addEventListener(
    'click',
    toggleAjuda
  );

  btnClose.addEventListener(
    'click',
    () => {
      fecharAjuda({
        devolverFoco: true
      });
    }
  );

  document.addEventListener(
    'click',
    event => {
      const estaAberto =
        btnHelp.getAttribute('aria-expanded') === 'true';

      if (!estaAberto) return;

      if (widget.contains(event.target)) {
        return;
      }

      fecharAjuda();
    }
  );

  document.addEventListener(
    'keydown',
    event => {
      if (event.key !== 'Escape') {
        return;
      }

      const estaAberto =
        btnHelp.getAttribute('aria-expanded') === 'true';

      if (!estaAberto) {
        return;
      }

      fecharAjuda({
        devolverFoco: true
      });
    }
  );
}

function aplicarBusca(query) {
  state.query = query;
  const norm  = normalizar(query);

  // Filtra por família se houver filtro ativo
  let base = norm
    ? buscar(query)
    : [...DIAGNOSTICOS];

  if (state.familiaAtiva !== 'all') {
    base = base.filter(d => d.familiaKey === state.familiaAtiva);
  }

  state.resultados = base;
  renderCards(base, norm);
}

function setFamiliaAtiva(key) {
  state.familiaAtiva = key;

  // Atualiza estado visual dos chips
  document.querySelectorAll('.filter-chip').forEach(chip => {
    const isActive = chip.dataset.family === key;
    chip.classList.toggle('active', isActive);
    chip.setAttribute('aria-pressed', String(isActive));
  });

  aplicarBusca(state.query);
}

/* ══════════════════════════════════════════
   11. TEMA CLARO / ESCURO
══════════════════════════════════════════ */
function initTheme() {
  const html = document.documentElement;
  const btn  = document.querySelector('[data-theme-toggle]');
  let theme  = 'light'; // Sempre inicia no modo claro

  html.setAttribute('data-theme', theme);
  updateThemeIcon(btn, theme);

  btn && btn.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', theme);
    updateThemeIcon(btn, theme);
  });
}

function updateThemeIcon(btn, theme) {
  if (!btn) return;
  const isDark = theme === 'dark';
  btn.setAttribute('aria-label', `Mudar para tema ${isDark ? 'claro' : 'escuro'}`);
  btn.innerHTML = isDark
    ? '<i data-lucide="sun"></i>'
    : '<i data-lucide="moon"></i>';
  if (window.lucide) lucide.createIcons();
}

/* ══════════════════════════════════════════
   12. TOAST
══════════════════════════════════════════ */
let _toastTimer = null;

function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.hidden = false;

  // Força reflow para a transição funcionar
  void toast.offsetWidth;
  toast.classList.add('is-visible');

  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => { toast.hidden = true; }, 200);
  }, duration);
}

/* ══════════════════════════════════════════
13. UTILITÁRIOS
══════════════════════════════════════════ */

// Escapa HTML para evitar XSS
function escHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\"/g, '&quot;');
}

// Define textContent de um elemento pelo ID
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

let _hardRefreshReloadScheduled = false;
let _hardRefreshInProgress = false;

function montarUrlAtualizacaoSistema() {
  const url = new URL(window.location.href);

  /*
   * A URL única impede reaproveitamento do documento HTML
   * pelo cache HTTP normal do navegador.
   */
  url.searchParams.set(
    'v',
    Date.now().toString()
  );

  return url;
}

function agendarRecarregamentoSistema(delay = 350) {
  if (_hardRefreshReloadScheduled) {
    return;
  }

  _hardRefreshReloadScheduled = true;

  const url =
    montarUrlAtualizacaoSistema();

  setTimeout(() => {
    window.location.replace(
      url.toString()
    );
  }, delay);
}

function initServiceWorkerUpdater() {
  if (!('serviceWorker' in navigator)) {
    return;
  }

  navigator.serviceWorker.addEventListener(
    'message',
    event => {
      if (
        !event.data ||
        event.data.type !== 'CACHES_CLEARED'
      ) {
        return;
      }

      if (!_hardRefreshInProgress) {
        showToast(
          'Cache da aplicação limpo.',
          1400
        );
      }
    }
  );
}

function registroPertenceAoAplicativo(
  registration
) {
  if (!registration?.scope) {
    return false;
  }

  const appScope =
    new URL(
      './',
      window.location.href
    ).href;

  return (
    registration.scope === appScope ||
    registration.scope.startsWith(
      appScope
    )
  );
}

async function solicitarLimpezaAoServiceWorker(
  registration
) {
  const workers = [
    registration?.active,
    registration?.waiting,
    registration?.installing
  ].filter(Boolean);

  for (const worker of workers) {
    try {
      worker.postMessage({
        type: 'CLEAR_ALL_CACHES'
      });
    } catch (error) {
      console.warn(
        '[ATUALIZAÇÃO] Não foi possível solicitar limpeza ao Service Worker:',
        error
      );
    }
  }
}

async function removerServiceWorkersDoAplicativo() {
  if (!('serviceWorker' in navigator)) {
    return true;
  }

  try {
    const registrations =
      await navigator.serviceWorker.getRegistrations();

    const appRegistrations =
      registrations.filter(
        registroPertenceAoAplicativo
      );

    for (
      const registration
      of appRegistrations
    ) {
      await solicitarLimpezaAoServiceWorker(
        registration
      );

      const removido =
        await registration.unregister();

      if (!removido) {
        console.warn(
          '[ATUALIZAÇÃO] Um Service Worker do aplicativo não confirmou a remoção.'
        );
      }
    }

    return true;
  } catch (error) {
    console.warn(
      '[ATUALIZAÇÃO] Não foi possível remover todos os Service Workers do aplicativo:',
      error
    );

    return false;
  }
}

async function limparCacheStorageAplicacao() {
  if (!('caches' in window)) {
    return true;
  }

  try {
    const cacheKeys =
      await caches.keys();

    const resultados =
      await Promise.all(
        cacheKeys.map(
          cacheKey =>
            caches.delete(cacheKey)
        )
      );

    return resultados.every(Boolean);
  } catch (error) {
    console.warn(
      '[ATUALIZAÇÃO] Cache Storage não pôde ser completamente limpo:',
      error
    );

    return false;
  }
}

function limparWebStorageAplicacao() {
  let sucesso = true;

  const limparStorage = storage => {
    try {
      const chaves = [];

      for (
        let index = 0;
        index < storage.length;
        index += 1
      ) {
        const chave =
          storage.key(index);

        if (
          chave &&
          chave.startsWith('teep_')
        ) {
          chaves.push(chave);
        }
      }

      chaves.forEach(
        chave =>
          storage.removeItem(chave)
      );
    } catch (error) {
      sucesso = false;

      console.warn(
        '[ATUALIZAÇÃO] Não foi possível limpar completamente o Web Storage do aplicativo:',
        error
      );
    }
  };

  limparStorage(localStorage);
  limparStorage(sessionStorage);

  return sucesso;
}

async function fecharConexoesIndexedDbAplicacao() {
  const conexoes = [];

  if (
    typeof _mediaDbPromise !== 'undefined' &&
    _mediaDbPromise
  ) {
    conexoes.push(
      Promise.resolve(_mediaDbPromise)
        .then(db => {
          db?.close();
        })
        .catch(() => {})
    );
  }

  if (
    typeof _feedbackDbPromise !== 'undefined' &&
    _feedbackDbPromise
  ) {
    conexoes.push(
      Promise.resolve(_feedbackDbPromise)
        .then(db => {
          db?.close();
        })
        .catch(() => {})
    );
  }

  await Promise.allSettled(
    conexoes
  );

  if (
    typeof _mediaDbPromise !== 'undefined'
  ) {
    _mediaDbPromise = null;
  }

  if (
    typeof _feedbackDbPromise !== 'undefined'
  ) {
    _feedbackDbPromise = null;
  }
}

function excluirBancoIndexedDbAplicacao(
  nome
) {
  return new Promise(resolve => {
    let finalizado = false;

    const concluir = sucesso => {
      if (finalizado) {
        return;
      }

      finalizado = true;
      clearTimeout(timeoutId);
      resolve(sucesso);
    };

    let request;

    try {
      request =
        indexedDB.deleteDatabase(nome);
    } catch (error) {
      console.warn(
        `[ATUALIZAÇÃO] Não foi possível solicitar exclusão do IndexedDB ${nome}:`,
        error
      );

      resolve(false);
      return;
    }

    const timeoutId =
      setTimeout(() => {
        console.warn(
          `[ATUALIZAÇÃO] A exclusão do IndexedDB ${nome} demorou além do esperado. Verifique se há outra aba do Guia aberta.`
        );

        concluir(false);
      }, 3500);

    request.onsuccess =
      () => concluir(true);

    request.onerror =
      () => {
        console.warn(
          `[ATUALIZAÇÃO] Falha ao excluir IndexedDB ${nome}:`,
          request.error
        );

        concluir(false);
      };

    request.onblocked =
      () => {
        console.warn(
          `[ATUALIZAÇÃO] Exclusão do IndexedDB ${nome} aguardando fechamento de outra conexão.`
        );
      };
  });
}

async function limparIndexedDbAplicacao() {
  if (!('indexedDB' in window)) {
    return true;
  }

  await fecharConexoesIndexedDbAplicacao();

  const nomes = new Set();

  if (
    typeof MEDIA_DB_CONFIG !== 'undefined' &&
    MEDIA_DB_CONFIG?.name
  ) {
    nomes.add(
      MEDIA_DB_CONFIG.name
    );
  }

  if (
    typeof FEEDBACK_DB_CONFIG !== 'undefined' &&
    FEEDBACK_DB_CONFIG?.name
  ) {
    nomes.add(
      FEEDBACK_DB_CONFIG.name
    );
  }

  /*
   * Navegadores modernos permitem listar bancos da origem.
   * Se houver qualquer outro banco futuro do Guia com prefixo
   * "teep_", ele também será eliminado automaticamente.
   */
  if (
    typeof indexedDB.databases === 'function'
  ) {
    try {
      const bancos =
        await indexedDB.databases();

      bancos.forEach(banco => {
        if (
          banco?.name &&
          banco.name.startsWith('teep_')
        ) {
          nomes.add(
            banco.name
          );
        }
      });
    } catch (error) {
      console.warn(
        '[ATUALIZAÇÃO] O navegador não permitiu listar todos os IndexedDBs:',
        error
      );
    }
  }

  const resultados =
    await Promise.all(
      Array.from(nomes).map(
        excluirBancoIndexedDbAplicacao
      )
    );

  if (
    typeof _feedbackCache !== 'undefined'
  ) {
    _feedbackCache = [];
  }

  if (
    typeof _feedbackCacheCarregado !== 'undefined'
  ) {
    _feedbackCacheCarregado = false;
  }

  return resultados.every(Boolean);
}

async function limparDadosLocaisAplicacao() {
  const webStorageLimpo =
    limparWebStorageAplicacao();

  const indexedDbLimpo =
    await limparIndexedDbAplicacao();

  return (
    webStorageLimpo &&
    indexedDbLimpo
  );
}

async function hardRefreshApp() {
  if (_hardRefreshInProgress) {
    return;
  }

  _hardRefreshInProgress = true;
  _hardRefreshReloadScheduled = false;

  const btn =
    document.getElementById(
      'btn-hard-refresh'
    );

  const originalTitle =
    btn
      ? btn.title
      : '';

  if (btn) {
    btn.disabled = true;
    btn.style.opacity = '0.6';
    btn.title = 'Atualizando sistema...';
  }

  showToast(
    'Limpando dados locais, cache e arquivos antigos...',
    1900
  );

  /*
   * 1. Apaga todos os dados persistentes pertencentes ao Guia:
   *    - histórico e futuras chaves teep_* no localStorage;
   *    - chaves teep_* no sessionStorage;
   *    - IndexedDB de fotos/vídeos;
   *    - IndexedDB de comentários/sugestões.
   */
  const dadosLocaisLimpos =
    await limparDadosLocaisAplicacao();

  /*
   * 2. Solicita limpeza aos workers atuais e remove o registro
   *    do Service Worker desta aplicação.
   */
  const serviceWorkersRemovidos =
    await removerServiceWorkersDoAplicativo();

  /*
   * 3. Apaga o Cache Storage da origem. Fazemos duas passagens
   *    para remover também qualquer cache finalizado por um worker
   *    enquanto ele estava sendo desregistrado.
   */
  const cachePrimeiraPassagem =
    await limparCacheStorageAplicacao();

  const cacheSegundaPassagem =
    await limparCacheStorageAplicacao();

  const limpezaCompleta =
    dadosLocaisLimpos &&
    serviceWorkersRemovidos &&
    cachePrimeiraPassagem &&
    cacheSegundaPassagem;

  if (!limpezaCompleta) {
    console.warn(
      '[ATUALIZAÇÃO] Uma ou mais camadas locais não confirmaram limpeza completa.'
    );

    showToast(
      'Alguns dados locais estavam em uso. Feche outras abas do Guia se necessário. Recarregando...',
      2300
    );
  } else {
    showToast(
      'Dados locais removidos. Carregando a versão mais recente...',
      1500
    );
  }

  /*
   * 4. O documento é aberto com uma URL única. O index.html
   *    atualizado possui versões explícitas de CSS/JS/SW, então
   *    a próxima carga não reutiliza os arquivos da versão anterior.
   */
  agendarRecarregamentoSistema(
    limpezaCompleta
      ? 350
      : 1200
  );

  setTimeout(() => {
    if (btn) {
      btn.disabled = false;
      btn.style.opacity = '';
      btn.title =
        originalTitle ||
        'Atualizar sistema e limpar dados locais';
    }

    _hardRefreshInProgress = false;
  }, 3000);
}

/* ══════════════════════════════════════════
TELA CHEIA
══════════════════════════════════════════ */
function initFullscreen() {
  const btn = document.getElementById('btn-fullscreen');
  if (!btn) return;

  function updateIcon() {
    const isFullscreen = !!document.fullscreenElement;
    btn.setAttribute('aria-label', isFullscreen ? 'Sair da tela cheia' : 'Ativar tela cheia');
    btn.innerHTML = isFullscreen
      ? '<i data-lucide="minimize"></i>'
      : '<i data-lucide="maximize"></i>';
    if (window.lucide) lucide.createIcons();
  }

  btn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
        showToast('Tela cheia não permitida neste dispositivo.');
      });
    } else {
      document.exitFullscreen();
    }
  });

  document.addEventListener('fullscreenchange', updateIcon);
  updateIcon();
}

/* ══════════════════════════════════════════
   BLOQUEIO DE ARRASTE HORIZONTAL NO DETALHE

   O painel de diagnóstico no tablet/mobile usa
   somente rolagem vertical. O fechamento continua
   disponível pelo botão próprio, sem deslocamento
   lateral por gesto.
══════════════════════════════════════════ */
function initSwipeToClose() {
  const panel = document.getElementById('detail-panel');
  if (!panel) return;

  /*
   * Remove qualquer transformação inline que possa
   * ter ficado de uma versão anterior. A abertura e
   * o fechamento continuam controlados somente pelas
   * classes CSS do painel.
   */
  panel.style.removeProperty('transform');
  panel.style.removeProperty('transition');
}

/* ══════════════════════════════════════════
   RELÓGIO — header badge
══════════════════════════════════════════ */
function initClock() {
  const badge = document.getElementById('total-badge');
  if (!badge) return;

  const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  function update() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const dia = dias[now.getDay()];
    const d = String(now.getDate()).padStart(2, '0');
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    badge.textContent = `${dia}, ${d}/${mo} · ${h}:${m}:${s}`;
  }

  update();
  setInterval(update, 1000);
}

/* ══════════════════════════════════════════
   CONTEÚDO DE APOIO — FOTOS E VÍDEOS
══════════════════════════════════════════ */
/* ────────────────────────────────────────
   Renderiza anexos de um diagnóstico
──────────────────────────────────────── */
async function renderMidias(item) {
  const section =
    document.getElementById(
      'detail-media-section'
    );

  const list =
    document.getElementById(
      'detail-media-list'
    );

  const count =
    document.getElementById(
      'detail-media-count'
    );

  if (
    !section ||
    !list ||
    !count
  ) {
    return;
  }

  /*
   * Garante a existência do array
   * antes de qualquer processamento.
   */
  garantirEstruturaMidiasDiagnostico(
    item
  );

  /*
   * A seção permanece visível mesmo
   * quando ainda não existem anexos.
   */
  section.hidden = false;

  list.replaceChildren();

  /*
   * Durante os testes locais,
   * recupera mídias armazenadas
   * no IndexedDB.
   */
  if (
    !MEDIA_CONFIG.backendEnabled
  ) {
    await garantirMidiasLocaisCarregadas(
      item
    );
  }

  /*
   * O IndexedDB é assíncrono.
   *
   * Se o usuário selecionou outro
   * diagnóstico durante o carregamento,
   * não devemos renderizar o anterior.
   */
  if (
    state.itemSelecionado !== item.id
  ) {
    return;
  }

  /*
   * Garante novamente a estrutura após
   * o carregamento assíncrono.
   */
  const midiasDiagnostico =
    garantirEstruturaMidiasDiagnostico(
      item
    );

  const midias =
    midiasDiagnostico.filter(midia => {
      const tipo =
        String(
          midia?.tipo || ''
        )
          .trim()
          .toLowerCase();

      const src =
        String(
          midia?.src || ''
        ).trim();

      return (
        (
          tipo === 'imagem' ||
          tipo === 'video'
        ) &&
        src
      );
    });

  count.textContent =
    midias.length === 1
      ? '1 anexo'
      : `${midias.length} anexos`;

  if (
    midias.length === 0
  ) {
    const empty =
      document.createElement(
        'div'
      );

    empty.className =
      'detail-media-empty';

    empty.innerHTML = `
      <i
        data-lucide="image-plus"
        aria-hidden="true"
      ></i>

      <strong>
        Nenhuma foto ou vídeo anexado
      </strong>

      <span>
        Use o botão "Adicionar foto ou vídeo"
        para registrar uma solução, exemplo ou
        orientação relacionada a este problema.
      </span>
    `;

    list.appendChild(
      empty
    );

    if (window.lucide) {
      lucide.createIcons();
    }

    return;
  }

  midias.forEach(midia => {
    const card =
      criarCardMidia(
        midia
      );

    list.appendChild(
      card
    );
  });

  if (window.lucide) {
    lucide.createIcons();
  }
}

/* ────────────────────────────────────────
   Cria card de foto ou vídeo
──────────────────────────────────────── */
function criarCardMidia(midia) {
  const tipo = String(midia?.tipo || '').trim().toLowerCase();

  const titulo =
    String(midia?.titulo || '').trim() ||
    (tipo === 'video' ? 'Vídeo de apoio' : 'Imagem de apoio');

  const descricao = String(midia?.descricao || '').trim();
  const contexto = String(midia?.contexto || '').trim();
  const duracao = String(midia?.duracao || '').trim();

  const wrapper = document.createElement('div');
  wrapper.className = 'media-card-wrapper';

  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'media-card';
  card.setAttribute(
    'aria-label',
    `Abrir ${tipo === 'video' ? 'vídeo' : 'imagem'}: ${titulo}`
  );

  const preview = document.createElement('span');
  preview.className = 'media-card-preview';

  const thumbnail =
    String(midia?.thumbnail || '').trim() ||
    (tipo === 'imagem' ? String(midia?.src || '').trim() : '');

  if (thumbnail) {
    const img = document.createElement('img');
    img.src = thumbnail;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';

    img.addEventListener('error', () => {
      renderPreviewMidiaFallback(preview, tipo);
    });

    preview.appendChild(img);
  } else {
    renderPreviewMidiaFallback(preview, tipo);
  }

  const badge = document.createElement('span');
  badge.className = 'media-card-badge';
  badge.innerHTML =
    tipo === 'video'
      ? '<i data-lucide="video" aria-hidden="true"></i> Vídeo'
      : '<i data-lucide="image" aria-hidden="true"></i> Imagem';

  preview.appendChild(badge);

  if (tipo === 'video') {
    const play = document.createElement('span');
    play.className = 'media-card-play';
    play.setAttribute('aria-hidden', 'true');
    play.innerHTML = '<i data-lucide="play"></i>';

    preview.appendChild(play);
  }

  if (tipo === 'video' && duracao) {
    const durationEl = document.createElement('span');
    durationEl.className = 'media-card-duration';
    durationEl.textContent = duracao;

    preview.appendChild(durationEl);
  }

  const content = document.createElement('span');
  content.className = 'media-card-content';

  if (contexto) {
    const contextEl = document.createElement('span');
    contextEl.className = 'media-card-context';
    contextEl.textContent = contexto;

    content.appendChild(contextEl);
  }

  const titleEl = document.createElement('span');
  titleEl.className = 'media-card-title';
  titleEl.textContent = titulo;

  content.appendChild(titleEl);

  if (descricao) {
    const descriptionEl = document.createElement('span');
    descriptionEl.className = 'media-card-description';
    descriptionEl.textContent = descricao;

    content.appendChild(descriptionEl);
  }

  card.appendChild(preview);
  card.appendChild(content);

  card.addEventListener('click', () => {
    abrirVisualizadorMidia(midia);
  });

  wrapper.appendChild(card);

  /* Qualquer usuário pode excluir a mídia */
  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'media-card-delete';
  deleteButton.setAttribute('aria-label', `Excluir mídia: ${titulo}`);
  deleteButton.title = 'Excluir mídia';
  deleteButton.innerHTML = '<i data-lucide="trash-2" aria-hidden="true"></i>';

  deleteButton.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();

    solicitarExclusaoMidia(midia);
  });

  wrapper.appendChild(deleteButton);

  return wrapper;
}

/* ────────────────────────────────────────
   Preview quando não existe miniatura
──────────────────────────────────────── */
function renderPreviewMidiaFallback(container, tipo) {
  container.replaceChildren();

  const fallback = document.createElement('span');

  fallback.className = 'media-card-preview-fallback';

  fallback.innerHTML = tipo === 'video'
    ? `
      <i data-lucide="video" aria-hidden="true"></i>
      <span>Vídeo de apoio</span>
    `
    : `
      <i data-lucide="image" aria-hidden="true"></i>
      <span>Imagem de apoio</span>
    `;

  container.appendChild(fallback);

  if (window.lucide) {
    lucide.createIcons();
  }
}

/* ────────────────────────────────────────
   Abre foto ou vídeo
──────────────────────────────────────── */
function abrirVisualizadorMidia(midia) {
  const viewer = document.getElementById('media-viewer');
  const body = document.getElementById('media-viewer-body');
  const title = document.getElementById('media-viewer-title');
  const type = document.getElementById('media-viewer-type');
  const description = document.getElementById('media-viewer-description');
  const context = document.getElementById('media-viewer-context');
  const closeButton = document.getElementById('btn-close-media-viewer');

  if (
    !viewer ||
    !body ||
    !title ||
    !type ||
    !description ||
    !context ||
    !closeButton
  ) {
    return;
  }

  const tipo = String(midia?.tipo || '').trim().toLowerCase();
  const src = String(midia?.src || '').trim();

  if (
    !src ||
    (tipo !== 'imagem' && tipo !== 'video')
  ) {
    return;
  }

  _mediaViewerLastFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  body.replaceChildren();

  title.textContent =
    String(midia.titulo || '').trim() ||
    (tipo === 'video' ? 'Vídeo de apoio' : 'Imagem de apoio');

  type.textContent =
    tipo === 'video'
      ? 'Vídeo de apoio'
      : 'Imagem de apoio';

  const descricao = String(midia.descricao || '').trim();

  description.textContent = descricao;
  description.hidden = !descricao;

  const contexto = String(midia.contexto || '').trim();

  context.textContent = contexto;
  context.hidden = !contexto;

  if (tipo === 'imagem') {
    const img = document.createElement('img');

    img.className = 'media-viewer-image';
    img.src = src;

    img.alt =
      String(midia.alt || '').trim() ||
      title.textContent;

    img.addEventListener('error', () => {
      renderErroVisualizadorMidia(
        body,
        'A imagem não pôde ser carregada.'
      );
    });

    body.appendChild(img);
  }

  if (tipo === 'video') {
    const video = document.createElement('video');

    video.className = 'media-viewer-video';

    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';

    video.src = src;

    video.setAttribute(
      'controlsList',
      'nodownload'
    );

    const poster = String(midia.poster || midia.thumbnail || '').trim();

    if (poster) {
      video.poster = poster;
    }

    video.addEventListener('error', () => {
      renderErroVisualizadorMidia(
        body,
        'O vídeo não pôde ser carregado.'
      );
    });

    body.appendChild(video);
  }

  viewer.hidden = false;

  document.body.classList.add(
    'is-media-open'
  );

  closeButton.focus();

  if (window.lucide) {
    lucide.createIcons();
  }
}

/* ────────────────────────────────────────
   Mensagem de erro no visualizador
──────────────────────────────────────── */
function renderErroVisualizadorMidia(container, mensagem) {
  container.replaceChildren();

  const erro = document.createElement('p');

  erro.className = 'media-viewer-error';
  erro.textContent = mensagem;

  container.appendChild(erro);
}

/* ────────────────────────────────────────
   Fecha visualizador
──────────────────────────────────────── */
function fecharVisualizadorMidia({
  devolverFoco = true
} = {}) {
  const viewer = document.getElementById('media-viewer');
  const body = document.getElementById('media-viewer-body');

  if (!viewer || !body || viewer.hidden) {
    return;
  }

  const video = body.querySelector('video');

  if (video) {
    try {
      video.pause();

      video.removeAttribute('src');
      video.load();
    } catch (_) {}
  }

  viewer.hidden = true;

  body.replaceChildren();

  document.body.classList.remove(
    'is-media-open'
  );

  if (
    devolverFoco &&
    _mediaViewerLastFocus instanceof HTMLElement
  ) {
    _mediaViewerLastFocus.focus();
  }

  _mediaViewerLastFocus = null;
}

/* ────────────────────────────────────────
   Eventos do visualizador
──────────────────────────────────────── */
function initMediaViewer() {
  const viewer = document.getElementById('media-viewer');
  const backdrop = document.getElementById('media-viewer-backdrop');
  const closeButton = document.getElementById('btn-close-media-viewer');

  if (!viewer || !backdrop || !closeButton) {
    return;
  }

  backdrop.addEventListener('click', () => {
    fecharVisualizadorMidia();
  });

  closeButton.addEventListener('click', () => {
    fecharVisualizadorMidia();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') {
      return;
    }

    if (viewer.hidden) {
      return;
    }

    fecharVisualizadorMidia();

    event.preventDefault();
  });
}

/* ══════════════════════════════════════════
   CONFIGURAÇÃO — MÍDIAS DOS DIAGNÓSTICOS
══════════════════════════════════════════ */

const MEDIA_CONFIG = {

  /*
   * false:
   * utiliza IndexedDB localmente para testes.
   *
   * true:
   * futuramente utilizará a API interna.
   */
  backendEnabled: false
};

/* ══════════════════════════════════════════
   BANCO LOCAL — INDEXEDDB
══════════════════════════════════════════ */

const MEDIA_DB_CONFIG = {
  name: 'teep_diagnosticos_media',
  version: 1,
  storeName: 'midias'
};

let _mediaDbPromise = null;

let _mediaViewerLastFocus = null;

let _mediaDeletePending = null;

let _mediaDeleteLastFocus = null;

/*
 * URLs temporárias criadas somente para
 * exibir Blobs armazenados no IndexedDB.
 */
const MEDIA_OBJECT_URLS = new Set();

/* ══════════════════════════════════════════
   INDEXEDDB — ARMAZENAMENTO LOCAL DE MÍDIA
══════════════════════════════════════════ */

function abrirBancoMidiasLocal() {
  if (_mediaDbPromise) {
    return _mediaDbPromise;
  }

  _mediaDbPromise =
    new Promise(
      (resolve, reject) => {

        if (
          !('indexedDB' in window)
        ) {
          reject(
            new Error(
              'IndexedDB não suportado neste navegador.'
            )
          );

          return;
        }

        const request =
          indexedDB.open(
            MEDIA_DB_CONFIG.name,
            MEDIA_DB_CONFIG.version
          );

        request.onupgradeneeded =
          () => {
            const db =
              request.result;

            let store;

            if (
              !db.objectStoreNames.contains(
                MEDIA_DB_CONFIG.storeName
              )
            ) {
              store =
                db.createObjectStore(
                  MEDIA_DB_CONFIG.storeName,
                  {
                    keyPath: 'id'
                  }
                );
            } else {
              store =
                request.transaction.objectStore(
                  MEDIA_DB_CONFIG.storeName
                );
            }

            if (
              !store.indexNames.contains(
                'diagnosticoId'
              )
            ) {
              store.createIndex(
                'diagnosticoId',
                'diagnosticoId',
                {
                  unique: false
                }
              );
            }

            if (
              !store.indexNames.contains(
                'criadoEm'
              )
            ) {
              store.createIndex(
                'criadoEm',
                'criadoEm',
                {
                  unique: false
                }
              );
            }
          };

        request.onsuccess =
          () => {
            const db =
              request.result;

            db.onversionchange =
              () => {
                db.close();
              };

            resolve(
              db
            );
          };

        request.onerror =
          () => {
            reject(
              request.error ||
              new Error(
                'Não foi possível abrir o banco local de mídias.'
              )
            );
          };

        request.onblocked =
          () => {
            console.warn(
              'Banco de mídias IndexedDB bloqueado por outra aba.'
            );
          };
      }
    );

  return _mediaDbPromise;
}


async function salvarMidiaLocal(
  diagnosticoId,
  file,
  tipo
) {
  const db =
    await abrirBancoMidiasLocal();

  const registro = {
    id:
      gerarIdMidiaLocal(),

    diagnosticoId,

    tipo,

    titulo:
      file.name,

    descricao:
      '',

    contexto:
      '',

    nomeOriginal:
      file.name,

    mimeType:
      file.type,

    tamanhoBytes:
      file.size,

    criadoEm:
      new Date().toISOString(),

    /*
     * O arquivo é armazenado diretamente
     * como Blob. Não existe Base64.
     */
    blob:
      file
  };

  return new Promise(
    (resolve, reject) => {
      const transaction =
        db.transaction(
          MEDIA_DB_CONFIG.storeName,
          'readwrite'
        );

      const store =
        transaction.objectStore(
          MEDIA_DB_CONFIG.storeName
        );

      store.put(
        registro
      );

      transaction.oncomplete =
        () => {
          resolve(
            registro
          );
        };

      transaction.onerror =
        () => {
          reject(
            transaction.error ||
            new Error(
              'Falha ao salvar mídia localmente.'
            )
          );
        };

      transaction.onabort =
        () => {
          reject(
            transaction.error ||
            new Error(
              'Armazenamento da mídia foi interrompido.'
            )
          );
        };
    }
  );
}


async function listarMidiasLocais(
  diagnosticoId
) {
  const db =
    await abrirBancoMidiasLocal();

  return new Promise(
    (resolve, reject) => {
      const transaction =
        db.transaction(
          MEDIA_DB_CONFIG.storeName,
          'readonly'
        );

      const store =
        transaction.objectStore(
          MEDIA_DB_CONFIG.storeName
        );

      const index =
        store.index(
          'diagnosticoId'
        );

      const request =
        index.getAll(
          diagnosticoId
        );

      request.onsuccess =
        () => {
          const registros =
            Array.isArray(
              request.result
            )
              ? request.result
              : [];

          registros.sort(
            (a, b) => {
              return String(
                a.criadoEm || ''
              ).localeCompare(
                String(
                  b.criadoEm || ''
                )
              );
            }
          );

          resolve(
            registros
          );
        };

      request.onerror =
        () => {
          reject(
            request.error ||
            new Error(
              'Não foi possível carregar as mídias locais.'
            )
          );
        };
    }
  );
}

async function excluirMidiaLocal(id) {
  const db =
    await abrirBancoMidiasLocal();

  return new Promise(
    (resolve, reject) => {
      const transaction =
        db.transaction(
          MEDIA_DB_CONFIG.storeName,
          'readwrite'
        );

      const store =
        transaction.objectStore(
          MEDIA_DB_CONFIG.storeName
        );

      const request =
        store.delete(id);

      request.onerror = () => {
        reject(
          request.error ||
          new Error(
            'Não foi possível excluir a mídia local.'
          )
        );
      };

      transaction.oncomplete = () => {
        resolve();
      };

      transaction.onerror = () => {
        reject(
          transaction.error ||
          new Error(
            'Erro durante a exclusão da mídia.'
          )
        );
      };

      transaction.onabort = () => {
        reject(
          transaction.error ||
          new Error(
            'A exclusão da mídia foi interrompida.'
          )
        );
      };
    }
  );
}

function converterRegistroLocalParaMidia(
  registro
) {
  const objectUrl =
    URL.createObjectURL(
      registro.blob
    );

  MEDIA_OBJECT_URLS.add(
    objectUrl
  );

  return {
    id:
      registro.id,

    localDbId:
      registro.id,

    origem:
      'local',

    tipo:
      registro.tipo,

    titulo:
      registro.titulo,

    descricao:
      registro.descricao || '',

    contexto:
      registro.contexto || '',

    src:
      objectUrl,

    thumbnail:
      registro.tipo === 'imagem'
        ? objectUrl
        : '',

    poster:
      '',

    alt:
      registro.tipo === 'imagem'
        ? registro.titulo
        : '',

    duracao:
      '',

    nomeOriginal:
      registro.nomeOriginal,

    mimeType:
      registro.mimeType,

    tamanhoBytes:
      registro.tamanhoBytes,

    criadoEm:
      registro.criadoEm,

    objectUrl:
      true
  };
}

async function garantirMidiasLocaisCarregadas(
  diagnostico
) {
  if (
    !diagnostico ||
    !diagnostico.id
  ) {
    return;
  }

  /*
   * Garante imediatamente que
   * diagnostico.midias seja um array.
   */
  garantirEstruturaMidiasDiagnostico(
    diagnostico
  );

  if (
    diagnostico._midiasLocaisCarregadas
  ) {
    return;
  }

  if (
    diagnostico._midiasLocaisCarregando
  ) {
    return diagnostico
      ._midiasLocaisCarregando;
  }

  diagnostico._midiasLocaisCarregando =
    (async () => {

      try {
        const registros =
          await listarMidiasLocais(
            diagnostico.id
          );

        /*
         * Recuperamos novamente o array
         * após a operação assíncrona.
         */
        const midias =
          garantirEstruturaMidiasDiagnostico(
            diagnostico
          );

        registros.forEach(registro => {
          const jaExiste =
            midias.some(midia => {
              return (
                midia.id ===
                registro.id
              );
            });

          if (jaExiste) {
            return;
          }

          const novaMidia =
            converterRegistroLocalParaMidia(
              registro
            );

          midias.push(
            novaMidia
          );
        });

        diagnostico
          ._midiasLocaisCarregadas =
          true;

      } catch (error) {
        console.error(
          'Erro ao carregar mídias locais:',
          error
        );

        showToast(
          'Não foi possível carregar os anexos locais.'
        );

      } finally {
        delete diagnostico
          ._midiasLocaisCarregando;
      }
    })();

  return diagnostico
    ._midiasLocaisCarregando;
}

/* ══════════════════════════════════════════
   INCLUSÃO DE MÍDIAS
══════════════════════════════════════════ */

let _mediaSourceLastFocus = null;

function abrirModalFonteMidia() {
  const modal = document.getElementById('media-source-modal');
  const closeButton = document.getElementById('btn-close-media-source');

  if (!modal) {
    return;
  }

  if (!state.itemSelecionado) {
    showToast(
      'Selecione um diagnóstico antes de adicionar uma mídia.'
    );
    return;
  }

  _mediaSourceLastFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  modal.hidden = false;
  document.body.classList.add('is-media-source-open');

  requestAnimationFrame(() => {
    closeButton?.focus();
  });

  if (window.lucide) {
    lucide.createIcons();
  }
}

function fecharModalFonteMidia({
  devolverFoco = true
} = {}) {
  const modal = document.getElementById('media-source-modal');

  if (
    !modal ||
    modal.hidden
  ) {
    return;
  }

  modal.hidden = true;
  document.body.classList.remove('is-media-source-open');

  if (
    devolverFoco &&
    _mediaSourceLastFocus instanceof HTMLElement
  ) {
    _mediaSourceLastFocus.focus();
  }

  _mediaSourceLastFocus = null;
}

async function processarSelecaoMidia(
  input,
  addButton
) {
  if (
    !input ||
    !addButton
  ) {
    return;
  }

  const files = Array.from(
    input.files || []
  );

  if (!files.length) {
    input.value = '';
    return;
  }

  const htmlOriginal = addButton.innerHTML;

  try {
    addButton.disabled = true;
    addButton.innerHTML = `
      <i data-lucide="loader-circle" aria-hidden="true"></i>
      Adicionando...
    `;

    if (window.lucide) {
      lucide.createIcons();
    }

    await adicionarArquivosMidia(
      files
    );

  } catch (error) {
    console.error(
      '[MÍDIA] Erro ao adicionar arquivos:',
      error
    );

    showToast(
      'Não foi possível adicionar a foto ou vídeo.'
    );

  } finally {
    input.value = '';
    addButton.disabled = false;
    addButton.innerHTML = htmlOriginal;

    if (window.lucide) {
      lucide.createIcons();
    }

    addButton.focus();
  }
}

function initMediaManager() {
  const fileInput = document.getElementById('media-file-input');
  const photoInput = document.getElementById('media-camera-photo-input');
  const videoInput = document.getElementById('media-camera-video-input');
  const addButton = document.getElementById('btn-add-media');
  const modal = document.getElementById('media-source-modal');
  const backdrop = document.getElementById('media-source-backdrop');
  const closeButton = document.getElementById('btn-close-media-source');
  const galleryButton = document.getElementById('btn-media-gallery');
  const photoButton = document.getElementById('btn-media-camera-photo');
  const videoButton = document.getElementById('btn-media-camera-video');

  if (
    !fileInput ||
    !photoInput ||
    !videoInput ||
    !addButton ||
    !modal ||
    !backdrop ||
    !closeButton ||
    !galleryButton ||
    !photoButton ||
    !videoButton
  ) {
    console.error(
      '[MÍDIA] Estrutura do gerenciador de mídia incompleta.',
      {
        fileInput: !!fileInput,
        photoInput: !!photoInput,
        videoInput: !!videoInput,
        addButton: !!addButton,
        modal: !!modal,
        backdrop: !!backdrop,
        closeButton: !!closeButton,
        galleryButton: !!galleryButton,
        photoButton: !!photoButton,
        videoButton: !!videoButton
      }
    );
    return;
  }

  if (
    addButton.dataset.mediaManagerReady === 'true'
  ) {
    return;
  }

  addButton.dataset.mediaManagerReady = 'true';

  addButton.addEventListener(
    'click',
    event => {
      event.preventDefault();
      event.stopPropagation();
      abrirModalFonteMidia();
    }
  );

  closeButton.addEventListener(
    'click',
    () => {
      fecharModalFonteMidia();
    }
  );

  backdrop.addEventListener(
    'click',
    () => {
      fecharModalFonteMidia();
    }
  );

  galleryButton.addEventListener(
    'click',
    () => {
      fecharModalFonteMidia({
        devolverFoco: false
      });
      fileInput.value = '';
      fileInput.click();
    }
  );

  photoButton.addEventListener(
    'click',
    () => {
      fecharModalFonteMidia({
        devolverFoco: false
      });
      photoInput.value = '';
      photoInput.click();
    }
  );

  videoButton.addEventListener(
    'click',
    () => {
      fecharModalFonteMidia({
        devolverFoco: false
      });
      videoInput.value = '';
      videoInput.click();
    }
  );

  fileInput.addEventListener(
    'change',
    async () => {
      await processarSelecaoMidia(
        fileInput,
        addButton
      );
    }
  );

  photoInput.addEventListener(
    'change',
    async () => {
      await processarSelecaoMidia(
        photoInput,
        addButton
      );
    }
  );

  videoInput.addEventListener(
    'change',
    async () => {
      await processarSelecaoMidia(
        videoInput,
        addButton
      );
    }
  );

  document.addEventListener(
    'keydown',
    event => {
      if (
        event.key !== 'Escape' ||
        modal.hidden
      ) {
        return;
      }

      fecharModalFonteMidia();
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true
  );
}

async function adicionarArquivosMidia(
  files
) {
  const diagnosticoId =
    state.itemSelecionado;

  if (!diagnosticoId) {
    showToast(
      'Selecione um diagnóstico antes de adicionar uma mídia.'
    );

    return;
  }

  const diagnostico =
    DIAGNOSTICOS.find(
      item =>
        item.id ===
        diagnosticoId
    );

  if (!diagnostico) {
    showToast(
      'O diagnóstico selecionado não foi encontrado.'
    );

    return;
  }

  /*
   * Garante que midias existe antes
   * de qualquer operação.
   */
  garantirEstruturaMidiasDiagnostico(
    diagnostico
  );

  /*
   * Antes de adicionar novos arquivos,
   * carrega os que já existem no
   * armazenamento local.
   */
  if (
    !MEDIA_CONFIG.backendEnabled
  ) {
    await garantirMidiasLocaisCarregadas(
      diagnostico
    );
  }

  /*
   * Recupera o array garantido após
   * o processamento assíncrono.
   */
  const midias =
    garantirEstruturaMidiasDiagnostico(
      diagnostico
    );

  let adicionadas = 0;
  let rejeitadas = 0;

  for (const file of files) {
    const tipo =
      obterTipoMidiaArquivo(
        file
      );

    if (!tipo) {
      console.warn(
        'Tipo de arquivo não suportado:',
        file.name,
        file.type
      );

      rejeitadas++;

      continue;
    }

    try {

      /* ─────────────────────────────
         FUTURO — BACKEND
      ───────────────────────────── */
      if (
        MEDIA_CONFIG.backendEnabled
      ) {
        const midia =
          await salvarMidiaNoServidor(
            diagnostico.id,
            file
          );

        midias.push({
          ...midia,
          origem: 'servidor'
        });

        adicionadas++;

        continue;
      }


      /* ─────────────────────────────
         ATUAL — INDEXEDDB
      ───────────────────────────── */
      const registro =
        await salvarMidiaLocal(
          diagnostico.id,
          file,
          tipo
        );

      const midia =
        converterRegistroLocalParaMidia(
          registro
        );

      midias.push(
        midia
      );

      adicionadas++;

    } catch (error) {
      console.error(
        `Erro ao adicionar ${file.name}:`,
        error
      );

      rejeitadas++;
    }
  }

  await renderMidias(
    diagnostico
  );

  if (
    adicionadas > 0 &&
    rejeitadas === 0
  ) {
    showToast(
      adicionadas === 1
        ? '1 mídia adicionada com sucesso.'
        : `${adicionadas} mídias adicionadas com sucesso.`
    );

    return;
  }

  if (
    adicionadas > 0 &&
    rejeitadas > 0
  ) {
    showToast(
      `${adicionadas} mídia(s) adicionada(s) e ${rejeitadas} arquivo(s) não puderam ser processados.`
    );

    return;
  }

  showToast(
    'Nenhum dos arquivos selecionados pôde ser adicionado.'
  );
}

function obterTipoMidiaArquivo(
  file
) {
  const mime =
    String(
      file?.type || ''
    ).toLowerCase();

  if (
    mime.startsWith(
      'image/'
    )
  ) {
    return 'imagem';
  }

  if (
    mime.startsWith(
      'video/'
    )
  ) {
    return 'video';
  }

  return null;
}

function gerarIdMidiaLocal() {
  if (
    window.crypto &&
    typeof window.crypto.randomUUID ===
      'function'
  ) {
    return window.crypto.randomUUID();
  }

  return (
    `local-${Date.now()}-` +
    Math.random()
      .toString(16)
      .slice(2)
  );
}

/* ══════════════════════════════════════════
   CONFIRMAÇÃO E EXCLUSÃO DE MÍDIA
══════════════════════════════════════════ */

function solicitarExclusaoMidia(midia) {
  const dialog = document.getElementById('media-delete-confirm');
  const message = document.getElementById('media-delete-message');
  const cancelButton = document.getElementById('btn-cancel-media-delete');

  if (!dialog || !message || !cancelButton) {
    console.error('[MÍDIA] Modal de confirmação de exclusão não encontrado.');
    showToast('Não foi possível abrir a confirmação de exclusão.');
    return;
  }

  const diagnostico = DIAGNOSTICOS.find(
    item => item.id === state.itemSelecionado
  );

  if (!diagnostico || !midia) {
    console.error('[MÍDIA] Diagnóstico ou mídia não encontrados.');
    return;
  }

  garantirEstruturaMidiasDiagnostico(diagnostico);

  const titulo = String(
    midia.titulo || 'Conteúdo de apoio'
  ).trim();

  _mediaDeletePending = {
    diagnostico,
    midia
  };

  _mediaDeleteLastFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  message.textContent = `Você está prestes a excluir "${titulo}".`;

  dialog.hidden = false;
  document.body.classList.add('is-media-delete-open');

  cancelButton.focus();

  if (window.lucide) {
    lucide.createIcons();
  }
}


function fecharConfirmacaoExclusao({
  devolverFoco = true
} = {}) {
  const dialog = document.getElementById('media-delete-confirm');

  if (!dialog || dialog.hidden) {
    return;
  }

  dialog.hidden = true;
  document.body.classList.remove('is-media-delete-open');

  _mediaDeletePending = null;

  if (
    devolverFoco &&
    _mediaDeleteLastFocus instanceof HTMLElement
  ) {
    _mediaDeleteLastFocus.focus();
  }

  _mediaDeleteLastFocus = null;
}


async function confirmarExclusaoMidia() {
  if (!_mediaDeletePending) {
    return;
  }

  const {
    diagnostico,
    midia
  } = _mediaDeletePending;

  const confirmButton = document.getElementById(
    'btn-confirm-media-delete'
  );

  if (confirmButton) {
    confirmButton.disabled = true;
    confirmButton.innerHTML = `
      <i data-lucide="loader-circle" aria-hidden="true"></i>
      Excluindo...
    `;

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  try {
    garantirEstruturaMidiasDiagnostico(diagnostico);

    /* ── Mídia local — IndexedDB ───────── */
    if (
      midia.origem === 'local' ||
      midia.localDbId
    ) {
      const idLocal = midia.localDbId || midia.id;

      await excluirMidiaLocal(idLocal);

      removerMidiaDaMemoria(
        diagnostico,
        midia
      );
    }

    /* ── Futuro — servidor / API ───────── */
    else if (
      MEDIA_CONFIG.backendEnabled &&
      midia.origem === 'servidor'
    ) {
      await excluirMidiaNoServidor(
        diagnostico.id,
        midia
      );

      removerMidiaDaMemoria(
        diagnostico,
        midia
      );
    }

    /* ── Mídia declarada manualmente ───── */
    else {
      removerMidiaDaMemoria(
        diagnostico,
        midia
      );
    }

    fecharConfirmacaoExclusao({
      devolverFoco: false
    });

    await renderMidias(diagnostico);

    showToast('Mídia excluída com sucesso.');

  } catch (error) {
    console.error(
      '[MÍDIA] Erro ao excluir mídia:',
      error
    );

    showToast(
      'Não foi possível excluir a mídia.'
    );

  } finally {
    if (confirmButton) {
      confirmButton.disabled = false;
      confirmButton.innerHTML = `
        <i data-lucide="trash-2" aria-hidden="true"></i>
        Sim, excluir
      `;

      if (window.lucide) {
        lucide.createIcons();
      }
    }
  }
}


function removerMidiaDaMemoria(
  diagnostico,
  midia
) {
  if (!diagnostico || !midia) {
    return;
  }

  const midias = garantirEstruturaMidiasDiagnostico(
    diagnostico
  );

  const index = midias.findIndex(
    item => item.id === midia.id
  );

  if (index === -1) {
    return;
  }

  const removida = midias[index];

  if (
    removida.objectUrl &&
    MEDIA_OBJECT_URLS.has(removida.src)
  ) {
    URL.revokeObjectURL(removida.src);
    MEDIA_OBJECT_URLS.delete(removida.src);
  }

  midias.splice(index, 1);
}


function initMediaDeleteConfirm() {
  const dialog = document.getElementById('media-delete-confirm');
  const backdrop = document.getElementById('media-delete-backdrop');
  const cancelButton = document.getElementById('btn-cancel-media-delete');
  const confirmButton = document.getElementById('btn-confirm-media-delete');

  if (
    !dialog ||
    !backdrop ||
    !cancelButton ||
    !confirmButton
  ) {
    console.error(
      '[MÍDIA] Modal de exclusão não pôde ser inicializado.',
      {
        dialog: !!dialog,
        backdrop: !!backdrop,
        cancelButton: !!cancelButton,
        confirmButton: !!confirmButton
      }
    );

    return;
  }

  backdrop.addEventListener('click', () => {
    fecharConfirmacaoExclusao();
  });

  cancelButton.addEventListener('click', () => {
    fecharConfirmacaoExclusao();
  });

  confirmButton.addEventListener('click', async () => {
    await confirmarExclusaoMidia();
  });

  document.addEventListener('keydown', event => {
    if (
      event.key !== 'Escape' ||
      dialog.hidden
    ) {
      return;
    }

    fecharConfirmacaoExclusao();

    event.preventDefault();
    event.stopPropagation();
  });
}

/* ══════════════════════════════════════════
   API DE MÍDIAS — IMPLEMENTAÇÃO FUTURA
══════════════════════════════════════════ */

async function salvarMidiaNoServidor(
  diagnosticoId,
  file
) {
  /*
   * FUTURO:
   *
   * POST
   * /api/diagnosticos/:diagnosticoId/midias
   *
   * Content-Type:
   * multipart/form-data
   *
   * O servidor salvará o arquivo fisicamente
   * e registrará os metadados no PostgreSQL.
   */

  throw new Error(
    'API de mídia ainda não configurada.'
  );
}


async function excluirMidiaNoServidor(
  diagnosticoId,
  midia
) {
  /*
   * FUTURO:
   *
   * DELETE
   * /api/diagnosticos/:diagnosticoId/midias/:midiaId
   */

  throw new Error(
    'API de mídia ainda não configurada.'
  );
}

/* ══════════════════════════════════════════
   COMENTÁRIOS E SUGESTÕES
══════════════════════════════════════════ */

const FEEDBACK_CONFIG = {
  backendEnabled: false
};

const FEEDBACK_VIEW_STATE = {
  termo: '',
  status: 'todos',
  tipo: 'todos',
  ordenacao: 'prioridade'
};

let _feedbackCache = [];
let _feedbackCacheCarregado = false;

const FEEDBACK_DB_CONFIG = {
  name: 'teep_feedback_local',
  version: 1,
  storeName: 'feedbacks'
};

let _feedbackDbPromise = null;
let _feedbackLastFocus = null;
let _feedbackDeletePending = null;
let _feedbackDeleteLastFocus = null;

function abrirBancoFeedbackLocal() {
  if (_feedbackDbPromise) return _feedbackDbPromise;

  _feedbackDbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB não suportado neste navegador.'));
      return;
    }

    const request = indexedDB.open(
      FEEDBACK_DB_CONFIG.name,
      FEEDBACK_DB_CONFIG.version
    );

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(FEEDBACK_DB_CONFIG.storeName)) {
        const store = db.createObjectStore(
          FEEDBACK_DB_CONFIG.storeName,
          { keyPath: 'id' }
        );

        store.createIndex('status', 'status', { unique: false });
        store.createIndex('diagnosticoId', 'diagnosticoId', { unique: false });
        store.createIndex('criadoEm', 'criadoEm', { unique: false });
      }
    };

    request.onsuccess = () => {
      const db = request.result;

      db.onversionchange = () => {
        db.close();
      };

      resolve(db);
    };

    request.onerror = () => {
      reject(
        request.error ||
        new Error('Não foi possível abrir o banco local de comentários.')
      );
    };
  });

  return _feedbackDbPromise;
}

async function gravarFeedbackLocal(feedback) {
  const db = await abrirBancoFeedbackLocal();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      FEEDBACK_DB_CONFIG.storeName,
      'readwrite'
    );

    const store = transaction.objectStore(
      FEEDBACK_DB_CONFIG.storeName
    );

    store.put(feedback);

    transaction.oncomplete = () => resolve(feedback);

    transaction.onerror = () => {
      reject(
        transaction.error ||
        new Error('Não foi possível salvar o comentário.')
      );
    };
  });
}

async function excluirFeedbackRegistro(feedback) {
  if (!feedback?.id) {
    throw new Error('Relato inválido para exclusão.');
  }

  if (FEEDBACK_CONFIG.backendEnabled) {
    return excluirFeedbackNoServidor(feedback.id);
  }

  return excluirFeedbackLocal(feedback.id);
}

function solicitarExclusaoFeedback(feedback) {
  const dialog = document.getElementById('feedback-delete-confirm');
  const message = document.getElementById('feedback-delete-message');
  const cancelButton = document.getElementById('btn-cancel-feedback-delete');

  if (!dialog || !message || !cancelButton || !feedback) {
    console.error('[FEEDBACK] Modal de exclusão não encontrado.');
    return;
  }

  _feedbackDeletePending = feedback;

  _feedbackDeleteLastFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  const titulo = String(
    feedback.titulo || 'Relato cadastrado'
  ).trim();

  message.textContent = `Você está prestes a excluir "${titulo}".`;

  dialog.hidden = false;
  cancelButton.focus();

  if (window.lucide) {
    lucide.createIcons();
  }
}


function fecharConfirmacaoExclusaoFeedback({
  devolverFoco = true
} = {}) {
  const dialog = document.getElementById('feedback-delete-confirm');

  if (!dialog || dialog.hidden) return;

  dialog.hidden = true;
  _feedbackDeletePending = null;

  if (
    devolverFoco &&
    _feedbackDeleteLastFocus instanceof HTMLElement
  ) {
    _feedbackDeleteLastFocus.focus();
  }

  _feedbackDeleteLastFocus = null;
}


async function confirmarExclusaoFeedback() {
  if (!_feedbackDeletePending) return;

  const feedback = _feedbackDeletePending;

  const confirmButton = document.getElementById(
    'btn-confirm-feedback-delete'
  );

  if (confirmButton) {
    confirmButton.disabled = true;
    confirmButton.innerHTML = `
      <i data-lucide="loader-circle" aria-hidden="true"></i>
      Excluindo...
    `;

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  try {
    await excluirFeedbackRegistro(feedback);

    _feedbackCache = _feedbackCache.filter(
      item => item.id !== feedback.id
    );

    fecharConfirmacaoExclusaoFeedback({
      devolverFoco: false
    });

    await renderFeedbacks({
      recarregar: true
    });

    showToast('Relato excluído com sucesso.');

  } catch (error) {
    console.error(
      '[FEEDBACK] Erro ao excluir relato:',
      error
    );

    showToast('Não foi possível excluir o relato.');

  } finally {
    if (confirmButton) {
      confirmButton.disabled = false;
      confirmButton.innerHTML = `
        <i data-lucide="trash-2" aria-hidden="true"></i>
        Sim, excluir
      `;

      if (window.lucide) {
        lucide.createIcons();
      }
    }
  }
}


function initFeedbackDeleteConfirm() {
  const dialog = document.getElementById('feedback-delete-confirm');
  const backdrop = document.getElementById('feedback-delete-backdrop');
  const cancelButton = document.getElementById('btn-cancel-feedback-delete');
  const confirmButton = document.getElementById('btn-confirm-feedback-delete');

  if (!dialog || !backdrop || !cancelButton || !confirmButton) {
    console.error('[FEEDBACK] Modal de exclusão não pôde ser inicializado.');
    return;
  }

  backdrop.addEventListener('click', () => {
    fecharConfirmacaoExclusaoFeedback();
  });

  cancelButton.addEventListener('click', () => {
    fecharConfirmacaoExclusaoFeedback();
  });

  confirmButton.addEventListener('click', async () => {
    await confirmarExclusaoFeedback();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || dialog.hidden) return;

    fecharConfirmacaoExclusaoFeedback();

    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
}

async function excluirFeedbackLocal(id) {
  const db = await abrirBancoFeedbackLocal();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      FEEDBACK_DB_CONFIG.storeName,
      'readwrite'
    );

    const store = transaction.objectStore(
      FEEDBACK_DB_CONFIG.storeName
    );

    store.delete(id);

    transaction.oncomplete = () => resolve();

    transaction.onerror = () => {
      reject(
        transaction.error ||
        new Error('Não foi possível excluir o relato.')
      );
    };

    transaction.onabort = () => {
      reject(
        transaction.error ||
        new Error('A exclusão do relato foi interrompida.')
      );
    };
  });
}

async function listarFeedbacksLocais() {
  const db = await abrirBancoFeedbackLocal();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      FEEDBACK_DB_CONFIG.storeName,
      'readonly'
    );

    const store = transaction.objectStore(
      FEEDBACK_DB_CONFIG.storeName
    );

    const request = store.getAll();

    request.onsuccess = () => {
      const registros = Array.isArray(request.result)
        ? request.result
        : [];

      registros.sort((a, b) => {
        return String(b.atualizadoEm || b.criadoEm || '').localeCompare(
          String(a.atualizadoEm || a.criadoEm || '')
        );
      });

      resolve(registros);
    };

    request.onerror = () => {
      reject(
        request.error ||
        new Error('Não foi possível carregar os comentários.')
      );
    };
  });
}


async function salvarFeedbackRegistro(feedback) {
  if (FEEDBACK_CONFIG.backendEnabled) {
    return salvarFeedbackNoServidor(feedback);
  }

  return gravarFeedbackLocal(feedback);
}


async function atualizarFeedbackRegistro(feedback) {
  if (FEEDBACK_CONFIG.backendEnabled) {
    return atualizarFeedbackNoServidor(feedback);
  }

  return gravarFeedbackLocal(feedback);
}


async function listarFeedbackRegistros() {
  if (FEEDBACK_CONFIG.backendEnabled) {
    return listarFeedbacksDoServidor();
  }

  return listarFeedbacksLocais();
}


function gerarIdFeedbackLocal() {
  if (
    window.crypto &&
    typeof window.crypto.randomUUID === 'function'
  ) {
    return window.crypto.randomUUID();
  }

  return `feedback-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

let _feedbackVoiceRecognition = null;
let _feedbackVoiceActiveButton = null;
let _feedbackVoiceTarget = null;
let _feedbackVoiceBaseValue = '';

function getFeedbackSpeechRecognitionClass() {
  return (
    window.SpeechRecognition ||
    window.webkitSpeechRecognition ||
    null
  );
}

function limparEstadoFeedbackVoice() {
  if (_feedbackVoiceActiveButton) {
    _feedbackVoiceActiveButton.classList.remove('is-listening');
    _feedbackVoiceActiveButton.setAttribute('aria-pressed', 'false');
    _feedbackVoiceActiveButton.innerHTML = '<i data-lucide="mic" aria-hidden="true"></i>';
  }

  _feedbackVoiceRecognition = null;
  _feedbackVoiceActiveButton = null;
  _feedbackVoiceTarget = null;
  _feedbackVoiceBaseValue = '';

  if (window.lucide) {
    lucide.createIcons();
  }
}

function pararFeedbackVoice() {
  const recognition = _feedbackVoiceRecognition;

  if (!recognition) {
    limparEstadoFeedbackVoice();
    return;
  }

  /*
   * Desvincula os callbacks antes de encerrar para que um
   * recognition antigo não limpe o estado de uma nova captura
   * iniciada logo em seguida em outro campo.
   */
  recognition.onstart = null;
  recognition.onresult = null;
  recognition.onerror = null;
  recognition.onend = null;

  try {
    recognition.stop();
  } catch (_) {}

  limparEstadoFeedbackVoice();
}

function aplicarTranscricaoFeedback(target, baseValue, transcript) {
  if (!target) return;

  const fala = String(transcript || '').trim();
  if (!fala) return;

  const base = String(baseValue || '').trimEnd();
  const separador = base ? ' ' : '';
  const limite = Number(target.maxLength) > 0
    ? Number(target.maxLength)
    : Infinity;

  const novoValor = `${base}${separador}${fala}`.slice(0, limite);

  target.value = novoValor;
  target.dispatchEvent(new Event('input', { bubbles: true }));
}

function iniciarFeedbackVoice(button) {
  const SpeechRecognition = getFeedbackSpeechRecognitionClass();
  const targetId = button?.dataset.feedbackVoiceTarget;
  const target = targetId
    ? document.getElementById(targetId)
    : null;

  if (!SpeechRecognition || !button || !target) {
    showToast('Reconhecimento de voz não disponível neste navegador.');
    return;
  }

  /*
   * Se o mesmo botão for tocado enquanto está ouvindo,
   * ele funciona como botão de parar.
   */
  if (
    _feedbackVoiceRecognition &&
    _feedbackVoiceActiveButton === button
  ) {
    pararFeedbackVoice();
    return;
  }

  /* Evita dois reconhecimentos simultâneos. */
  if (_feedbackVoiceRecognition) {
    pararFeedbackVoice();
  }

  if (
    state.voiceAtivo &&
    typeof pararVoice === 'function'
  ) {
    pararVoice();
  }

  /*
   * Fecha o teclado virtual caso algum campo tenha sido
   * selecionado manualmente antes do uso do microfone.
   * O valor é preenchido sem focar novamente o campo.
   */
  if (
    document.activeElement instanceof HTMLElement &&
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
  ) {
    document.activeElement.blur();
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  _feedbackVoiceRecognition = recognition;
  _feedbackVoiceActiveButton = button;
  _feedbackVoiceTarget = target;
  _feedbackVoiceBaseValue = target.value || '';

  recognition.onstart = () => {
    button.classList.add('is-listening');
    button.setAttribute('aria-pressed', 'true');
    button.innerHTML = '<i data-lucide="mic" aria-hidden="true"></i>';

    if (window.lucide) {
      lucide.createIcons();
    }

    showToast('Ouvindo... fale o conteúdo do campo.');
  };

  recognition.onresult = event => {
    const transcript = Array.from(event.results)
      .map(result => result?.[0]?.transcript || '')
      .join(' ')
      .trim();

    aplicarTranscricaoFeedback(
      _feedbackVoiceTarget,
      _feedbackVoiceBaseValue,
      transcript
    );
  };

  recognition.onerror = event => {
    const mensagens = {
      'no-speech': 'Nenhuma fala detectada. Tente novamente.',
      'audio-capture': 'Microfone não encontrado no dispositivo.',
      'not-allowed': 'Permissão de microfone negada. Habilite o microfone no navegador.',
      'service-not-allowed': 'O navegador bloqueou o serviço de reconhecimento de voz.',
      'network': 'Não foi possível acessar o reconhecimento de voz.'
    };

    showToast(
      mensagens[event.error] ||
      `Não foi possível usar o microfone: ${event.error}`
    );
  };

  recognition.onend = () => {
    limparEstadoFeedbackVoice();
  };

  try {
    recognition.start();
  } catch (error) {
    console.error('[FEEDBACK/VOZ] Falha ao iniciar reconhecimento:', error);
    limparEstadoFeedbackVoice();
    showToast('Não foi possível iniciar o microfone.');
  }
}

function initFeedbackVoiceInputs() {
  const buttons = Array.from(
    document.querySelectorAll('[data-feedback-voice-target]')
  );

  if (!buttons.length) return;

  const SpeechRecognition = getFeedbackSpeechRecognitionClass();

  buttons.forEach(button => {
    if (button.dataset.voiceReady === 'true') return;

    button.dataset.voiceReady = 'true';

    if (!SpeechRecognition) {
      button.disabled = true;
      button.title = 'Reconhecimento de voz não suportado neste navegador';
      button.setAttribute('aria-disabled', 'true');
      return;
    }

    button.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      iniciarFeedbackVoice(button);
    });
  });
}

function initFeedbackCenter() {
  const trigger = document.getElementById('btn-feedback');
  const center = document.getElementById('feedback-center');
  const backdrop = document.getElementById('feedback-backdrop');
  const closeButton = document.getElementById('btn-close-feedback');
  const form = document.getElementById('feedback-form');

  const search = document.getElementById('feedback-search');
  const statusFilter = document.getElementById('feedback-status-filter');
  const typeFilter = document.getElementById('feedback-type-filter');
  const sort = document.getElementById('feedback-sort');
  const clearFilters = document.getElementById('btn-clear-feedback-filters');

  if (!trigger || !center || !backdrop || !closeButton || !form) return;

  trigger.addEventListener('click', abrirFeedbackCenter);
  closeButton.addEventListener('click', fecharFeedbackCenter);
  backdrop.addEventListener('click', fecharFeedbackCenter);
  form.addEventListener('submit', enviarNovoFeedback);

  search?.addEventListener('input', () => {
    FEEDBACK_VIEW_STATE.termo = search.value.trim();
    renderFeedbacks({ recarregar: false });
  });

  statusFilter?.addEventListener('change', () => {
    FEEDBACK_VIEW_STATE.status = statusFilter.value;
    renderFeedbacks({ recarregar: false });
  });

  typeFilter?.addEventListener('change', () => {
    FEEDBACK_VIEW_STATE.tipo = typeFilter.value;
    renderFeedbacks({ recarregar: false });
  });

  sort?.addEventListener('change', () => {
    FEEDBACK_VIEW_STATE.ordenacao = sort.value;
    renderFeedbacks({ recarregar: false });
  });

  clearFilters?.addEventListener('click', () => {
    FEEDBACK_VIEW_STATE.termo = '';
    FEEDBACK_VIEW_STATE.status = 'todos';
    FEEDBACK_VIEW_STATE.tipo = 'todos';
    FEEDBACK_VIEW_STATE.ordenacao = 'prioridade';

    if (search) search.value = '';
    if (statusFilter) statusFilter.value = 'todos';
    if (typeFilter) typeFilter.value = 'todos';
    if (sort) sort.value = 'prioridade';

    renderFeedbacks({ recarregar: false });
  });

  /*
   * Capture=true evita que o Escape chegue ao handler global
   * e feche também o painel de diagnóstico no mobile.
   */
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || center.hidden) return;

    fecharFeedbackCenter();
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  initFeedbackVoiceInputs();
  renderFeedbacks();
}

async function abrirFeedbackCenter() {
  const center = document.getElementById('feedback-center');
  const context = document.getElementById('feedback-context');
  const contextTitle = document.getElementById('feedback-context-title');
  const feedbackBody = center?.querySelector('.feedback-body');
  const registerColumn = center?.querySelector('.feedback-register-column');
  const filterColumn = center?.querySelector('.feedback-filter-column');
  const feedbackList = document.getElementById('feedback-list');

  if (!center || !context || !contextTitle) return;

  _feedbackLastFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  /*
   * Não mantém nenhum campo de edição focado ao abrir o
   * modal. Em tablets Android isso evita que o teclado
   * virtual seja exibido automaticamente.
   */
  if (
    document.activeElement instanceof HTMLElement &&
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(
      document.activeElement.tagName
    )
  ) {
    document.activeElement.blur();
  }

  const diagnostico = DIAGNOSTICOS.find(
    item => item.id === state.itemSelecionado
  );

  if (diagnostico) {
    context.hidden = false;
    contextTitle.textContent = diagnostico.subFamilia;
  } else {
    context.hidden = true;
    contextTitle.textContent = '';
  }

  center.hidden = false;
  document.body.classList.add('is-feedback-open');

  await renderFeedbacks();

  /*
   * Sempre inicia o modal no topo, mas sem selecionar
   * ou focar automaticamente Título, Relato ou Consulta.
   */
  if (feedbackBody) {
    feedbackBody.scrollTop = 0;
  }

  if (registerColumn) {
    registerColumn.scrollTop = 0;
  }

  if (filterColumn) {
    filterColumn.scrollTop = 0;
  }

  if (feedbackList) {
    feedbackList.scrollTop = 0;
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}


function fecharFeedbackCenter() {
  const center = document.getElementById('feedback-center');

  if (!center || center.hidden) return;

  pararFeedbackVoice();

  center.hidden = true;
  document.body.classList.remove('is-feedback-open');

  if (_feedbackLastFocus instanceof HTMLElement) {
    _feedbackLastFocus.focus();
  }

  _feedbackLastFocus = null;
}


async function enviarNovoFeedback(event) {
  event.preventDefault();

  const type = document.getElementById('feedback-type');
  const author = document.getElementById('feedback-author');
  const subject = document.getElementById('feedback-subject');
  const message = document.getElementById('feedback-message');

  if (!type || !author || !subject || !message) return;

  const titulo = subject.value.trim();
  const relato = message.value.trim();

  if (!titulo || !relato) {
    showToast('Informe o título e o relato.');
    return;
  }

  const diagnostico = DIAGNOSTICOS.find(
    item => item.id === state.itemSelecionado
  );

  const agora = new Date().toISOString();

  const feedback = {
    id: gerarIdFeedbackLocal(),
    tipo: type.value,
    autor: author.value.trim(),
    titulo,
    mensagem: relato,
    diagnosticoId: diagnostico?.id || '',
    diagnosticoTitulo: diagnostico?.subFamilia || '',
    status: 'novo',
    interacoes: [],
    criadoEm: agora,
    atualizadoEm: agora
  };

  try {
    await salvarFeedbackRegistro(feedback);

    subject.value = '';
    message.value = '';
    type.value = 'comentario';

    showToast('Comentário registrado com sucesso.');

    await renderFeedbacks();
  } catch (error) {
    console.error('[FEEDBACK] Erro ao salvar:', error);
    showToast('Não foi possível registrar o comentário.');
  }
}

async function renderFeedbacks({
  recarregar = true
} = {}) {
  const list = document.getElementById('feedback-list');
  const count = document.getElementById('feedback-count');
  const badge = document.getElementById('feedback-trigger-badge');
  const summary = document.getElementById('feedback-filter-summary');

  if (!list || !count || !badge) return;

  try {
    if (recarregar || !_feedbackCacheCarregado) {
      _feedbackCache = await listarFeedbackRegistros();
      _feedbackCacheCarregado = true;
    }

    const todos = _feedbackCache;
    const feedbacks = filtrarOrdenarFeedbacks(todos);

    list.replaceChildren();

    if (feedbacks.length === todos.length) {
      count.textContent =
        todos.length === 1
          ? '1 relato'
          : `${todos.length} relatos`;
    } else {
      count.textContent = `${feedbacks.length} de ${todos.length} relatos`;
    }

    const pendentes = todos.filter(
      feedback => feedback.status !== 'resolvido'
    ).length;

    badge.textContent = String(pendentes);
    badge.hidden = pendentes === 0;

    if (summary) {
      const partes = [];

      if (FEEDBACK_VIEW_STATE.status !== 'todos') {
        partes.push(
          FEEDBACK_VIEW_STATE.status === 'pendentes'
            ? 'Pendentes'
            : obterLabelStatusFeedback(FEEDBACK_VIEW_STATE.status)
        );
      }

      if (FEEDBACK_VIEW_STATE.tipo !== 'todos') {
        partes.push(
          obterLabelTipoFeedback(FEEDBACK_VIEW_STATE.tipo)
        );
      }

      if (FEEDBACK_VIEW_STATE.termo) {
        partes.push(`Busca: "${FEEDBACK_VIEW_STATE.termo}"`);
      }

      summary.textContent = partes.length
        ? partes.join(' · ')
        : 'Exibindo todos os relatos';
    }

    if (!feedbacks.length) {
      const empty = document.createElement('div');
      empty.className = 'feedback-empty';

      empty.textContent = todos.length
        ? 'Nenhum relato corresponde aos filtros selecionados.'
        : 'Nenhum comentário ou sugestão foi registrado neste dispositivo.';

      list.appendChild(empty);

      if (window.lucide) {
        lucide.createIcons();
      }

      return;
    }

    feedbacks.forEach(feedback => {
      list.appendChild(
        criarCardFeedback(feedback)
      );
    });

    /*
     * IMPORTANTE:
     * Os cards são reconstruídos dinamicamente.
     * Portanto, os ícones Lucide precisam ser
     * convertidos novamente após cada renderização.
     */
    if (window.lucide) {
      lucide.createIcons();
    }

  } catch (error) {
    console.error(
      '[FEEDBACK] Erro ao carregar:',
      error
    );

    showToast(
      'Não foi possível carregar os relatos.'
    );
  }
}

function criarCardFeedback(feedback) {
  const card = document.createElement('article');
  card.className = 'feedback-card';
  card.dataset.status = feedback.status || 'novo';

  const top = document.createElement('div');
  top.className = 'feedback-card-top';

  const heading = document.createElement('div');

  const type = document.createElement('span');
  type.className = 'feedback-card-type';
  type.textContent = obterLabelTipoFeedback(feedback.tipo);

  const title = document.createElement('h4');
  title.className = 'feedback-card-title';
  title.textContent = feedback.titulo;

  heading.append(type, title);

  const actions = document.createElement('div');
  actions.className = 'feedback-card-actions';

  const statusWrap = document.createElement('div');
  statusWrap.className = 'feedback-card-status-wrap';

  const statusDot = document.createElement('span');
  statusDot.className = 'feedback-status-dot';
  statusDot.setAttribute('aria-hidden', 'true');

  const status = document.createElement('select');
  status.className = 'feedback-card-status';
  status.setAttribute(
    'aria-label',
    `Status de ${feedback.titulo}`
  );

  [
    ['novo', 'Novo'],
    ['em_analise', 'Em análise'],
    ['respondido', 'Respondido'],
    ['resolvido', 'Resolvido']
  ].forEach(([value, label]) => {
    const option = document.createElement('option');

    option.value = value;
    option.textContent = label;
    option.selected = feedback.status === value;

    status.appendChild(option);
  });

  status.addEventListener('change', async () => {
    const statusAnterior = feedback.status;

    feedback.status = status.value;
    feedback.atualizadoEm = new Date().toISOString();

    try {
      await atualizarFeedbackRegistro(feedback);

      showToast(
        `Status alterado para ${obterLabelStatusFeedback(feedback.status)}.`
      );

      await renderFeedbacks();

    } catch (error) {
      feedback.status = statusAnterior;

      console.error(
        '[FEEDBACK] Erro ao atualizar status:',
        error
      );

      showToast(
        'Não foi possível atualizar o status.'
      );
    }
  });

  statusWrap.append(statusDot, status);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'feedback-card-delete';
  deleteButton.title = 'Excluir relato';

  deleteButton.setAttribute(
    'aria-label',
    `Excluir relato: ${feedback.titulo}`
  );

  deleteButton.innerHTML =
    '<i data-lucide="trash-2" aria-hidden="true"></i>';

  deleteButton.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();

    solicitarExclusaoFeedback(feedback);
  });

  actions.append(statusWrap, deleteButton);
  top.append(heading, actions);

  const message = document.createElement('p');
  message.className = 'feedback-card-message';
  message.textContent = feedback.mensagem;

  card.append(top, message);

  if (feedback.diagnosticoTitulo) {
    const context = document.createElement('p');
    context.className = 'feedback-card-context';

    context.textContent =
      `Diagnóstico relacionado: ${feedback.diagnosticoTitulo}`;

    card.appendChild(context);
  }

  const meta = document.createElement('p');
  meta.className = 'feedback-card-meta';

  const criadoEm = formatarDataFeedback(
    feedback.criadoEm
  );

  const atualizadoEm = formatarDataFeedback(
    feedback.atualizadoEm
  );

  const autor = feedback.autor
    ? ` · ${feedback.autor}`
    : '';

  meta.textContent =
    `Criado: ${criadoEm}` +
    (
      atualizadoEm &&
      atualizadoEm !== criadoEm
        ? ` · Atualizado: ${atualizadoEm}`
        : ''
    ) +
    autor;

  card.appendChild(meta);

  const interactions = document.createElement('div');
  interactions.className = 'feedback-interactions';

  const registros = Array.isArray(feedback.interacoes)
    ? feedback.interacoes
    : [];

  registros.forEach(interacao => {
    const item = document.createElement('div');
    item.className = 'feedback-interaction';

    const label = document.createElement('strong');

    label.textContent =
      interacao.tipo === 'observacao'
        ? 'Observação'
        : 'Resposta';

    const text = document.createElement('p');
    text.textContent = interacao.texto;

    item.append(label, text);
    interactions.appendChild(item);
  });

  if (registros.length) {
    card.appendChild(interactions);
  }

  const reply = document.createElement('details');
  reply.className = 'feedback-reply';

  const summary = document.createElement('summary');
  summary.textContent =
    'Adicionar resposta ou observação';

  const replyForm = document.createElement('div');
  replyForm.className = 'feedback-reply-form';

  const interactionType =
    document.createElement('select');

  interactionType.innerHTML = `
    <option value="resposta">Resposta</option>
    <option value="observacao">Observação</option>
  `;

  const textarea =
    document.createElement('textarea');

  textarea.maxLength = 1500;
  textarea.placeholder =
    'Digite a resposta ou observação...';

  const button =
    document.createElement('button');

  button.type = 'button';
  button.className = 'feedback-reply-button';
  button.textContent = 'Registrar';

  button.addEventListener('click', async () => {
    const texto = textarea.value.trim();

    if (!texto) {
      showToast(
        'Digite uma resposta ou observação.'
      );

      return;
    }

    if (!Array.isArray(feedback.interacoes)) {
      feedback.interacoes = [];
    }

    const agora =
      new Date().toISOString();

    feedback.interacoes.push({
      id: gerarIdFeedbackLocal(),
      tipo: interactionType.value,
      texto,
      criadoEm: agora
    });

    feedback.status = 'respondido';
    feedback.atualizadoEm = agora;

    try {
      await atualizarFeedbackRegistro(feedback);

      showToast(
        'Resposta ou observação registrada.'
      );

      await renderFeedbacks();

    } catch (error) {
      console.error(
        '[FEEDBACK] Erro ao responder:',
        error
      );

      showToast(
        'Não foi possível registrar a resposta.'
      );
    }
  });

  replyForm.append(
    interactionType,
    textarea,
    button
  );

  reply.append(
    summary,
    replyForm
  );

  card.appendChild(reply);

  return card;
}

function obterLabelTipoFeedback(tipo) {
  const labels = {
    comentario: 'Comentário',
    sugestao: 'Sugestão',
    problema: 'Problema encontrado',
    melhoria: 'Ideia de melhoria'
  };

  return labels[tipo] || 'Comentário';
}


function formatarDataFeedback(valor) {
  if (!valor) return '';

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) {
    return '';
  }

  return data.toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short'
  });
}

async function salvarFeedbackNoServidor(feedback) {
  /*
   * FUTURO:
   * POST /api/feedbacks
   */
  throw new Error('API de comentários ainda não configurada.');
}


async function listarFeedbacksDoServidor() {
  /*
   * FUTURO:
   * GET /api/feedbacks
   */
  throw new Error('API de comentários ainda não configurada.');
}

async function atualizarFeedbackNoServidor(feedback) {
  /*
   * FUTURO:
   * PATCH /api/feedbacks/:id
   */
  throw new Error('API de comentários ainda não configurada.');
}

function filtrarOrdenarFeedbacks(feedbacks) {
  let resultado = [...feedbacks];

  const termo = normalizar(FEEDBACK_VIEW_STATE.termo);

  if (termo) {
    resultado = resultado.filter(feedback => {
      const interacoes = Array.isArray(feedback.interacoes)
        ? feedback.interacoes.map(item => item.texto || '').join(' ')
        : '';

      const conteudo = normalizar([
        feedback.titulo,
        feedback.mensagem,
        feedback.autor,
        feedback.diagnosticoId,
        feedback.diagnosticoTitulo,
        obterLabelTipoFeedback(feedback.tipo),
        obterLabelStatusFeedback(feedback.status),
        interacoes
      ].filter(Boolean).join(' '));

      return conteudo.includes(termo);
    });
  }

  if (FEEDBACK_VIEW_STATE.status === 'pendentes') {
    resultado = resultado.filter(
      feedback => feedback.status !== 'resolvido'
    );
  } else if (FEEDBACK_VIEW_STATE.status !== 'todos') {
    resultado = resultado.filter(
      feedback => feedback.status === FEEDBACK_VIEW_STATE.status
    );
  }

  if (FEEDBACK_VIEW_STATE.tipo !== 'todos') {
    resultado = resultado.filter(
      feedback => feedback.tipo === FEEDBACK_VIEW_STATE.tipo
    );
  }

  const timestamp = feedback => {
    const valor = feedback.atualizadoEm || feedback.criadoEm;
    const data = new Date(valor);
    return Number.isNaN(data.getTime()) ? 0 : data.getTime();
  };

  if (FEEDBACK_VIEW_STATE.ordenacao === 'recentes') {
    resultado.sort((a, b) => timestamp(b) - timestamp(a));
  }

  if (FEEDBACK_VIEW_STATE.ordenacao === 'antigos') {
    resultado.sort((a, b) => timestamp(a) - timestamp(b));
  }

  if (FEEDBACK_VIEW_STATE.ordenacao === 'prioridade') {
    const prioridade = {
      novo: 0,
      em_analise: 1,
      respondido: 2,
      resolvido: 3
    };

    resultado.sort((a, b) => {
      const prioridadeA = prioridade[a.status] ?? 99;
      const prioridadeB = prioridade[b.status] ?? 99;

      if (prioridadeA !== prioridadeB) {
        return prioridadeA - prioridadeB;
      }

      /*
       * Dentro do mesmo status, os mais antigos
       * aparecem primeiro para evitar esquecimentos.
       */
      return timestamp(a) - timestamp(b);
    });
  }

  return resultado;
}

function obterLabelStatusFeedback(status) {
  const labels = {
    novo: 'Novo',
    em_analise: 'Em análise',
    respondido: 'Respondido',
    resolvido: 'Resolvido'
  };

  return labels[status] || 'Novo';
}

async function excluirFeedbackNoServidor(id) {
  /*
   * FUTURO:
   * DELETE /api/feedbacks/:id
   */
  throw new Error(
    'API de exclusão de comentários ainda não configurada.'
  );
}