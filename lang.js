(function () {
  var STORAGE_KEY = 'sweetcola-lang';

  var AR = {
    // Brand & header
    'SWEET COLA': 'سويت كولا',
    'Massage In Riyadh': 'مساج في الرياض',
    'Sweet Cola Massage In Riyadh': 'سويت كولا للمساج في الرياض',
    'Sweet Cola Massage Logo': 'شعار سويت كولا للمساج',
    'Home': 'الرئيسية',
    'Facilities': 'المرافق',
    'Service Menu': 'قائمة الخدمات',
    'Event/Promotion': 'الفعاليات والعروض',
    'Location': 'الموقع',
    'Facebook': 'فيسبوك',
    'Rate/Review': 'التقييم والمراجعة',
    'About': 'من نحن',
    'Book Now': 'احجز الآن',
    'Book Online': 'احجز أونلاين',
    'Book Online Now': 'احجز أونلاين الآن',
    'Online Booking': 'الحجز الإلكتروني',
    'Call Reception': 'اتصل بالاستقبال',
    'Open Live Chat': 'افتح المحادثة المباشرة',

    // Home
    'Premium Relaxation in Riyadh': 'استرخاء فاخر في الرياض',
    'Luxury Cave &': 'كهف فاخر و',
    'Wellness Suite': 'جناح العافية',
    'Luxury Cave and Wellness Suite': 'كهف فاخر وجناح العافية',
    '"Sweet Cola Massage in Riyadh is an exclusive, men-only professional wellness center located in northeastern Riyadh. All therapeutic treatments are provided strictly in-center—we do not offer home or hotel call-out services. Core Concepts & Treatment Philosophy: The center focuses on physical rejuvenation and stress relief exclusively for male clients. We combine traditional Eastern practices with European massage techniques, tailoring in-center sessions to counter muscle fatigue, everyday stress, and physical exhaustion. For full location details, branch address, and appointments, please contact our official location phone number."':
      '"سويت كولا للمساج في الرياض مركز عافية احترافي حصري للرجال فقط، يقع في شمال شرق الرياض. جميع الجلسات العلاجية تُقدَّم داخل المركز فقط، ولا نقدم خدمات منزلية أو في الفنادق. مفهومنا وفلسفتنا العلاجية: يركز المركز على تجديد النشاط البدني وتخفيف التوتر للرجال حصرياً. نجمع بين الأساليب الشرقية التقليدية وتقنيات المساج الأوروبية، ونصمم الجلسات داخل المركز لمواجهة إرهاق العضلات وضغوط الحياة اليومية والتعب الجسدي. لمعرفة تفاصيل الموقع وعنوان الفرع والمواعيد، يرجى التواصل عبر رقم الهاتف الرسمي للمركز."',
    'Premium': 'فاخر',
    'VIP': 'VIP',
    'Suites': 'أجنحة',
    'Service': 'خدمة',
    'Executive Lounge': 'الصالة التنفيذية',
    'Direct Booking': 'الحجز المباشر',
    'Location / Area': 'الموقع / المنطقة',
    'Al Yarmuk, Riyadh': 'اليرموك، الرياض',
    'Therapist Crew': 'فريق المعالجين',
    'Verified Filipina Staff': 'طاقم فلبيني معتمد',
    'Male Therapist Only': 'معالج رجال فقط',
    '⚡ Fast Confirmation': '⚡ تأكيد سريع',
    '⚡ FAST CONFIRMATION': '⚡ تأكيد سريع',
    '⚡ FAST CONFIRMATION VIA WHATSAPP': '⚡ تأكيد سريع عبر واتساب',
    '⚡ Instant Booking Confirmation Via WhatsApp': '⚡ تأكيد فوري للحجز عبر واتساب',

    // Facilities
    'OUR EXCLUSIVE SPA FACILITIES': 'مرافق السبا الحصرية لدينا',
    'Immerse yourself in full relaxation and pure luxury': 'انغمس في الاسترخاء التام والفخامة الخالصة',
    'Premium Relaxation Zones': 'مناطق الاسترخاء الفاخرة',
    'Luxury Room': 'الغرفة الفاخرة',
    'Luxury room': 'الغرفة الفاخرة',
    'Moroccan Bath': 'الحمام المغربي',
    'Moroccan bath': 'الحمام المغربي',
    'Jacuzzi Area': 'منطقة الجاكوزي',
    'Jacuzzi area': 'منطقة الجاكوزي',
    'Massage Deck': 'منصة المساج',
    'Therapy Lounge': 'صالة العلاج',
    'VIP Spa Suite': 'جناح السبا VIP',
    'Sauna Room': 'غرفة الساونا',
    'Exclusive Amenities': 'مزايا حصرية',
    'Traditional Thai': 'التايلاندي التقليدي',
    'Premium Oil': 'الزيوت الفاخرة',
    'Swedish Area': 'منطقة السويدي',
    'Hot Stone Care': 'العلاج بالأحجار الساخنة',
    'Steam Therapy': 'العلاج بالبخار',
    'Royal Jacuzzi': 'الجاكوزي الملكي',
    'Moroccan Scrub': 'التقشير المغربي',
    'Executive Suite Features': 'مزايا الجناح التنفيذي',

    // Booking
    'ONLINE APPOINTMENT BOOKING': 'حجز المواعيد أونلاين',
    'Our Therapist': 'معالجنا',
    'Executive Sanctuary': 'الملاذ التنفيذي',
    'Sweet Cola therapist': 'معالج سويت كولا',
    'Sweet Cola therapist portrait': 'صورة معالج سويت كولا',
    '24/7 Executive Sanctuary oils and candles': 'زيوت وشموع الملاذ التنفيذي على مدار الساعة',
    'Thai Massage': 'المساج التايلاندي',
    'Traditional deep stretch therapy.': 'علاج تقليدي بالتمدد العميق.',
    '150 SR / 40 MINS': '150 ريال / 40 دقيقة',
    'Swedish Massage': 'المساج السويدي',
    'Gentle strokes for relaxation.': 'حركات لطيفة للاسترخاء.',
    'Oil Massage': 'مساج الزيت',
    'Full body calming massage.': 'مساج مهدئ لكامل الجسم.',
    'Traditional skin cleansing.': 'تنظيف تقليدي للبشرة.',
    'Shaving (On Demand)': 'الحلاقة (عند الطلب)',
    'Shaving (On Demand) Available Inside': 'الحلاقة (عند الطلب) متوفرة داخل المركز',
    'Clean and professional grooming services including Full Body Shaving, Bikini, and Underarm cleaning.':
      'خدمات عناية نظيفة واحترافية تشمل حلاقة كامل الجسم ومنطقة البكيني وتنظيف الإبطين.',
    'FULL CARE': 'عناية كاملة',
    'PREMIUM PACKAGE': 'الباقة الفاخرة',
    '2h 30m of Luxury: Massage, Bath, Stone, Mani & Pedi.': 'ساعتان و30 دقيقة من الفخامة: مساج، حمام، أحجار، مانيكير وباديكير.',
    '450 SR / FULL CARE': '450 ريال / عناية كاملة',
    'You Selected': 'اخترت',
    'How do you prefer to book?': 'كيف تفضّل الحجز؟',
    'Chat via WhatsApp': 'تواصل عبر واتساب',
    'Direct Local Call': 'اتصال مباشر',
    'Fill out Booking Form': 'املأ نموذج الحجز',
    'Back to options': 'العودة إلى الخيارات',
    'Full Name *': 'الاسم الكامل *',
    'Mobile / WhatsApp Number *': 'رقم الجوال / واتساب *',
    'Preferred Date *': 'التاريخ المفضل *',
    'Preferred Time *': 'الوقت المفضل *',
    'Confirm Appointment Form': 'تأكيد طلب الموعد',
    'Welcome to': 'مرحباً بك في',
    'Licensed in Riyadh, Kingdom of Saudi Arabia': 'مرخّص في الرياض، المملكة العربية السعودية',
    'Chat on WhatsApp': 'تواصل عبر واتساب',

    // Service menu & promotion
    'OUR EXCLUSIVE SPA SERVICES': 'خدمات السبا الحصرية لدينا',
    'Our Rates & Offers': 'أسعارنا وعروضنا',
    'SPA & THERAPY MENU': 'قائمة السبا والعلاج',
    'Therapeutic Massage Rates': 'أسعار المساج العلاجي',
    'Book This Session': 'احجز هذه الجلسة',
    'Moroccan Bath & Packages': 'الحمام المغربي والباقات',
    'Inquire Packages': 'استفسر عن الباقات',
    'WhatsApp Booking': 'الحجز عبر واتساب',
    'Massage Service Rates': 'أسعار خدمات المساج',
    'Moroccan Bath Package Rates': 'أسعار باقات الحمام المغربي',
    'DAILY EVENTS & PROMOTIONS': 'الفعاليات والعروض اليومية',
    'Live': 'مباشر',
    "📢 Today's Update": '📢 تحديث اليوم',
    'June 02, 2026': '02 يونيو 2026',
    "Good evening! Active full roster of certified Filipina therapists ready for tonight's slots. Open until late!":
      'مساء الخير! فريقنا الكامل من المعالجين الفلبينيين المعتمدين جاهز لمواعيد الليلة. مفتوح حتى وقت متأخر!',
    '🔥 Flash Promo': '🔥 عرض سريع',
    'Flash discount alert! Book any Moroccan bath combo between 1 PM to 4 PM tomorrow and get an extra 10 minutes hot stone extension completely free.':
      'تنبيه خصم سريع! احجز أي باقة حمام مغربي غداً بين الساعة 1 ظهراً و4 عصراً واحصل على 10 دقائق إضافية من العلاج بالأحجار الساخنة مجاناً.',
    'PREMIUM SPA PACKAGE': 'باقة السبا الفاخرة',
    '★ PREMIUM SPA PACKAGE - SAR 450': '★ باقة السبا الفاخرة - 450 ريال',
    '2h 30m of full luxury: Massage, Moroccan bath, hot stone, manicure and pedicure.':
      'ساعتان و30 دقيقة من الفخامة الكاملة: مساج، حمام مغربي، أحجار ساخنة، مانيكير وباديكير.',
    '450 SAR / FULL CARE': '450 ريال / عناية كاملة',
    'BOOK NOW | احجز الآن': 'احجز الآن',
    'BASIC WELLNESS MASSAGE': 'مساج العافية الأساسي',
    'ALL BASIC MASSAGES - 150SR / 40 MINUTES': 'جميع أنواع المساج الأساسي - 150 ريال / 40 دقيقة',
    'THAI MASSAGE (DEEP EXTENSION)': 'المساج التايلاندي (تمدد عميق)',
    'SWEDISH MASSAGE (RELIEVING STRESS)': 'المساج السويدي (تخفيف التوتر)',
    'OIL MASSAGE (RELAXING BODY)': 'مساج الزيت (استرخاء الجسم)',
    'MOROCCAN BATH (SKIN CLEANSING)': 'الحمام المغربي (تنظيف البشرة)',
    'Book Basic Treatment via WhatsApp': 'احجز الجلسة الأساسية عبر واتساب',

    // Location
    'VISIT OUR SPA': 'قم بزيارة السبا',
    'Need dynamic navigation': 'تحتاج إلى اتجاهات للوصول',
    'Start Chat via WhatsApp': 'ابدأ المحادثة عبر واتساب',

    // About
    'ABOUT OUR CENTER': 'عن مركزنا',
    'The Sanctuary of Relaxation': 'ملاذ الاسترخاء',
    'OUR STORY & PHILOSOPHY': 'قصتنا وفلسفتنا',
    'Established in the heart of Riyadh,': 'تأسس في قلب الرياض،',
    'was founded with a singular, prestigious vision: to redefine executive relaxation and holistic care. We blend authentic therapeutic wisdom with ultra-modern luxury infrastructure to provide an unparalleled sanctuary away from the stress of modern professional life.':
      'برؤية فريدة ومرموقة: إعادة تعريف الاسترخاء التنفيذي والعناية الشاملة. نمزج الحكمة العلاجية الأصيلة مع بنية تحتية فاخرة وعصرية لنقدم ملاذاً لا مثيل له بعيداً عن ضغوط الحياة المهنية الحديثة.',
    'Certified Experts': 'خبراء معتمدون',
    'Our elite roster features professional, strictly licensed Filipina therapists with years of rigorous anatomical and clinical massage backgrounds.':
      'يضم فريقنا المتميز معالجين فلبينيين محترفين ومرخصين بالكامل، يتمتعون بسنوات من الخبرة في علم التشريح والمساج العلاجي.',
    'Luxury Ambiance': 'أجواء فاخرة',
    'Step inside customized VIP suites, designed with premium environmental lighting, soundscapes, and advanced premium custom cave elements.':
      'ادخل إلى أجنحة VIP مصممة خصيصاً بإضاءة فاخرة وأجواء صوتية مريحة وعناصر كهف مميزة.',
    'Pure Hygiene': 'نظافة تامة',
    'We adhere to premium hospital-grade sanitation. Every suite, bath equipment, and towel undergoes thorough biological sterilization post every single session.':
      'نلتزم بمعايير تعقيم بمستوى المستشفيات. يخضع كل جناح وكل أدوات الحمام والمناشف لتعقيم شامل بعد كل جلسة.',
    'Ready to Experience Ultimate Luxury?': 'هل أنت مستعد لتجربة الفخامة القصوى؟',
    'Reserve an executive slot today and receive direct instant priority routing via our WhatsApp concierge hotline.':
      'احجز موعدك التنفيذي اليوم واحصل على أولوية فورية عبر خط خدمة العملاء على واتساب.',
    'Book a Session Now': 'احجز جلسة الآن',
    'More About Return Policy': 'المزيد عن سياسة الاسترجاع',
    'More About Privacy Policy': 'المزيد عن سياسة الخصوصية',

    // Privacy policy
    'Privacy Policy': 'سياسة الخصوصية',
    'This Privacy Policy describes how Hotcola collects and uses information when you contact us through our website or WhatsApp.':
      'توضح سياسة الخصوصية هذه كيف تجمع سويت كولا المعلومات وتستخدمها عند تواصلك معنا عبر موقعنا أو واتساب.',
    'Information We Collect': 'المعلومات التي نجمعها',
    'Name': 'الاسم',
    'Phone number': 'رقم الهاتف',
    'Messages you send through WhatsApp': 'الرسائل التي ترسلها عبر واتساب',
    'Appointment requests': 'طلبات المواعيد',
    'How We Use Your Information': 'كيف نستخدم معلوماتك',
    'The information is used only to:': 'تُستخدم المعلومات فقط من أجل:',
    'Respond to customer inquiries': 'الرد على استفسارات العملاء',
    'Manage service appointments': 'إدارة مواعيد الخدمات',
    'Provide customer support': 'تقديم الدعم للعملاء',
    'Data Protection': 'حماية البيانات',
    'We respect your privacy and do not sell or share personal information with third parties.':
      'نحترم خصوصيتك ولا نبيع معلوماتك الشخصية أو نشاركها مع أي طرف ثالث.',
    'Third-Party Services': 'خدمات الطرف الثالث',
    'We may use services such as WhatsApp for communication.': 'قد نستخدم خدمات مثل واتساب للتواصل.',
    'Contact': 'تواصل معنا',
    'If you have questions about this policy, please contact us through our website.':
      'إذا كانت لديك أسئلة حول هذه السياسة، يرجى التواصل معنا عبر موقعنا.',
    '© Hotcola 2026': '© سويت كولا 2026',

    // Chat widget & footer
    'Cola Assistant': 'مساعد كولا',
    'Direct to WhatsApp • Fast Response': 'مباشرة إلى واتساب • رد سريع',
    'Online • Direct Link': 'متصل • رابط مباشر',
    'Send to WhatsApp →': 'أرسل إلى واتساب ←',
    'Your message will automatically mirror on WhatsApp': 'ستظهر رسالتك تلقائياً على واتساب',
    '100% Certified & Licensed Commercial Establishment': 'منشأة تجارية معتمدة ومرخصة 100%',
    '© 2026 SWEET COLA MASSAGE IN RIYADH': '© 2026 سويت كولا للمساج في الرياض',
    'Al Yarmuk, Riyadh, Kingdom of Saudi Arabia': 'اليرموك، الرياض، المملكة العربية السعودية',

    // Typed chat greetings
    'Hi! I am Cola. How can I help you? ✨': 'مرحباً! أنا كولا. كيف يمكنني مساعدتك؟ ✨',
    'Book your Premium Massage now! 💆‍♂️': 'احجز جلسة المساج الفاخرة الآن! 💆‍♂️',
    'Available 24/7 in Al Yarmuk, Riyadh! 📍': 'متاحون على مدار الساعة في اليرموك، الرياض! 📍',
    'Chat with us directly via WhatsApp! ⚡': 'تواصل معنا مباشرة عبر واتساب! ⚡',
    'Inquire about our packages here! 💆‍♂️': 'استفسر عن باقاتنا هنا! 💆‍♂️',
    'Check out our Premium Services! 👑': 'اكتشف خدماتنا الفاخرة! 👑',
    'Check out our Moroccan Bath offers! 🛁': 'اكتشف عروض الحمام المغربي! 🛁',
    'Welcome to Sweet Cola Massage! ✨': 'مرحباً بك في سويت كولا للمساج! ✨',
    'Book your relaxation now.': 'احجز جلسة الاسترخاء الآن.',
    'Filipino Certified Therapists 🇵🇭': 'معالجون فلبينيون معتمدون 🇵🇭',
    'Need dynamic navigation directions? 📍': 'تحتاج إلى اتجاهات للوصول؟ 📍',
    'Message our team instantly on WhatsApp! ⚡': 'راسل فريقنا فوراً عبر واتساب! ⚡',
    'We are open and fully staffed tonight! ✨': 'نحن مفتوحون والفريق كامل الليلة! ✨',

    // Page titles
    'Service Menu & Rates | Sweet Cola Massage In Riyadh': 'قائمة الخدمات والأسعار | سويت كولا للمساج في الرياض'
  };

  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  var SKIP = 'script,style,noscript,[data-no-i18n]';
  var textState = new WeakMap();
  var attrState = new WeakMap();
  var lang = 'en';
  try { lang = localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : 'en'; } catch (e) {}

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function lookup(s) { return Object.prototype.hasOwnProperty.call(AR, norm(s)) ? AR[norm(s)] : null; }

  window.siteLang = function () { return lang; };
  window.siteT = function (s) { return lang === 'ar' ? (lookup(s) || s) : s; };

  function applyText(node) {
    var rec = textState.get(node);
    var cur = node.nodeValue;
    var en = rec && cur === rec.out ? rec.en : cur;
    if (lang === 'ar') {
      var ar = lookup(en);
      if (!ar) return;
      var out = en.match(/^\s*/)[0] + ar + en.match(/\s*$/)[0];
      textState.set(node, { en: en, out: out });
      if (cur !== out) node.nodeValue = out;
    } else if (rec && cur === rec.out) {
      node.nodeValue = rec.en;
      textState.delete(node);
    }
  }

  function applyAttrs(el) {
    var map = attrState.get(el) || {};
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var cur = el.getAttribute(a);
      var rec = map[a];
      var en = rec && cur === rec.out ? rec.en : cur;
      if (lang === 'ar') {
        var ar = lookup(en);
        if (!ar) return;
        map[a] = { en: en, out: ar };
        if (cur !== ar) el.setAttribute(a, ar);
      } else if (rec && cur === rec.out) {
        el.setAttribute(a, rec.en);
        delete map[a];
      }
    });
    attrState.set(el, map);
  }

  function walk(root) {
    if (root.nodeType === 3) {
      if (root.parentElement && !root.parentElement.closest(SKIP)) applyText(root);
      return;
    }
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    applyAttrs(root);
    root.querySelectorAll('[' + ATTRS.join('],[') + ']').forEach(applyAttrs);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        return n.parentElement && !n.parentElement.closest(SKIP) && n.nodeValue.trim()
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n;
    while ((n = walker.nextNode())) applyText(n);
  }

  var originalTitle = null;
  function applyTitle() {
    if (originalTitle === null) originalTitle = document.title;
    document.title = lang === 'ar' ? (lookup(originalTitle) || 'سويت كولا للمساج في الرياض') : originalTitle;
  }

  function keepSlidersLtr() {
    document.querySelectorAll('body *').forEach(function (el) {
      var name = getComputedStyle(el).animationName;
      if (name && /scroll/i.test(name)) el.setAttribute('dir', 'ltr');
    });
    document.querySelectorAll('[onclick*="toggleChat"]').forEach(function (el) {
      var widget = el.closest('.fixed');
      if (widget) widget.setAttribute('dir', 'ltr');
    });
  }

  var button;
  function updateButton() {
    if (!button) return;
    button.textContent = lang === 'ar' ? 'English' : 'العربية';
    button.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
    button.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  }

  function apply() {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (document.body) walk(document.body);
    applyTitle();
    updateButton();
  }

  function setLang(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    apply();
  }
  window.setSiteLang = setLang;

  function injectStyles() {
    var font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap';
    document.head.appendChild(font);

    var style = document.createElement('style');
    style.textContent =
      'html[lang="ar"] body, html[lang="ar"] body *:not(i):not(svg):not(path):not([class*="fa-"]) {' +
      'font-family: "Tajawal", sans-serif !important; letter-spacing: 0 !important; }' +
      '.site-lang-toggle { position: fixed; left: 16px; bottom: 24px; z-index: 9998; min-width: 44px; min-height: 44px;' +
      'padding: 0 18px; border-radius: 9999px; border: 1px solid rgba(245, 158, 11, 0.6); background: rgba(9, 9, 11, 0.85);' +
      'color: #fbbf24; font: 700 15px/1 "Tajawal", sans-serif; letter-spacing: 0; cursor: pointer;' +
      'backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 6px 20px rgba(0,0,0,0.45); }' +
      '.site-lang-toggle:active { background: #f59e0b; color: #09090b; }' +
      '.site-lang-toggle:focus-visible { outline: 2px solid #fbbf24; outline-offset: 3px; }';
    document.head.appendChild(style);
  }

  function initButton() {
    var existing = document.getElementById('langToggle');
    if (existing) {
      existing.removeAttribute('onclick');
      button = existing;
    } else {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'site-lang-toggle';
      button.setAttribute('data-no-i18n', '');
      document.body.appendChild(button);
    }
    button.addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
  }

  function init() {
    injectStyles();
    initButton();
    keepSlidersLtr();
    apply();
    new MutationObserver(function (mutations) {
      if (lang !== 'ar') return;
      mutations.forEach(function (m) {
        if (m.type === 'characterData') walk(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
