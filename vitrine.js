const menu=document.querySelector('[aria-controls="nav"]')
function expand(open){menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){
  expand(false)
  menu.focus()
 }
})
function track(e){
 if(e.type==='auxclick'&&e.button!==1)return
 const link=e.target.closest('a[data-id][rel~="sponsored"]')
 if(!link)return
 ;(window.dataLayer ||= []).push({
  event:'affiliate_click',produto:link.dataset.id,categoria:link.dataset.cat,
  origem:location.pathname,posicao:link.dataset.position
 })
}
document.addEventListener('click',track,true)
document.addEventListener('auxclick',track,true)

const filters=[...document.querySelectorAll('[data-filter]')]
const cards=[...document.querySelectorAll('#produtos article')]
const deals=document.querySelector('[data-filter=deals]')
const isDeal=card=>card.hasAttribute('data-deal')&&card.querySelector('.price:not([hidden])')
function selectGroup(group){
 for(const b of filters)b.setAttribute('aria-pressed',String(b.dataset.filter===group))
 for(const card of cards){
  card.hidden=group==='deals'?!isDeal(card):group!=='all'&&card.dataset.group!==group
 }
 const status=document.querySelector('#produtos [role=status]')
 if(status)status.textContent='Produtos na seleção: '+cards.filter(card=>!card.hidden).length
}
for(const btn of filters)btn.onclick=()=>selectGroup(btn.dataset.filter)
const prices=[...document.querySelectorAll('[data-until] .price')]
function refresh(){
 for(const price of prices){
  const item=price.closest('[data-until]')
  const expired=!(Number(item.dataset.until)>Date.now())
  price.hidden=expired
  if(item.hasAttribute('data-offer'))item.hidden=expired
 }
 const empty=document.querySelector('#empty')
 if(empty)empty.hidden=!!document.querySelector('[data-offer]:not([hidden])')
 if(deals){
  deals.hidden=!cards.some(isDeal)
  if(deals.getAttribute('aria-pressed')==='true')selectGroup(deals.hidden?'all':'deals')
 }
}
refresh()
if(prices.length){
 setInterval(refresh,30000)
 window.addEventListener('pageshow',refresh)
 document.addEventListener('visibilitychange',refresh)
}
if(['#contato','#horarios','#servicos','#galeria'].includes(location.hash))location.replace(['#contato','#horarios'].includes(location.hash)?'/sobre/':'/guias/')
const picks=[...document.querySelectorAll('.picks button')]
const features=[...document.querySelectorAll('.feature')]
picks.forEach((button,i)=>button.onclick=()=>{
 picks.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)))
 features.forEach((el,n)=>el.hidden=i!==n)
})
const modal=document.querySelector('dialog')
document.querySelectorAll('button.photo').forEach(btn=>btn.onclick=()=>{
 const img=btn.querySelector('img').cloneNode()
 img.loading='eager'
 modal.querySelector('.sheet').replaceChildren(img)
 modal.showModal()
})
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
