
document.getElementById('year').textContent=new Date().getFullYear();
const t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
if(t&&n){t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);});}
const f=document.getElementById('contact-form');
function formMsg(){const d=new FormData(f);return `Assalam-o-Alaikum Zainab, I would like to book a consultation.%0A%0AName: ${encodeURIComponent(d.get('name')||'')}%0AEmail: ${encodeURIComponent(d.get('email')||'')}%0APhone: ${encodeURIComponent(d.get('phone')||'')}%0AService: ${encodeURIComponent(d.get('service')||'')}%0A%0A${encodeURIComponent(d.get('message')||'')}`;}
if(f){f.addEventListener('submit',e=>{e.preventDefault();window.open('https://wa.me/923115809642?text='+formMsg(),'_blank');});
const em=document.getElementById('email-send');
if(em){em.addEventListener('click',()=>{window.location.href='mailto:ZainabAfzal5@outlook.com?subject=Consultation%20request&body='+formMsg();});}}
