(function(){
var d=document,h=d.documentElement,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
// cortina de entrada
function abre(){h.classList.add('aberta')}
if(calmo||scrollY>40){h.classList.add('direto');abre()}else{var f=(d.fonts&&d.fonts.ready)||Promise.resolve();Promise.race([f,new Promise(function(r){setTimeout(r,1200)})]).then(function(){h.classList.add('pronta');setTimeout(abre,1500)})}
// entradas ao rolar
var its=[].slice.call(d.querySelectorAll('.rv'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});its.forEach(function(i){io.observe(i)})}else its.forEach(function(i){i.classList.add('on')});
// texto justificado sem buracos: procura a largura em que as palavras ficam mais juntas
var js=[].slice.call(d.querySelectorAll('.j')),lg=0;
function pior(p){var r=d.createRange(),m=0,w=d.createTreeWalker(p,NodeFilter.SHOW_TEXT),n,k;while(n=w.nextNode())for(k=0;k<n.length;k++)if(n.data[k]===' '){r.setStart(n,k);r.setEnd(n,k+1);var b=r.getBoundingClientRect();if(b.width>m)m=b.width}return m}
function ajusta(){if(innerWidth===lg)return;lg=innerWidth;js.forEach(function(p){if(!p.offsetWidth)return;p.style.paddingRight='';p.style.textAlign='';var base=parseFloat(getComputedStyle(p).paddingRight)||0,mb=pior(p),me=0;for(var x=4;x<=36&&mb>8;x+=4){p.style.paddingRight=base+x+'px';var v=pior(p);if(v<mb-.6){mb=v;me=x}}p.style.paddingRight=me?base+me+'px':'';if(mb>17){p.style.paddingRight='';p.style.textAlign='left'}})}
((d.fonts&&d.fonts.ready)||Promise.resolve()).then(ajusta);addEventListener('resize',ajusta);
[].forEach.call(d.querySelectorAll('details'),function(x){x.addEventListener('toggle',function(){lg=0;ajusta()})});
// voltar ao topo
var t=d.getElementById('topo'),fin=d.querySelector('.fim'),tk=0;
function rola(){tk=0;t.classList.toggle('on',scrollY>500);
 if(fin&&!calmo){var r=fin.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-r.top)/(r.height*.95)));fin.style.setProperty('--p',p.toFixed(3))}}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(rola)},{passive:true});addEventListener('resize',rola);rola();
t.addEventListener('click',function(){scrollTo({top:0,behavior:calmo?'auto':'smooth'})});
})();
