const icons = {
  home: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  atom: '<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  wave: '<path d="M2 12h2c2.5 0 2.5-7 5-7s2.5 14 5 14 2.5-7 5-7h3"/>',
  orbit: '<ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(-35 12 12)"/><circle cx="12" cy="12" r="2"/><circle cx="18.5" cy="6" r="1.4" fill="currentColor"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M21 13.1A9 9 0 0 1 10.9 3 9 9 0 1 0 21 13.1Z"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  prev: '<path d="m14 6-6 6 6 6"/>',
  next: '<path d="m10 6 6 6-6 6"/>',
  book: '<path d="M12 6v15M3 4h4a5 5 0 0 1 5 4 5 5 0 0 1 5-4h4v14h-4a5 5 0 0 0-5 3 5 5 0 0 0-5-3H3z"/>',
  accessibility: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="7" r="1" fill="currentColor"/><path d="m7 10 5 1 5-1m-5 1v3m0 0-3 4m3-4 3 4"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const page = document.body.dataset.page;
const current = physicists.find(person => person.id === page);
const sections = { index: 'Visão geral', login: 'Área de acesso', principios: 'Princípios' };
const title = current?.name ?? sections[page];
const portrait = person => `assets/${person.id}.webp`;
const link = (id, label, glyph) => `<a href="${id}.html"${page === id ? ' aria-current="page"' : ''}>${icon(glyph)}<span>${label}</span></a>`;

function chrome(content) {
  return `
    <button class="icon-button mobile-menu" type="button" aria-label="Abrir menu de navegação" aria-controls="sidebar" aria-expanded="false">${icon('menu')}</button>
    <aside class="sidebar" id="sidebar">
      <a class="brand" href="index.html">
        <img src="assets/requiem.svg" width="42" height="42" alt="">
        <span><strong>REQUIEM</strong><small>ARQUIVO DE FÍSICA</small></span>
      </a>
      <nav aria-label="Navegação principal">
        <p class="nav-label">EXPLORAR</p>
        ${link('index', 'Visão geral', 'home')}
        <p class="nav-label">CIENTISTAS</p>
        ${physicists.map(person => link(person.id, person.name, person.icon)).join('')}
        ${link('principios', 'Princípios', 'book')}
      </nav>
      <div class="sidebar-bottom">${link('login', 'Área de acesso', 'user')}</div>
    </aside>
    <div class="workspace">
      <header class="topbar">
        <div class="location">
          <span class="crumb-root">Arquivo <span aria-hidden="true">/</span></span><span>${title}</span>
        </div>
        <div class="toolbar">
          <button id="open-search" type="button" class="search-button" aria-haspopup="dialog" aria-label="Pesquisar no arquivo">${icon('search')}<span>Pesquisar</span><kbd>/</kbd></button>
          <button id="change-font" type="button" class="icon-button font-button" aria-label="Aumentar fonte em 50%" aria-pressed="false" title="Aumentar fonte em 50%">Aa</button>
          <button id="change-contrast" type="button" class="icon-button" aria-label="Alto contraste" aria-pressed="false" title="Alto contraste">${icon('accessibility')}</button>
          <button id="change-theme" type="button" class="icon-button" aria-label="Modo claro" aria-pressed="false" title="Alternar tema">${icon('sun')}</button>
          <a href="login.html" class="icon-button account-link" title="Área de acesso" aria-label="Área de acesso">${icon('user')}</a>
        </div>
      </header>
      <main id="conteudo" class="content" tabindex="-1">${content}</main>
      <footer class="footer"><span>REQUIEM <span aria-hidden="true">/</span> ARQUIVO DE FÍSICA</span><a href="index.html#contato">Contato</a></footer>
    </div>
    <dialog id="search-dialog" aria-labelledby="search-title">
      <div class="dialog-title"><h2 id="search-title">Pesquisar no arquivo</h2><button type="button" class="icon-button" id="close-search" aria-label="Fechar pesquisa">${icon('close')}</button></div>
      <label for="search-input" class="sr-only">Nome, conceito ou equação</label>
      <input id="search-input" type="search" placeholder="Nome, conceito ou equação" autocomplete="off">
      <div class="search-tabs" role="tablist" aria-label="Tipo de resultado">
        <button class="search-button" type="button" role="tab" id="search-people" aria-selected="true" aria-controls="search-panel">Físicos</button>
        <button class="search-button" type="button" role="tab" id="search-topics" aria-selected="false" aria-controls="search-panel" tabindex="-1">Conceitos e equações</button>
      </div>
      <div id="search-panel" role="tabpanel" aria-labelledby="search-people">
      <p id="search-status" class="sr-only" role="status"></p>
      <ul class="search-results" id="search-results"></ul>
      </div>
    </dialog>`;
}

function home() {
  return `
    <section class="hero" aria-roledescription="carrossel" aria-label="Destaques do arquivo">
      <div id="slide" aria-live="polite" aria-atomic="true"></div>
      <div class="carousel-controls">
        <div class="dots" aria-label="Selecionar destaque">
          ${['Introdução', ...physicists.map(person => person.name)].map((name, index) =>
            `<button type="button" class="dot" data-slide="${index}" aria-label="${name}" aria-pressed="${index === 0}"><span></span></button>`).join('')}
        </div>
        <div class="carousel-buttons">
          <button type="button" class="icon-button previous" aria-label="Destaque anterior">${icon('prev')}</button>
          <button type="button" class="icon-button next" aria-label="Próximo destaque">${icon('next')}</button>
        </div>
      </div>
    </section>
    <section class="collection" id="cientistas" aria-labelledby="collection-title">
      <div class="section-heading">
        <div><p class="eyebrow"><span></span> ACERVO</p><h2 id="collection-title" tabindex="-1">Explore os cientistas</h2></div>
        <span class="section-meta">${physicists.length} PERFIS</span>
      </div>
      <div class="scientists">${physicists.map(person => `
        <article class="scientist-card">
          <a href="${person.id}.html">
            <div class="card-art"><img src="${portrait(person)}" alt="" width="520" height="560"><span class="card-category">${person.tag}</span><span class="card-symbol" aria-hidden="true">${person.symbol}</span></div>
            <div class="card-copy"><p class="years">${person.years}</p><h3>${person.name}</h3><p>${person.pitch}</p><span class="card-link">Ver perfil</span></div>
          </a>
        </article>`).join('')}
      </div>
    </section>
    <section class="contact collection" id="contato" aria-labelledby="contact-title">
      <div class="info-card">
        <h2 id="contact-title">Contato</h2>
        <p id="contact-help">Envie uma dúvida, sugestão ou correção. O formulário prepara a mensagem no seu aplicativo de e-mail, onde você poderá preencher o destinatário.</p>
        <form id="contact-form" aria-describedby="contact-help">
          <div class="fields">
            <label>Nome <input name="name" autocomplete="name" maxlength="80" required></label>
            <label>E-mail <input name="email" type="email" autocomplete="email" maxlength="254" required></label>
            <label>Assunto <input name="subject" maxlength="100" required></label>
            <label>Mensagem <textarea name="message" rows="5" maxlength="1000" required></textarea></label>
          </div>
          <button class="primary-button" type="submit">Abrir no aplicativo de e-mail</button>
        </form>
      </div>
    </section>`;
}

function principles() {
  return `
    <section aria-labelledby="principles-title">
      <header class="principles-heading">
        <h1 id="principles-title">Princípios de física</h1>
        <p>Explore os conceitos do acervo e abra cada cartão para ler a explicação no perfil do cientista.</p>
      </header>
      <div class="principles-grid">
        ${physicists.flatMap(person => person.topics.map(([name, text, formula, meaning], i) => `
          <article class="info-card principle-card">
            <h2><a href="${person.id}.html#conceito-${i + 1}">${name}</a></h2>
            <p>${text}</p>
            <p class="formula">${formula}</p>
            <p class="principle-equation-note">${meaning}</p>
            <p class="principle-author">${person.name}</p>
          </article>`)).join('')}
      </div>
    </section>`;
}

function profile(person) {
  return `
    <article>
      <header class="profile-hero">
        <div class="profile-copy">
          <a class="back-link" href="index.html#cientistas">Todos os cientistas</a>
          <p class="eyebrow"><span></span> ${person.field}</p>
          <h1>${person.name}</h1>
          <p class="years">${person.years}</p>
          <p>${person.intro}</p>
        </div>
        <figure class="profile-art"><img src="${portrait(person)}" alt="Retrato de ${person.name}" width="520" height="560"><span aria-hidden="true">${person.symbol}</span></figure>
      </header>
      <section class="profile-section" aria-labelledby="topics-title">
        <h2 id="topics-title">Principais contribuições</h2>
        <div class="topic-grid">${person.topics.map(([name, text], i) => `<article id="conceito-${i + 1}" class="info-card"><h3>${name}</h3><p>${text}</p></article>`).join('')}</div>
      </section>
      <section class="profile-section" aria-labelledby="equations-title">
        <h2 id="equations-title">Equações em destaque</h2>
        <div class="topic-grid equations">${person.equations.map(([name, formula, text], i) => `<article id="equacao-${i + 1}" class="info-card formula-card"><h3>${name}</h3><p class="formula">${formula}</p><p>${text}</p></article>`).join('')}</div>
      </section>
      <section class="example info-card" aria-labelledby="example-title">
        <p class="eyebrow"><span></span> DA TEORIA À PRÁTICA</p>
        <h2 id="example-title">${person.example[0]}</h2><p>${person.example[1]}</p>
      </section>
      <div class="references">
        <a href="${person.reference[1]}">${person.reference[0]}</a>
        <a href="${person.credit[1]}">Imagem · ${person.credit[0]}</a>
      </div>
    </article>`;
}

function access() {
  return `
    <section class="access-panel" aria-labelledby="access-title">
      <div class="access-card">
        <span class="access-icon">${icon('lock')}</span>
        <div id="access-content"></div>
      </div>
      <div class="access-art" aria-hidden="true"></div>
    </section>`;
}

const sectionViews = { index: home, login: access, principios: principles };
document.querySelector('#app').innerHTML = chrome(current ? profile(current) : sectionViews[page]());

const root = document.documentElement;
const contrast = document.querySelector('#change-contrast');
const theme = document.querySelector('#change-theme');
const font = document.querySelector('#change-font');
function reflectPreferences() {
  contrast.setAttribute('aria-pressed', root.dataset.contrast);
  const light = root.dataset.theme === 'light';
  theme.innerHTML = icon(light ? 'moon' : 'sun');
  theme.setAttribute('aria-label', 'Modo claro');
  theme.setAttribute('aria-pressed', String(light));
  theme.title = light ? 'Ativar modo escuro' : 'Ativar modo claro';
  font.setAttribute('aria-pressed', root.dataset.large);
  font.title = root.dataset.large === 'true' ? 'Restaurar tamanho da fonte' : 'Aumentar fonte em 50%';
}
reflectPreferences();
contrast.addEventListener('click', () => {
  root.dataset.contrast = String(root.dataset.contrast !== 'true');
  preferences.write('contrast', root.dataset.contrast);
  reflectPreferences();
});
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  preferences.write('theme', root.dataset.theme);
  reflectPreferences();
});
font.addEventListener('click', () => {
  root.dataset.large = String(root.dataset.large !== 'true');
  preferences.write('large', root.dataset.large);
  reflectPreferences();
  syncMenuLayout();
});

const menu = document.querySelector('.mobile-menu');
const sidebar = document.querySelector('#sidebar');
const compactWidth = matchMedia('(max-width: 56rem)');
const largeTextWidth = matchMedia('(max-width: 82rem)');
let overlayMenu;
function syncMenuLayout() {
  const overlay = compactWidth.matches || (root.dataset.large === 'true' && largeTextWidth.matches);
  if (overlay === overlayMenu) return;
  overlayMenu = overlay;
  toggleMenu(!overlay);
}
compactWidth.addEventListener('change', syncMenuLayout);
largeTextWidth.addEventListener('change', syncMenuLayout);
syncMenuLayout();
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  sidebar.classList.toggle('is-open', open);
}
menu.addEventListener('click', () => {
  toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (overlayMenu && !sidebar.contains(event.target) && !menu.contains(event.target)) toggleMenu(false);
});
sidebar.addEventListener('focusout', event => {
  if (overlayMenu && !sidebar.contains(event.relatedTarget) && event.relatedTarget !== menu) toggleMenu(false);
});

const search = document.querySelector('#search-dialog');
const searchInput = document.querySelector('#search-input');
const searchResults = document.querySelector('#search-results');
const searchable = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const searchIndex = physicists.map(person => ({
  person,
  text: searchable([person.name, person.field, person.intro, person.topics.flat().join(' '),
    person.equations.flat().join(' '), person.example.join(' ')].join(' '))
}));
const tabs = [...search.querySelectorAll('[role="tab"]')];
const topicsIndex = physicists.flatMap(person => [
  ...person.topics.map(([name, text, formula, meaning], i) => ({
    person, name, target: `#conceito-${i + 1}`,
    text: searchable(`${person.name} ${name} ${text} ${formula.replace(/<[^>]+>/g, '')} ${meaning}`)
  })),
  ...person.equations.map(([name, formula, text], i) => ({
    person, name, target: `#equacao-${i + 1}`,
    text: searchable(`${person.name} ${name} ${formula.replace(/<[^>]+>/g, '')} ${text}`)
  }))
]);
let activeTab = 0;
function selectSearchTab(index) {
  activeTab = index;
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  search.querySelector('#search-panel').setAttribute('aria-labelledby', tabs[index].id);
  updateResults();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectSearchTab(i));
  tab.addEventListener('keydown', event => {
    const destinations = { ArrowLeft: 1 - i, ArrowRight: 1 - i, Home: 0, End: 1 };
    const target = destinations[event.key];
    if (typeof target !== 'number') return;
    event.preventDefault();
    selectSearchTab(target);
    tabs[target].focus();
  });
});
function updateResults() {
  const terms = searchable(searchInput.value).trim().split(/\s+/).filter(Boolean);
  const results = (activeTab === 0 ? searchIndex : topicsIndex).filter(entry => terms.every(term => entry.text.includes(term)));
  searchResults.innerHTML = results.map(({ person, name, target = '' }) =>
    `<li><a href="${person.id}.html${target}">${icon(person.icon)}<span><strong>${name ?? person.name}</strong><small>${name ? person.name : person.field}</small></span></a></li>`).join('');
  const status = results.length === 1 ? '1 resultado' : `${results.length} resultados`;
  document.querySelector('#search-status').textContent = status;
  if (results.length === 0) searchResults.innerHTML = '<li class="empty-result">Nenhum resultado encontrado.</li>';
}
function openSearch() {
  if (overlayMenu) toggleMenu(false);
  searchInput.value = '';
  updateResults();
  search.showModal();
  searchInput.focus();
}
document.querySelector('#open-search').addEventListener('click', openSearch);
document.querySelector('#close-search').addEventListener('click', () => search.close());
searchInput.addEventListener('input', updateResults);
searchResults.addEventListener('click', event => {
  if (event.target.closest('a')) search.close();
});
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') searchResults.querySelector('a')?.click();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
  const typing = event.target.closest('input, textarea, select, [contenteditable]');
  if (event.key === '/' && !typing && !search.open) {
    event.preventDefault();
    openSearch();
  }
});

const contactForm = document.querySelector('#contact-form');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const subject = encodeURIComponent(fields.get('subject').trim());
  const body = encodeURIComponent(`${fields.get('message').trim()}\r\n\r\n${fields.get('name').trim()}\r\n${fields.get('email').trim()}`);
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
});

if (page === 'index') {
  let index = 0;
  const slide = document.querySelector('#slide');
  const dots = [...document.querySelectorAll('.dot')];
  function showSlide(nextIndex) {
    index = (nextIndex + dots.length) % dots.length;
    const person = physicists[index - 1];
    slide.innerHTML = person ? `
      <div class="slide-inner portrait-slide">
        <div class="slide-visual"><img src="${portrait(person)}" alt="Retrato de ${person.name}"></div>
        <div class="hero-copy"><p class="eyebrow"><span></span> ${person.field}</p>
          <h2>${person.name}</h2><p class="hero-description">${person.pitch}</p>
          <a class="primary-button" href="${person.id}.html">${icon(person.icon)} Ver perfil</a>
        </div>
      </div>` : `
      <div class="slide-inner intro-slide">
        <div class="slide-visual"><img src="assets/hero.webp" alt=""></div>
        <div class="hero-copy"><p class="eyebrow"><span></span> ARQUIVO INTERATIVO</p>
          <h2>A física por trás<br> do <em>universo.</em></h2>
          <p class="hero-description">Os cientistas e as ideias que mudaram a forma como entendemos o mundo.</p>
          <a class="primary-button" href="#cientistas">${icon('book')} Explorar o acervo</a>
        </div>
      </div>`;
    dots.forEach((dot, number) => dot.setAttribute('aria-pressed', String(number === index)));
  }
  document.querySelector('.hero').insertAdjacentHTML('afterbegin', '<h1 class="sr-only">Arquivo de Física Requiem</h1>');
  document.querySelector('.previous').addEventListener('click', () => showSlide(index - 1));
  document.querySelector('.next').addEventListener('click', () => showSlide(index + 1));
  dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.slide))));
  showSlide(0);
}

if (page === 'login') {
  const area = document.querySelector('#access-content');
  let emailToFill = '';
  const emailField = '<label>E-mail<input name="email" type="email" autocomplete="username" required maxlength="254"></label>';
  const passwordField = (name, autocomplete) =>
    `<label>${name}<input name="password" type="password" autocomplete="${autocomplete}" required minlength="8" maxlength="128"></label>`;
  const forms = {
    login: { title: 'Entrar', lead: 'Acesse seu perfil neste navegador.', fields: emailField + passwordField('Senha', 'current-password'), action: 'Entrar' },
    register: { title: 'Criar perfil', lead: 'Seu perfil e suas credenciais ficam neste navegador. Use uma senha própria para este site.', fields: emailField + passwordField('Senha (mínimo de 8 caracteres)', 'new-password'), action: 'Criar perfil' },
    reset: { title: 'Recuperar senha', lead: 'Informe o código que você guardou ao criar seu perfil.', fields: emailField + '<label>Código de recuperação<input name="recovery" type="text" autocapitalize="off" spellcheck="false" required maxlength="39"></label>' + passwordField('Nova senha (mínimo de 8 caracteres)', 'new-password'), action: 'Redefinir senha' }
  };
  const key = email => 'account.' + email;
  function readAccount(email) {
    return JSON.parse(preferences.read(key(email)) || 'null');
  }
  function session(value) {
    try {
      if (value === '') sessionStorage.removeItem('axioma.session');
      else if (value !== undefined) sessionStorage.setItem('axioma.session', value);
      return sessionStorage.getItem('axioma.session');
    } catch { return null; }
  }
  const hex = bytes => Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  const random = size => hex(crypto.getRandomValues(new Uint8Array(size)));
  const encode = value => new TextEncoder().encode(value);
  async function derive(password, salt) {
    const material = await crypto.subtle.importKey('raw', encode(password), 'PBKDF2', false, ['deriveBits']);
    const result = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: encode(salt), iterations: 600000, hash: 'SHA-256' }, material, 256);
    return hex(new Uint8Array(result));
  }
  async function hashCode(code) {
    return hex(new Uint8Array(await crypto.subtle.digest('SHA-256', encode(code))));
  }
  function showForm(mode, focus = true) {
    const form = forms[mode];
    area.innerHTML = `<h1 id="access-title" tabindex="-1">${form.title}</h1><p>${form.lead}</p>
      <form><div class="fields">${form.fields}</div><p class="form-error" role="alert"></p>
      <button class="primary-button" type="submit">${form.action}</button></form>
      <div class="access-links">${mode === 'login'
        ? '<button type="button" data-form="reset">Esqueci minha senha</button><button type="button" data-form="register">Criar perfil</button>'
        : '<button type="button" data-form="login">Voltar para o login</button>'}</div>
      <a class="back-link" href="index.html">Explorar o acervo</a>`;
    area.querySelector('[name=email]').value = emailToFill;
    if (focus) area.querySelector('h1').focus();
    area.querySelectorAll('[data-form]').forEach(button => button.addEventListener('click', () => {
      emailToFill = area.querySelector('[name=email]').value;
      showForm(button.dataset.form);
    }));
    area.querySelector('form').addEventListener('submit', event => submit(event, mode));
  }
  function showProfile(email) {
    area.innerHTML = '<h1 id="access-title" tabindex="-1">Seu perfil</h1><p id="profile-email"></p><div class="access-links"><a class="primary-button" href="index.html">Explorar o acervo</a><button type="button" id="sign-out">Sair</button></div>';
    area.querySelector('#profile-email').textContent = email;
    area.querySelector('#sign-out').addEventListener('click', () => {
      session('');
      showForm('login');
    });
    area.querySelector('h1').focus();
  }
  function showRecovery(code, mode) {
    area.innerHTML = `<h1 id="access-title" tabindex="-1">${mode === 'register' ? 'Perfil criado' : 'Senha redefinida'}</h1>
      <p>Guarde este código em um local seguro. Você vai precisar dele para redefinir a senha.</p>
      <code class="recovery-code"></code><button type="button" class="primary-button" id="go-login">Ir para o login</button>`;
    area.querySelector('.recovery-code').textContent = code.match(/.{4}/g).join('-');
    area.querySelector('#go-login').addEventListener('click', () => showForm('login'));
    area.querySelector('h1').focus();
  }
  async function submit(event, mode) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const email = String(values.get('email')).trim().toLowerCase();
    const password = String(values.get('password'));
    const error = form.querySelector('.form-error');
    const controls = [...area.querySelectorAll('input, button')];
    error.textContent = '';
    controls.forEach(control => { control.disabled = true; });
    try {
      if (!crypto.subtle) throw new Error('Abra a página via HTTPS ou localhost para acessar seu perfil.');
      const existing = readAccount(email);
      if (mode === 'login') {
        if (!existing || await derive(password, existing.salt) !== existing.password) {
          throw new Error('E-mail ou senha incorretos.');
        }
        if (!session(email)) throw new Error('Permita o armazenamento do navegador para iniciar a sessão.');
        showProfile(email);
        return;
      }
      if (mode === 'register' && existing) throw new Error('Já existe um perfil com esse e-mail neste navegador.');
      if (mode === 'reset') {
        const code = String(values.get('recovery')).replace(/[\s-]/g, '').toLowerCase();
        if (!existing || await hashCode(code) !== existing.recovery) {
          throw new Error('E-mail ou código de recuperação incorretos.');
        }
      }
      const salt = random(16);
      const code = random(16);
      const account = JSON.stringify({ salt, password: await derive(password, salt), recovery: await hashCode(code) });
      if (readAccount(email)?.password !== existing?.password) {
        throw new Error('O perfil foi atualizado em outra aba. Tente novamente.');
      }
      preferences.write(key(email), account);
      if (preferences.read(key(email)) !== account) throw new Error('Permita o armazenamento do navegador para salvar seu perfil.');
      session('');
      emailToFill = email;
      showRecovery(code, mode);
    } catch (failure) {
      error.textContent = failure.message;
    } finally {
      controls.forEach(control => { control.disabled = false; });
    }
  }
  const signedIn = session();
  if (signedIn && readAccount(signedIn)) showProfile(signedIn);
  else showForm('login', false);
}

if (location.hash.length > 1) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
