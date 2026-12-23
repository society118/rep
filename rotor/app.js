const $=s=>document.getElementById(s), dialog=document.querySelector('dialog')
const colors=[['Срібло',[214,218,225],0],['Графіт',[109,117,129],100],['Чорний',[48,51,58],0],['Бронза',[186,130,77],200],['Золото',[255,192,77],250],['Червоний',[231,38,25],150]]
let current=0,quantity=4,yaw=-.51,tilt=-.16,roll=.1,frame,drag,photoURL
const rates=[900,1000,1100,1250,1400,1550,1750,2000]
rates.forEach((v,i)=>$('size').add(new Option('R'+(15+i),i)))
$('size').value=3
function calculate(){
$('qty').textContent=quantity
$('minus').disabled=quantity<=1;$('plus').disabled=quantity>=8
$('cost').textContent=((rates[+$('size').value]+colors[current][2])*quantity).toLocaleString('uk-UA')+' грн'
$('summary').textContent=['R'+(15+Number($('size').value)),colors[current][0],quantity+' шт.', $('cost').textContent].join(' · ')
}
$('size').onchange=calculate
$('plus').onclick=()=>{quantity++;calculate()}
$('minus').onclick=()=>{quantity--;calculate()}
const wheel=$('wheel')
function draw(fast=false){
cancelAnimationFrame(frame)
frame=requestAnimationFrame(()=>render(wheel,colors[current][1],yaw,tilt,roll,fast))
}
function choose(i){
current=i
Array.from($('colors').children).forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
$('color').textContent=colors[i][0]
draw();calculate();render($('after'),colors[i][1],0,0,0)
}
colors.forEach(([name,rgb],i)=>{
let b=document.createElement('button')
b.title=name;b.setAttribute('aria-label',name)
b.style.background='linear-gradient(140deg, #fff8, transparent 45%, #0009),rgb('+rgb+')'
b.onclick=()=>choose(i);$('colors').append(b)
})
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
if(photoURL)URL.revokeObjectURL(photoURL)
const f=$('photo').files[0];$('preview').hidden=!f
if(f)$('preview').src=photoURL=URL.createObjectURL(f)
}
const message=()=>['Вітаю! Хочу уточнити вартість фарбування дисків.',$('summary').textContent,$('note').value.trim()].join('\n')
$('copy').onclick=async()=>{
try{await navigator.clipboard.writeText(message());$('copy').textContent='Скопійовано';setTimeout(()=>$('copy').textContent='Скопіювати текст',1800)}
catch{window.prompt('Скопіюйте заявку',message())}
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
