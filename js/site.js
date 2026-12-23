(function(){
var ops=[].slice.call(document.querySelectorAll('#ops button')),zs=document.querySelectorAll('.quadro [data-z]'),msg=document.getElementById('msg'),tec=document.getElementById('tec'),env=document.getElementById('envia'),padrao=msg.textContent;
function junta(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1]}
function atualiza(){var on=ops.filter(function(b){return b.getAttribute('aria-pressed')==='true'}),nomes=on.map(function(b){return b.textContent.toLowerCase()}),t=[];
 on.forEach(function(b){if(t.indexOf(b.dataset.t)<0)t.push(b.dataset.t)});
 zs.forEach(function(z){z.classList.toggle('on',on.some(function(b){return b.dataset.z===z.getAttribute('data-z')}))});
 var m=on.length?'Olá! Vim pelo site e quero conversar com a Dra. Gabriela sobre '+junta(nomes)+'.':padrao;
 msg.textContent=m;tec.textContent=on.length?'Assunto da consulta: '+junta(t.map(function(x,i){return i?x.toLowerCase():x})):'Escolha uma ou mais regiões';
 env.href='https://wa.me/5511944534585?text='+encodeURIComponent(m)}
function troca(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');atualiza()}
ops.forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){troca(b)})});
document.querySelector('.quadro').addEventListener('click',function(e){var z=e.target.closest('[data-z]');if(z){var b=ops.filter(function(o){return o.dataset.z===z.getAttribute('data-z')})[0];troca(b)}});
// os labios ja vem pintados para mostrar como funciona
troca(ops[1]);
// recorte do desenho para o artigo
var c=document.querySelector('.rosto').cloneNode(true);c.setAttribute('viewBox','112 118 176 150');c.setAttribute('preserveAspectRatio','xMidYMid slice');c.removeAttribute('role');c.removeAttribute('aria-label');c.querySelector('filter').id='aq2';c.querySelector('.tintas').setAttribute('filter','url(#aq2)');c.querySelectorAll('[data-z]').forEach(function(z){z.classList.toggle('on',z.getAttribute('data-z')==='testa')});document.querySelector('.lupa').appendChild(c);
})();
