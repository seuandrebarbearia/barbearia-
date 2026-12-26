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
refresh()
setInterval(refresh,30000)
window.addEventListener('pageshow',refresh)
if(['#contato','#horarios','#servicos','#galeria'].includes(location.hash))location.replace(['#contato','#horarios'].includes(location.hash)?'/sobre/':'/guias/')