const $ = id => document.getElementById(id)
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const i18n = window.E1loyI18n

const DICT = {
  ru: {
    __title: 'AURA Esthetics — студия эстетической косметологии',
    nav_services: 'Услуги', nav_results: 'До и после', nav_team: 'Специалисты', nav_faq: 'Вопросы', nav_contacts: 'Контакты',
    city: 'Днепр', kicker: 'Студия эстетики лица',
    h1: 'Эстетическая<br><em>косметология</em>',
    hero_p: 'Подберём уход по состоянию вашей кожи. На первой консультации обсудим цели, составим план и объясним стоимость.',
    btn_consult: 'Записаться на консультацию',
    srv_h2: 'Наши <em>услуги</em>', srv_p: 'Стоимость указана за один визит. Итоговую сумму согласуем до начала процедуры.',
    res_h2: 'До <em>и после</em>', res_p: 'Смоделированные примеры, созданные с помощью ИИ. Это не фото пациентов и не прогноз результата.',
    team_h2: 'Наши <em>специалисты</em>', team_p: 'Демонстрационные профили. Портреты созданы с помощью ИИ, имена и стаж приведены для примера.',
    lic_q: 'Лицензия и документы', lic_a: 'Это портфолио дизайнера. Данные о лицензии клиники и документах специалистов не предоставлены.',
    faq_h2: 'Частые <em>вопросы</em>',
    f1_q: 'Как выбрать процедуру?', f1_a: 'Если вы ещё не определились, выберите консультацию. На встрече можно рассказать о привычном уходе и обсудить ожидания со специалистом.',
    f2_q: 'Сколько стоит консультация?', f2_a: 'В демонстрационном прайсе первая консультация бесплатная. Для разговора со специалистом предусмотрено 30 минут.',
    f3_q: 'Можно ли выбрать конкретного специалиста?', f3_a: 'Да. Нажмите «Выбрать специалиста» под портретом или укажите имя в дополнительных параметрах формы.',
    f4_q: 'Когда запись считается подтверждённой?', f4_a: 'После ответа администратора с датой и временем визита. В этой демоверсии форма только готовит текст заявки.',
    loc_h: 'Днепр, центр', loc_hours: 'Ежедневно с 09:00 до 20:00', loc_map: 'Район в Google Maps ↗', loc_note: 'Ориентировочная локация демостудии',
    book_h2: 'Запись <em>на визит</em>', book_p: 'Подготовьте заявку для администратора. В демоверсии данные остаются на вашем устройстве.',
    lbl_name: 'Ваше имя', ph_name: 'Имя', lbl_contact: 'Контакт в мессенджере', ph_contact: 'Telegram @ник или номер Viber',
    lbl_service: 'Процедура', extra_sum: 'Специалист, дата и время', lbl_person: 'Специалист',
    lbl_day: 'Желаемая дата', lbl_time: 'Время', any_time: 'Любое',
    btn_prepare: 'Подготовить заявку', lbl_msg: 'Текст заявки',
    ready_p: 'Заявка ещё не отправлена. Это демо без подключённого администратора.',
    btn_copy: 'Скопировать заявку', btn_edit: 'Изменить',
    footer_port: 'Портфолио E1loy', to_top: 'Наверх ↑',
    min: 'мин', free: 'бесплатно', consult: 'Консультация', rec_person: 'По рекомендации студии',
    pick_proc: 'Выбрать процедуру', pick_person: 'Выбрать специалиста', before: 'До', after: 'Після',
    copied: 'Заявку скопировано.', copy_sel: 'Скопируйте выделенный текст.',
    msg_head: 'Здравствуйте! Хочу записаться в AURA.',
    filter_all: 'Все',
    photos: ['Макропортрет в тёплом свете', 'Текстура сыворотки', 'Текстура крема'],
    filters: ['Все', 'Уход', 'Чистки', 'Инъекции'],
    services: [
      ['Аппаратная косметология', 'Лазерная эпиляция', 'Постепенное уменьшение роста волос в выбранной зоне.', 30, 650],
      ['Инъекции', 'Инъекционная косметология', 'Работа с мимическими морщинами по индивидуальному плану врача.', 45, 2600],
      ['Инъекции', 'Биоревитализация', 'Акцент на увлажнении и упругости кожи.', 40, 2900],
      ['Уход', 'Увлажняющий уход', 'Смягчение кожи и уменьшение ощущения стянутости.', 60, 1200],
      ['Чистки', 'Чистка и пилинги', 'Очищение пор и выравнивание текстуры кожи.', 70, 1100]
    ],
    cases: [
      [1, 'Увлажнение', 'Очищение, сыворотка и крем. На примере сравниваем матовую и увлажнённую поверхность кожи.', 3],
      [2, 'Очищение пор', 'Оценка состояния кожи, деликатная чистка и завершающий уход. Акцент на зоне носа.', 4],
      [3, 'Мелкие морщины', 'На консультации врач оценивает мимику и обсуждает ожидания. Сравните текстуру вокруг глаз.', 1]
    ],
    staff: [
      ['alina', 'Алина Коваль', 'Врач-дерматовенеролог', '7 лет'],
      ['maria', 'Мария Савченко', 'Косметолог-эстетист', '5 лет'],
      ['olena', 'Елена Литвин', 'Аппаратная косметология', '6 лет']
    ]
  },
  uk: {
    __title: 'AURA Esthetics — студія естетичної косметології у Дніпрі',
    nav_services: 'Послуги', nav_results: 'До та після', nav_team: 'Спеціалісти', nav_faq: 'Питання', nav_contacts: 'Контакти',
    city: 'Дніпро', kicker: 'Студія естетики обличчя',
    h1: 'Естетична<br><em>косметологія</em>',
    hero_p: 'Підберемо догляд за станом вашої шкіри. На першій консультації обговоримо цілі, складемо план і пояснимо вартість.',
    btn_consult: 'Записатися на консультацію',
    srv_h2: 'Наші <em>послуги</em>', srv_p: 'Вартість вказана за один візит. Остаточну суму узгоджуємо до початку процедури.',
    res_h2: 'До <em>та після</em>', res_p: 'Змодельовані приклади, створені за допомогою ШІ. Це не фото пацієнтів і не прогноз результату.',
    team_h2: 'Наші <em>спеціалісти</em>', team_p: 'Демонстраційні профілі. Портрети створені за допомогою ШІ, імена й стаж наведені для прикладу.',
    lic_q: 'Ліцензія та документи', lic_a: 'Це портфоліо дизайнера. Дані про ліцензію клініки та документи фахівців не надані.',
    faq_h2: 'Часті <em>питання</em>',
    f1_q: 'Як обрати процедуру?', f1_a: 'Якщо ви ще не визначилися, оберіть консультацію. На зустрічі можна розповісти про свій звичний догляд та обговорити очікування зі спеціалістом.',
    f2_q: 'Скільки коштує консультація?', f2_a: 'У демонстраційному прайсі перша консультація безкоштовна. Для розмови з фахівцем передбачено 30 хвилин.',
    f3_q: 'Чи можна обрати конкретного спеціаліста?', f3_a: 'Так. Натисніть «Обрати спеціаліста» під портретом або вкажіть ім’я у додаткових параметрах форми.',
    f4_q: 'Коли запис вважається підтвердженим?', f4_a: 'Після відповіді адміністратора з датою та часом візиту. У цій демоверсії форма лише готує текст заявки.',
    loc_h: 'Дніпро, центр', loc_hours: 'Щодня з 09:00 до 20:00', loc_map: 'Район у Google Maps ↗', loc_note: 'Орієнтовна локація демостудії',
    book_h2: 'Запис <em>на візит</em>', book_p: 'Підготуйте заявку для адміністратора. У демоверсії дані залишаються на вашому пристрої.',
    lbl_name: 'Ваше ім’я', ph_name: 'Ім’я', lbl_contact: 'Контакт у месенджері', ph_contact: 'Telegram @нік або номер Viber',
    lbl_service: 'Процедура', extra_sum: 'Спеціаліст, дата й час', lbl_person: 'Спеціаліст',
    lbl_day: 'Бажана дата', lbl_time: 'Час', any_time: 'Будь-який',
    btn_prepare: 'Підготувати заявку', lbl_msg: 'Текст заявки',
    ready_p: 'Заявку ще не надіслано. Це демо без підключеного адміністратора.',
    btn_copy: 'Скопіювати заявку', btn_edit: 'Змінити',
    footer_port: 'Портфоліо E1loy', to_top: 'Вгору ↑',
    min: 'хв', free: 'безкоштовно', consult: 'Консультація', rec_person: 'За рекомендацією студії',
    pick_proc: 'Обрати процедуру', pick_person: 'Обрати спеціаліста', before: 'До', after: 'Після',
    copied: 'Заявку скопійовано.', copy_sel: 'Скопіюйте виділений текст.',
    msg_head: 'Вітаю! Хочу записатися в AURA.',
    filter_all: 'Усі',
    photos: ['Макропортрет у теплому світлі', 'Текстура сироватки', 'Текстура крему'],
    filters: ['Усі', 'Догляд', 'Чистки', 'Ін’єкції'],
    services: [
      ['Апаратна косметологія', 'Лазерна епіляція', 'Поступове зменшення росту волосся у вибраній зоні.', 30, 650],
      ['Ін’єкції', 'Ін’єкційна косметологія', 'Робота з мімічними зморшками за індивідуальним планом лікаря.', 45, 2600],
      ['Ін’єкції', 'Біоревіталізація', 'Акцент на зволоженні та пружності шкіри.', 40, 2900],
      ['Догляд', 'Зволожувальний догляд', 'Пом’якшення шкіри та зменшення відчуття стягнутості.', 60, 1200],
      ['Чистки', 'Чистка та пілінги', 'Очищення пор і вирівнювання текстури шкіри.', 70, 1100]
    ],
    cases: [
      [1, 'Зволоження', 'Очищення, сироватка та крем. На прикладі порівнюємо матову й зволожену поверхню шкіри.', 3],
      [2, 'Очищення пор', 'Оцінка стану шкіри, делікатна чистка та завершальний догляд. Акцент на ділянці носа.', 4],
      [3, 'Дрібні лінії', 'На консультації лікар оцінює міміку й обговорює очікування. Порівняйте текстуру навколо очей.', 1]
    ],
    staff: [
      ['alina', 'Аліна Коваль', 'Лікар-дерматовенеролог', '7 років'],
      ['maria', 'Марія Савченко', 'Косметолог-естетист', '5 років'],
      ['olena', 'Олена Литвин', 'Апаратна косметологія', '6 років']
    ]
  },
  en: {
    __title: 'AURA Esthetics — Aesthetic Cosmetology Studio',
    nav_services: 'Services', nav_results: 'Before & after', nav_team: 'Specialists', nav_faq: 'FAQ', nav_contacts: 'Contacts',
    city: 'Dnipro', kicker: 'Facial aesthetics studio',
    h1: 'Aesthetic<br><em>cosmetology</em>',
    hero_p: 'Personalized skincare tailored to your needs. During the first consultation we discuss goals, build a plan, and explain pricing.',
    btn_consult: 'Book a consultation',
    srv_h2: 'Our <em>services</em>', srv_p: 'Prices are per visit. Final total is confirmed before the procedure begins.',
    res_h2: 'Before <em>& after</em>', res_p: 'Simulated AI-generated examples. Not patient photos or guaranteed outcomes.',
    team_h2: 'Our <em>specialists</em>', team_p: 'Demo profiles. Portraits are AI-generated; names and experience are illustrative.',
    lic_q: 'License & documents', lic_a: 'This is a designer portfolio demo. Clinic license and staff credentials are not provided.',
    faq_h2: 'Frequent <em>questions</em>',
    f1_q: 'How do I choose a procedure?', f1_a: 'If you are unsure, book a consultation to discuss your routine and goals with a specialist.',
    f2_q: 'How much is a consultation?', f2_a: 'In this demo price list, the first 30-minute consultation is complimentary.',
    f3_q: 'Can I pick a specific specialist?', f3_a: 'Yes. Click "Choose specialist" under any portrait or select their name in the form.',
    f4_q: 'When is a booking confirmed?', f4_a: 'After the administrator replies with your confirmed date and time. This demo prepares the message text only.',
    loc_h: 'Dnipro, center', loc_hours: 'Daily 09:00 – 20:00', loc_map: 'Area on Google Maps ↗', loc_note: 'Approximate demo studio location',
    book_h2: 'Book <em>a visit</em>', book_p: 'Prepare a request for the administrator. In demo mode, data stays on your device.',
    lbl_name: 'Your name', ph_name: 'Name', lbl_contact: 'Messenger contact', ph_contact: 'Telegram @handle or Viber number',
    lbl_service: 'Procedure', extra_sum: 'Specialist, date & time', lbl_person: 'Specialist',
    lbl_day: 'Preferred date', lbl_time: 'Time', any_time: 'Any time',
    btn_prepare: 'Prepare request', lbl_msg: 'Request text',
    ready_p: 'Not sent yet. This is a demo without a connected administrator.',
    btn_copy: 'Copy request', btn_edit: 'Edit',
    footer_port: 'E1loy Portfolio', to_top: 'Top ↑',
    min: 'min', free: 'free', consult: 'Consultation', rec_person: 'Studio recommendation',
    pick_proc: 'Choose procedure', pick_person: 'Choose specialist', before: 'Before', after: 'After',
    copied: 'Request copied.', copy_sel: 'Copy the selected text.',
    msg_head: 'Hi! I would like to book a visit at AURA.',
    filter_all: 'All',
    photos: ['Macro portrait in warm light', 'Serum texture', 'Cream texture'],
    filters: ['All', 'Care', 'Cleansing', 'Injections'],
    services: [
      ['Hardware cosmetology', 'Laser hair removal', 'Gradual reduction of hair growth in the selected area.', 30, 650],
      ['Injections', 'Injectable cosmetology', 'Expression line treatment based on an individual physician plan.', 45, 2600],
      ['Injections', 'Biorevitalization', 'Focus on deep hydration and skin elasticity.', 40, 2900],
      ['Care', 'Hydrating facial', 'Softens skin and relieves tightness.', 60, 1200],
      ['Cleansing', 'Cleansing & peels', 'Pore cleansing and skin texture refinement.', 70, 1100]
    ],
    cases: [
      [1, 'Hydration', 'Cleansing, serum, and cream. Comparing matte and hydrated skin texture.', 3],
      [2, 'Pore cleansing', 'Skin assessment, gentle cleansing, and finishing care focused on the nose area.', 4],
      [3, 'Fine lines', 'During consultation the physician assesses expression lines and expectations around the eyes.', 1]
    ],
    staff: [
      ['alina', 'Alina Koval', 'Dermatovenereologist', '7 years'],
      ['maria', 'Maria Savchenko', 'Aesthetician', '5 years'],
      ['olena', 'Olena Lytvyn', 'Hardware cosmetology', '6 years']
    ]
  }
}

// Fix typo in RU 'after'
DICT.ru.after = 'После'

const photoKeys = ['skin', 'serum', 'cream']
let current = 0
let activeFilter = 0

function showPhoto(step) {
  current = (current + step + photoKeys.length) % photoKeys.length
  const img = $('mainImage')
  img.src = 'media/' + photoKeys[current] + '.webp'
  img.alt = (DICT[i18n.lang]?.photos || DICT.ru.photos)[current]
  $('slide').textContent = '0' + (current + 1) + ' / 03'
  if (motion.matches && step !== 0) img.animate([{ opacity: .6, transform: 'scale(1.035)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 520 })
}
$('next').onclick = () => showPhoto(1)
$('prev').onclick = () => showPhoto(-1)
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', String($('menu').getAttribute('aria-expanded') !== 'true'))
document.addEventListener('click', e => { if (!e.target.closest('#menu')) $('menu').setAttribute('aria-expanded', 'false') })
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('menu').setAttribute('aria-expanded', 'false') })

function renderDynamic() {
  const d = DICT[i18n.lang] || DICT.ru
  const prevServiceIdx = $('service').selectedIndex > 0 ? $('service').selectedIndex : 0
  const prevPersonIdx = $('person').selectedIndex > 0 ? $('person').selectedIndex : 0

  $('catalog').innerHTML = ''
  $('service').innerHTML = ''
  $('service').add(new Option(d.consult, '0'))
  d.services.forEach(([group, name, goal, duration, price], idx) => {
    const pText = i18n.formatPrice(price, 'from')
    $('catalog').insertAdjacentHTML('beforeend', `<article><div><small>${group}</small><h3>${name}</h3></div><p>${goal}</p><time datetime="PT${duration}M">${duration} ${d.min}</time><b>${pText}</b><a class="choice" href="#booking" data-service-idx="${idx + 1}" aria-label="${name}">+</a></article>`)
    $('service').add(new Option(name, String(idx + 1)))
  })
  $('service').selectedIndex = prevServiceIdx

  $('filters').innerHTML = ''
  d.filters.forEach((label, idx) => {
    const b = document.createElement('button')
    b.textContent = label
    b.setAttribute('aria-pressed', String(idx === activeFilter))
    b.onclick = () => {
      activeFilter = idx
      for (let i = 0; i < $('filters').children.length; i++) {
        $('filters').children[i].setAttribute('aria-pressed', String(i === idx))
      }
      for (const item of $('cases').children) {
        item.hidden = idx !== 0 && Number(item.dataset.groupIdx) !== idx
        if (!item.hidden) item.classList.add('reveal')
      }
    }
    $('filters').appendChild(b)
  })

  $('cases').innerHTML = ''
  d.cases.forEach(([groupIdx, title, text, serviceIdx], i) => {
    const hidden = activeFilter !== 0 && groupIdx !== activeFilter
    $('cases').insertAdjacentHTML('beforeend', `<article data-group-idx="${groupIdx}" ${hidden ? 'hidden' : ''}><div class="compare">
    <img loading="lazy" src="media/after${i}.webp" alt="${d.after} — ${title}"><img loading="lazy" class="before" src="media/before${i}.webp" alt="${d.before} — ${title}">
    <div class="rule"></div><span>${d.before}</span><span>${d.after}</span><input type="range" value="50" aria-label="${title}"></div>
    <h3>${title}</h3><p>${text}</p><a class="textlink" href="#booking" data-service-idx="${serviceIdx + 1}">${d.pick_proc}</a></article>`)
  })

  $('people').innerHTML = ''
  $('person').innerHTML = ''
  $('person').add(new Option(d.rec_person, ''))
  d.staff.forEach(([photo, name, job, years], idx) => {
    $('people').insertAdjacentHTML('beforeend', `<article><img src="media/${photo}.webp" loading="lazy" alt="${name}"><h3>${name}</h3><p>${job} · ${years}</p><a class="textlink" href="#booking" data-person-idx="${idx + 1}">${d.pick_person}</a></article>`)
    $('person').add(new Option(name, String(idx + 1)))
  })
  $('person').selectedIndex = prevPersonIdx

  const timeSelect = $('timeSelect')
  if (timeSelect && timeSelect.options[0]) timeSelect.options[0].textContent = d.any_time

  showPhoto(0)
  bindBookingLinks()
  quote()
}

let activeSlider = null
function stopComparison(event) {
  if (event.pointerId != null && event.pointerId !== activeSlider) return
  activeSlider = null
  document.body.classList.remove('comparing')
}
$('cases').addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || !event.target.matches('.compare input')) return
  activeSlider = event.pointerId
  document.body.classList.add('comparing')
})
for (const type of ['pointerup','pointercancel','lostpointercapture']) {
  window.addEventListener(type, stopComparison, true)
}
window.addEventListener('blur', stopComparison)
$('cases').oninput = e => e.target.parentElement.style.setProperty('--x', e.target.value + '%')

function quote() {
  const d = DICT[i18n.lang] || DICT.ru
  const idx = $('service').selectedIndex - 1
  const s = d.services[idx]
  $('quote').textContent = s ? s[3] + ' ' + d.min + ' · ' + i18n.formatPrice(s[4], 'from') : '30 ' + d.min + ' · ' + d.free
  const suitable = s ? [2, 0, 0, 1, 1][idx] : null
  Array.from($('person').options).forEach((o, i) => {
    o.disabled = i > 0 && suitable !== null && i !== suitable + 1
    if (o.disabled && o.selected) $('person').selectedIndex = 0
  })
}
$('service').onchange = quote

function edit() {
  $('ready').hidden = true
  $('visit').hidden = false
  $('status').textContent = ''
}

function bindBookingLinks() {
  document.querySelectorAll('[data-service-idx],[data-person-idx],[data-service="consult"]').forEach(a => {
    a.onclick = () => {
      edit()
      if (a.dataset.service === 'consult') $('service').selectedIndex = 0
      if (a.dataset.serviceIdx) $('service').selectedIndex = Number(a.dataset.serviceIdx)
      if (a.dataset.personIdx) {
        $('service').selectedIndex = 0
        quote()
        $('person').selectedIndex = Number(a.dataset.personIdx)
        $('extra').open = true
      }
      quote()
    }
  })
}

const today = new Date()
$('day').min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
$('day').oninvalid = () => $('extra').open = true
$('visit').onsubmit = e => {
  e.preventDefault()
  const d = DICT[i18n.lang] || DICT.ru
  const f = Object.fromEntries(new FormData(e.target))
  const srvName = $('service').selectedOptions[0]?.textContent || d.consult
  const perName = $('person').selectedIndex > 0 ? $('person').selectedOptions[0].textContent : ''
  $('message').value = [d.msg_head, f.client.trim() + ' · ' + f.contact.trim(), srvName + ' · ' + $('quote').textContent, perName, f.day.split('-').reverse().join('.'), f.time].filter(Boolean).join('\n')
  $('visit').hidden = true
  $('ready').hidden = false
  $('booking').scrollIntoView()
  $('copy').focus({ preventScroll: true })
}
$('edit').onclick = () => { edit(); $('visit').elements.client.focus() }
$('copy').onclick = async () => {
  const d = DICT[i18n.lang] || DICT.ru
  try { await navigator.clipboard.writeText($('message').value); $('status').textContent = d.copied }
  catch { $('message').select(); $('status').textContent = d.copy_sel }
}

window.addEventListener('e1loy:langchange', renderDynamic)
i18n.init(DICT, { mount: 'header .bar', before: '#menu', className: 'lang-switch--light' })

if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) { target.classList.add('reveal'); observer.unobserve(target) }
  }))
  document.querySelectorAll('.title,.location,#catalog article').forEach(el => observer.observe(el))
}
