const $ = id => document.getElementById(id)
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const photos = [['skin','Макропортрет у теплому світлі'],['serum','Текстура сироватки'],['cream','Текстура крему']]
let current = 0
function showPhoto(step){
  current=(current+step+photos.length)%photos.length
  const [src,alt]=photos[current]
  const img=$('mainImage')
  img.src='media/'+src+'.webp'
  img.alt=alt
  $('slide').textContent='0'+(current+1)+' / 03'
  if(motion.matches)img.animate([{opacity:.6,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:520})
}
$('next').onclick=()=>showPhoto(1)
$('prev').onclick=()=>showPhoto(-1)
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',String($('menu').getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))$('menu').setAttribute('aria-expanded','false')})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('menu').setAttribute('aria-expanded','false')})

const services=[
  ['Апаратна косметологія','Лазерна епіляція','Поступове зменшення росту волосся у вибраній зоні.',30,'650'],
  ['Ін’єкції','Ін’єкційна косметологія','Робота з мімічними зморшками за індивідуальним планом лікаря.',45,'2 600'],
  ['Ін’єкції','Біоревіталізація','Акцент на зволоженні та пружності шкіри.',40,'2 900'],
  ['Догляд','Зволожувальний догляд','Пом’якшення шкіри та зменшення відчуття стягнутості.',60,'1 200'],
  ['Чистки','Чистка та пілінги','Очищення пор і вирівнювання текстури шкіри.',70,'1 100']
]
services.forEach(([group,name,goal,duration,price])=>{
  $('catalog').insertAdjacentHTML('beforeend',`<article><div><small>${group}</small><h3>${name}</h3></div><p>${goal}</p><time datetime="PT${duration}M">${duration} хв</time><b>від ${price} грн</b><a class="choice" href="#booking" data-service="${name}" aria-label="Обрати послугу — ${name}">+</a></article>`)
  $('service').add(new Option(name))
})
const cases=[
  ['Догляд','Зволоження','Очищення, сироватка та крем. На прикладі порівнюємо матову й зволожену поверхню шкіри.',3],
  ['Чистки','Очищення пор','Оцінка стану шкіри, делікатна чистка та завершальний догляд. Акцент на ділянці носа.',4],
  ['Ін’єкції','Дрібні лінії','На консультації лікар оцінює міміку й обговорює очікування. Порівняйте текстуру навколо очей.',1]
]
cases.forEach(([group,title,text,index],i)=>{
  $('cases').insertAdjacentHTML('beforeend',`<article data-group="${group}"><div class="compare">
  <img loading="lazy" src="media/after${i}.webp" alt="Ілюстрація після — ${title}"><img loading="lazy" class="before" src="media/before${i}.webp" alt="Ілюстрація до — ${title}">
  <div class="rule"></div><span>До</span><span>Після</span><input type="range" value="50" aria-label="Порівняти — ${title}"></div>
  <h3>${title}</h3><p>${text}</p><a class="textlink" href="#booking" data-service="${services[index][1]}">Обрати процедуру</a></article>`)
})
$('cases').oninput=e=>e.target.parentElement.style.setProperty('--x',e.target.value+'%')
$('filters').onclick=e=>{
  if(!e.target.matches('button'))return
  for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b===e.target))
  for(const item of $('cases').children){
    item.hidden=e.target.textContent!=='Усі'&&item.dataset.group!==e.target.textContent
    if(!item.hidden)item.classList.add('reveal')
  }
}
const staff=[
  ['alina','Аліна Коваль','Лікар-дерматовенеролог','7 років'],
  ['maria','Марія Савченко','Косметолог-естетист','5 років'],
  ['olena','Олена Литвин','Апаратна косметологія','6 років']
]
staff.forEach(([photo,name,job,years])=>{
  $('people').insertAdjacentHTML('beforeend',`<article><img src="media/${photo}.webp" loading="lazy" alt="Демопортрет — ${name}"><h3>${name}</h3><p>${job} · ${years}</p><a class="textlink" href="#booking" data-person="${name}">Обрати спеціаліста</a></article>`)
  $('person').add(new Option(name))
})
function quote(){
  const s=services[$('service').selectedIndex-1]
  $('quote').textContent=s?s[3]+' хв · від '+s[4]+' грн':'30 хв · безкоштовно'
  const suitable=s?[2,0,0,1,1][$('service').selectedIndex-1]:null
  Array.from($('person').options).forEach((o,i)=>{
    o.disabled=i>0&&suitable!==null&&i!==suitable+1
    if(o.disabled&&o.selected)$('person').selectedIndex=0
  })
}
$('service').onchange=quote
quote()
function edit(){
  $('ready').hidden=true
  $('visit').hidden=false
  $('status').textContent=''
}
document.querySelectorAll('[data-service],[data-person]').forEach(a=>a.onclick=()=>{
  edit()
  if(a.dataset.service)$('service').value=a.dataset.service
  if(a.dataset.person){
    $('service').selectedIndex=0
    quote()
    $('person').value=a.dataset.person
    $('extra').open=true
  }
  quote()
})
const today=new Date()
$('day').min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10)
$('day').oninvalid=()=>$('extra').open=true
$('visit').onsubmit=e=>{
  e.preventDefault()
  const f=Object.fromEntries(new FormData(e.target))
  $('message').value=['Вітаю! Хочу записатися в AURA.',f.client.trim()+' · '+f.contact.trim(),f.service+' · '+$('quote').textContent,f.person,f.day.split('-').reverse().join('.'),f.time].filter(Boolean).join('\n')
  $('visit').hidden=true
  $('ready').hidden=false
  $('booking').scrollIntoView()
  $('copy').focus({preventScroll:true})
}
$('edit').onclick=()=>{edit();$('visit').elements.client.focus()}
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('message').value);$('status').textContent='Заявку скопійовано.'}
  catch{$('message').select();$('status').textContent='Скопіюйте виділений текст.'}
}
if(motion.matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
    if(isIntersecting){target.classList.add('reveal');observer.unobserve(target)}
  }))
  document.querySelectorAll('.title,.location,#catalog article').forEach(el=>observer.observe(el))
}
