const STORAGE_KEY = 'driveMasterProState';

const defaultState = {
  theme: 'dark',
  profile: {
    fullName: 'Behruz Bahromov',
    goal: 'O‘qish maqsadi: Imtihon uchun tayyorgarlik',
    avatarUrl: '',
    streak: 7,
    dailyGoal: 15,
    progress: 76,
  },
  stats: {
    totalTests: 28,
    correct: 214,
    wrong: 86,
    average: 71,
    weekly: [72, 68, 81, 74, 88, 91, 76],
    monthly: [44, 57, 62, 71, 81, 78, 88, 91],
    dailyGoalCurrent: 15,
    dailyGoalLimit: 20,
  },
  favorites: {
    signs: [],
    videos: []
  },
  history: [
    { id: 1, title: 'Umumiy qoidalar', score: 86, date: '2026-11-01' },
    { id: 2, title: 'Belgilar', score: 92, date: '2026-11-03' },
    { id: 3, title: 'Tezlik', score: 75, date: '2026-11-05' }
  ],
  errors: [
    { category: 'Svetofor', question: 'Qizil chiroq', userAnswer: 'Yurish', correctAnswer: 'To‘xtash', explanation: 'Qizil chiroq yurgan ko‘cha uchun to‘xtash kerak.', resolved: false },
    { category: 'Tezlik', question: 'Tezlik cheklovi', userAnswer: '50 km/s', correctAnswer: '60 km/s', explanation: 'Mamlakat qonuniga ko‘ra cheklov 60 km/s.', resolved: true }
  ],
  tests: [],
  videos: [],
  route: 'dashboard'
};

const rulesData = [
  {
    name: 'Umumiy qoidalar',
    tag: 'Asosiy',
    description: 'Haydovchi va piyodalar o‘rtasidagi asosiy kelishuv qoidalari.',
    summary: 'Umumiy qoidalar har bir haydovchining boshqaruvdagi asosiy javobgarligini belgilaydi.',
    tips: 'Har doim yo‘lning o‘ng tomoniga rioya qiling. Tezlikni boshqarishda ehtiyotkor bo‘ling.'
  },
  {
    name: 'Haydovchi majburiyatlari',
    tag: 'Majburiyat',
    description: 'Haydovchi uchun yo‘l harakati qonunlari bo‘yicha asosiy majburiyatlar.',
    summary: 'Shaxsan sizning vazifangiz - xavfsizlik, ehtiyotkorlik va to‘liq qonunga rioya qilish.',
    tips: 'Hamma vaqt ko‘rinadigan yo‘nalishda harakat qiling.'
  },
  {
    name: 'Piyodalar',
    tag: 'Xavfsizlik',
    description: 'Piyodalar va transport vositalari o‘rtasidagi o‘zaro munosabat.',
    summary: 'Piyodalar har doim ko‘chalar uchun xavfsizlikni ta’minlovchi kuchli komponentdir.',
    tips: 'Piyodalar uchun ajratilgan yo‘lak va yo‘l chizig‘ini kuzatib boring.'
  },
  {
    name: 'Svetofor',
    tag: 'Signal',
    description: 'Qizil, sariq, yashil chiroqlar bilan harakatni boshqarish qoidalari.',
    summary: 'Svetofor signallari transportning xavfsiz va tartibli harakatini bosqaradi.',
    tips: 'Yashil chiroq ochilganda faqat himoyalangan tarzda harakatlaning.'
  },
  {
    name: 'Tezlik cheklovlari',
    tag: 'Tezlik',
    description: 'Har xil yo‘l zonasidagi maksimal ruxsat etilgan tezlik.',
    summary: 'Yo‘l sharoitiga qarab tezlik cheklovlari o‘zgarmaydi, agar shartnomalar talab qilsa.',
    tips: 'Shahar ichida tezlikni pasaytiring, qoidalarga rioya qiling.'
  },
  {
    name: 'Quvib o‘tish',
    tag: 'Harakat',
    description: 'Quvib o‘tish qoidalari va xavfsiz harakat usullari.',
    summary: 'Quvib o‘tish faqat xavfsiz va aniq ko‘rinishda amalga oshirilishi kerak.',
    tips: 'Quvib o‘tishdan oldin ko‘zga yaqinlashish va raqamli signallarni tekshiring.'
  },
  {
    name: 'To‘xtash va to‘xtab turish',
    tag: 'To‘xtash',
    description: 'Yo‘l bo‘ylab to‘xtash va vaqtincha to‘xtab turish qoidalari.',
    summary: 'To‘xtab turish faqat ko‘rsatilgan joylarda yoki qonunga muvofiq bo‘lishi kerak.',
    tips: 'Avtoturargoh va talab qilingan joylarda faqat qoidalarga muvofiq to‘xtang.'
  },
  {
    name: 'Chorrahadan o‘tish',
    tag: 'Krossing',
    description: 'Chorrahadan o‘tishda qo‘llaniladigan qoidalar.',
    summary: 'Chorrahadan o‘tishda ehtiyot bo‘lish va ko‘rinadigan yo‘nalishga rioya qilish kerak.',
    tips: 'Birinchi bo‘lib ko‘rish, keyin harakat qilish.'
  },
  {
    name: 'Yo‘l xavfsizligi',
    tag: 'Xavfsizlik',
    description: 'Yo‘l xavfsizligini ta’minlashda barcha omillarni hisobga olish.',
    summary: 'Yo‘l xavfsizligi uchun shartli xavfsizlik ko‘zdan kechiriladi.',
    tips: 'Tezlanish va sekinlashishda boshqaruvni doim nazorat qiling.'
  }
];

const signData = [
  { id: 1, name: 'Qizil chiroq', category: 'warning', type: 'Ogohlantiruvchi', meaning: 'To‘xtash kerak', usage: 'Xavfli nuqtada ishlatiladi', icon: '🚦' },
  { id: 2, name: 'Uchburchak ko‘rsatkichi', category: 'warning', type: 'Ogohlantiruvchi', meaning: 'Xavfli shart', usage: 'Nishanlangan hududda', icon: '⚠️' },
  { id: 3, name: 'Agar majburiy', category: 'priority', type: 'Imtiyoz', meaning: 'O‘ngga burilish', usage: 'Yoriqlarni bosib o‘tishda', icon: '⬇️' },
  { id: 4, name: 'Taqiq', category: 'prohibitive', type: 'Taqiqlovchi', meaning: 'Harakat taqiqlanadi', usage: 'Kirish mumkin emas', icon: '⛔' },
  { id: 5, name: 'Majburiy yo‘l', category: 'mandatory', type: 'Buyuruvchi', meaning: 'Yurish yo‘li majburiy', usage: 'Harakat yo‘lini belgilash', icon: '➡️' },
  { id: 6, name: 'Boshlash', category: 'info', type: 'Axborot', meaning: 'Yo‘l boshlandi', usage: 'Avtomobil yo‘llarida', icon: '🛣️' },
  { id: 7, name: 'Avtoturargoh', category: 'service', type: 'Servis', meaning: 'To‘xtash joyi', usage: 'Xizmat ko‘rsatish', icon: '🅿️' },
  { id: 8, name: 'Ziyorat ko‘rsatkichi', category: 'info', type: 'Qo‘shimcha', meaning: 'Ko‘rsatma', usage: 'Harakat bo‘yicha', icon: '📍' }
];

const questionBank = [
  { id: 1, category: 'general', text: 'Qizil chiroq yonganida haydovchi nima qiladi?', options: ['Tezlanadi', 'To‘xtaydi', 'Rasmiy to‘xtash', 'Qanotdan o‘tadi'], correctIndex: 1, explanation: 'Qizil chiroq yonganida haydovchi to‘xtashi kerak.', image: '' },
  { id: 2, category: 'general', text: 'Yo‘l belgilarining asosiy maqsadi nima?', options: ['Foydalanuvchini chalg‘itish', 'Xavfsizlikni ta’minlash', 'To‘xtashga undash', 'Bezak',], correctIndex: 1, explanation: 'Yo‘l belgilarining asosiy roli xavfsizlikni ta’minlashdir.', image: '' },
  { id: 3, category: 'responsibility', text: 'Haydovchi mashinani boshqarishda nima qilish kerak?', options: ['Har doim diqqatini yo‘qotmaslik', 'Harakatni qoidalarsiz boshlash', 'Yurishni qarama-qarshi yo‘lga o‘tkazish', 'Boshqasini qoldirish'], correctIndex: 0, explanation: 'Har doim diqqat va ehtiyotkorlik bilan harakat qilish kerak.', image: '' },
  { id: 4, category: 'speed', text: 'Qo‘shilgan tezlik chegarasi ko‘rsatkichida qaysi ma’no to‘g‘ri?', options: ['Maxsimal tezlik imkoniyati', 'Foydali tezlik', 'To‘xtash sodir bo‘ladi', 'Qaramaydigan',], correctIndex: 0, explanation: 'Ushbu belgilar ruxsat etilgan maksimal tezlikni bildiradi.', image: '' },
  { id: 5, category: 'signs', text: 'Taqiqlovchi belgi nimani bildiradi?', options: ['Harakatni taqiqlaydi', 'Ta’minot', 'Ko‘rsatma', 'Barcha harakatlar',], correctIndex: 0, explanation: 'Taqiqlovchi belgilar ma’lum harakatni taqiqlovchi ma’nolar beradi.', image: '' },
  { id: 6, category: 'general', text: 'Dixlatiya yo‘l bo‘ylab qaysi holatda yurish mumkin?', options: ['Faol bo‘lmagan qismida', 'Yurishga yo‘l bo‘lmagan', 'Ajratilgan yo‘l bo‘ylab', 'Aynan mo‘ljal qilingan'], correctIndex: 2, explanation: 'Piyoda uchun ajratilgan yo‘l bo‘ylab yurish xavfsizdir.', image: '' },
  { id: 7, category: 'responsibility', text: 'Sichqoncha bo‘lmasa, haydovchi avval nimani tekshirish kerak?', options: ['Piyodalar', 'Mashinani', 'Ko‘zga chalg‘ituvchi', 'Beqaror'], correctIndex: 1, explanation: 'Mashinaning holati va muvozanat muhimdir.', image: '' },
  { id: 8, category: 'general', text: 'Yo‘l harakatida chiroqlar nima uchun kerak?', options: ['Ko‘rinishni yaxshilash', 'Xavfsizlik', 'Ko‘chatlarni himoya qilish', 'Keraksiz'], correctIndex: 1, explanation: 'Chiroqlar yo‘l harakatini boshqarishda xavfsizlikni ta’minlaydi.', image: '' },
  { id: 9, category: 'speed', text: 'Shahar ichida tezlik cheklovi qanday bo‘lishi mumkin?', options: ['Pastroq', 'Joiz', 'Kutilmagan', 'Barcha navlar'], correctIndex: 0, explanation: 'Shahar ichida tezlik cheklovi odatda pastroq bo‘ladi.', image: '' },
  { id: 10, category: 'signs', text: 'Bizga ko‘rsatilgan yo‘l belgilarini qachon qo‘llash kerak?', options: ['Faqat sinovda', 'Har doim', 'Faol bo‘lmagan holatda', 'Keraksiz'], correctIndex: 1, explanation: 'Belgilar doimo harakat jarayonida ko‘rinishi kerak.', image: '' }
];

const videoData = [
  { id: 1, title: 'Yo‘l xavfsizligi asoslari', category: 'rules', description: 'Haydovchilik qoidalari va yo‘l xavfsizligi.', url: 'https://www.w3schools.com/html/mov_bbb.mp4', favorite: false, watched: false },
  { id: 2, title: 'Svetofor va belgilar', category: 'signs', description: 'Svetofor va yo‘l belgilarini tushunish.', url: 'https://www.w3schools.com/html/movie.mp4', favorite: true, watched: false },
  { id: 3, title: 'Imtihonga tayyorgarlik', category: 'exam', description: 'Namuna imtihon va savollar yondashuvi.', url: 'https://www.w3schools.com/html/mov_bbb.mp4', favorite: false, watched: true }
];

const state = loadState();
let currentQuiz = null;
let currentExam = null;
let weeklyChart = null;
let monthlyChart = null;

const drivingState = {
  running: false,
  score: 0,
  speed: 0,
  roadOffset: 0,
  spawnTimer: 0,
  lastTime: 0,
  carX: 180,
  carY: 440,
  obstacles: [],
  keys: { left: false, right: false, up: false, down: false },
  trafficLight: 'green',
  lightTimer: 0,
  turnRule: 'to‘g‘ri',
  turnPhase: 0,
  nearIntersection: false,
  lastTurnMessage: '',
  bestScore: 0
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return structuredClone(defaultState);
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      profile: { ...defaultState.profile, ...(parsed.profile || {}) },
      stats: { ...defaultState.stats, ...(parsed.stats || {}) },
      favorites: { ...defaultState.favorites, ...(parsed.favorites || {}) },
      history: Array.isArray(parsed.history) ? parsed.history : defaultState.history,
      errors: Array.isArray(parsed.errors) ? parsed.errors : defaultState.errors,
      tests: Array.isArray(parsed.tests) ? parsed.tests : [],
      videos: Array.isArray(parsed.videos) ? parsed.videos : videoData,
      route: parsed.route || 'dashboard'
    };
  } catch (error) {
    console.warn('State load failed:', error);
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function initApp() {
  if (!state.tests.length) {
    state.tests = questionBank;
  }
  if (!state.videos.length) {
    state.videos = videoData;
  }

  attachEventListeners();
  renderAll();
  lucide.createIcons();
}

function attachEventListeners() {
  document.querySelectorAll('.nav-item, .mobile-nav-item').forEach((button) => {
    button.addEventListener('click', () => {
      const route = button.dataset.route;
      if (route) {
        navigateTo(route);
      }
    });
  });

  document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
  document.getElementById('globalSearch').addEventListener('input', handleGlobalSearch);
  document.getElementById('startQuizBtn').addEventListener('click', () => startQuiz('learning'));
  document.getElementById('startDrivingBtn').addEventListener('click', startDrivingSimulation);
  document.getElementById('startExamBtn').addEventListener('click', () => startQuiz('exam'));
  document.getElementById('incrementGoalBtn').addEventListener('click', increaseDailyGoal);
  document.getElementById('exportJsonBtn').addEventListener('click', exportJson);
  document.getElementById('clearStorageBtn').addEventListener('click', clearStorage);
  document.getElementById('mobileMenuBtn').addEventListener('click', toggleSidebar);

  document.getElementById('signCategoryFilter').addEventListener('change', renderSigns);
  document.getElementById('signSearch').addEventListener('input', renderSigns);
  document.getElementById('videoCategoryFilter').addEventListener('change', renderVideos);
  document.getElementById('videoSearch').addEventListener('input', renderVideos);
  document.getElementById('testCategorySelect').addEventListener('change', () => {});

  document.getElementById('profileForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const fullName = document.getElementById('profileFullName').value.trim();
    const goal = document.getElementById('profileStudyGoal').value.trim();
    const avatarUrl = document.getElementById('profileAvatarUrl').value.trim();

    if (fullName) state.profile.fullName = fullName;
    if (goal) state.profile.goal = goal;
    if (avatarUrl) state.profile.avatarUrl = avatarUrl;

    saveState();
    renderProfile();
    renderDashboard();
    renderHeader();
    toast('Profil ma’lumotlari saqlandi');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
    if (event.key === 'ArrowRight' && currentQuiz) {
      nextQuestion();
    }
    if (event.key === 'ArrowLeft' && currentQuiz) {
      previousQuestion();
    }
    if (state.route === 'simulator') {
      handleDrivingKey(event, true);
    }
  });

  document.addEventListener('keyup', (event) => {
    if (state.route === 'simulator') {
      handleDrivingKey(event, false);
    }
  });
}

function navigateTo(route) {
  state.route = route;
  saveState();
  renderAll();
  toggleSidebar(false);
}

function toggleSidebar(force) {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    const isOpen = typeof force === 'boolean' ? force : !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', isOpen);
  }
}

function toggleTheme() {
  const nextTheme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
  document.body.dataset.theme = nextTheme;
  state.theme = nextTheme;
  saveState();
  renderHeader();
  renderCharts();
  toast(nextTheme === 'dark' ? 'Qora tema ishlatildi' : 'Yorug‘ tema ishlatildi');
}

function renderAll() {
  renderHeader();
  renderSidebarState();
  renderDashboard();
  renderRules();
  renderSigns();
  renderQuiz();
  renderExam();
  renderSimulator();
  renderVideos();
  renderErrors();
  renderResults();
  renderProfile();
  renderCharts();
  lucide.createIcons();
}

function renderHeader() {
  document.body.dataset.theme = state.theme;
  document.getElementById('headerUserName').textContent = state.profile.fullName.split(' ')[0] || 'Behruz';
  document.getElementById('dashboardGreeting').textContent = `Salom, ${state.profile.fullName.split(' ')[0]}!`;
  document.getElementById('sidebarGoal').textContent = `${state.stats.dailyGoalCurrent}/${state.stats.dailyGoalLimit}`;
  document.getElementById('sidebarStreak').textContent = `${state.profile.streak} kun`;
  document.getElementById('dailyGoalText').textContent = `${state.stats.dailyGoalCurrent}/${state.stats.dailyGoalLimit}`;
  const themeIcon = document.querySelector('#themeToggleBtn i');
  if (themeIcon) {
    themeIcon.setAttribute('data-lucide', state.theme === 'dark' ? 'sun' : 'moon');
  }
  if (state.profile.avatarUrl) {
    const avatar = document.querySelector('.avatar');
    const profileAvatar = document.querySelector('.profile-avatar');
    if (avatar) avatar.style.background = `url('${state.profile.avatarUrl}') center/cover no-repeat`;
    if (profileAvatar) profileAvatar.style.background = `url('${state.profile.avatarUrl}') center/cover no-repeat`;
  }
}

function renderSidebarState() {
  document.querySelectorAll('.nav-item, .mobile-nav-item').forEach((item) => {
    const isActive = item.dataset.route === state.route;
    item.classList.toggle('active', isActive);
  });
  document.querySelectorAll('.route-section').forEach((section) => {
    section.classList.toggle('active', section.id === state.route);
  });
}

function renderDashboard() {
  const metrics = [
    { label: 'Jami testlar', value: state.stats.totalTests, icon: 'clipboard-list' },
    { label: 'To‘g‘ri javoblar', value: state.stats.correct, icon: 'check-circle' },
    { label: 'Noto‘g‘ri javoblar', value: state.stats.wrong, icon: 'x-circle' },
    { label: 'O‘rtacha natija', value: `${state.stats.average}%`, icon: 'percent' }
  ];

  document.getElementById('dashboardMetrics').innerHTML = metrics.map((item) => `
    <div class="metric-card">
      <div class="meta">
        <h3>${item.label}</h3>
        <strong>${item.value}</strong>
      </div>
      <div class="icon-box"><i data-lucide="${item.icon}"></i></div>
    </div>
  `).join('');

  document.getElementById('recentTestsList').innerHTML = state.history.slice(0, 3).map((item) => `
    <div class="list-item">
      <div>
        <h4>${item.title}</h4>
        <p>${item.date}</p>
      </div>
      <strong>${item.score}%</strong>
    </div>
  `).join('');

  const goalRing = document.querySelector('.ring-progress');
  if (goalRing) {
    const progress = state.stats.dailyGoalCurrent / state.stats.dailyGoalLimit;
    const dash = 289 * (1 - progress);
    goalRing.style.strokeDashoffset = dash;
    document.querySelector('.goal-ring-text').textContent = `${Math.round(progress * 100)}%`;
  }

  lucide.createIcons();
}

function renderRules() {
  document.getElementById('rulesContainer').innerHTML = rulesData.map((rule) => `
    <article class="rule-card">
      <span class="card-tag">${rule.tag}</span>
      <h3>${rule.name}</h3>
      <p>${rule.description}</p>
      <p><strong>Qisqa izoh:</strong> ${rule.summary}</p>
      <p><strong>Eslatma:</strong> ${rule.tips}</p>
      <button type="button" class="primary-btn small" data-rule="${rule.name}">Testni ko‘rish</button>
    </article>
  `).join('');

  document.querySelectorAll('[data-rule]').forEach((button) => {
    button.addEventListener('click', () => {
      const ruleName = button.dataset.rule;
      const questions = state.tests.filter((q) => q.category === 'general' || q.category === 'responsibility' || q.category === 'speed' || q.category === 'signs');
      const filtered = questions.slice(0, 3);
      if (filtered.length) {
        toast(`${ruleName} mavzusi uchun demo test tayyorlandi`);
        state.route = 'tests';
        renderAll();
      }
    });
  });
}

function renderSigns() {
  const filter = document.getElementById('signCategoryFilter').value;
  const query = document.getElementById('signSearch').value.toLowerCase();

  const filtered = signData.filter((item) => {
    const categoryMatch = filter === 'all' || item.category === filter;
    const searchMatch = item.name.toLowerCase().includes(query) || item.meaning.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });

  document.getElementById('signsContainer').innerHTML = filtered.map((item) => `
    <article class="sign-card">
      <div class="icon-box">${item.icon}</div>
      <span class="card-tag">${item.type}</span>
      <h3>${item.name}</h3>
      <p><strong>Ma’no:</strong> ${item.meaning}</p>
      <p><strong>Qo‘llanilishi:</strong> ${item.usage}</p>
      <div class="card-actions">
        <button type="button" data-sign-favorite="${item.id}">${state.favorites.signs.includes(item.id) ? 'Sevimli' : 'Sevimlilarga qo‘shish'}</button>
        <button type="button">Batafsil</button>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('[data-sign-favorite]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.signFavorite);
      if (state.favorites.signs.includes(id)) {
        state.favorites.signs = state.favorites.signs.filter((item) => item !== id);
      } else {
        state.favorites.signs.push(id);
      }
      saveState();
      renderSigns();
      toast('Sevimlilar yangilandi');
    });
  });
}

function renderQuiz() {
  const container = document.getElementById('quizContainer');
  const category = document.getElementById('testCategorySelect').value;
  const filtered = category === 'all' ? state.tests : state.tests.filter((item) => item.category === category);

  if (!filtered.length || !currentQuiz || currentQuiz.mode !== 'learning') {
    container.innerHTML = `
      <div class="quiz-card">
        <div class="meta-row"><span class="badge info">Demo test</span><strong>${filtered.length || 0} savol</strong></div>
        <p>Testni boshlash uchun tugmani bosing.</p>
      </div>
    `;
    return;
  }

  const q = currentQuiz.questions[currentQuiz.index];
  const selected = currentQuiz.answers[currentQuiz.index];

  container.innerHTML = `
    <div class="quiz-card">
      <div class="meta-row">
        <span class="badge info">${currentQuiz.category}</span>
        <strong>Savol ${currentQuiz.index + 1}/${currentQuiz.questions.length}</strong>
      </div>
      <p class="quiz-question">${q.text}</p>
      <div class="quiz-options">
        ${q.options.map((option, idx) => {
          const classes = ['quiz-option'];
          if (selected === idx) classes.push('selected');
          if (currentQuiz.showResult && idx === q.correctIndex) classes.push('correct');
          if (currentQuiz.showResult && selected === idx && idx !== q.correctIndex) classes.push('wrong');
          return `<button class="${classes.join(' ')}" data-answer-index="${idx}" type="button">${option}</button>`;
        }).join('')}
      </div>
      ${currentQuiz.showResult ? `<div class="panel" style="margin-top:16px;"><p><strong>Izoh:</strong> ${q.explanation}</p></div>` : ''}
      <div class="quiz-actions">
        <button class="secondary-btn" type="button" id="prevQuestionBtn">Oldingi</button>
        <button class="primary-btn" type="button" id="nextQuestionBtn">${currentQuiz.index === currentQuiz.questions.length - 1 ? 'Yakunlash' : 'Keyingi'}</button>
      </div>
    </div>
  `;

  document.querySelectorAll('[data-answer-index]').forEach((button) => {
    button.addEventListener('click', () => {
      const idx = Number(button.dataset.answerIndex);
      currentQuiz.answers[currentQuiz.index] = idx;
      currentQuiz.showResult = true;
      renderQuiz();
      saveState();
    });
  });

  document.getElementById('prevQuestionBtn').addEventListener('click', previousQuestion);
  document.getElementById('nextQuestionBtn').addEventListener('click', () => {
    if (currentQuiz.showResult || currentQuiz.answers[currentQuiz.index] !== undefined) {
      nextQuestion();
    } else {
      toast('Iltimos, javobni tanlang');
    }
  });
}

function startQuiz(mode) {
  const category = document.getElementById('testCategorySelect').value;
  const filtered = category === 'all' ? state.tests : state.tests.filter((item) => item.category === category);
  const questions = filtered.slice(0, 10);

  currentQuiz = {
    mode,
    category,
    questions,
    index: 0,
    answers: {},
    showResult: false,
    type: mode === 'exam' ? 'exam' : 'learning'
  };

  if (mode === 'exam') {
    const count = Number(document.getElementById('examQuestionCount').value);
    const examQuestions = state.tests.slice(0, count).map((item) => ({ ...item }));
    currentExam = {
      questions: examQuestions,
      index: 0,
      answers: {},
      timeLeft: Number(document.getElementById('examDuration').value),
      timerId: null,
      mode: 'exam'
    };
    startExamTimer();
    state.route = 'exam';
  } else {
    currentExam = null;
  }

  renderAll();
  toast(mode === 'exam' ? 'Imtihon boshlandi' : 'Test boshlandi');
}

function nextQuestion() {
  if (!currentQuiz) return;
  if (currentQuiz.index < currentQuiz.questions.length - 1) {
    currentQuiz.index += 1;
    currentQuiz.showResult = false;
    renderQuiz();
    return;
  }

  finishQuiz();
}

function previousQuestion() {
  if (!currentQuiz) return;
  if (currentQuiz.index > 0) {
    currentQuiz.index -= 1;
    currentQuiz.showResult = false;
    renderQuiz();
  }
}

function finishQuiz() {
  if (!currentQuiz) return;
  const total = currentQuiz.questions.length;
  let correct = 0;
  let wrong = 0;

  currentQuiz.questions.forEach((question, index) => {
    const answer = currentQuiz.answers[index];
    if (answer === question.correctIndex) {
      correct += 1;
    } else if (answer !== undefined) {
      wrong += 1;
      state.errors.unshift({
        category: question.category,
        question: question.text,
        userAnswer: question.options[answer],
        correctAnswer: question.options[question.correctIndex],
        explanation: question.explanation,
        resolved: false
      });
    }
  });

  const score = Math.round((correct / total) * 100);
  state.stats.correct += correct;
  state.stats.wrong += wrong;
  state.stats.average = Math.round((state.stats.correct / Math.max(1, state.stats.totalTests + total)) * 100);
  state.history.unshift({ id: Date.now(), title: 'Yangi test', score, date: new Date().toLocaleDateString('uz-UZ') });
  state.profile.streak = Math.min(30, state.profile.streak + 1);
  saveState();

  toast(`Test tugadi. Natija: ${score}%`);
  currentQuiz = null;
  renderAll();
  showResultModal(score, correct, wrong, total);
}

function renderExam() {
  const container = document.getElementById('examContainer');
  if (!currentExam) {
    container.innerHTML = '<div class="quiz-card"><p>Imtihon boshlanmagan. O‘zingizga mos savollar sonini tanlang.</p></div>';
    return;
  }

  const q = currentExam.questions[currentExam.index];
  if (!q) return;

  container.innerHTML = `
    <div class="quiz-card">
      <div class="meta-row">
        <span class="badge success">Imtihon</span>
        <strong>${Math.ceil(currentExam.timeLeft / 60)}: ${String(currentExam.timeLeft % 60).padStart(2, '0')}</strong>
      </div>
      <p class="quiz-question">${q.text}</p>
      <div class="quiz-options">
        ${q.options.map((option, idx) => {
          const selected = currentExam.answers[currentExam.index] === idx;
          return `<button class="quiz-option ${selected ? 'selected' : ''}" type="button" data-exam-answer="${idx}">${option}</button>`;
        }).join('')}
      </div>
      <div class="exam-actions">
        <button class="secondary-btn" type="button" id="examPrevBtn">Oldingi</button>
        <button class="primary-btn" type="button" id="examNextBtn">${currentExam.index === currentExam.questions.length - 1 ? 'Yakunlash' : 'Keyingi'}</button>
      </div>
    </div>
  `;

  document.querySelectorAll('[data-exam-answer]').forEach((button) => {
    button.addEventListener('click', () => {
      const idx = Number(button.dataset.examAnswer);
      currentExam.answers[currentExam.index] = idx;
      renderExam();
    });
  });

  document.getElementById('examPrevBtn').addEventListener('click', () => {
    if (currentExam.index > 0) {
      currentExam.index -= 1;
      renderExam();
    }
  });

  document.getElementById('examNextBtn').addEventListener('click', () => {
    if (currentExam.index < currentExam.questions.length - 1) {
      currentExam.index += 1;
      renderExam();
    } else {
      finishExam();
    }
  });
}

function startExamTimer() {
  if (!currentExam) return;
  clearInterval(currentExam.timerId);
  currentExam.timerId = setInterval(() => {
    if (!currentExam) return;
    currentExam.timeLeft -= 1;
    if (currentExam.timeLeft <= 0) {
      clearInterval(currentExam.timerId);
      finishExam(true);
      return;
    }
    renderExam();
  }, 1000);
}

function finishExam(auto = false) {
  if (!currentExam) return;
  clearInterval(currentExam.timerId);

  let correct = 0;
  currentExam.questions.forEach((question, index) => {
    if (currentExam.answers[index] === question.correctIndex) correct += 1;
  });

  const total = currentExam.questions.length;
  const score = Math.round((correct / total) * 100);
  showResultModal(score, correct, total - correct, total, auto ? 'Vaqt tugadi' : 'Imtihon yakunlandi');
  currentExam = null;
  state.route = 'results';
  state.history.unshift({ id: Date.now(), title: 'Imtihon', score, date: new Date().toLocaleDateString('uz-UZ') });
  state.stats.totalTests += 1;
  saveState();
  renderAll();
}

function renderVideos() {
  const category = document.getElementById('videoCategoryFilter').value;
  const query = document.getElementById('videoSearch').value.toLowerCase();

  const filtered = state.videos.filter((video) => {
    const categoryMatch = category === 'all' || video.category === category;
    const searchMatch = video.title.toLowerCase().includes(query) || video.description.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });

  document.getElementById('videosContainer').innerHTML = filtered.map((video) => `
    <article class="video-card">
      <iframe src="${video.url}" title="${video.title}" allowfullscreen></iframe>
      <span class="tag">${video.category}</span>
      <h3>${video.title}</h3>
      <p>${video.description}</p>
      <div class="card-actions">
        <button type="button" data-video-favorite="${video.id}">${state.favorites.videos.includes(video.id) ? 'Sevimli' : 'Sevimlilar'}</button>
        <button type="button" data-video-watch="${video.id}">${video.watched ? 'Ko‘rilgan' : 'Ko‘rish'}</button>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('[data-video-favorite]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.videoFavorite);
      if (state.favorites.videos.includes(id)) {
        state.favorites.videos = state.favorites.videos.filter((item) => item !== id);
      } else {
        state.favorites.videos.push(id);
      }
      saveState();
      renderVideos();
      toast('Video sevimlilari yangilandi');
    });
  });

  document.querySelectorAll('[data-video-watch]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.videoWatch);
      const video = state.videos.find((item) => item.id === id);
      if (video) {
        video.watched = true;
        saveState();
        renderVideos();
        toast('Video ko‘rildi');
      }
    });
  });
}

function renderErrors() {
  const container = document.getElementById('errorsContainer');
  container.innerHTML = state.errors.map((error) => `
    <div class="list-item">
      <div>
        <h4>${error.category}</h4>
        <p>${error.question}</p>
        <small>To‘g‘ri javob: ${error.correctAnswer} | Siz: ${error.userAnswer}</small>
      </div>
      <div>
        <span class="badge ${error.resolved ? 'success' : 'info'}">${error.resolved ? 'Yechildi' : 'Qayta ishlash'}</span>
      </div>
    </div>
  `).join('');
}

function renderResults() {
  const metrics = [
    { label: 'Umumiy statistika', value: `${state.stats.average}%`, icon: 'activity' },
    { label: 'To‘g‘ri javoblar', value: state.stats.correct, icon: 'check-circle' },
    { label: 'Noto‘g‘ri javoblar', value: state.stats.wrong, icon: 'x-circle' },
    { label: 'Eng yaxshi natija', value: `${Math.max(...state.history.map((h) => h.score), 0)}%`, icon: 'trophy' }
  ];

  document.getElementById('resultsMetrics').innerHTML = metrics.map((item) => `
    <div class="metric-card">
      <div class="meta">
        <h3>${item.label}</h3>
        <strong>${item.value}</strong>
      </div>
      <div class="icon-box"><i data-lucide="${item.icon}"></i></div>
    </div>
  `).join('');

  document.getElementById('historyList').innerHTML = state.history.slice(0, 6).map((item) => `
    <div class="list-item">
      <div>
        <h4>${item.title}</h4>
        <p>${item.date}</p>
      </div>
      <strong>${item.score}%</strong>
    </div>
  `).join('');

  const topicMap = {};
  state.errors.forEach((error) => {
    topicMap[error.category] = (topicMap[error.category] || 0) + 1;
  });

  document.getElementById('mistakeTopics').innerHTML = Object.entries(topicMap).slice(0, 5).map(([name, count]) => `
    <div class="list-item">
      <span>${name}</span>
      <strong>${count}</strong>
    </div>
  `).join('');

  lucide.createIcons();
}

function renderSimulator() {
  const canvas = document.getElementById('drivingCanvas');
  if (!canvas) return;

  const value = document.getElementById('driveScore');
  const speed = document.getElementById('driveSpeed');
  const status = document.getElementById('driveStatus');
  const light = document.getElementById('driveLight');
  const turnRule = document.getElementById('driveTurnRule');

  if (value) value.textContent = Math.floor(drivingState.score);
  if (speed) speed.textContent = `${Math.round(drivingState.speed)} km/h`;
  if (status) status.textContent = drivingState.running ? 'Haydayapti' : 'Tayyor';
  if (light) light.textContent = drivingState.trafficLight === 'red' ? 'Qizil' : drivingState.trafficLight === 'yellow' ? 'Sariq' : 'Yashil';
  if (turnRule) turnRule.textContent = drivingState.turnRule;

  drawDrivingScene();
}

function handleDrivingKey(event, pressed) {
  const key = event.key.toLowerCase();
  if (['arrowleft', 'a'].includes(key)) drivingState.keys.left = pressed;
  if (['arrowright', 'd'].includes(key)) drivingState.keys.right = pressed;
  if (['arrowup', 'w'].includes(key)) drivingState.keys.up = pressed;
  if (['arrowdown', 's'].includes(key)) drivingState.keys.down = pressed;

  if (!pressed && ['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'a', 'd', 'w', 's'].includes(key)) {
    event.preventDefault();
  }
}

function startDrivingSimulation() {
  const canvas = document.getElementById('drivingCanvas');
  if (!canvas) return;

  drivingState.running = true;
  drivingState.score = 0;
  drivingState.speed = 90;
  drivingState.roadOffset = 0;
  drivingState.spawnTimer = 0.9;
  drivingState.lastTime = 0;
  drivingState.carX = canvas.width / 2;
  drivingState.carY = canvas.height - 100;
  drivingState.obstacles = [];
  drivingState.keys = { left: false, right: false, up: false, down: false };
  drivingState.trafficLight = 'green';
  drivingState.lightTimer = 0;
  drivingState.turnRule = 'to‘g‘ri';
  drivingState.turnPhase = 0;
  drivingState.nearIntersection = false;
  drivingState.lastTurnMessage = '';

  document.getElementById('driveStatus').textContent = 'Haydayapti';
  requestAnimationFrame(stepDriving);
  toast('Mashina simulatori boshlandi');
}

function stepDriving(timestamp) {
  const canvas = document.getElementById('drivingCanvas');
  if (!canvas || !drivingState.running) return;

  if (!drivingState.lastTime) drivingState.lastTime = timestamp;
  const delta = (timestamp - drivingState.lastTime) / 1000;
  drivingState.lastTime = timestamp;

  const roadLeft = canvas.width / 2 - 110;
  const roadRight = canvas.width / 2 + 110;
  const stopLineY = canvas.height * 0.58;
  const intersectionZoneY = canvas.height * 0.52;

  drivingState.lightTimer += delta;
  if (drivingState.lightTimer > 4) {
    drivingState.lightTimer = 0;
    const order = ['green', 'yellow', 'red'];
    const index = order.indexOf(drivingState.trafficLight);
    drivingState.trafficLight = order[(index + 1) % order.length];
  }

  const nearIntersection = drivingState.carY > intersectionZoneY - 60 && drivingState.carY < intersectionZoneY + 110;
  drivingState.nearIntersection = nearIntersection;

  if (nearIntersection && drivingState.trafficLight === 'red') {
    if (drivingState.carY > stopLineY - 10 && drivingState.carY < stopLineY + 40) {
      drivingState.speed = Math.min(drivingState.speed, 35);
      if (drivingState.speed < 30) drivingState.speed = 0;
    }
  }

  if (drivingState.keys.left) drivingState.carX -= 280 * delta;
  if (drivingState.keys.right) drivingState.carX += 280 * delta;
  if (drivingState.keys.up) drivingState.speed += 180 * delta;
  if (drivingState.keys.down) drivingState.speed -= 140 * delta;

  drivingState.speed = Math.max(0, Math.min(240, drivingState.speed));
  drivingState.carX = Math.max(roadLeft + 24, Math.min(roadRight - 24, drivingState.carX));
  drivingState.roadOffset += drivingState.speed * delta * 1.5;
  drivingState.score += drivingState.speed * delta * 0.9;

  if (drivingState.speed > 0 && drivingState.carY > stopLineY && drivingState.nearIntersection && drivingState.trafficLight === 'red') {
    drivingState.score = Math.max(0, drivingState.score - 0.4);
  }

  drivingState.spawnTimer -= delta;
  if (drivingState.spawnTimer <= 0) {
    const lane = Math.random() < 0.5 ? -1 : 1;
    const laneX = canvas.width / 2 + lane * 58;
    drivingState.obstacles.push({
      x: laneX - 26,
      y: -80,
      width: 52,
      height: 70,
      color: lane === -1 ? '#f97316' : '#ef4444'
    });
    drivingState.spawnTimer = Math.max(0.5, 1.2 - drivingState.score / 1000);
  }

  for (let i = drivingState.obstacles.length - 1; i >= 0; i -= 1) {
    drivingState.obstacles[i].y += drivingState.speed * delta + 30;

    if (drivingState.obstacles[i].y > canvas.height + 80) {
      drivingState.obstacles.splice(i, 1);
      continue;
    }

    const carRect = {
      x: drivingState.carX - 22,
      y: drivingState.carY - 30,
      width: 44,
      height: 70
    };
    const obstacleRect = {
      x: drivingState.obstacles[i].x,
      y: drivingState.obstacles[i].y,
      width: drivingState.obstacles[i].width,
      height: drivingState.obstacles[i].height
    };

    const crashed = carRect.x < obstacleRect.x + obstacleRect.width &&
      carRect.x + carRect.width > obstacleRect.x &&
      carRect.y < obstacleRect.y + obstacleRect.height &&
      carRect.y + carRect.height > obstacleRect.y;

    if (crashed) {
      drivingState.running = false;
      drivingState.bestScore = Math.max(drivingState.bestScore, Math.floor(drivingState.score));
      document.getElementById('driveStatus').textContent = 'To‘qnashdi';
      toast('To‘qnashdingiz! Qayta urinib ko‘ring.');
      renderSimulator();
      return;
    }
  }

  if (nearIntersection && drivingState.turnPhase === 0) {
    const options = ['to‘g‘ri', 'chapga', 'o‘ngga'];
    drivingState.turnRule = options[Math.floor(Math.random() * options.length)];
    drivingState.turnPhase = 1;
  }

  if (!nearIntersection) {
    drivingState.turnPhase = 0;
  }

  if (nearIntersection && drivingState.turnRule === 'chapga' && drivingState.carX < roadLeft + 70) {
    drivingState.score += 1.5;
  }

  if (nearIntersection && drivingState.turnRule === 'o‘ngga' && drivingState.carX > roadRight - 70) {
    drivingState.score += 1.5;
  }

  renderSimulator();
  requestAnimationFrame(stepDriving);
}

function drawDrivingScene() {
  const canvas = document.getElementById('drivingCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const roadLeft = w / 2 - 110;
  const roadRight = w / 2 + 110;
  const centerX = w / 2;
  const stopLineY = h * 0.58;

  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = '#0a4a2e';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(roadLeft, 0, roadRight - roadLeft, h);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(roadLeft - 20, 0, 18, h);
  ctx.fillRect(roadRight + 2, 0, 18, h);

  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(centerX - 4, 0, 8, h);

  const dashOffset = (drivingState.roadOffset % 60);
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 6;
  ctx.setLineDash([25, 25]);
  ctx.beginPath();
  ctx.moveTo(centerX - 120, -20 + dashOffset);
  ctx.lineTo(centerX - 120, h + 20);
  ctx.moveTo(centerX + 120, -20 + dashOffset);
  ctx.lineTo(centerX + 120, h + 20);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(centerX - 120, stopLineY - 6, 240, 12);

  ctx.fillStyle = '#111827';
  ctx.fillRect(centerX - 30, stopLineY - 110, 60, 120);
  ctx.fillStyle = drivingState.trafficLight === 'red' ? '#ef4444' : '#1f2937';
  ctx.beginPath();
  ctx.arc(centerX - 10, stopLineY - 82, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = drivingState.trafficLight === 'yellow' ? '#fbbf24' : '#1f2937';
  ctx.beginPath();
  ctx.arc(centerX, stopLineY - 52, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = drivingState.trafficLight === 'green' ? '#22c55e' : '#1f2937';
  ctx.beginPath();
  ctx.arc(centerX + 10, stopLineY - 22, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#dbeafe';
  ctx.fillRect(centerX - 64, stopLineY + 30, 128, 80);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(centerX - 50, stopLineY + 45, 100, 16);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(centerX - 72, stopLineY + 85, 18, 40);
  ctx.fillRect(centerX + 54, stopLineY + 85, 18, 40);

  drivingState.obstacles.forEach((obstacle) => {
    ctx.fillStyle = obstacle.color;
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(obstacle.x + 8, obstacle.y + 12, obstacle.width - 16, 18);
    ctx.fillRect(obstacle.x + 10, obstacle.y + obstacle.height - 18, obstacle.width - 20, 10);
  });

  ctx.fillStyle = '#7c5cfc';
  ctx.fillRect(drivingState.carX - 24, drivingState.carY - 30, 48, 70);
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(drivingState.carX - 12, drivingState.carY - 6, 24, 28);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(drivingState.carX - 16, drivingState.carY + 18, 12, 18);
  ctx.fillRect(drivingState.carX + 4, drivingState.carY + 18, 12, 18);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(drivingState.carX - 18, drivingState.carY - 26, 12, 10);
  ctx.fillRect(drivingState.carX + 6, drivingState.carY - 26, 12, 10);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '14px sans-serif';
  ctx.fillText(`Burilish: ${drivingState.turnRule}`, 12, 24);
  ctx.fillText(`Svetofor: ${drivingState.trafficLight}`, 12, 46);
}

function renderProfile() {
  document.getElementById('profileName').textContent = state.profile.fullName;
  document.getElementById('profileGoal').textContent = state.profile.goal;
  document.getElementById('profileFullName').value = state.profile.fullName;
  document.getElementById('profileStudyGoal').value = state.profile.goal;
  document.getElementById('profileAvatarUrl').value = state.profile.avatarUrl || '';
}

function renderCharts() {
  if (window.Chart) {
    const weeklyCtx = document.getElementById('weeklyChart');
    if (weeklyCtx) {
      if (weeklyChart) weeklyChart.destroy();
      weeklyChart = new Chart(weeklyCtx, {
        type: 'line',
        data: {
          labels: ['D','S','K','S','P','J','Y'],
          datasets: [{
            label: 'Natija',
            data: state.stats.weekly,
            borderColor: '#7c5cfc',
            backgroundColor: 'rgba(124, 92, 252, 0.15)',
            fill: true,
            tension: 0.3,
            pointBackgroundColor: '#00d4ff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: false } }
        }
      });
    }

    const monthlyCtx = document.getElementById('monthlyChart');
    if (monthlyCtx) {
      if (monthlyChart) monthlyChart.destroy();
      monthlyChart = new Chart(monthlyCtx, {
        type: 'bar',
        data: {
          labels: ['1','2','3','4','5','6','7','8'],
          datasets: [{
            label: 'Progress',
            data: state.stats.monthly,
            backgroundColor: ['#7c5cfc', '#00d4ff', '#22c55e', '#7c5cfc', '#00d4ff', '#22c55e', '#7c5cfc', '#00d4ff']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } }
        }
      });
    }
  }
}

function handleGlobalSearch(event) {
  const query = event.target.value.toLowerCase();
  if (!query) return;

  const searchTargets = [
    ...rulesData.map((item) => item.name.toLowerCase()),
    ...signData.map((item) => item.name.toLowerCase()),
    ...state.videos.map((item) => item.title.toLowerCase()),
    ...state.tests.map((item) => item.text.toLowerCase())
  ];

  if (searchTargets.some((value) => value.includes(query))) {
    toast('Qidiruv natijalari ko‘rsatilmoqda');
  }
}

function increaseDailyGoal() {
  state.stats.dailyGoalCurrent = Math.min(state.stats.dailyGoalLimit, state.stats.dailyGoalCurrent + 1);
  state.stats.dailyGoalLimit += 1;
  saveState();
  renderDashboard();
  renderHeader();
  toast('Kunlik maqsad oshirildi');
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'drive-master-pro-state.json';
  link.click();
  URL.revokeObjectURL(url);
  toast('JSON fayl yuklab olindi');
}

function clearStorage() {
  if (confirm('Barcha saqlangan ma’lumotlar o‘chiriladi. Davom etishni xohlaysizmi?')) {
    localStorage.removeItem(STORAGE_KEY);
    const fresh = structuredClone(defaultState);
    Object.assign(state, fresh);
    saveState();
    renderAll();
    toast('Ma’lumotlar tozalandi');
  }
}

function toast(message) {
  const container = document.getElementById('toastContainer');
  const toastEl = document.createElement('div');
  toastEl.className = 'toast';
  toastEl.textContent = message;
  container.appendChild(toastEl);
  setTimeout(() => {
    toastEl.remove();
  }, 2200);
}

function showResultModal(score, correct, wrong, total, title = 'Natija') {
  const root = document.getElementById('modalRoot');
  root.innerHTML = `
    <div class="modal">
      <div class="modal-card">
        <h3>${title}</h3>
        <p>Umumiy ball: <strong>${score}%</strong></p>
        <p>To‘g‘ri javoblar: ${correct}</p>
        <p>Noto‘g‘ri javoblar: ${wrong}</p>
        <p>Jami savollar: ${total}</p>
        <div class="modal-actions">
          <button class="secondary-btn" type="button" data-close-modal="true">Yopish</button>
          <button class="primary-btn" type="button" data-close-modal="true">Davom etish</button>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-close-modal]').forEach((button) => {
    button.addEventListener('click', closeModal);
  });
}

function closeModal() {
  const root = document.getElementById('modalRoot');
  root.innerHTML = '';
}

initApp();
