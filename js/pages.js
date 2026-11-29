if(window.gsap){
gsap.registerPlugin(ScrollTrigger);
let lenis=null;
if(window.Lenis){lenis=new Lenis({lerp:.085,wheelMultiplier:.95});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
gsap.to('#progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
gsap.timeline({defaults:{ease:'power3.out'}})
 .from('.navbar',{y:-30,opacity:0,duration:.8})
 .from('.crumbs,.page-hero .eyebrow-light',{y:20,opacity:0,duration:.7,stagger:.1},'-=.4')
 .from('.ph-line>span',{yPercent:110,duration:1.1,stagger:.14},'-=.5')
 .from('.page-hero .lead',{y:24,opacity:0,duration:.9},'-=.6');
gsap.to('.ph-bg img',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.page-hero',start:'top top',end:'bottom top',scrub:true}});
ScrollTrigger.batch('.reveal',{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.9,stagger:.12,ease:'power3.out'})});
document.querySelectorAll('.img-frame').forEach(f=>{
 gsap.from(f,{clipPath:'inset(0 0 100% 0)',duration:1.3,ease:'power3.inOut',scrollTrigger:{trigger:f,start:'top 85%',once:true}});
 gsap.to(f.querySelector('img'),{scale:1,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}})});
document.querySelectorAll('.steps').forEach(s=>gsap.from(s.children,{y:40,opacity:0,stagger:.14,duration:.8,scrollTrigger:{trigger:s,start:'top 85%',once:true}}));
document.querySelectorAll('[data-target]').forEach(el=>{const t=+el.dataset.target,p=el.dataset.prefix||'',s=el.dataset.suffix||'',o={v:0};
 ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:t,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=p+Math.round(o.v)+s})})});
document.querySelectorAll('.card,.row,.wm').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));


}
