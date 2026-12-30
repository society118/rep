const $=s=>document.getElementById(s), dialog=document.querySelector('dialog')
const i18n=window.E1loyI18n
const DICT={
  ru:{
    __title:'ROTOR — Порошковая покраска дисков',
    nav_portfolio:'Портфолио',nav_config:'Конфигуратор',nav_result:'До / После',nav_service:'Услуги',
    btn_request:'Оставить заявку',eyebrow:'СТУДИЯ ПОРОШКОВОЙ ПОКРАСКИ',
    h1:'ПОКРАСКА<br>ДИСКОВ<span>.</span>',
    hero_p:'Восстановление и порошковая покраска дисков. Примерьте цвет в 3D и узнайте стоимость.',
    btn_estimate:'Получить оценку',wheel_aria:'3D-диск. Вращайте мышью или стрелками клавиатуры',
    drag_hint:'Потяните, чтобы вращать',reset_title:'Начальный ракурс',
    lbl_color:'Цвет покрытия',lbl_size:'Диаметр диска',lbl_qty:'Количество дисков',lbl_cost:'Ориентировочная цена',
    minus_aria:'Меньше',plus_aria:'Больше',vis_eyebrow:'ВИЗУАЛИЗАЦИЯ',
    res_h2:'ДО И ПОСЛЕ<span>.</span>',
    res_p:'Передвигайте ползунок, чтобы сравнить изношенный диск с выбранным покрытием. Это 3D-модель. Оттенок на экране может отличаться от реального.',
    btn_change_color:'Изменить цвет',lbl_before:'До',lbl_after:'После',slide_aria:'Граница сравнения',
    srv_h2:'УСЛУГИ<span>.</span>',srv_p:'Расчёт включает подготовку и покраску. Ремонт повреждений оцениваем отдельно по фото.',
    btn_send_photo:'Отправить фото',
    s1_q:'Подготовка поверхности',s1_a:'Снимаем старое покрытие, очищаем поверхность и проверяем состояние каждого диска.',
    s2_q:'Порошковая покраска',s2_a:'Наносим грунт, порошковую краску выбранного цвета и защитный лак с полимеризацией в печи.',
    s3_q:'Оценка повреждений',s3_a:'Добавьте фото диска целиком и крупный план дефекта. Итоговую стоимость и возможность ремонта определяет мастер после осмотра.',
    footer_note:'<a href="../index.html#noctis">Портфолио</a> · Демо · Цены условные',
    close_aria:'Закрыть',modal_h2:'ЗАЯВКА<span>.</span>',lbl_note:'Комментарий для мастера',
    note_ph:'Например, есть царапины на ободе',choose_photo:'Выбрать фото',empty_photo:'Файл не выбран',lbl_photo:'Фото диска (по желанию)',
    modal_info:'Демо. В Telegram выберите получателя и подтвердите отправку. Если откроется только текст, добавьте фото вручную.',
    btn_share:'Поделиться заявкой',btn_copy:'Скопировать текст',copied:'Скопировано',copy_prompt:'Скопируйте заявку',
    pcs:'шт.',msg_head:'Здравствуйте! Хочу уточнить стоимость покраски дисков.',
    colors:['Серебро','Графит','Чёрный','Бронза','Золото','Красный']
  },
  uk:{
    __title:'ROTOR — Порошкове фарбування дисків у Дніпрі',
    nav_portfolio:'Портфоліо',nav_config:'Конфігуратор',nav_result:'До / Після',nav_service:'Послуги',
    btn_request:'Залишити заявку',eyebrow:'СТУДІЯ ПОРОШКОВОГО ФАРБУВАННЯ',
    h1:'ФАРБУВАННЯ<br>ДИСКІВ<span>.</span>',
    hero_p:'Відновлення та порошкове фарбування дисків у Дніпрі. Приміряйте колір у 3D та дізнайтеся вартість.',
    btn_estimate:'Отримати оцінку',wheel_aria:'3D-диск. Обертайте мишею або стрілками клавіатури',
    drag_hint:'Потягніть, щоб обертати',reset_title:'Початковий ракурс',
    lbl_color:'Колір покриття',lbl_size:'Діаметр диска',lbl_qty:'Кількість дисків',lbl_cost:'Орієнтовна ціна',
    minus_aria:'Менше',plus_aria:'Більше',vis_eyebrow:'ВІЗУАЛІЗАЦІЯ',
    res_h2:'ДО ТА ПІСЛЯ<span>.</span>',
    res_p:'Пересувайте повзунок, щоб порівняти зношений диск із вибраним покриттям. Це 3D-модель. Відтінок на екрані може відрізнятися від реального.',
    btn_change_color:'Змінити колір',lbl_before:'До',lbl_after:'Після',slide_aria:'Межа порівняння',
    srv_h2:'ПОСЛУГИ<span>.</span>',srv_p:'Розрахунок включає підготовку та фарбування. Ремонт пошкоджень оцінюємо окремо за фото.',
    btn_send_photo:'Надіслати фото',
    s1_q:'Підготовка поверхні',s1_a:'Знімаємо старе покриття, очищаємо поверхню та перевіряємо стан кожного диска.',
    s2_q:'Порошкове фарбування',s2_a:'Наносимо ґрунт, порошкову фарбу вибраного кольору та захисний лак із полімеризацією в печі.',
    s3_q:'Оцінка пошкоджень',s3_a:'Додайте фото диска цілком та крупний план дефекту. Остаточну вартість і можливість ремонту визначає майстер після огляду.',
    footer_note:'<a href="../index.html#noctis">Портфоліо</a> · Демо · Ціни умовні',
    close_aria:'Закрити',modal_h2:'ЗАЯВКА<span>.</span>',lbl_note:'Коментар для майстра',
    note_ph:'Наприклад, є подряпини на ободі',choose_photo:'Вибрати фото',empty_photo:'Файл не вибрано',lbl_photo:'Фото диска (за бажанням)',
    modal_info:'Демо. У Telegram виберіть одержувача й підтвердьте відправлення. Якщо відкриється лише текст, додайте фото вручну.',
    btn_share:'Поділитися заявкою',btn_copy:'Скопіювати текст',copied:'Скопійовано',copy_prompt:'Скопіюйте заявку',
    pcs:'шт.',msg_head:'Вітаю! Хочу уточнити вартість фарбування дисків.',
    colors:['Срібло','Графіт','Чорний','Бронза','Золото','Червоний']
  },
  en:{
    __title:'ROTOR — Wheel Powder Coating',
    nav_portfolio:'Portfolio',nav_config:'Configurator',nav_result:'Before / After',nav_service:'Services',
    btn_request:'Request quote',eyebrow:'POWDER COATING STUDIO',
    h1:'WHEEL<br>COATING<span>.</span>',
    hero_p:'Wheel restoration and powder coating. Preview finishes in 3D and get an instant estimate.',
    btn_estimate:'Get estimate',wheel_aria:'3D wheel. Drag or use arrow keys to rotate',
    drag_hint:'Drag to rotate',reset_title:'Reset view',
    lbl_color:'Finish color',lbl_size:'Wheel diameter',lbl_qty:'Quantity',lbl_cost:'Estimated price',
    minus_aria:'Less',plus_aria:'More',vis_eyebrow:'VISUALIZATION',
    res_h2:'BEFORE & AFTER<span>.</span>',
    res_p:'Drag the slider to compare a worn wheel with the selected finish. This is a 3D model; screen colors may differ slightly from real coating.',
    btn_change_color:'Change color',lbl_before:'Before',lbl_after:'After',slide_aria:'Comparison divider',
    srv_h2:'SERVICES<span>.</span>',srv_p:'Estimate includes prep and coating. Damage repair is quoted separately from photos.',
    btn_send_photo:'Send photo',
    s1_q:'Surface preparation',s1_a:'We strip the old finish, clean the surface, and inspect every wheel.',
    s2_q:'Powder coating',s2_a:'We apply primer, powder coat in your chosen color, and oven-cured protective clear coat.',
    s3_q:'Damage assessment',s3_a:'Attach a full photo of the wheel and a close-up of any damage. Final pricing is confirmed after inspection.',
    footer_note:'<a href="../index.html#noctis">Portfolio</a> · Demo · Illustrative prices',
    close_aria:'Close',modal_h2:'REQUEST<span>.</span>',lbl_note:'Comment for technician',
    note_ph:'For example, curb rash on the rim',choose_photo:'Choose photo',empty_photo:'No file selected',lbl_photo:'Wheel photo (optional)',
    modal_info:'Demo. In Telegram, choose a recipient and confirm sending. If only text opens, attach the photo manually.',
    btn_share:'Share request',btn_copy:'Copy text',copied:'Copied',copy_prompt:'Copy request',
    pcs:'pcs',msg_head:'Hi! I would like to confirm wheel powder coating pricing.',
    colors:['Silver','Graphite','Black','Bronze','Gold','Red']
  }
}

const colorData=[[[214,218,225],0],[[109,117,129],100],[[48,51,58],0],[[186,130,77],200],[[255,192,77],250],[[231,38,25],150]]
const colorName=idx=>(DICT[i18n.lang]?.colors || DICT.ru.colors)[idx]
let current=0,quantity=4,yaw=-.51,tilt=-.16,roll=.1,frame,drag,photoURL
const rates=[900,1000,1100,1250,1400,1550,1750,2000]
rates.forEach((v,i)=>$('size').add(new Option('R'+(15+i),i)))
$('size').value=3
function calculate(){
  $('qty').textContent=quantity
  $('minus').disabled=quantity<=1;$('plus').disabled=quantity>=8
  const totalUah=(rates[+$('size').value]+colorData[current][1])*quantity
  const priceText=i18n.formatPrice(totalUah)
  $('cost').textContent=priceText
  $('color').textContent=colorName(current)
  $('summary').textContent=['R'+(15+Number($('size').value)),colorName(current),quantity+' '+i18n.t('pcs'),priceText].join(' · ')
  Array.from($('colors').children).forEach((b,n)=>{
    const nm=colorName(n)
    b.title=nm;b.setAttribute('aria-label',nm)
  })
}
$('size').onchange=calculate
$('plus').onclick=()=>{quantity++;calculate()}
$('minus').onclick=()=>{quantity--;calculate()}
const wheel=$('wheel')
function draw(fast=false){
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(()=>render(wheel,colorData[current][0],yaw,tilt,roll,fast))
}
function choose(i){
  current=i
  Array.from($('colors').children).forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
  $('color').textContent=colorName(i)
  draw();calculate();render($('after'),colorData[i][0],0,0,0)
}
colorData.forEach(([rgb],i)=>{
  let b=document.createElement('button')
  b.title=colorName(i);b.setAttribute('aria-label',colorName(i))
  b.style.background='linear-gradient(140deg, #fff8, transparent 45%, #0009),rgb('+rgb+')'
  b.onclick=()=>choose(i);$('colors').append(b)
})
function showFileName(){
  $('fileName').textContent=$('photo').files[0]?.name || i18n.t('empty_photo')
}
window.addEventListener('e1loy:langchange',()=>{calculate();showFileName()})
i18n.init(DICT,{mount:'header .line',before:'.order'})
showFileName()
choose(0);render($('before'),[162,155,145],0,0,0,false,true)
$('slide').oninput=e=>e.target.parentElement.style.setProperty('--pos',e.target.value+'%')
wheel.onpointerdown=e=>{wheel.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,tilt]}
wheel.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.012;tilt=drag[3]+(e.clientY-drag[1])*.009;draw(true)}
wheel.onlostpointercapture=()=>{drag=null;draw()}
wheel.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=.18*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));roll+=.18*((e.key==='ArrowDown')-(e.key==='ArrowUp'));draw()}
$('reset').onclick=()=>{yaw=-.51;tilt=-.16;roll=.1;draw()}
document.querySelectorAll('.order').forEach(btn=>btn.onclick=()=>dialog.showModal())
$('close').onclick=()=>dialog.close()
$('photo').onchange=()=>{
  showFileName()
  if(photoURL)URL.revokeObjectURL(photoURL)
  const f=$('photo').files[0];$('preview').hidden=!f
  if(f)$('preview').src=photoURL=URL.createObjectURL(f)
}
const message=()=>[i18n.t('msg_head'),$('summary').textContent,$('note').value.trim()].join('\n')
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(message());$('copy').textContent=i18n.t('copied');setTimeout(()=>$('copy').textContent=i18n.t('btn_copy'),1800)}
  catch{window.prompt(i18n.t('copy_prompt'),message())}
}
dialog.querySelector('form').onsubmit=async e=>{
  e.preventDefault()
  let f=$('photo').files[0],data={text:message()}
  if(f)data.files=[f]
  if(navigator.share&&navigator.canShare?.(data)){
    try{await navigator.share(data);return}catch(err){if(err.name==='AbortError')return}
  }
  window.open('https://t.me/share/url?url='+encodeURIComponent(location.protocol==='file:'?'ROTOR':location.href.split('#')[0])+'&text='+encodeURIComponent(message()),'_blank','noopener')
}
