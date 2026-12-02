const STORAGE_KEYS = Object.freeze({
  STALLS: 'bokadinhas_stalls_v2',
  POSTS: 'bokadinhas_posts_v2',
  FAVORITES: 'bokadinhas_favorites_v2',
  RECENT_SEARCHES: 'bokadinhas_recent_searches_v2',
  MY_REVIEWS: 'bokadinhas_my_reviews_v2',
  USERS: 'bokadinhas_users_v1',
  SESSION: 'bokadinhas_session_v1',
  DEVICE_META: 'bokadinhas_device_meta_v1'
});

const SETOR_LABELS = Object.freeze({
  centro: 'Centro',
  norte: 'Zona Norte',
  sul: 'Zona Sul',
  leste: 'Zona Leste',
  outros: 'Outros / Regiões'
});

const CATEGORIAS_COMIDA = [
  'Salgados',
  'Lanches',
  'Doces',
  'Bebidas',
  'Massas',
  'Espetos',
  'Mexicana',
  'Porções'
];

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function makeStallPhotoDataUri(bgTop, bgBottom, accent, title) {
  const safeTitle = String(title || 'BOKADINHA').replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bgTop}"/><stop offset="100%" stop-color="${bgBottom}"/></linearGradient></defs><rect width="400" height="260" fill="url(#g)"/><circle cx="320" cy="60" r="46" fill="${accent}" opacity="0.22"/><rect x="28" y="28" width="110" height="26" rx="13" fill="${accent}"/><text x="83" y="45" text-anchor="middle" fill="#ffffff" font-family="Ubuntu, sans-serif" font-size="12" font-weight="700">BOKADINHA</text><circle cx="200" cy="140" r="56" fill="#ffffff" opacity="0.92"/><circle cx="200" cy="140" r="44" fill="none" stroke="${accent}" stroke-width="4"/><text x="200" y="145" text-anchor="middle" fill="#1a1a1a" font-family="Ubuntu, sans-serif" font-size="14" font-weight="700">${safeTitle}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

const DEFAULT_STALLS = [
  {
    id: 'joarez-hotdog',
    nome: 'Cachorro-quente do Joarez',
    categoria: 'lanches',
    categoriaLabel: 'Lanches',
    setor: 'centro',
    setorLabel: 'Centro',
    endereco: 'Rua Marechal Deodoro, 420',
    horario: 'Segunda a Sábado, das 18h às 02h',
    nota: 4.8,
    totalAvaliacoes: 128,
    bebidas: 4.7,
    comida: 4.9,
    qualidade: 4.6,
    imagem: makeStallPhotoDataUri('#5c3535', '#d4b59f', '#3B1866', 'HOT DOG'),
    descricao: 'Tradição há mais de 15 anos no bairro, famosa pelo purê de batata caseiro e linguiça artesanal grelhada na chapa.',
    tags: ['Lanches', 'Aberto até 02h', 'Aceita PIX'],
    avaliacoes: [
      { autor: '@juliana_silva', nota: 5.0, comentario: 'Melhor cachorro-quente da vida. Atendimento impecável.' },
      { autor: '@marcos_f', nota: 4.5, comentario: 'Muito bom, mas costuma lotar nos fins de semana após a meia-noite.' }
    ]
  },
  {
    id: 'pastel-feira-central',
    nome: 'Pastel da Feira Central',
    categoria: 'salgados',
    categoriaLabel: 'Salgados & Fritos',
    setor: 'centro',
    setorLabel: 'Centro',
    endereco: 'Praça da República, 95',
    horario: 'Terça a Domingo, das 08h às 16h',
    nota: 4.9,
    totalAvaliacoes: 214,
    bebidas: 4.8,
    comida: 5.0,
    qualidade: 4.8,
    imagem: makeStallPhotoDataUri('#7c3f11', '#e6c89c', '#3B1866', 'PASTEL'),
    descricao: 'Massa crocante feita na hora, recheios generosos de carne, queijo e palmito, acompanhada de caldo de cana gelado.',
    tags: ['Salgados & Fritos', 'Feira Livre', 'Aceita PIX'],
    avaliacoes: [
      { autor: '@rafa_lima', nota: 5.0, comentario: 'Massa sequinha e recheio bem temperado.' }
    ]
  },
  {
    id: 'churros-chaves',
    nome: 'Churros do Chaves',
    categoria: 'doces',
    categoriaLabel: 'Doces & Sobremesas',
    setor: 'sul',
    setorLabel: 'Zona Sul',
    endereco: 'Av. Santo Amaro, 1480',
    horario: 'Quarta a Domingo, das 16h às 23h',
    nota: 4.6,
    totalAvaliacoes: 89,
    bebidas: 4.3,
    comida: 4.8,
    qualidade: 4.6,
    imagem: makeStallPhotoDataUri('#6b3e26', '#edd3b8', '#3B1866', 'CHURROS'),
    descricao: 'Churros tradicionais e recheados com doce de leite artesanal, chocolate meio amargo e cobertura de castanha.',
    tags: ['Doces & Sobremesas', 'Sobremesa', 'Aceita PIX'],
    avaliacoes: [
      { autor: '@bianca_m', nota: 4.6, comentario: 'Doce de leite muito equilibrado, não fica enjoativo.' }
    ]
  },
  {
    id: 'espetinho-gordao',
    nome: 'Espetinho do Gordão',
    categoria: 'salgados',
    categoriaLabel: 'Salgados & Fritos',
    setor: 'norte',
    setorLabel: 'Zona Norte',
    endereco: 'Av. Braz Leme, 810',
    horario: 'Quinta a Domingo, das 18h30 às 01h',
    nota: 4.7,
    totalAvaliacoes: 162,
    bebidas: 4.7,
    comida: 4.8,
    qualidade: 4.5,
    imagem: makeStallPhotoDataUri('#4a2c2a', '#d8b49e', '#3B1866', 'ESPETO'),
    descricao: 'Espetos de carne bovina, kafta, frango com bacon e queijo coalho na brasa, servidos com farofa e vinagrete.',
    tags: ['Salgados & Fritos', 'Braseiro', 'Aceita PIX'],
    avaliacoes: [
      { autor: '@pedro_s', nota: 4.7, comentario: 'Kafta no ponto certo e farofa bem temperada.' }
    ]
  },
  {
    id: 'caldo-cana-praca',
    nome: 'Caldo de Cana da Praça',
    categoria: 'bebidas',
    categoriaLabel: 'Bebidas & Caldos',
    setor: 'sul',
    setorLabel: 'Zona Sul',
    endereco: 'Rua Domingos de Morais, 612',
    horario: 'Segunda a Domingo, das 10h às 21h',
    nota: 4.5,
    totalAvaliacoes: 74,
    bebidas: 4.8,
    comida: 4.3,
    qualidade: 4.5,
    imagem: makeStallPhotoDataUri('#2e6930', '#cfe3c9', '#3B1866', 'GARAPA'),
    descricao: 'Garapa moída na hora com limão e gengibre, além de pastéis simples e lanches rápidos.',
    tags: ['Bebidas & Caldos', 'Refrescante', 'Aceita PIX'],
    avaliacoes: []
  },
  {
    id: 'hamburguer-rua-sp',
    nome: 'Hambúrguer de Rua SP',
    categoria: 'lanches',
    categoriaLabel: 'Lanches & Podrões',
    setor: 'norte',
    setorLabel: 'Zona Norte',
    endereco: 'Rua Voluntários da Pátria, 1920',
    horario: 'Quarta a Domingo, das 18h às 00h30',
    nota: 4.8,
    totalAvaliacoes: 105,
    bebidas: 4.6,
    comida: 4.9,
    qualidade: 4.7,
    imagem: makeStallPhotoDataUri('#3b2820', '#dfc2a8', '#3B1866', 'BURGER'),
    descricao: 'Smash burgers na chapa com cheddar, cebola caramelizada e maionese da casa.',
    tags: ['Lanches & Podrões', 'Chapa Quente', 'Aceita PIX'],
    avaliacoes: []
  }
];

const DEFAULT_POSTS = [
  {
    id: 'post-1',
    autor: '@carlos_burguer',
    contexto: 'avaliou Cachorro-quente do Joarez',
    texto: 'Simplesmente o melhor podrão da região! Molho especial e atendimento rápido.',
    tempo: 'Há 2 horas',
    likes: 14
  },
  {
    id: 'post-2',
    autor: '@mari_gourmet',
    contexto: 'publicou uma nova barraquinha',
    texto: 'Adicionei a barraquinha de churros da esquina. Vale a pena provar o recheio de doce de leite.',
    tempo: 'Há 5 horas',
    likes: 21
  }
];

const DEFAULT_RECENT_SEARCHES = ['Batata de Marechal', 'Podrão de Osasco'];
const DEFAULT_MY_REVIEWS = [
  { stallName: 'Cachorro-quente do Joarez', nota: 5.0, comentario: 'Simplesmente o melhor podrão.' }
];
const DEFAULT_USERS = [
  { nome: 'Nome do perfil', arroba: '@nome_do_perfil', email: 'usuario@bokadinhas.com', senha: '123' }
];

const cloneData = (data) => JSON.parse(JSON.stringify(data));

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : cloneData(fallback);
  } catch (_) {
    return cloneData(fallback);
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    return false;
  }
}

let stalls = loadState(STORAGE_KEYS.STALLS, DEFAULT_STALLS);
let communityPosts = loadState(STORAGE_KEYS.POSTS, DEFAULT_POSTS);
let favoriteIds = loadState(STORAGE_KEYS.FAVORITES, ['joarez-hotdog']);
let recentSearches = loadState(STORAGE_KEYS.RECENT_SEARCHES, DEFAULT_RECENT_SEARCHES);
let myReviews = loadState(STORAGE_KEYS.MY_REVIEWS, DEFAULT_MY_REVIEWS);
let users = loadState(STORAGE_KEYS.USERS, DEFAULT_USERS);
let currentUser = loadState(STORAGE_KEYS.SESSION, null);
let deviceMeta = loadState(STORAGE_KEYS.DEVICE_META, { visitedBefore: false, answeredFirstVisit: null });

const stallById = new Map();
function rebuildStallIndex() {
  stallById.clear();
  for (const s of stalls) stallById.set(s.id, s);
}
rebuildStallIndex();

let currentStallId = stalls[0]?.id ?? null;
let selectedCadastroCategory = 'lanches';
let pendingProtectedCallback = null;

// ================= TOAST =================
let toastTimeout = null;
function showToast(mensagem) {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;
  toast.textContent = mensagem;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ================= NAVEGAÇÃO =================
const navButtons = document.querySelectorAll('.nav-btn[data-target]');
const btnAddAvaliacao = document.getElementById('btn-add-avaliacao');
const btnPerfil = document.getElementById('btn-perfil');
const pages = document.querySelectorAll('main[id^="page-"]');
const sidebar = document.getElementById('sidebar');
const hamburgerBtn = document.getElementById('hamburger-btn');

hamburgerBtn?.addEventListener('click', () => sidebar.classList.toggle('open'));

function navigateTo(targetId) {
  document.body.classList.remove('theme-inicio');
  navButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.target === targetId));
  btnAddAvaliacao?.classList.toggle('active', targetId === 'adicionar-avaliacao');
  btnPerfil?.classList.toggle('active', targetId === 'perfil');
  pages.forEach((page) => page.classList.toggle('active', page.id === `page-${targetId}`));

  if (targetId === 'favoritos') renderFavorites();
  else if (targetId === 'locais') renderStallsGrid(stalls);
  else if (targetId === 'perfil') renderMyReviews();

  if (window.innerWidth <= 1050) sidebar.classList.remove('open');
}

navButtons.forEach((btn) => btn.addEventListener('click', () => navigateTo(btn.dataset.target)));

// ================= PESQUISA GLOBAL =================
const searchContainer = document.getElementById('search-container');
const searchInput = document.getElementById('search-input');
const recentSearchesList = document.getElementById('recent-searches-list');

function renderRecentSearches() {
  if (!recentSearchesList) return;
  if (!recentSearches.length) {
    recentSearchesList.innerHTML = '<li class="empty-state-msg">Nenhuma pesquisa recente.</li>';
    return;
  }
  const frag = document.createDocumentFragment();
  for (const term of recentSearches.slice(0, 6)) {
    const li = document.createElement('li');
    li.textContent = term;
    li.addEventListener('click', () => {
      searchInput.value = term;
      searchContainer.classList.remove('open');
      navigateTo('locais');
      filterStallsByQuery(term);
    });
    frag.appendChild(li);
  }
  recentSearchesList.replaceChildren(frag);
}

function addRecentSearch(term) {
  const cleaned = term.trim();
  if (!cleaned) return;
  recentSearches = [cleaned, ...recentSearches.filter((t) => t.toLowerCase() !== cleaned.toLowerCase())].slice(0, 6);
  saveState(STORAGE_KEYS.RECENT_SEARCHES, recentSearches);
  renderRecentSearches();
}

function limparHistoricoPesquisas() {
  recentSearches = [];
  saveState(STORAGE_KEYS.RECENT_SEARCHES, recentSearches);
  renderRecentSearches();
  showToast('Histórico de pesquisas limpo.');
}

searchInput?.addEventListener('focus', () => searchContainer.classList.add('open'));
searchInput?.addEventListener('click', () => searchContainer.classList.add('open'));

document.addEventListener('click', (e) => {
  if (searchContainer && !searchContainer.contains(e.target)) searchContainer.classList.remove('open');
  if (avalAutocompleteBox && !avalAutocompleteBox.contains(e.target)) avalSuggestionsList?.classList.remove('open');
});

document.querySelectorAll('.top-item').forEach((item) => {
  item.addEventListener('click', () => {
    const term = item.textContent.replace(/^\d+\.\s*/, '');
    searchInput.value = term;
    addRecentSearch(term);
    searchContainer.classList.remove('open');
    navigateTo('locais');
    filterStallsByQuery(term);
  });
});

searchInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && searchInput.value.trim()) {
    const term = searchInput.value.trim();
    addRecentSearch(term);
    searchContainer.classList.remove('open');
    navigateTo('locais');
    filterStallsByQuery(term);
  }
});

// ================= CATEGORIAS E BARRAQUINHAS =================
const inicioCircles = document.getElementById('inicio-circles');
const emAltaCircles = document.getElementById('em-alta-circles');
const categoriasGrid = document.getElementById('categorias-grid');

if (inicioCircles) {
  inicioCircles.innerHTML = CATEGORIAS_COMIDA.map(
    (cat) => `<div class="circle-item-sm" onclick="navigateTo('categorias')">${escapeHTML(cat)}</div>`
  ).join('');
}
if (emAltaCircles) {
  emAltaCircles.innerHTML = CATEGORIAS_COMIDA.slice(0, 5)
    .map((cat) => `<div class="circle-item-lg" onclick="navigateTo('categorias')">${escapeHTML(cat)}</div>`)
    .join('');
}
if (categoriasGrid) {
  const extraCategorias = [
    ...CATEGORIAS_COMIDA,
    'Pastéis',
    'Caldos',
    'Tapiocas',
    'Açaí',
    'Crepes',
    'Sanduíches',
    'Doces Caseiros',
    'Sucos Naturais'
  ];
  categoriasGrid.innerHTML = extraCategorias
    .map((cat) => `<div class="circle-item-lg" onclick="navigateTo('locais')">${escapeHTML(cat)}</div>`)
    .join('');
}

function createStallCardHTML(stall, cardClass = 'card-tan') {
  const notaFmt = Number(stall.nota || 4.5).toFixed(1);
  const safeName = escapeHTML(stall.nome);
  const photoSrc = stall.imagem || makeStallPhotoDataUri('#5c3535', '#d4b59f', '#3B1866', 'BOKADINHA');
  return `<div class="${cardClass}" onclick="openStallDetail('${escapeHTML(stall.id)}')"><div class="card-img"><img class="stall-card-photo" src="${photoSrc}" alt="${safeName}" loading="lazy"></div><div class="card-footer"><span class="card-title-text">${safeName} - Nota ${notaFmt}</span></div></div>`;
}

function renderAllStallGrids() {
  const inicioCards = document.getElementById('inicio-cards');
  const emAltaCards = document.getElementById('em-alta-cards');
  if (inicioCards) inicioCards.innerHTML = stalls.slice(0, 5).map((s) => createStallCardHTML(s, 'card-purple')).join('');
  if (emAltaCards) emAltaCards.innerHTML = stalls.slice(0, 4).map((s) => createStallCardHTML(s, 'card-tan')).join('');
  renderStallsGrid(stalls);
  renderFavorites();
}

function renderStallsGrid(list) {
  const locaisCards = document.getElementById('locais-cards');
  if (!locaisCards) return;
  locaisCards.innerHTML = list.length
    ? list.map((s) => createStallCardHTML(s, 'card-tan')).join('')
    : '<p class="empty-state-msg">Nenhuma barraquinha encontrada com esses filtros.</p>';
}

function matchesStallQuery(stall, q) {
  return (
    stall.nome.toLowerCase().includes(q) ||
    (stall.setorLabel && stall.setorLabel.toLowerCase().includes(q)) ||
    (stall.categoriaLabel && stall.categoriaLabel.toLowerCase().includes(q)) ||
    (stall.endereco && stall.endereco.toLowerCase().includes(q))
  );
}

function filterStallsByQuery(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    renderStallsGrid(stalls);
    return;
  }
  const filtered = stalls.filter((s) => matchesStallQuery(s, q));
  renderStallsGrid(filtered);
  showToast(`${filtered.length} resultado(s) para "${query}".`);
}

function aplicarFiltros() {
  const cat = document.getElementById('filter-categoria').value;
  const setor = document.getElementById('filter-setor').value;
  const q = searchInput.value.trim().toLowerCase();

  const filtered = stalls.filter((s) => {
    if (cat && s.categoria !== cat) return false;
    if (setor && s.setor !== setor) return false;
    if (q && !matchesStallQuery(s, q)) return false;
    return true;
  });

  renderStallsGrid(filtered);
  showToast(`Filtros aplicados (${filtered.length} barraquinha(s)).`);
}

// ================= DETALHES & FAVORITOS =================
function openStallDetail(stallId) {
  const stall = stallById.get(stallId) || stalls[0];
  if (!stall) return;
  currentStallId = stall.id;

  document.getElementById('stall-title').textContent = stall.nome;
  const bigImgBox = document.querySelector('.stall-big-img');
  if (bigImgBox) {
    const detailPhoto = stall.imagem || makeStallPhotoDataUri('#5c3535', '#d4b59f', '#3B1866', 'BOKADINHA');
    bigImgBox.innerHTML = `<img class="stall-detail-photo" src="${detailPhoto}" alt="${escapeHTML(stall.nome)}">`;
  }
  document.querySelector('.stall-address').textContent = `Endereço: ${stall.endereco}`;
  document.querySelector('.stall-setor').innerHTML = `Setor: <strong>${escapeHTML(stall.setorLabel)}</strong>`;
  document.querySelector('.stall-horario').innerHTML = `Horário: <strong>${escapeHTML(stall.horario)}</strong>`;
  document.querySelector('.stall-rating-badge').textContent = `Nota ${Number(stall.nota).toFixed(1)} / 5.0 (${stall.totalAvaliacoes} avaliações)`;

  document.querySelector('.stall-tags').innerHTML = (stall.tags || []).map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join('');

  const breakdownCards = document.querySelectorAll('.breakdown-card');
  if (breakdownCards[0]) {
    breakdownCards[0].innerHTML = `<h3>Notas Detalhadas</h3><p>Bebidas: <strong>${Number(stall.bebidas).toFixed(1)}</strong></p><p>Comida: <strong>${Number(stall.comida).toFixed(1)}</strong></p><p>Qualidade / Higiene: <strong>${Number(stall.qualidade).toFixed(1)}</strong></p>`;
  }
  if (breakdownCards[1]) {
    breakdownCards[1].innerHTML = `<h3>Sobre a Barraquinha</h3><p>${escapeHTML(stall.descricao)}</p>`;
  }

  const reviewsList = document.querySelector('.reviews-list-container');
  if (reviewsList) {
    reviewsList.innerHTML = stall.avaliacoes?.length
      ? stall.avaliacoes
          .map(
            (av) => `<div class="review-item-card"><strong>${escapeHTML(av.autor)}</strong> - Nota ${Number(av.nota).toFixed(1)}<p>${escapeHTML(av.comentario)}</p></div>`
          )
          .join('')
      : '<p class="empty-state-msg">Ainda não há avaliações detalhadas para esta barraquinha.</p>';
  }

  syncFavoriteButton();
  navigateTo('detalhe-barraquinha');
}

function syncFavoriteButton() {
  const btnFav = document.getElementById('btn-favorite-toggle');
  if (!btnFav) return;
  const isFav = favoriteIds.includes(currentStallId);
  btnFav.textContent = isFav ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos';
  btnFav.style.backgroundColor = isFav ? '#3B1866' : '#5c3535';
}

function toggleFavoriteCurrent() {
  if (!currentStallId) return;
  const idx = favoriteIds.indexOf(currentStallId);
  if (idx >= 0) {
    favoriteIds.splice(idx, 1);
    showToast('Removido dos favoritos.');
  } else {
    favoriteIds.push(currentStallId);
    showToast('Adicionado aos favoritos.');
  }
  saveState(STORAGE_KEYS.FAVORITES, favoriteIds);
  syncFavoriteButton();
  renderFavorites();
}

function renderFavorites() {
  const favContainer = document.getElementById('favoritos-cards');
  if (!favContainer) return;
  const favStalls = favoriteIds.map((id) => stallById.get(id)).filter(Boolean);
  favContainer.innerHTML = favStalls.length
    ? favStalls.map((s) => createStallCardHTML(s, 'card-tan')).join('')
    : '<p class="empty-state-msg">Nenhuma barraquinha salva nos favoritos ainda.</p>';
}

// ================= INSÍGNIAS SVG =================
function createStarburstSVG(index) {
  const points = 32, outerR = 48, innerR = 40, cx = 50, cy = 50;
  const coords = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / points;
    coords.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }
  return `<div class="badge-seal" onclick="showToast('Insígnia de Explorador #${index + 1} visualizada.')"><svg viewBox="0 0 100 100"><polygon points="${coords.join(' ')}" fill="#7c3f11" /><circle cx="50" cy="50" r="38" fill="#d9d9d9" /></svg></div>`;
}

const badgesTop = document.getElementById('badges-top');
const badgesBottom = document.getElementById('badges-bottom');
if (badgesTop) badgesTop.innerHTML = Array.from({ length: 6 }, (_, i) => createStarburstSVG(i)).join('');
if (badgesBottom) badgesBottom.innerHTML = Array.from({ length: 6 }, (_, i) => createStarburstSVG(i + 6)).join('');

// ================= CADASTRO DE BARRAQUINHA =================
const formCatCircles = document.getElementById('form-cat-circles');
const cadastroCategories = [
  { key: 'lanches', label: 'Lanches' },
  { key: 'salgados', label: 'Salgados' },
  { key: 'doces', label: 'Doces' },
  { key: 'bebidas', label: 'Bebidas' },
  { key: 'outros', label: 'Outros' }
];

if (formCatCircles) {
  cadastroCategories.forEach((cat, idx) => {
    const circle = document.createElement('div');
    circle.className = 'cat-radio-circle' + (idx === 0 ? ' selected' : '');
    circle.title = cat.label;
    circle.addEventListener('click', () => {
      document.querySelectorAll('.cat-radio-circle').forEach((c) => c.classList.remove('selected'));
      circle.classList.add('selected');
      selectedCadastroCategory = cat.key;
    });
    formCatCircles.appendChild(circle);
  });
}

const fileInput = document.getElementById('file-input');
const fileLabel = document.getElementById('file-label');
let uploadedStallDataUri = null;

fileInput?.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) {
    uploadedStallDataUri = null;
    fileLabel.textContent = 'Nenhum arquivo selecionado';
    return;
  }

  if (file.size > 1.5 * 1024 * 1024) {
    uploadedStallDataUri = null;
    fileLabel.textContent = `${file.name} (muito grande para salvar — será usada imagem padrão)`;
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    uploadedStallDataUri = typeof reader.result === 'string' ? reader.result : null;
    fileLabel.textContent = file.name;
  };
  reader.readAsDataURL(file);
});

const avalFileInput = document.getElementById('aval-file-input');
const avalFileLabel = document.getElementById('aval-file-label');
avalFileInput?.addEventListener('change', () => {
  avalFileLabel.textContent = avalFileInput.files.length ? `${avalFileInput.files.length} arquivo(s) selecionado(s)` : 'Nenhum arquivo selecionado';
});

const formCadastro = document.getElementById('form-cadastro');
formCadastro?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!currentUser) {
    handleProtectedAction(() => formCadastro.requestSubmit());
    return;
  }

  const nome = document.getElementById('nome-local').value.trim();
  const endereco = document.getElementById('localizacao').value.trim();
  const setorKey = document.getElementById('setor-bairro').value || 'centro';
  const setorLabel = SETOR_LABELS[setorKey] || 'Centro';
  const horario = document.getElementById('horario-funcionamento').value.trim();
  const descricao = document.getElementById('descricao').value.trim();

  if (!nome || !endereco || !setorKey || !horario || !descricao) {
    showToast('Preencha todos os campos obrigatórios.');
    return;
  }

  const catObj = cadastroCategories.find((c) => c.key === selectedCadastroCategory) || cadastroCategories[0];
  const photoUri = uploadedStallDataUri || makeStallPhotoDataUri('#5c3535', '#d4b59f', '#3B1866', nome.slice(0, 10).toUpperCase());

  const newStall = {
    id: `${nome.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
    nome,
    categoria: catObj.key,
    categoriaLabel: catObj.label,
    setor: setorKey,
    setorLabel,
    endereco,
    horario,
    nota: 5.0,
    totalAvaliacoes: 1,
    bebidas: 5.0,
    comida: 5.0,
    qualidade: 5.0,
    imagem: photoUri,
    descricao,
    tags: [catObj.label, 'Novo Cadastro', 'Aceita PIX'],
    avaliacoes: []
  };

  stalls.unshift(newStall);
  rebuildStallIndex();
  const saved = saveState(STORAGE_KEYS.STALLS, stalls);
  if (!saved && uploadedStallDataUri) {
    newStall.imagem = makeStallPhotoDataUri('#5c3535', '#d4b59f', '#3B1866', nome.slice(0, 10).toUpperCase());
    saveState(STORAGE_KEYS.STALLS, stalls);
  }

  renderAllStallGrids();
  formCadastro.reset();
  uploadedStallDataUri = null;
  if (fileLabel) fileLabel.textContent = 'Nenhum arquivo selecionado';
  showToast(`Barraquinha "${nome}" cadastrada com sucesso.`);
  openStallDetail(newStall.id);
});

// ================= SOBREPOSIÇÃO DE BUSCA NA AVALIAÇÃO =================
const avalNomeInput = document.getElementById('aval-nome-local');
const avalSuggestionsList = document.getElementById('aval-suggestions-list');
const avalAutocompleteBox = document.getElementById('aval-autocomplete-box');

function renderAvalSuggestions(query) {
  if (!avalSuggestionsList) return;
  const q = query.trim().toLowerCase();
  const matches = q ? stalls.filter((s) => matchesStallQuery(s, q)) : stalls;

  if (!matches.length) {
    avalSuggestionsList.innerHTML = '<div class="autocomplete-empty">Nenhuma barraquinha cadastrada corresponde ao termo. Você ainda pode avaliar digitando o nome.</div>';
    avalSuggestionsList.classList.add('open');
    return;
  }

  avalSuggestionsList.innerHTML = matches
    .map(
      (stall) => `<div class="autocomplete-item" data-stall-id="${escapeHTML(stall.id)}"><span class="autocomplete-item-title">${escapeHTML(stall.nome)}</span><span class="autocomplete-item-meta">${escapeHTML(stall.categoriaLabel)} - ${escapeHTML(stall.setorLabel)} - Nota ${Number(stall.nota).toFixed(1)}</span></div>`
    )
    .join('');

  avalSuggestionsList.querySelectorAll('.autocomplete-item').forEach((item) => {
    item.addEventListener('click', () => {
      const selected = stallById.get(item.dataset.stallId);
      if (selected) {
        avalNomeInput.value = selected.nome;
        currentStallId = selected.id;
      }
      avalSuggestionsList.classList.remove('open');
    });
  });

  avalSuggestionsList.classList.add('open');
}

avalNomeInput?.addEventListener('focus', () => renderAvalSuggestions(avalNomeInput.value));
avalNomeInput?.addEventListener('input', () => renderAvalSuggestions(avalNomeInput.value));

function parseRatingInput(id) {
  const val = parseFloat(document.getElementById(id).value);
  return Number.isNaN(val) || val < 1 || val > 5 ? null : Math.round(val * 10) / 10;
}

const formAvaliacao = document.getElementById('form-avaliacao');
formAvaliacao?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!currentUser) {
    handleProtectedAction(() => formAvaliacao.requestSubmit());
    return;
  }

  const nomeBarraquinha = avalNomeInput.value.trim();
  const notaGeral = parseRatingInput('nota-geral');
  const notaBebidas = parseRatingInput('nota-bebidas');
  const notaComida = parseRatingInput('nota-comida');
  const notaQualidade = parseRatingInput('nota-qualidade');
  const comentario = document.getElementById('aval-descricao').value.trim();

  if (!nomeBarraquinha || !comentario) {
    showToast('Informe a barraquinha e o comentário da avaliação.');
    return;
  }
  if ([notaGeral, notaBebidas, notaComida, notaQualidade].some((n) => n === null)) {
    showToast('As notas devem estar entre 1.0 e 5.0.');
    return;
  }

  const autorArroba = currentUser.arroba;
  let targetStall = stalls.find((s) => s.nome.toLowerCase() === nomeBarraquinha.toLowerCase());

  if (targetStall) {
    const prevTotal = targetStall.totalAvaliacoes || 1;
    const newTotal = prevTotal + 1;
    const avg = (oldVal, newVal) => Math.round((((oldVal * prevTotal) + newVal) / newTotal) * 10) / 10;
    targetStall.nota = avg(targetStall.nota, notaGeral);
    targetStall.bebidas = avg(targetStall.bebidas, notaBebidas);
    targetStall.comida = avg(targetStall.comida, notaComida);
    targetStall.qualidade = avg(targetStall.qualidade, notaQualidade);
    targetStall.totalAvaliacoes = newTotal;
    targetStall.avaliacoes = targetStall.avaliacoes || [];
    targetStall.avaliacoes.unshift({ autor: autorArroba, nota: notaGeral, comentario });
  } else {
    targetStall = {
      id: `${nomeBarraquinha.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      nome: nomeBarraquinha,
      categoria: 'lanches',
      categoriaLabel: 'Lanches',
      setor: 'centro',
      setorLabel: 'Centro',
      endereco: 'Endereço a confirmar',
      horario: 'Horário a confirmar',
      nota: notaGeral,
      totalAvaliacoes: 1,
      bebidas: notaBebidas,
      comida: notaComida,
      qualidade: notaQualidade,
      imagem: makeStallPhotoDataUri('#5c3535', '#d4b59f', '#3B1866', 'AVALIADA'),
      descricao: 'Barraquinha avaliada pela comunidade Bokadinhas.',
      tags: ['Avaliado'],
      avaliacoes: [{ autor: autorArroba, nota: notaGeral, comentario }]
    };
    stalls.unshift(targetStall);
    rebuildStallIndex();
  }

  myReviews.unshift({ stallName: targetStall.nome, nota: notaGeral, comentario });
  saveState(STORAGE_KEYS.STALLS, stalls);
  saveState(STORAGE_KEYS.MY_REVIEWS, myReviews);
  renderAllStallGrids();
  renderMyReviews();
  formAvaliacao.reset();
  avalSuggestionsList?.classList.remove('open');
  if (avalFileLabel) avalFileLabel.textContent = 'Nenhum arquivo selecionado';
  showToast(`Avaliação publicada para "${targetStall.nome}".`);
  openStallDetail(targetStall.id);
});

// ================= PERFIL, CONFIG & ACORDEÃO =================
function renderMyReviews() {
  const box = document.querySelector('.profile-reviews-box');
  if (!box) return;
  box.innerHTML = myReviews.length
    ? myReviews
        .map(
          (r) => `<div class="my-review-item"><strong>${escapeHTML(r.stallName)}</strong> - Nota ${Number(r.nota).toFixed(1)}<p>"${escapeHTML(r.comentario)}"</p></div>`
        )
        .join('')
    : '<p class="empty-state-msg">Você ainda não publicou avaliações.</p>';
}

document.querySelectorAll('.sub-tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.subtab;
    const parent = btn.closest('.settings-layout');
    parent.querySelectorAll('.sub-tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    parent.querySelectorAll('.sub-panel').forEach((p) => p.classList.toggle('active', p.id === target));
  });
});

document.querySelectorAll('.accordion-header').forEach((header) => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const willOpen = !item.classList.contains('open');
    item.classList.toggle('open', willOpen);
    header.querySelector('.acc-icon').textContent = willOpen ? '-' : '+';
  });
});

const profileFav = document.getElementById('profile-fav-categories');
if (profileFav) {
  profileFav.innerHTML = CATEGORIAS_COMIDA.map(
    (cat) => `<div class="profile-fav-circle" title="${escapeHTML(cat)}">${escapeHTML(cat)}</div>`
  ).join('');
}

function resetarDadosDemo() {
  [
    STORAGE_KEYS.STALLS,
    STORAGE_KEYS.POSTS,
    STORAGE_KEYS.FAVORITES,
    STORAGE_KEYS.RECENT_SEARCHES,
    STORAGE_KEYS.MY_REVIEWS
  ].forEach((k) => localStorage.removeItem(k));

  stalls = cloneData(DEFAULT_STALLS);
  communityPosts = cloneData(DEFAULT_POSTS);
  favoriteIds = ['joarez-hotdog'];
  recentSearches = cloneData(DEFAULT_RECENT_SEARCHES);
  myReviews = cloneData(DEFAULT_MY_REVIEWS);
  rebuildStallIndex();
  currentStallId = stalls[0]?.id ?? null;

  renderAllStallGrids();
  renderCommunityPosts();
  renderRecentSearches();
  renderMyReviews();
  showToast('Dados iniciais restaurados.');
}

// ================= COMUNIDADE =================
function renderCommunityPosts() {
  const container = document.getElementById('community-blocks-container');
  if (!container) return;
  container.innerHTML = communityPosts
    .map(
      (post) => `<div class="community-box" data-post-id="${escapeHTML(post.id)}"><div class="comm-header"><strong>${escapeHTML(post.autor)}</strong> ${post.contexto ? `${escapeHTML(post.contexto)} - ` : ''}${escapeHTML(post.tempo)}</div><p>"${escapeHTML(post.texto)}"</p><div class="community-post-actions"><button class="comm-action-btn" onclick="curtirPost('${escapeHTML(post.id)}', this)">Curtir (<span class="like-count">${Number(post.likes || 0)}</span>)</button><button class="comm-action-btn" onclick="handleProtectedAction(() => showToast('Dica salva na sua lista.'))">Salvar Dica</button></div></div>`
    )
    .join('');
}

function curtirPost(postId, btn) {
  const post = communityPosts.find((p) => p.id === postId);
  if (!post) return;
  post.likes += 1;
  saveState(STORAGE_KEYS.POSTS, communityPosts);
  const countSpan = btn.querySelector('.like-count');
  if (countSpan) countSpan.textContent = post.likes;
  btn.style.color = '#3B1866';
}

function publicarNaComunidade() {
  const input = document.getElementById('comm-post-input');
  const texto = input.value.trim();
  if (!texto) {
    showToast('Escreva algo antes de publicar.');
    return;
  }

  communityPosts.unshift({
    id: `post-${Date.now()}`,
    autor: currentUser.arroba,
    contexto: 'compartilhou na comunidade',
    texto,
    tempo: 'Agora mesmo',
    likes: 0
  });
  saveState(STORAGE_KEYS.POSTS, communityPosts);
  renderCommunityPosts();
  input.value = '';
  showToast('Post publicado na comunidade.');
}

// ================= PRIMEIRO ACESSO NO DISPOSITIVO =================
const firstVisitModal = document.getElementById('first-visit-modal');

function openFirstVisitModal(forceOpen = false) {
  if (!firstVisitModal) return;
  if (!forceOpen && deviceMeta.answeredFirstVisit !== null) return;
  firstVisitModal.classList.add('open');
  firstVisitModal.setAttribute('aria-hidden', 'false');
}

function closeFirstVisitModal() {
  if (!firstVisitModal) return;
  firstVisitModal.classList.remove('open');
  firstVisitModal.setAttribute('aria-hidden', 'true');
  deviceMeta.visitedBefore = true;
  if (deviceMeta.answeredFirstVisit === null) deviceMeta.answeredFirstVisit = true;
  saveState(STORAGE_KEYS.DEVICE_META, deviceMeta);
}

function answerFirstVisit(isFirstTime) {
  deviceMeta.visitedBefore = true;
  deviceMeta.answeredFirstVisit = Boolean(isFirstTime);
  saveState(STORAGE_KEYS.DEVICE_META, deviceMeta);
  showToast(isFirstTime ? 'Que bom ter você aqui pela primeira vez! Explore as abas.' : 'Bem-vindo de volta a este dispositivo.');
}

// ================= SOBREPOSIÇÃO CENTRAL DE CADASTRO / LOGIN =================
const authGateOverlay = document.getElementById('auth-gate-overlay');
const authGateMessage = document.getElementById('auth-gate-message');
const authModal = document.getElementById('auth-modal');
const btnAuthTrigger = document.getElementById('btn-auth-trigger');

function openAuthGateOverlay(customMsg = 'Para fazer essa ação você precisa se cadastrar.') {
  if (!authGateOverlay) return;
  if (authGateMessage) authGateMessage.textContent = customMsg;
  authGateOverlay.classList.add('open');
  authGateOverlay.setAttribute('aria-hidden', 'false');
}

function closeAuthGateOverlay(clearPending = true) {
  if (!authGateOverlay) return;
  authGateOverlay.classList.remove('open');
  authGateOverlay.setAttribute('aria-hidden', 'true');
  if (clearPending) pendingProtectedCallback = null;
}

function proceedFromGateToAuth() {
  closeAuthGateOverlay(false);
  openAuthModal('register');
}

function handleProtectedAction(actionFn) {
  if (currentUser) {
    actionFn();
    return;
  }
  pendingProtectedCallback = actionFn;
  openAuthGateOverlay('Para fazer essa ação você precisa se cadastrar.');
}

function syncAuthUI() {
  const profileNameEl = document.querySelector('.profile-name');
  if (currentUser) {
    if (btnAuthTrigger) {
      btnAuthTrigger.textContent = `${currentUser.arroba} (Sair)`;
      btnAuthTrigger.classList.add('logged-in');
    }
    if (profileNameEl) profileNameEl.textContent = currentUser.nome;
  } else {
    if (btnAuthTrigger) {
      btnAuthTrigger.textContent = 'Entrar / Cadastrar';
      btnAuthTrigger.classList.remove('logged-in');
    }
    if (profileNameEl) profileNameEl.textContent = 'Nome do perfil';
  }
}

function openAuthModal(defaultTab = 'login') {
  if (!authModal) return;
  switchAuthTab(defaultTab);
  authModal.classList.add('open');
  authModal.setAttribute('aria-hidden', 'false');
}

function closeAuthModal() {
  if (!authModal) return;
  authModal.classList.remove('open');
  authModal.setAttribute('aria-hidden', 'true');
  pendingProtectedCallback = null;
}

function switchAuthTab(tabName) {
  const isLogin = tabName === 'login';
  document.getElementById('tab-auth-login')?.classList.toggle('active', isLogin);
  document.getElementById('tab-auth-register')?.classList.toggle('active', !isLogin);
  document.getElementById('form-auth-login')?.classList.toggle('active', isLogin);
  document.getElementById('form-auth-register')?.classList.toggle('active', !isLogin);
  const titleEl = document.getElementById('auth-modal-title');
  if (titleEl) titleEl.textContent = isLogin ? 'Entrar na sua conta' : 'Criar nova conta';
}

btnAuthTrigger?.addEventListener('click', () => {
  if (currentUser) {
    currentUser = null;
    saveState(STORAGE_KEYS.SESSION, null);
    syncAuthUI();
    showToast('Você saiu da conta. Exploração liberada.');
  } else {
    openAuthModal('login');
  }
});

function completeAuthSession(userObj, welcomeMsg) {
  currentUser = { nome: userObj.nome, arroba: userObj.arroba, email: userObj.email };
  saveState(STORAGE_KEYS.SESSION, currentUser);
  syncAuthUI();
  const cb = pendingProtectedCallback;
  closeAuthModal();
  showToast(welcomeMsg);
  if (typeof cb === 'function') cb();
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const identifier = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const found = users.find((u) => u.email.toLowerCase() === identifier || u.arroba.toLowerCase() === identifier);
  if (!found || found.senha !== password) {
    showToast('Credenciais inválidas. Tente usuario@bokadinhas.com e senha 123 ou cadastre-se.');
    return;
  }

  document.getElementById('form-auth-login').reset();
  completeAuthSession(found, `Bem-vindo, ${found.nome}!`);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const nome = document.getElementById('reg-nome').value.trim();
  const rawArroba = document.getElementById('reg-arroba').value.trim();
  const arroba = rawArroba.startsWith('@') ? rawArroba : `@${rawArroba}`;
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const senha = document.getElementById('reg-password').value;

  if (users.some((u) => u.email.toLowerCase() === email || u.arroba.toLowerCase() === arroba.toLowerCase())) {
    showToast('Já existe uma conta com esse e-mail ou @usuário.');
    return;
  }

  const newUser = { nome, arroba, email, senha };
  users.push(newUser);
  saveState(STORAGE_KEYS.USERS, users);
  document.getElementById('form-auth-register').reset();
  completeAuthSession(newUser, `Conta criada para ${arroba}.`);
}

// ================= INICIALIZAÇÃO =================
renderAllStallGrids();
renderCommunityPosts();
renderRecentSearches();
renderMyReviews();
syncAuthUI();
openFirstVisitModal(false);