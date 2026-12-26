const menu=document.querySelector('button')
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
window.dataLayer=window.dataLayer||[]
document.addEventListener('click',event=>{
 const link=event.target.closest('[data-id]')
 if(link)window.dataLayer.push({event:'affiliate_click',produto:link.dataset.id,categoria:link.dataset.cat,origem:location.pathname})
})
function refresh(){
 for(const item of document.querySelectorAll('[data-until]')){
  const end=Number(item.dataset.until)
  if(!end)continue
  const expired=end<=Date.now()
  const price=item.querySelector('.price')
  if(price)price.hidden=expired
  if(item.hasAttribute('data-offer'))item.hidden=expired
  const link=item.querySelector('.buy')
  if(expired&&link)link.textContent='Consultar preço no Mercado Livre'
 }
 const empty=document.querySelector('#empty')
 if(empty)empty.hidden=!!document.querySelector('[data-offer]:not([hidden])')
}
setInterval(()=>{refresh();checkDeals()},30000)
window.addEventListener('pageshow',()=>{refresh();checkDeals()})
if(['#contato','#horarios','#servicos','#galeria'].includes(location.hash))location.replace(['#contato','#horarios'].includes(location.hash)?'/sobre/':'/guias/')
refresh()
const modal=document.querySelector('dialog')
const filters=[...document.querySelectorAll('[data-filter]')]
function selectGroup(group){
 for(const b of filters)b.setAttribute('aria-pressed',b.dataset.filter===group)
 for(const card of document.querySelectorAll('#produtos article')){
  card.hidden=group==='deals'?!card.querySelector('.price:not([hidden]) b')?.textContent.startsWith('Oferta'):group!=='all'&&card.dataset.group!==group
 }
}
function checkDeals(){
 const deals=document.querySelector('[data-filter=deals]')
 if(!deals)return
 deals.hidden=![...document.querySelectorAll('#produtos .price:not([hidden]) b')].some(el=>el.textContent.startsWith('Oferta'))
 if(deals.getAttribute('aria-pressed')==='true')selectGroup(deals.hidden?'all':'deals')
}
for(const btn of filters)btn.onclick=()=>selectGroup(btn.dataset.filter)
const picks=[...document.querySelectorAll('.picks button')]
const features=[...document.querySelectorAll('.feature')]
picks.forEach((button,i)=>button.onclick=()=>{
 picks.forEach((b,n)=>b.setAttribute('aria-pressed',i===n))
 features.forEach((el,n)=>el.hidden=i!==n)
})
function details(card){
 const copy=card.cloneNode(true)
 copy.removeAttribute('id')
 copy.removeAttribute('data-offer')
 copy.hidden=false
 const photo=copy.querySelector('.photo')
 const figure=document.createElement('div')
 figure.className='photo'
 figure.append(...photo.children)
 photo.replaceWith(figure)
 copy.querySelector('.info').remove()
 const note=document.querySelector('main aside')
 if(note&&copy.querySelector('.buy'))copy.querySelector('.buy').before(note.cloneNode(true))
 modal.querySelector('.sheet').replaceChildren(copy)
 modal.showModal()
 modal.scrollTop=0
}
document.querySelectorAll('main .photo,main .info').forEach(el=>el.onclick=()=>details(el.closest('article')))
features.forEach(el=>el.onclick=e=>{e.preventDefault();details(document.querySelector(el.hash))})
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
modal.addEventListener('close',()=>modal.querySelector('.sheet').replaceChildren())
checkDeals()
