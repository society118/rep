const find = selector => document.querySelector(selector)
const groups = [...document.querySelectorAll('[data-category]')]
const filters = [...document.querySelectorAll('.filters a')]
const dialog = find('dialog')
const menu = find('#menu')
const hero = find('.hero')
const current = () => location.hash.slice(1)
let previous = ''

const DICT = {
  ru: {
    more_title: "Другие проекты",
    f_shop: "Строительный магазин",
    shop_alt: "Штукатурная станция FORGEX",
    shop_desc: "Покупатель сравнивает станции, рассчитывает окупаемость и оформляет пробный заказ. В панели магазина видно, как меняются остатки.",
    topic_shop: "строительного магазина",
    __title: 'E1loy — Сайты для бизнеса · Портфолио',
    __desc: 'Примеры сайтов для строительных магазинов, автосервисов, клиник, кофеен и барбершопов. Выберите свою сферу, посмотрите демо и обсудите проект с E1loy.',
    logo_aria: 'E1loy, главная',
    menu_aria: 'Меню',
    close_aria: 'Закрыть',
    filters_aria: 'Сфера бизнеса',
    nav_projects: 'Проекты',
    nav_pricing: 'Стоимость',
    nav_about: 'Обо мне',
    h1: 'Сайты для бизнеса<span>.</span>',
    f_all: 'Все проекты',
    f_auto: 'Авто и диски',
    f_health: 'Косметология и стоматология',
    f_coffee: 'Кофейни и HoReCa',
    f_local: 'Барбершопы',
    nx_alt: 'Чёрный болид №25 с оранжевой полосой',
    nx_desc: 'Концепт для СТО, детейлинга и шиномонтажа. Клиент выбирает покрытие дисков, видит цену и оставляет заявку на запись.',
    btn_case: 'Смотреть кейс',
    btn_talk: 'Обсудить под ваш бизнес',
    btn_3d: '3D-обзор',
    coffee_alt: 'Эспрессо в чёрной чашке',
    coffee_desc: 'Меню с фильтрами, выбор молока и предзаказ. Гость собирает корзину и указывает, когда заберёт кофе.',
    aura_alt: 'Уход за кожей',
    aura_desc: 'Каталог процедур с ценами и длительностью. Для записи можно выбрать косметолога, дату и время.',
    dental_alt: 'Иллюстрация стоматологического кабинета',
    dental_title: 'Гиппократ',
    dental_desc: 'Сайт стоматологии в Виннице. Пациент видит прайс, график и адрес клиники и может позвонить для записи.',
    barber_alt: 'Инструменты барбера',
    barber_desc: 'Цены на стрижки и комплексы, профили мастеров и форма бронирования с выбором времени.',
    pricing_h: 'Стоимость и процесс',
    pricing_p: 'Базовый лендинг за 2–3 дня. Стоимость 3D, интеграций и сложных форм согласуем до начала работы.',
    btn_discuss: 'Обсудить проект',
    faq1_q: 'Что входит в стоимость?',
    faq1_a: 'Структура страницы, дизайн под вашу сферу, адаптация под телефон, кнопки связи и запуск сайта.',
    faq2_q: 'Что нужно для старта?',
    faq2_a: 'Пришлите список услуг, цены, контакты и несколько фото работ. Если есть пример сайта, который нравится, добавьте ссылку.',
    faq3_q: 'Как получать заявки?',
    faq3_a: 'Можем добавить звонок, переход в мессенджер или подключить форму к Telegram-боту. Для онлайн-записи согласуем календарь и доступные часы.',
    about_h: 'Обо мне',
    about_t: 'Привет, я E1loy.',
    about_p: 'Разрабатываю сайты для локального бизнеса. Продумываю путь от первого просмотра до заявки, пишу код, подключаю формы и запускаю сайт.',
    to_top: 'Наверх ↑',
    modal_tag: 'Авто и диски · Концепт',
    modal_p1: 'Рассмотрите болид со всех сторон в 3D. Для мастерской такой обзор можно объединить с выбором покрытия и расчётом цены, как в демо ROTOR.',
    modal_btn_rotor: 'Подобрать цвет дисков',
    modal_btn_3d: 'Открыть 3D-болид',
    modal_h3: 'От прайса к записи',
    modal_p2: 'Демопрайс за комплект из четырёх дисков R18. В конфигураторе можно выбрать размер от R15 до R22 и один из шести цветов.',
    color_sb: 'Серебро или чёрный',
    color_gr: 'Графит',
    color_br: 'Бронза',
    modal_p3: 'Клиент добавляет фото и комментарий, а затем отправляет заявку в мессенджер. Время визита согласовывает мастер.',
    modal_talk: 'Разобрать задачу вашего бизнеса',
    tg_prefix: 'Здравствуйте! Хочу обсудить сайт для ',
    topic_auto: 'автосервиса',
    topic_coffee: 'кофейни',
    topic_aura: 'косметологии',
    topic_dental: 'стоматологии',
    topic_barber: 'барбершопа',
    topic_noctis: 'автобизнеса по примеру NOCTIS'
  },
  uk: {
    more_title: "Інші проєкти",
    f_shop: "Будівельний магазин",
    shop_alt: "Штукатурна станція FORGEX",
    shop_desc: "Покупець порівнює станції, розраховує окупність і оформлює пробне замовлення. У панелі магазину видно, як змінюються залишки.",
    topic_shop: "будівельного магазину",
    __title: 'E1loy — Сайти для бізнесу · Портфоліо',
    __desc: 'Приклади сайтів для будівельних магазинів, автосервісів, клінік, кав’ярень і барбершопів. Виберіть свою сферу, перегляньте демо та обговоріть проєкт з E1loy.',
    logo_aria: 'E1loy, головна',
    menu_aria: 'Меню',
    close_aria: 'Закрити',
    filters_aria: 'Сфера бізнесу',
    nav_projects: 'Проєкти',
    nav_pricing: 'Вартість',
    nav_about: 'Про мене',
    h1: 'Сайти для бізнесу<span>.</span>',
    f_all: 'Усі проєкти',
    f_auto: 'Авто й диски',
    f_health: 'Косметологія та стоматологія',
    f_coffee: 'Кав’ярні та HoReCa',
    f_local: 'Барбершопи',
    nx_alt: 'Чорний болід №25 з помаранчевою смугою',
    nx_desc: 'Концепт для СТО, детейлінгу й шиномонтажу. Клієнт обирає покриття дисків, бачить ціну та залишає заявку на запис.',
    btn_case: 'Дивитися кейс',
    btn_talk: 'Обговорити під ваш бізнес',
    btn_3d: '3D-огляд',
    coffee_alt: 'Еспресо у чорній чашці',
    coffee_desc: 'Меню з фільтрами, вибір молока та передзамовлення. Гість збирає кошик і вказує, коли забере каву.',
    aura_alt: 'Догляд за шкірою',
    aura_desc: 'Каталог процедур із цінами та тривалістю. Для запису можна вибрати косметолога, дату й час.',
    dental_alt: 'Ілюстрація стоматологічного кабінету',
    dental_title: 'Гіппократ',
    dental_desc: 'Сайт стоматології у Вінниці. Пацієнт бачить прайс, графік і адресу клініки та може зателефонувати для запису.',
    barber_alt: 'Інструменти барбера',
    barber_desc: 'Ціни на стрижки й комплекси, профілі майстрів та форма бронювання з вибором часу.',
    pricing_h: 'Вартість і процес',
    pricing_p: 'Базовий лендінг за 2–3 дні. Вартість 3D, інтеграцій і складних форм узгодимо до початку роботи.',
    btn_discuss: 'Обговорити проєкт',
    faq1_q: 'Що входить у вартість?',
    faq1_a: 'Структура сторінки, дизайн під вашу сферу, адаптація під телефон, кнопки зв’язку та запуск сайту.',
    faq2_q: 'Що потрібно для старту?',
    faq2_a: 'Надішліть перелік послуг, ціни, контакти та кілька фото робіт. Якщо є приклад сайту, який подобається, додайте посилання.',
    faq3_q: 'Як отримувати заявки?',
    faq3_a: 'Можемо додати дзвінок, перехід у месенджер або підключити форму до Telegram-бота. Для онлайн-запису узгодимо календар та доступні години.',
    about_h: 'Про мене',
    about_t: 'Привіт, я E1loy.',
    about_p: 'Розробляю сайти для локального бізнесу. Продумую шлях від першого перегляду до заявки, пишу код, підключаю форми та запускаю сайт.',
    to_top: 'Вгору ↑',
    modal_tag: 'Авто й диски · Концепт',
    modal_p1: 'Роздивіться болід з усіх боків у 3D. Для майстерні такий огляд можна поєднати з вибором покриття й розрахунком ціни, як у демо ROTOR.',
    modal_btn_rotor: 'Підібрати колір дисків',
    modal_btn_3d: 'Відкрити 3D-болід',
    modal_h3: 'Від прайсу до запису',
    modal_p2: 'Демопрайс за комплект із чотирьох дисків R18. У конфігураторі можна вибрати розмір від R15 до R22 і один із шести кольорів.',
    color_sb: 'Срібло або чорний',
    color_gr: 'Графіт',
    color_br: 'Бронза',
    modal_p3: 'Клієнт додає фото та коментар, а потім надсилає заявку в месенджері. Час візиту погоджує майстер.',
    modal_talk: 'Розібрати задачу вашого бізнесу',
    tg_prefix: 'Вітаю! Хочу обговорити сайт для ',
    topic_auto: 'автосервісу',
    topic_coffee: 'кав’ярні',
    topic_aura: 'косметології',
    topic_dental: 'стоматології',
    topic_barber: 'барбершопу',
    topic_noctis: 'автобізнесу за прикладом NOCTIS'
  },
  en: {
    more_title: "More projects",
    f_shop: "Construction supply store",
    shop_alt: "FORGEX plastering machine",
    shop_desc: "Compare machines, estimate payback and place a demo order. Open the store dashboard to see stock levels update.",
    topic_shop: "construction supply store",
    __title: 'E1loy — Websites for Business · Portfolio',
    __desc: 'Website demos for construction supply stores, auto shops, clinics, coffee shops, and barbershops. Choose your niche, explore the live demo, and discuss your project with E1loy.',
    logo_aria: 'E1loy, home',
    menu_aria: 'Menu',
    close_aria: 'Close',
    filters_aria: 'Business category',
    nav_projects: 'Projects',
    nav_pricing: 'Pricing',
    nav_about: 'About',
    h1: 'Websites for business<span>.</span>',
    f_all: 'All projects',
    f_auto: 'Auto & wheels',
    f_health: 'Cosmetology & dental',
    f_coffee: 'Coffee & HoReCa',
    f_local: 'Barbershops',
    nx_alt: 'Black race car #25 with an orange stripe',
    nx_desc: 'Concept for auto service, detailing, and tire shops. Clients pick a wheel coating, see the price, and submit a booking request.',
    btn_case: 'View case',
    btn_talk: 'Tailor for your business',
    btn_3d: '3D view',
    coffee_alt: 'Espresso in a black cup',
    coffee_desc: 'Filterable menu, milk options, and pre-order flow. Guests build a cart and pick a pickup time.',
    aura_alt: 'Skincare close-up',
    aura_desc: 'Catalog of procedures with prices and duration. Clients can choose a specialist, date, and time.',
    dental_alt: 'Dental clinic illustration',
    dental_title: 'Hippocrates',
    dental_desc: 'Dental clinic website in Vinnytsia. Patients see pricing, hours, and address, and can call to book.',
    barber_alt: 'Barber tools',
    barber_desc: 'Haircut and combo pricing, barber profiles, and a booking form with time selection.',
    pricing_h: 'Pricing & process',
    pricing_p: 'A basic landing page in 2–3 days. 3D views, integrations, and complex forms are quoted before we start.',
    btn_discuss: 'Discuss project',
    faq1_q: 'What is included?',
    faq1_a: 'Page structure, niche-tailored design, mobile responsiveness, contact buttons, and deployment.',
    faq2_q: 'What is needed to start?',
    faq2_a: 'Send your service list, prices, contacts, and a few photos. Add links to any websites you like.',
    faq3_q: 'How do leads arrive?',
    faq3_a: 'We can add click-to-call, messenger links, or send form submissions to a Telegram bot. Online booking can use a shared calendar.',
    about_h: 'About me',
    about_t: 'Hi, I am E1loy.',
    about_p: 'I build websites for local businesses. From first glance to submitted lead, I design the flow, write the code, wire up forms, and launch the site.',
    to_top: 'Top ↑',
    modal_tag: 'Auto & wheels · Concept',
    modal_p1: 'Explore the car from every angle in 3D. For a workshop, this view can be paired with coating selection and price estimation, like the ROTOR demo.',
    modal_btn_rotor: 'Pick wheel color',
    modal_btn_3d: 'Open 3D car',
    modal_h3: 'From price list to booking',
    modal_p2: 'Demo pricing for a set of four R18 wheels. The configurator lets you pick R15 to R22 and six finishes.',
    color_sb: 'Silver or black',
    color_gr: 'Graphite',
    color_br: 'Bronze',
    modal_p3: 'Clients attach a photo and comment, then send the request in a messenger. The technician confirms the visit time.',
    modal_talk: 'Discuss your business goal',
    tg_prefix: 'Hi! I would like to discuss a website for my ',
    topic_auto: 'auto shop',
    topic_coffee: 'coffee shop',
    topic_aura: 'cosmetology studio',
    topic_dental: 'dental clinic',
    topic_barber: 'barbershop',
    topic_noctis: 'auto business like NOCTIS'
  }
}

function updateTelegramLinks() {
  if (!window.E1loyI18n) return
  const t = window.E1loyI18n.t
  document.querySelectorAll('[data-topic]').forEach(a => {
    const base = a.href.split('?')[0]
    const topicKey = 'topic_' + a.dataset.topic
    const text = t('tg_prefix') + t(topicKey, a.dataset.topic) + '.'
    a.href = base + '?text=' + encodeURIComponent(text)
    a.target = '_blank'
    a.rel = 'noopener'
  })
}

window.addEventListener('e1loy:langchange', updateTelegramLinks)

if (window.E1loyI18n) {
  window.E1loyI18n.init(DICT, { mount: 'header .bar', before: '.tg' })
}

// Use the existing case links, images and localized titles.
function relatedWork(category) {
  const panel = find('#more-work')
  panel.hidden = !category
  const list = panel.querySelector('.suggestions')
  list.replaceChildren()
  if (!category) return
  const candidates = ['coffee','health','local','shop']
    .filter(key => key !== category)
    .flatMap(key => [...document.querySelectorAll('[data-category="' + key + '"] article')])
  for (const article of candidates.slice(0,3)) {
    const link = article.querySelector('.cover').cloneNode(false)
    link.removeAttribute('class')
    const picture = document.createElement('div')
    picture.className = 'cover'
    const image = article.querySelector('.cover img').cloneNode(false)
    image.alt = ''
    image.removeAttribute('data-i18n-alt')
    picture.append(image)
    link.append(picture,article.querySelector('h3').cloneNode(true))
    list.append(link)
  }
}
function route(){
  const key = current()
  const selected = groups.some(g => g.dataset.category === key)
  menu.setAttribute('aria-expanded','false')
  if(key === 'noctis'){
    find('[data-category="auto"]').hidden = false
    dialog.showModal()
    dialog.scrollTop = 0
    return
  }
  dialog.close()
  previous = location.hash
  if(selected || ['projects','home',''].includes(key)){
    relatedWork(selected ? key : null)
    groups.forEach(g => g.hidden = selected && g.dataset.category !== key)
    filters.forEach(link => {
      if(link.hash === (selected ? location.hash : '#projects')) link.setAttribute('aria-current','true')
      else link.removeAttribute('aria-current')
    })
    if(selected && window.scrollY > find('#projects').offsetTop) find('#projects').scrollIntoView({behavior:'instant'})
  }
}
window.addEventListener('hashchange',route)
function exitCase(){
  if(history.state?.caseEntry){
    history.back()
    return
  }
  history.replaceState(null,'',previous || '#projects')
  route()
}
find('#close').onclick = exitCase
dialog.oncancel = e => {
  e.preventDefault()
  exitCase()
}
dialog.onclick = e => {
  if(e.target !== dialog) return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) exitCase()
}
find('a[href="#noctis"]').onclick = e => {
  if(e.ctrlKey || e.metaKey || e.shiftKey) return
  e.preventDefault()
  history.pushState({caseEntry:true},'','#noctis')
  route()
}
window.addEventListener('popstate',route)
menu.onclick = () => menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'))
find('nav').onclick = () => menu.setAttribute('aria-expanded','false')
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  hero.onpointermove = e => {
    const r=hero.getBoundingClientRect()
    hero.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*4+'deg')
    hero.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*4+'deg')
  }
  hero.onpointerleave = () => {
    hero.style.removeProperty('--rx')
    hero.style.removeProperty('--ry')
  }
}
function syncShopLanguage() {
  const lang = document.documentElement.lang
  document.querySelectorAll('[data-category="shop"] a[href^="forgex/"]').forEach(a => {
    a.href = 'forgex/index.html?lang=' + encodeURIComponent(lang)
  })
}
window.addEventListener('e1loy:langchange',syncShopLanguage)
syncShopLanguage()

route()
