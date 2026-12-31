const motion=matchMedia('(prefers-reduced-motion: reduce)')
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   if(!motion.matches)target.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:740,easing:'cubic-bezier(.2,1,.35,1)'})
   observer.unobserve(target)
  }
 })
 document.querySelectorAll('h2,article,dl>div,.education h3,#contact .actions').forEach(el=>observer.observe(el))
}
const buttons=document.querySelectorAll('.filters button')
buttons.forEach(button=>button.addEventListener('click',()=>{
 const tag=button.textContent
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 document.querySelectorAll('article').forEach(card=>{
  card.hidden=tag!=='All'&&!card.dataset.tags.split(' ').includes(tag)
 })
}))
const race=document.querySelector('#race')
race.onclick=()=>{
 const output=document.querySelector('output')
 const slots=new Set()
 const reserve=person=>{
  const slot='table-4:19:00'
  if(slots.has(slot))return person+' · Unavailable'
  slots.add(slot)
  return person+' · Confirmed'
 }
 const order=Math.random()<.5?['Diner A','Diner B']:['Diner B','Diner A']
 race.disabled=true
 output.textContent='Checking table 4…'
 setTimeout(()=>{
  output.textContent=order.map(reserve).join('\n')+'\nActive reservations: '+slots.size
  race.textContent='Run again'
  race.disabled=false
 },motion.matches?0:450)
}

// The terminal accepts local portfolio shortcuts only.
const input=document.querySelector('#command')
const response=document.querySelector('#response')
function runCommand(value){
 const cmd=value.trim().toLowerCase()
 input.value=''
 if(['projects','skills','contact','about'].includes(cmd)){
   const section=document.getElementById(cmd)
   section.tabIndex=-1
   section.focus({preventScroll:true})
   section.scrollIntoView({block:'start'})
   response.textContent=''
 }else{
   const replies=new Map([
    ['help','Enter projects, skills, contact or about to navigate. Try whoami, cat developer.json or clear.'],
    ['whoami','Sankalp Pal · Backend Developer · IIIT Una'],
    ['clear',''],['cat developer.json','']
   ])
   document.querySelector('.terminal pre').hidden=cmd==='clear'||(document.querySelector('.terminal pre').hidden&&cmd!=='cat developer.json')
   response.textContent=replies.get(cmd)??'Unknown command. Type help to see your options.'
   input.focus({preventScroll:true})
 }
}
input.form.addEventListener('submit',event=>{event.preventDefault();runCommand(input.value||'help')})
document.querySelectorAll('.shortcuts button').forEach(button=>button.addEventListener('click',()=>runCommand(button.textContent)))
