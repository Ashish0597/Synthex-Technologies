const nb=document.getElementById('mainNavbar'),mb=document.getElementById('mobileMenuBtn'),md=document.getElementById('mobileMenuDrawer');
const onS=()=>nb&&nb.classList.toggle('scrolled',window.scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
if(mb&&md)mb.addEventListener('click',()=>md.classList.toggle('open'));
function toast(m){const t=document.getElementById('toastBanner');if(!t)return;document.getElementById('toastText').textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3600)}
const f=document.getElementById('partnerForm');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();const ok=await sendInquiry(f,toast);if(ok){const m=inquiryMessage();document.getElementById('formStatusMsg').textContent=m;toast(m);f.reset()}});
