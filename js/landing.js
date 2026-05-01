/* ================================================================
   OrlitERP — Landing Page JS
   js/landing.js
   ================================================================ */
'use strict';

/* ================================================================
   TRANSLATIONS
================================================================ */
const I18N = {
  en: {
    'nav.features':'Features','nav.algeria':'Algeria Focus','nav.how':'How It Works','nav.login':'Login',
    'hero.badge':'🇩🇿 Built for Algeria, Ready for the World',
    'hero.titleLine1':'Run Your Business','hero.titleAccent':'Smarter','hero.titleLine2':' with OrlitERP',
    'hero.subtitle':'The complete ERP solution for Algerian businesses — CNAS, IRG, TVA, and Timbre Fiscal built right in. Manage everything from one dashboard.',
    'hero.getStarted':'Get Started Free','hero.guest':'Guest Trial (1hr)',
    'hero.trust1':'No credit card','hero.trust2':'Algerian standards','hero.trust3':'Arabic & French',
    'stats.businesses':'Businesses','stats.modules':'ERP Modules','stats.languages':'Languages','stats.uptime':'Uptime',
    'features.tag':'FEATURES','features.title':'Everything Your Business Needs',
    'features.sub':'A complete suite of tools for modern Algerian and global businesses',
    'feat.sales':'Sales & CRM','feat.salesDesc':'Track sales, manage customers, generate invoices with auto TVA and Timbre Fiscal.',
    'feat.inventory':'Smart Inventory','feat.inventoryDesc':'Real-time stock tracking with low-stock alerts and automatic reorder suggestions.',
    'feat.hr':'HR & Payroll','feat.hrDesc':'Full Algerian payroll: CNAS, CASNOS, IRG brackets, transport and meal allowances.',
    'feat.mfg':'Manufacturing','feat.mfgDesc':'Plan production orders, track work-in-progress, and manage material consumption.',
    'feat.reports':'Analytics','feat.reportsDesc':'Interactive charts, financial reports, and real-time KPI dashboards.',
    'feat.multi':'Multi-Language','feat.multiDesc':'10 languages including Arabic RTL, French, English and Chinese.',
    'alg.tag':'🇩🇿 ALGERIA FIRST','alg.title':'Built for the Algerian Market',
    'alg.sub':'We embedded Algerian fiscal and social standards so you never calculate them manually.',
    'alg.f1title':'CNAS & CASNOS','alg.f1desc':'Automatic social security deductions for employees and self-employed.',
    'alg.f2title':'IRG Tax Brackets','alg.f2desc':'Progressive income tax per the latest Algerian Finance Law.',
    'alg.f3title':'TVA + Timbre Fiscal','alg.f3desc':'Auto VAT (19%, 9%, 7%) and stamp duty on every invoice.',
    'alg.f4title':'Transport & Meal Allowances','alg.f4desc':'Prime de transport and Prime de panier auto-calculated monthly.',
    'alg.payslip':'Fiche de Paie — January 2025','alg.baseSalary':'Salaire de base',
    'alg.transport':'Prime de transport','alg.panier':'Prime de panier','alg.irg':'IRG','alg.net':'Salaire Net',
    'how.tag':'HOW IT WORKS','how.title':'Up and Running in Minutes',
    'how.s1title':'Register','how.s1desc':'Create your account or try as a guest for 1 full hour.',
    'how.s2title':'Configure','how.s2desc':'Add your products, employees, suppliers and customers.',
    'how.s3title':'Manage','how.s3desc':'Run your full business from one beautiful dashboard.',
    'cta.title':'Ready to Modernize Your Business?',
    'cta.sub':'Join hundreds of Algerian businesses already using OrlitERP',
    'cta.start':'Start for Free','cta.guest':'Try as Guest',
    'footer.rights':'All rights reserved','footer.privacy':'Privacy','footer.terms':'Terms','footer.contact':'Contact',
    'auth.login':'Login','auth.register':'Register','auth.email':'Email','auth.password':'Password',
    'auth.fullName':'Full Name','auth.company':'Company','auth.loginBtn':'Login to OrlitERP',
    'auth.registerBtn':'Create Free Account','auth.noAccount':"No account?",'auth.registerLink':'Register now',
    'auth.haveAccount':'Have an account?','auth.loginLink':'Login','auth.or':'or',
    'auth.continueGuest':'Continue as Guest (1-hour trial)','auth.agreeTerms':'I agree to the Terms of Service',
    'guest.title':'Guest Trial Session',
    'guest.desc':'You\'ll have <strong>1 full hour</strong> to explore all features of OrlitERP. Data clears when the session ends.',
    'guest.l1':'Access all 14 ERP modules','guest.l2':'Add and test your data',
    'guest.l3':'Experience all features fully','guest.l4':'Data is not saved after session ends',
    'guest.start':'Start 1-Hour Trial','guest.cancel':'Cancel',
  },
  ar: {
    'nav.features':'المميزات','nav.algeria':'للجزائر','nav.how':'كيف يعمل','nav.login':'دخول',
    'hero.badge':'🇩🇿 مصمم للجزائر، جاهز للعالم',
    'hero.titleLine1':'أدِر أعمالك','hero.titleAccent':'بذكاء','hero.titleLine2':' مع OrlitERP',
    'hero.subtitle':'النظام المتكامل لإدارة الأعمال الجزائرية — مع CNAS وIRG وTVA والطابع الجبائي مدمجة.',
    'hero.getStarted':'ابدأ مجاناً','hero.guest':'الدخول كضيف (ساعة)',
    'hero.trust1':'لا حاجة لبطاقة ائتمانية','hero.trust2':'المعايير الجزائرية مدمجة','hero.trust3':'دعم العربية والفرنسية',
    'stats.businesses':'مؤسسة','stats.modules':'وحدة ERP','stats.languages':'لغة','stats.uptime':'وقت التشغيل',
    'features.tag':'المميزات','features.title':'كل ما تحتاجه مؤسستك',
    'features.sub':'مجموعة متكاملة من الأدوات للمؤسسات الجزائرية والعالمية',
    'feat.sales':'المبيعات وإدارة العملاء','feat.salesDesc':'تتبع المبيعات وإدارة العملاء وإصدار الفواتير مع TVA والطابع تلقائياً.',
    'feat.inventory':'المخزون الذكي','feat.inventoryDesc':'تتبع المخزون في الوقت الفعلي مع تنبيهات نقص الكمية.',
    'feat.hr':'الموارد البشرية والأجور','feat.hrDesc':'كشوف رواتب جزائرية كاملة مع CNAS وCASNOS وشرائح IRG وعلاوات النقل.',
    'feat.mfg':'التصنيع','feat.mfgDesc':'تخطيط أوامر الإنتاج وتتبع الأعمال الجارية.',
    'feat.reports':'التحليلات','feat.reportsDesc':'مخططات تفاعلية وتقارير مالية ولوحات KPI.',
    'feat.multi':'متعدد اللغات','feat.multiDesc':'10 لغات تشمل العربية RTL والفرنسية والإنجليزية والصينية.',
    'alg.tag':'🇩🇿 الجزائر أولاً','alg.title':'مصمم للسوق الجزائرية',
    'alg.sub':'دمجنا المعايير الجبائية والاجتماعية الجزائرية لتوفير وقتك.',
    'alg.f1title':'CNAS وCASNOS','alg.f1desc':'خصومات الضمان الاجتماعي التلقائية للموظفين والعمال المستقلين.',
    'alg.f2title':'شرائح ضريبة IRG','alg.f2desc':'حساب الضريبة التصاعدية وفق آخر قانون مالية جزائري.',
    'alg.f3title':'TVA + الطابع الجبائي','alg.f3desc':'حساب تلقائي لـ TVA (19%، 9%، 7%) والطابع في كل الفواتير.',
    'alg.f4title':'علاوات النقل والوجبات','alg.f4desc':'Prime de transport وPrime de panier محسوبة تلقائياً شهرياً.',
    'alg.payslip':'كشف الراتب — جانفي 2025','alg.baseSalary':'الراتب الأساسي',
    'alg.transport':'علاوة النقل','alg.panier':'علاوة الوجبات','alg.irg':'ضريبة IRG','alg.net':'الراتب الصافي',
    'how.tag':'كيف يعمل','how.title':'تشغيل سريع في دقائق',
    'how.s1title':'سجّل','how.s1desc':'أنشئ حسابك أو جرّب النظام كضيف لساعة كاملة.',
    'how.s2title':'هيّئ','how.s2desc':'أضف منتجاتك وموظفيك ومورديك وعملاءك.',
    'how.s3title':'أدِر','how.s3desc':'أدر عمليات عملك الكاملة من لوحة تحكم واحدة.',
    'cta.title':'مستعد لتحديث عملك؟',
    'cta.sub':'انضم إلى مئات الشركات الجزائرية التي تستخدم OrlitERP',
    'cta.start':'ابدأ مجاناً','cta.guest':'جرّب كضيف',
    'footer.rights':'جميع الحقوق محفوظة','footer.privacy':'الخصوصية','footer.terms':'الشروط','footer.contact':'التواصل',
    'auth.login':'تسجيل الدخول','auth.register':'إنشاء حساب','auth.email':'البريد الإلكتروني','auth.password':'كلمة المرور',
    'auth.fullName':'الاسم الكامل','auth.company':'اسم الشركة','auth.loginBtn':'دخول OrlitERP',
    'auth.registerBtn':'إنشاء حساب مجاني','auth.noAccount':'ليس لديك حساب؟','auth.registerLink':'سجّل الآن',
    'auth.haveAccount':'لديك حساب؟','auth.loginLink':'تسجيل الدخول','auth.or':'أو',
    'auth.continueGuest':'الدخول كضيف (تجربة ساعة)','auth.agreeTerms':'أوافق على شروط الخدمة',
    'guest.title':'جلسة تجريبية كضيف',
    'guest.desc':'ستحصل على <strong>ساعة كاملة</strong> لاستكشاف جميع مميزات OrlitERP.',
    'guest.l1':'الوصول لـ 14 وحدة ERP','guest.l2':'إضافة واختبار بياناتك',
    'guest.l3':'تجربة كل المميزات كاملاً','guest.l4':'البيانات لا تُحفظ بعد انتهاء الجلسة',
    'guest.start':'ابدأ التجربة لساعة','guest.cancel':'إلغاء',
  },
  fr: {
    'nav.features':'Fonctionnalités','nav.algeria':'Focus Algérie','nav.how':'Comment ça marche','nav.login':'Connexion',
    'hero.badge':'🇩🇿 Conçu pour l\'Algérie, Prêt pour le Monde',
    'hero.titleLine1':'Gérez votre entreprise','hero.titleAccent':'intelligemment','hero.titleLine2':' avec OrlitERP',
    'hero.subtitle':'La solution ERP complète pour les entreprises algériennes — CNAS, IRG, TVA et Timbre Fiscal intégrés.',
    'hero.getStarted':'Commencer gratuitement','hero.guest':'Accès Invité (1h)',
    'hero.trust1':'Sans carte de crédit','hero.trust2':'Normes algériennes','hero.trust3':'Arabe & Français',
    'stats.businesses':'Entreprises','stats.modules':'Modules ERP','stats.languages':'Langues','stats.uptime':'Disponibilité',
    'features.tag':'FONCTIONNALITÉS','features.title':'Tout ce dont votre entreprise a besoin',
    'features.sub':'Une suite complète d\'outils pour les entreprises algériennes et mondiales',
    'feat.sales':'Ventes & CRM','feat.salesDesc':'Suivi des ventes, gestion clients, factures avec TVA et Timbre automatiques.',
    'feat.inventory':'Stock intelligent','feat.inventoryDesc':'Suivi du stock en temps réel avec alertes de rupture.',
    'feat.hr':'RH & Paie','feat.hrDesc':'Paie algérienne complète : CNAS, CASNOS, barèmes IRG, transport et panier.',
    'feat.mfg':'Production','feat.mfgDesc':'Ordres de fabrication, suivi en cours et gestion des matières.',
    'feat.reports':'Analyses','feat.reportsDesc':'Graphiques interactifs, rapports financiers et tableaux KPI.',
    'feat.multi':'Multilingue','feat.multiDesc':'10 langues dont arabe RTL, français, anglais et chinois.',
    'alg.tag':'🇩🇿 L\'ALGÉRIE D\'ABORD','alg.title':'Conçu pour le marché algérien',
    'alg.sub':'Nous avons intégré les normes fiscales et sociales algériennes pour vous simplifier la vie.',
    'alg.f1title':'CNAS & CASNOS','alg.f1desc':'Déductions automatiques de sécurité sociale pour salariés et indépendants.',
    'alg.f2title':'Barèmes IRG','alg.f2desc':'Calcul progressif de l\'impôt selon la dernière loi de finances.',
    'alg.f3title':'TVA + Timbre Fiscal','alg.f3desc':'TVA automatique (19%, 9%, 7%) et timbre sur toutes les factures.',
    'alg.f4title':'Transport & Panier','alg.f4desc':'Prime de transport et prime de panier calculées automatiquement par mois.',
    'alg.payslip':'Bulletin de Paie — Janvier 2025','alg.baseSalary':'Salaire de base',
    'alg.transport':'Prime de transport','alg.panier':'Prime de panier','alg.irg':'IRG','alg.net':'Salaire Net',
    'how.tag':'COMMENT ÇA MARCHE','how.title':'Opérationnel en quelques minutes',
    'how.s1title':'S\'inscrire','how.s1desc':'Créez votre compte ou essayez le système en invité pendant 1 heure.',
    'how.s2title':'Configurer','how.s2desc':'Ajoutez vos produits, employés, fournisseurs et clients.',
    'how.s3title':'Gérer','how.s3desc':'Gérez toutes vos opérations depuis un seul tableau de bord.',
    'cta.title':'Prêt à moderniser votre entreprise ?',
    'cta.sub':'Rejoignez des centaines d\'entreprises algériennes qui utilisent OrlitERP',
    'cta.start':'Commencer gratuitement','cta.guest':'Essayer en invité',
    'footer.rights':'Tous droits réservés','footer.privacy':'Confidentialité','footer.terms':'Conditions','footer.contact':'Contact',
    'auth.login':'Connexion','auth.register':'S\'inscrire','auth.email':'E-mail','auth.password':'Mot de passe',
    'auth.fullName':'Nom complet','auth.company':'Entreprise','auth.loginBtn':'Se connecter',
    'auth.registerBtn':'Créer un compte gratuit','auth.noAccount':'Pas de compte ?','auth.registerLink':'S\'inscrire',
    'auth.haveAccount':'Déjà un compte ?','auth.loginLink':'Se connecter','auth.or':'ou',
    'auth.continueGuest':'Continuer en invité (1h d\'essai)','auth.agreeTerms':'J\'accepte les conditions d\'utilisation',
    'guest.title':'Session d\'essai invité',
    'guest.desc':'Vous disposez de <strong>1 heure complète</strong> pour explorer toutes les fonctionnalités d\'OrlitERP.',
    'guest.l1':'Accès aux 14 modules ERP','guest.l2':'Ajouter et tester vos données',
    'guest.l3':'Explorer toutes les fonctionnalités','guest.l4':'Les données ne sont pas sauvegardées',
    'guest.start':'Démarrer l\'essai 1 heure','guest.cancel':'Annuler',
  },
  /* Remaining languages (zh,es,de,it,pt,ru,tr) will be fully expanded in Step 3 */
  zh: { 'nav.login':'登录','hero.titleLine1':'让您的业务','hero.titleAccent':'更智能','hero.titleLine2':' 使用OrlitERP','hero.getStarted':'免费开始','hero.guest':'访客试用(1小时)','auth.loginBtn':'登录 OrlitERP','auth.registerBtn':'创建免费账户','guest.start':'开始1小时试用','guest.cancel':'取消' },
  es: { 'nav.login':'Iniciar sesión','hero.titleLine1':'Gestiona tu negocio','hero.titleAccent':'más inteligente','hero.titleLine2':' con OrlitERP','hero.getStarted':'Empezar gratis','hero.guest':'Acceso Invitado (1h)','auth.loginBtn':'Iniciar sesión','auth.registerBtn':'Crear cuenta gratis','guest.start':'Iniciar prueba 1 hora','guest.cancel':'Cancelar' },
  de: { 'nav.login':'Anmelden','hero.titleLine1':'Führen Sie Ihr Unternehmen','hero.titleAccent':'intelligenter','hero.titleLine2':' mit OrlitERP','hero.getStarted':'Kostenlos starten','hero.guest':'Als Gast (1h)','auth.loginBtn':'Anmelden','auth.registerBtn':'Kostenloses Konto erstellen','guest.start':'1-Stunden-Test starten','guest.cancel':'Abbrechen' },
  it: { 'nav.login':'Accedi','hero.titleLine1':'Gestisci la tua impresa','hero.titleAccent':'in modo più intelligente','hero.titleLine2':' con OrlitERP','hero.getStarted':'Inizia gratis','hero.guest':'Accesso Ospite (1h)','auth.loginBtn':'Accedi','auth.registerBtn':'Crea account gratuito','guest.start':'Avvia prova 1 ora','guest.cancel':'Annulla' },
  pt: { 'nav.login':'Entrar','hero.titleLine1':'Gerencie seu negócio','hero.titleAccent':'de forma mais inteligente','hero.titleLine2':' com OrlitERP','hero.getStarted':'Começar grátis','hero.guest':'Acesso Convidado (1h)','auth.loginBtn':'Entrar','auth.registerBtn':'Criar conta grátis','guest.start':'Iniciar teste 1 hora','guest.cancel':'Cancelar' },
  ru: { 'nav.login':'Войти','hero.titleLine1':'Управляйте бизнесом','hero.titleAccent':'умнее','hero.titleLine2':' с OrlitERP','hero.getStarted':'Начать бесплатно','hero.guest':'Гостевой доступ (1ч)','auth.loginBtn':'Войти','auth.registerBtn':'Создать бесплатный аккаунт','guest.start':'Начать пробный период','guest.cancel':'Отмена' },
  tr: { 'nav.login':'Giriş','hero.titleLine1':'İşinizi','hero.titleAccent':'daha akıllı','hero.titleLine2':' yönetin OrlitERP ile','hero.getStarted':'Ücretsiz başla','hero.guest':'Misafir Girişi (1s)','auth.loginBtn':'Giriş Yap','auth.registerBtn':'Ücretsiz hesap oluştur','guest.start':'1 saatlik denemeyi başlat','guest.cancel':'İptal' },
};

function t(key) {
  const lang = document.documentElement.getAttribute('data-lang') || 'en';
  return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
}

/* ================================================================
   LANGUAGE
================================================================ */
function setLanguage(lang) {
  if (!I18N[lang]) lang = 'en';
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  localStorage.setItem('orlitERP_lang', lang);
  const sel = document.getElementById('lang-select');
  if (sel) sel.value = lang;
  applyTranslations();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t(el.getAttribute('data-i18n'));
    if (val) el.innerHTML = val;
  });
}

/* ================================================================
   NAVBAR
================================================================ */
function toggleMobileNav() {
  const links = document.getElementById('nav-links');
  const btn   = document.getElementById('nav-hamburger');
  const overlay = document.getElementById('nav-overlay');
  const open = links.classList.toggle('mobile-open');
  btn.classList.toggle('open', open);
  overlay.classList.toggle('show', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeMobileNav() {
  const links = document.getElementById('nav-links');
  const btn   = document.getElementById('nav-hamburger');
  const overlay = document.getElementById('nav-overlay');
  links.classList.remove('mobile-open');
  btn.classList.remove('open');
  overlay.classList.remove('show');
  document.body.style.overflow = '';
}

window.addEventListener('scroll', () => {
  document.getElementById('main-nav').classList.toggle('scrolled', window.scrollY > 50);
});

/* ================================================================
   SCROLL REVEAL
================================================================ */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 70);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ================================================================
   COUNTER ANIMATION
================================================================ */
function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      const suffix = el.getAttribute('data-suffix') || '';
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const timer = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = cur + suffix;
        if (cur >= target) clearInterval(timer);
      }, 25);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num[data-target]').forEach(el => obs.observe(el));
}

/* ================================================================
   AUTH MODAL
================================================================ */
function openAuthModal(tab) {
  document.getElementById('auth-modal').classList.add('open');
  switchTab(tab || 'login');
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('open');
  document.body.style.overflow = '';
  clearErrors();
}

function switchTab(tab) {
  document.getElementById('form-login').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('form-register').style.display = tab === 'register' ? 'block' : 'none';
  document.getElementById('tab-login').classList.toggle('active',    tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
  clearErrors();
}

function clearErrors() {
  ['login-err','reg-err'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.textContent = ''; el.style.display = 'none'; }
  });
  document.querySelectorAll('.finput').forEach(i => i.classList.remove('shake'));
}

function showErr(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
}

function shakeInput(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('shake');
  void el.offsetWidth; // reflow to restart animation
  el.classList.add('shake');
}

function handleOverlayClick(e, modalId) {
  if (e.target.id === modalId) {
    if (modalId === 'auth-modal')  closeAuthModal();
    if (modalId === 'guest-modal') closeGuestModal();
  }
}

function togglePass(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const shown = inp.type === 'text';
  inp.type = shown ? 'password' : 'text';
  btn.textContent = shown ? '👁' : '🙈';
}

/* ================================================================
   PASSWORD STRENGTH
================================================================ */
function updateStrength(val) {
  const bar = document.getElementById('strength-bar');
  if (!bar) return;
  let s = 0;
  if (val.length >= 8)          s++;
  if (/[A-Z]/.test(val))        s++;
  if (/[0-9]/.test(val))        s++;
  if (/[^A-Za-z0-9]/.test(val)) s++;
  const colors = ['','#ef4444','#f59e0b','#3b82f6','#10b981'];
  const widths  = ['0%','25%','50%','75%','100%'];
  bar.style.width      = widths[s];
  bar.style.background = colors[s] || 'transparent';
}

/* ================================================================
   AUTH LOGIC (localStorage — replaced by Supabase in Step 5)
================================================================ */
function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) { h = (Math.imul(31, h) + s.charCodeAt(i)) | 0; }
  return h.toString(36);
}

function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  const span    = btn.querySelector('span:first-child');
  const spinner = btn.querySelector('.spinner');
  if (span)    span.style.opacity  = loading ? '.5' : '1';
  if (spinner) spinner.style.display = loading ? 'inline-block' : 'none';
}

function handleLogin(e) {
  e.preventDefault();
  clearErrors();
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;

  if (!isValidEmail(email)) { shakeInput('login-email'); showErr('login-err','Please enter a valid email address.'); return; }
  if (!pass) { shakeInput('login-pass'); showErr('login-err','Please enter your password.'); return; }

  setLoading('btn-login', true);
  setTimeout(() => {
    const users = JSON.parse(localStorage.getItem('orlitERP_users') || '[]');
    const user  = users.find(u => u.email === email && u.ph === hashStr(pass));
    setLoading('btn-login', false);
    if (!user) { showErr('login-err','Incorrect email or password.'); shakeInput('login-email'); return; }
    _createSession({ type:'user', userId:user.id, email:user.email, name:user.name, company:user.company || '' });
    showToast('✅ Welcome back, ' + user.name + '!');
    setTimeout(() => { window.location.href = 'app.html'; }, 700);
  }, 600);
}

function handleRegister(e) {
  e.preventDefault();
  clearErrors();
  const name    = document.getElementById('reg-name').value.trim();
  const company = document.getElementById('reg-company').value.trim();
  const email   = document.getElementById('reg-email').value.trim();
  const pass    = document.getElementById('reg-pass').value;
  const terms   = document.getElementById('reg-terms').checked;

  if (!name)              { shakeInput('reg-name');  showErr('reg-err','Full name is required.'); return; }
  if (!isValidEmail(email)) { shakeInput('reg-email'); showErr('reg-err','Please enter a valid email address.'); return; }
  if (pass.length < 8)    { shakeInput('reg-pass');  showErr('reg-err','Password must be at least 8 characters.'); return; }
  if (!terms)             { showErr('reg-err','You must agree to the Terms of Service.'); return; }

  setLoading('btn-register', true);
  setTimeout(() => {
    const users = JSON.parse(localStorage.getItem('orlitERP_users') || '[]');
    if (users.find(u => u.email === email)) {
      setLoading('btn-register', false);
      showErr('reg-err','An account with this email already exists.');
      shakeInput('reg-email');
      return;
    }
    const user = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2,6),
      name, email, company,
      ph: hashStr(pass),
      createdAt: new Date().toISOString()
    };
    users.push(user);
    localStorage.setItem('orlitERP_users', JSON.stringify(users));
    _createSession({ type:'user', userId:user.id, email:user.email, name:user.name, company:user.company });
    showToast('🎉 Account created! Welcome to OrlitERP!');
    setTimeout(() => { window.location.href = 'app.html'; }, 800);
  }, 700);
}

function _createSession(data) {
  const lang = document.documentElement.getAttribute('data-lang') || 'en';
  localStorage.setItem('orlitERP_session', JSON.stringify({ ...data, lang, loginTime: Date.now() }));
}

/* ================================================================
   GUEST SESSION
================================================================ */
const GUEST_MS = 60 * 60 * 1000; // 1 hour

function showGuestConfirm() {
  closeAuthModal();
  document.getElementById('guest-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeGuestModal() {
  document.getElementById('guest-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function startGuestSession() {
  const lang = document.documentElement.getAttribute('data-lang') || 'en';
  const session = {
    type: 'guest',
    startTime:  Date.now(),
    expiresAt:  Date.now() + GUEST_MS,
    lang
  };
  localStorage.setItem('orlitERP_session', JSON.stringify(session));
  showToast('⏱️ Guest session started — 1 hour remaining');
  setTimeout(() => { window.location.href = 'app.html'; }, 700);
}

/* Redirect if already logged in */
function checkExistingSession() {
  try {
    const s = JSON.parse(localStorage.getItem('orlitERP_session'));
    if (!s) return;
    if (s.type === 'user')  { window.location.href = 'app.html'; return; }
    if (s.type === 'guest') {
      if (Date.now() < s.expiresAt) { window.location.href = 'app.html'; }
      else { localStorage.removeItem('orlitERP_session'); }
    }
  } catch (ex) { localStorage.removeItem('orlitERP_session'); }
}

/* ================================================================
   TOAST
================================================================ */
function showToast(msg, ms) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), ms || 3200);
}

/* ================================================================
   SMOOTH ANCHOR SCROLL
================================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth' }); closeMobileNav(); }
    });
  });
}

/* ================================================================
   HANDLE URL PARAMS
================================================================ */
function handleUrlParams() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('expired') === '1') {
    showToast('⏰ Your guest session has expired. Please register to continue.', 5000);
    setTimeout(() => openAuthModal('register'), 600);
  }
  if (params.get('action') === 'register') {
    setTimeout(() => openAuthModal('register'), 300);
  }
  if (params.get('action') === 'login') {
    setTimeout(() => openAuthModal('login'), 300);
  }
}

/* ================================================================
   INIT
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  checkExistingSession();

  const savedLang = localStorage.getItem('orlitERP_lang') || 'en';
  setLanguage(savedLang);

  initReveal();
  initCounters();
  initSmoothScroll();
  handleUrlParams();
});
