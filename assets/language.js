(() => {
// Russian source copy -> Ukrainian and English equivalents
const copy = {
  "E1loy — Сайты для бизнеса · Портфолио": ["E1loy — Сайти для бізнесу · Портфоліо", "E1loy — Business websites · Portfolio"],
  "Сайты для автосервисов, клиник, кофеен и барбершопов. Посмотрите примеры и обсудите проект с E1loy.": ["Приклади сайтів для автосервісів, клінік, кав’ярень і барбершопів. Виберіть свою сферу, перегляньте демо та обговоріть проєкт з E1loy.", "Explore websites for garages, clinics, coffee shops and barbershops. Try the demos and discuss your project with E1loy."],
  "E1loy, главная": ["E1loy, головна", "E1loy, home"],
  "Проекты": ["Проєкти", "Projects"],
  "Стоимость": ["Вартість", "Pricing"],
  "Обо мне": ["Про мене", "About"],
  "Меню": ["Меню", "Menu"],
  "Сайты для бизнеса": ["Сайти для бізнесу", "Business websites"],
  "Сфера бизнеса": ["Сфера бізнесу", "Industry"],
  "Все проекты": ["Усі проєкти", "All projects"],
  "Авто и диски": ["Авто й диски", "Cars and wheels"],
  "Косметология и стоматология": ["Косметологія та стоматологія", "Beauty and dental clinics"],
  "Кофейни и HoReCa": ["Кав’ярні та HoReCa", "Cafés and hospitality"],
  "Барбершопы и местные услуги": ["Барбершопи й локальний сервіс", "Barbers and local services"],
  "Чёрный болид №25 с оранжевой полосой": ["Чорний болід №25 з помаранчевою смугою", "Black race car number 25 with an orange stripe"],
  "Концепт для автосервиса, детейлинга и шиномонтажа. Клиент выбирает покрытие дисков, видит цену и оставляет заявку на запись.": ["Концепт для СТО, детейлінгу й шиномонтажу. Клієнт обирає покриття дисків, бачить ціну та залишає заявку на запис.", "A concept for auto shops and detailers. Customers choose a wheel finish, see the price and request an appointment."],
  "Смотреть проект": ["Дивитися кейс", "View project"],
  "автосервиса": ["автосервісу", "an auto shop"],
  "Обсудить похожий сайт": ["Обговорити під ваш бізнес", "Discuss a similar site"],
  "3D-обзор": ["3D-огляд", "3D view"],
  "Эспрессо в чёрной чашке": ["Еспресо у чорній чашці", "Espresso in a black cup"],
  "Меню с фильтрами и предзаказом. Гость выбирает молоко, добавляет напиток в корзину и указывает время самовывоза.": ["Меню з фільтрами, вибір молока та передзамовлення. Гість збирає кошик і вказує, коли забере каву.", "Guests can filter the menu, choose their milk, add drinks to the cart and schedule pickup."],
  "кофейни": ["кав’ярні", "a coffee shop"],
  "Уход за кожей": ["Догляд за шкірою", "Skincare treatment"],
  "Каталог процедур с ценами и длительностью. Для записи можно выбрать косметолога, дату и время.": ["Каталог процедур із цінами та тривалістю. Для запису можна вибрати косметолога, дату й час.", "Clients can compare treatment prices and durations, then choose a specialist, date and time."],
  "косметологической клиники": ["косметології", "a beauty clinic"],
  "Иллюстрация стоматологического кабинета": ["Ілюстрація стоматологічного кабінету", "Illustration of a dental office"],
  "Гиппократ": ["Гіппократ", "Hippocrates"],
  "Сайт стоматологии в Виннице. Пациент видит цены, часы работы и адрес клиники и может позвонить для записи.": ["Сайт стоматології у Вінниці. Пацієнт бачить прайс, графік і адресу клініки та може зателефонувати для запису.", "A dental clinic in Vinnytsia. Patients can check fees, opening hours and directions, then call to book."],
  "стоматологии": ["стоматології", "a dental practice"],
  "Инструменты барбера": ["Інструменти барбера", "Barber tools"],
  "Цены на стрижки и комплексы услуг, профили мастеров и запись с выбором времени.": ["Ціни на стрижки й комплекси, профілі майстрів та форма бронювання з вибором часу.", "Haircut and package prices, barber profiles and a booking form with time slots."],
  "барбершопа": ["барбершопу", "a barbershop"],
  "Стоимость и процесс": ["Вартість і процес", "Pricing and process"],
  "от $100": ["від 4 000 грн", "From $100"],
  "Базовый лендинг за 2–3 дня. Стоимость 3D, интеграций и сложных форм согласуем до начала работы.": ["Базовий лендінг за 2–3 дні. Вартість 3D, інтеграцій і складних форм узгодимо до початку роботи.", "A basic landing page takes 2–3 days. We agree on the cost of 3D, integrations and advanced forms before work starts."],
  "Обсудить проект": ["Обговорити проєкт", "Discuss a project"],
  "Что входит в стоимость?": ["Що входить у вартість?", "What’s included?"],
  "Структура страницы, дизайн под вашу сферу, мобильная версия, кнопки связи и запуск сайта.": ["Структура сторінки, дизайн під вашу сферу, адаптація під телефон, кнопки зв’язку та запуск сайту.", "Page structure, custom design, mobile layout, contact buttons and launch."],
  "Что нужно для старта?": ["Що потрібно для старту?", "What do I need to provide?"],
  "Пришлите список услуг, цены, контакты и несколько фото работ. Если вам нравится какой-то сайт, добавьте ссылку.": ["Надішліть перелік послуг, ціни, контакти та кілька фото робіт. Якщо є приклад сайту, який подобається, додайте посилання.", "Send your services, prices, contact details and a few photos of your work. If you like a particular website, include a link."],
  "Как получать заявки?": ["Як отримувати заявки?", "How will enquiries reach me?"],
  "Можно добавить кнопку звонка, ссылку на мессенджер или подключить форму к Telegram-боту. Для онлайн-записи согласуем календарь и доступные часы.": ["Можемо додати дзвінок, перехід у месенджер або підключити форму до Telegram-бота. Для онлайн-запису узгодимо календар та доступні години.", "Choose a call button, a messaging link or a form connected to a Telegram bot. For online bookings, we’ll agree on a calendar and available hours."],
  "Привет, я E1loy.": ["Привіт, я E1loy.", "Hi, I’m E1loy."],
  "Разрабатываю сайты для местного бизнеса. Продумываю путь от первого просмотра до заявки, пишу код, подключаю формы и запускаю сайт.": ["Розробляю сайти для локального бізнесу. Продумую шлях від першого перегляду до заявки, пишу код, підключаю форми та запускаю сайт.", "I build websites for local businesses. I plan how visitors will find what they need and get in touch, write the code, connect the forms and launch the site."],
  "Наверх ↑": ["Вгору ↑", "Back to top ↑"],
  "Закрыть": ["Закрити", "Close"],
  "Авто и диски · Концепт": ["Авто й диски · Концепт", "Cars and wheels · Concept"],
  "Рассмотрите болид со всех сторон в 3D. Для мастерской такой обзор можно совместить с выбором покрытия и расчётом цены, как в демо ROTOR.": ["Роздивіться болід з усіх боків у 3D. Для майстерні такий огляд можна поєднати з вибором покриття й розрахунком ціни, як у демо ROTOR.", "Explore the race car in 3D. A workshop can combine this view with a finish selector and price calculator, as in the ROTOR demo."],
  "Подобрать цвет дисков": ["Підібрати колір дисків", "Choose a wheel colour"],
  "Открыть болид в 3D": ["Відкрити 3D-болід", "View car in 3D"],
  "От цены до записи": ["Від прайсу до запису", "From quote to booking"],
  "Пример цен за комплект из четырёх дисков R18. В конфигураторе доступны размеры от R15 до R22 и шесть цветов.": ["Демопрайс за комплект із чотирьох дисків R18. У конфігураторі можна вибрати розмір від R15 до R22 і один із шести кольорів.", "Sample prices for four R18 wheels. The configurator offers sizes R15 to R22 and six colours."],
  "Серебро или чёрный": ["Срібло або чорний", "Silver or black"],
  "5 000 грн": ["5 000 грн", "UAH 5,000"],
  "Графит": ["Графіт", "Graphite"],
  "5 400 грн": ["5 400 грн", "UAH 5,400"],
  "Бронза": ["Бронза", "Bronze"],
  "5 800 грн": ["5 800 грн", "UAH 5,800"],
  "Клиент добавляет фото и комментарий, затем отправляет заявку в мессенджере. Мастер согласует время визита.": ["Клієнт додає фото та коментар, а потім надсилає заявку в месенджері. Час візиту погоджує майстер.", "Customers attach a photo and a note, then send the request via a messaging app. The workshop confirms the appointment time."],
  "автобизнеса по примеру NOCTIS": ["автобізнесу за прикладом NOCTIS", "an automotive business like the NOCTIS demo"],
  "Обсудить вашу задачу": ["Розібрати задачу вашого бізнесу", "Discuss your project"],
  "Язык": ["Мова", "Language"],
  "Лендинг от $100 за 2–3 дня": ["Лендінг від 4 000 грн за 2–3 дні", "Landing pages from $100 in 2–3 days"]
}
const links = [...document.querySelectorAll('.languages a')]
const messages = {
  ru: 'Здравствуйте! Хочу обсудить сайт для ',
  ua: 'Вітаю! Хочу обговорити сайт для ',
  en: 'Hi! I’d like to discuss a website for '
}
const bindings = []
function bind(source, update) {
  if (!Object.hasOwn(copy, source)) return
  const [ua, en] = copy[source]
  const values = {ru:source, ua, en}
  bindings.push(lang => update(values[lang]))
}
const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT)
for (let node = walker.nextNode(); node; node = walker.nextNode()) {
  const original = node.data
  const key = original.trim()
  bind(key, value => node.data = original.replace(key, value))
}
for (const attr of ['aria-label', 'alt', 'data-topic', 'content']) {
  document.querySelectorAll('['+attr+']').forEach(el =>
    bind(el.getAttribute(attr), value => el.setAttribute(attr, value)))
}
function render() {
  let lang = location.pathname.split('/')[1]
  if (!Object.hasOwn(messages, lang)) {
    try { lang = localStorage.getItem('portfolioLanguage') } catch {}
    if (!Object.hasOwn(messages, lang)) lang = 'ru'
  }
  document.documentElement.lang = lang === 'ua' ? 'uk' : lang
  bindings.forEach(apply => apply(lang))
  links.forEach(link => {
    if (link.pathname === '/'+lang) link.setAttribute('aria-current','true')
    else link.removeAttribute('aria-current')
  })
  document.querySelectorAll('[data-topic]').forEach(link => {
    const url = new URL(link.href)
    url.searchParams.set('text', messages[lang]+link.dataset.topic+'.')
    link.href = url.href
    link.target = '_blank'
    link.rel = 'noopener'
  })
  try { localStorage.setItem('portfolioLanguage',lang) } catch {}
}
links.forEach(link => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  history.replaceState(history.state,'',link.pathname+location.search+location.hash)
  render()
}))
window.addEventListener('popstate',render)
render()
})()
