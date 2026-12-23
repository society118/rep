const find = selector => document.querySelector(selector)
const groups = [...document.querySelectorAll('[data-category]')]
const filters = [...document.querySelectorAll('.filters a')]
const dialog = find('dialog')
const menu = find('#menu')
const hero = find('.hero')
const current = () => location.hash.slice(1)
let previous = ''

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
document.querySelectorAll('[data-topic]').forEach(a=>{
  a.href+='?text='+encodeURIComponent('Вітаю! Хочу обговорити сайт для '+a.dataset.topic+'.')
  a.target='_blank'
  a.rel='noopener'
})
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
route()
