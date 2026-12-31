{
// Endereço que vai no QR Code: o próprio site, ou o app do Claude quando aberto lá
const NOCLAUDE=/claude|anthropic/.test(location.hostname)||location.protocol==='file:',LINK=NOCLAUDE?'https://claude.ai/artifact/FCrHDyKFYTiP7Y744oMwGm':new URL('../',location.href).href.split('#')[0],INK='#1c1a26';
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='rabisco1',CORES=[['Preto','#1c1a26'],['Vermelho','#e8382c'],['Azul','#2467d1'],['Verde','#2a9d4a'],['Amarelo','#ffc21a'],['Marrom','#8a5230']];
// Um caderno: dono, palavra e páginas {t:'d' desenho | 'p' palpite, q: quem fez, x: traços ou texto}
let S={v:'setup',modo:'cada',names:['','','','',''],nv:'m',t:60,sala:'',host:1,eu:-1,rod:0,cad:null,pts:[]},tid,cor=0,gro=1.4;
const cada=()=>S.modo==='cada',N=()=>S.names.length,nm=i=>esc(S.names[i]),C=()=>S.cad;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function sorte(cod){let a=2166136261;for(const c of cod)a=Math.imul(a^c.charCodeAt(0),16777619);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Quatro palavras por caderno e rodada, sem repetir entre os cadernos da mesma sala
function cartao(){const r=sorte(S.sala),l=[...PALAVRAS[S.nv]];for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}const k=((S.rod*N()+C().dono)*4)%l.length;return[0,1,2,3].map(i=>l[(k+i)%l.length])}
// Par: o dono desenha primeiro. Ímpar: o dono só escolhe a palavra. Assim a última página é sempre um palpite.
const par=()=>N()%2===0,total=()=>par()?N():N()-1,quem=k=>(C().dono+k+(par()?0:1))%N(),tipo=k=>k%2?'p':'d';
const k=()=>C().pg.length,antes=()=>{const p=C().pg.at(-1);return p?p.x:C().w};
let ac;const beep=q=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();let t=ac.currentTime+.01;for(const[h,d]of q){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);t+=d*.8}}catch(e){}};
const traco=(t,x='')=>`<path d="${t.d}" fill="none" stroke="${t.c<0?'#fff':CORES[t.c][1]}" stroke-width="${t.w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const desenho=(l,id='')=>`<svg class="des" ${id} viewBox="0 0 100 100" role="img" aria-label="Desenho">${l.map(t=>traco(t)).join('')}</svg>`;
const G=s=>`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
const copo=(x,y,r,c,s,rosto)=>`<g transform="translate(${x} ${y}) rotate(${r})">${G(`<path fill="${c}" d="M-34-42h68l-9 84q-25 10-50 0z"/><path fill="${s}" stroke="none" d="M14-40h18l-9 81q-8 4-16 5z"/><path fill="none" d="M-34-42h68l-9 84q-25 10-50 0z"/><ellipse cy="-42" rx="34" ry="9" fill="#fff"/>`)}${rosto}</g>`;
const olhos=`<circle cx="-11" cy="-6" r="8" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="-6" r="8" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-9" cy="-5" r="3.6" fill="${INK}"/><circle cx="14" cy="-5" r="3.6" fill="${INK}"/>`;
const ARTE=`<svg viewBox="0 0 400 230" aria-hidden="true"><path fill="#ee4b3a" d="M0 196q100-34 200-14t200-8v56H0z"/><path fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" d="M98 146c24 34 40 4 34-14-8-26-44-6-22 14 26 24 44-58 60-88 8-14 18-10 20 2l6 14 16 2-12 11 4 16-14-8-15 8 4-16c-8 48 20 92 48 70 24-20-4-46-18-28-16 22 30 44 48 22 14-18 22-20 40-12"/>${copo(66,140,-10,'#ffd84a','#e6b11c',olhos+`<path d="M-8 12h18c0 14-18 14-18 0z" fill="${INK}"/>`)}${copo(336,136,9,'#58c98b','#36a86b',olhos+`<ellipse cx="1" cy="17" rx="6" ry="8" fill="${INK}"/>`)}<g transform="translate(196 190) rotate(-4)">${G('<path fill="#fff" d="M-40-26h80v50h-80z"/><path fill="none" stroke-width="3.5" d="M-22 10c0-24 14-26 20-12 8-18 26-8 20 12zM-14-2v-10M12-2v-10"/>')}</g><g fill="${INK}" font-family="Titan One,Impact,sans-serif" font-size="46"><text x="300" y="70" transform="rotate(10 300 70)">?</text><text x="66" y="66" transform="rotate(-12 66 66)">!</text></g></svg>`;
const MAO=`<svg viewBox="0 0 200 150" aria-hidden="true">${G(`<path fill="#f3c19c" d="M10 150c0-34 10-46 34-50l60-6c12 0 12 16 0 18l-24 4h60c24 0 40 14 40 34z"/><rect x="66" y="10" width="62" height="98" rx="11" fill="#fff" transform="rotate(8 97 59)"/><rect x="74" y="22" width="46" height="68" rx="4" fill="#ffd84a" transform="rotate(8 97 59)"/><path fill="none" stroke-width="5" d="M140 34h40m-14-14 14 14-14 14M84 66c4-22 14-20 14-6 6-14 18-6 12 10"/>`)}</svg>`;
const cod=()=>`rabisco-${S.sala}-${S.nv}-${S.t}-${[...new TextEncoder().encode(S.names.join('\n'))].map(x=>x.toString(16).padStart(2,'0')).join('')}`;
function convite(h){const m=/^#rabisco-([A-Z0-9]{4})-([fdm])-(0|60|90)-((?:[0-9a-f]{2})+)$/.exec(h);if(!m)return;try{const names=new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(m[4].match(/../g).map(x=>parseInt(x,16)))).split('\n').map(x=>x.trim().slice(0,14));if(names.length<3||names.length>10||names.some(x=>!x))return;return{v:'sala',modo:'cada',names,nv:m[2],t:+m[3],sala:m[1],host:0,eu:-1,rod:0,cad:null,pts:names.map(()=>0)}}catch(e){}}
const abrir=d=>{S.cad={dono:d,w:'',pg:[],tr:[],seg:null,ver:0,fd:-1,fp:-1};S.v='carta'};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function guarda(x){const c=C();c.pg.push({t:tipo(k()),q:quem(k()),x});c.tr=[];c.seg=null;S.v=k()>=total()?'volta':'passe';beep([[660,.1],[880,.2]])}
const info=(t,h)=>{dlg.innerHTML=`<h2>${t}</h2>${h}<button class="k big" data-a="close">Fechar</button>`;dlg.showModal();dlg.scrollTop=0;return 1};
const pergunta=(t,h,a,sim)=>{dlg.innerHTML=`<h2>${t}</h2><p>${h}</p><div class="two"><button data-a="close">Voltar</button><button class="k" data-a="${a}">${sim}</button></div>`;dlg.showModal();return 1};
const b=(a,t,c='',x='')=>`<button id="b-${a}" data-a="${a}" class="${c}" ${x}>${t}</button>`,tog=(a,i,t,on)=>`<button data-a="${a}" data-i="${i}" aria-pressed="${!!on}">${t}</button>`;
const ganhos=()=>{const c=C(),p=S.names.map(()=>0);if(c.igual)p.forEach((_,i)=>p[i]++);for(const j of[c.fd,c.fp])if(j>=0)p[c.pg[j].q]++;return p};
const A={
  modo(x){S.modo=x},nv(x){S.nv=x},t(x){S.t=+x},add(){S.names.push('');render();$('#n'+(N()-1)).focus();return 1},del(i){S.names.splice(+i,1)},
  start(){const n=S.names.map(x=>x.trim()).filter(Boolean);if(n.length<3)return info('Falta gente','<p>Escreva o nome de pelo menos três pessoas. Com quatro ou mais fica muito melhor.</p>');S.names=n;turma.guardar(n);A.nova()},
  nova(){const L='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';S.sala=Array.from({length:4},()=>L[Math.floor(Math.random()*L.length)]).join('');S.host=1;S.eu=-1;S.rod=0;S.cad=null;S.pts=S.names.map(()=>0);if(cada())S.v='sala';else abrir(0)},
  sou(i){S.eu=+i;abrir(+i)},link(){const t=LINK+'#'+cod();(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>{$('#b-link').textContent='Copiado! Cole no grupo'},()=>info('Copie o link',`<textarea readonly rows="6">${t}</textarea>`));return 1},
  setup(){S.cad=null;S.v='setup';S.host=1},close(){dlg.close();return 1},
  w(i){C().w=cartao()[i];A.ir()},propria(){const v=$('#wp').value.trim();if(!v)return info('Escreva uma palavra','<p>Ou escolha uma das quatro do cartão.</p>');C().w=v.slice(0,40);A.ir()},
  ir(){S.v=par()?'joga':'passe';if(par())C().seg=S.t||null},
  sou1(){S.v='joga';C().seg=tipo(k())==='d'?S.t||null:null},
  cor(i){cor=+i;pinta();return 1},gro(i){gro=+i;pinta();return 1},volta1(){C().tr.pop();tela();return 1},limpa(){if(C().tr.length)return pergunta('Apagar tudo?','O desenho inteiro some.','limpaok','Apagar')},limpaok(){dlg.close();C().tr=[];tela();return 1},
  pronto(){if(!C().tr.length)return info('Papel em branco','<p>Faça pelo menos um rabisco!</p>');guarda(C().tr)},
  palpite(){const v=$('#pal').value.trim();if(!v)return info('E o palpite?','<p>Escreva o que você acha que é. Vale chutar!</p>');guarda(v.slice(0,60))},
  espia(){return info(tipo(k())==='d'?'Desenhe isto':'',`<div class="folha txt"><div class="d">${esc(antes())}</div></div><p></p>`)},
  revela(){C().ver=1;S.v='album';C().igual=norm(C().w)===norm(C().pg.at(-1).x)},vira(){C().ver++;beep([[500+C().ver*60,.12]])},
  fav(j){const c=C(),x=c.pg[j].t==='d'?'fd':'fp';c[x]=c[x]===+j?-1:+j},igual(x){C().igual=x==='1'},
  soma(){ganhos().forEach((p,i)=>S.pts[i]+=p);S.v='placar'},mais(i){S.pts[i]++},menos(i){S.pts[i]=Math.max(0,S.pts[i]-1)},
  outro(){S.rod++;if(cada())abrir(S.eu);else{const d=(C().dono+1)%N();if(d)S.rod--;abrir(d)}},
  sair(){return pergunta('Sair do jogo?','O caderno deste celular será apagado.','sairok','Sair')},sairok(){dlg.close();A.setup()},
  regras(){return info('Como jogar',`<p>É um telefone sem fio, só que desenhado.</p><p><b>1.</b> Cada dono de caderno escolhe uma palavra secreta.<br><b>2.</b> Uma pessoa desenha a palavra e passa o celular.<br><b>3.</b> A próxima vê só o desenho e escreve o que acha que é.<br><b>4.</b> A seguinte lê só o palpite e desenha. E assim vai, até dar a volta na mesa.<br><b>5.</b> O caderno volta ao dono, que vira as páginas em voz alta.</p><p>No desenho não vale letra nem número.</p><p><b>Pontos:</b> se a palavra chegar igual ao fim, todos ganham 1. O dono também dá 1 ponto ao melhor desenho e 1 ao palpite mais engraçado.</p><p><b>Vários celulares:</b> cada celular é um caderno, e todos passam ao mesmo tempo, na ordem dos nomes. Se alguém estiver sem celular, sem problema: essa pessoa joga nos cadernos dos outros.</p>`)}
};
const barra=()=>`<div class="top"><span style="padding-left:8px">Caderno de ${nm(C().dono)}</span>${S.v==='joga'&&C().seg!=null?`<span class="rel" id="rel" role="timer">${C().seg}</span>`:b('sair','Sair','link')}</div>`;
const pag=(p,j)=>p.t==='d'?`<div class="folha">${desenho(p.x)}</div>`:`<div class="folha txt"><div class="d">${esc(p.x)}</div></div>`;
const V={
setup:()=>`<div class="hero"><h1>Rabisco sem fio</h1><p>Desenhe, passe e ria do estrago</p>${ARTE}</div>
<h3>Como vão jogar?</h3><div class="modes">${tog('modo','cada','Vários celulares<small>Cada celular vira um caderno. Todos desenham e passam ao mesmo tempo.</small>',cada())}${tog('modo','um','Um celular só<small>Um caderno por vez dá a volta na mesa.</small>',!cada())}</div>
<h3>Quem vai jogar?</h3><p>Na ordem em que estão sentados. De 3 a 10 pessoas.</p><ul class="names">${S.names.map((n,i)=>`<li><b>${i+1}</b><input type="text" id="n${i}" data-n="${i}" value="${esc(n)}" placeholder="Jogador ${i+1}" aria-label="Nome do jogador ${i+1}" maxlength="14" autocomplete="off">${N()>3?`<button data-a="del" data-i="${i}" aria-label="Remover jogador ${i+1}">×</button>`:''}</li>`).join('')}</ul>${N()<10?b('add','Adicionar jogador'):''}
${b('start',cada()?'Criar a sala':'Começar','k big')}
<h3>Palavras</h3><div class="seg">${[['f','Fáceis'],['d','Difíceis'],['m','Misturadas']].map(([v,t])=>tog('nv',v,t,S.nv===v)).join('')}</div>
<h3>Tempo para desenhar</h3><div class="seg">${[[60,'60 s'],[90,'90 s'],[0,'Livre']].map(([v,t])=>tog('t',v,t,S.t===v)).join('')}</div>${b('regras','Como jogar','link')}`,
sala(){let q='';if(S.host)try{const c=qrcode(0,'L');c.addData(LINK+'#'+cod());c.make();q=c.createSvgTag({cellSize:4,margin:8,scalable:true})}catch(e){}
return`<div class="top">${b('setup','Voltar','link')}${b('regras','Como jogar','link')}</div><h1 class="mid">Sala ${S.sala}</h1>${S.host?`<p class="mid">Apontem a câmera para entrar.</p>${q?`<div class="qr">${q}</div>`:''}${b('link','Copiar o link da sala')}<p class="mid">O link leva os nomes da turma.${NOCLAUDE?' O app precisa estar compartilhado por você para abrir nos outros celulares.':''}</p>`:''}<h2 class="mid">De quem é este celular?</h2><div class="pick">${S.names.map((n,i)=>`<button data-a="sou" data-i="${i}">${esc(n)}</button>`).join('')}</div>`},
carta(){return`${barra()}<h2>${nm(C().dono)}, escolha a sua palavra</h2><p>Não mostre a ninguém!</p><div class="car">${cartao().map((w,i)=>`<button data-a="w" data-i="${i}">${esc(w)}</button>`).join('')}</div><h3>Ou invente uma</h3><input id="wp" aria-label="Sua palavra" maxlength="40" placeholder="Uma piada interna da turma" autocomplete="off">${b('propria','Usar a minha')}<p class="mid">${par()?'Você mesmo faz o primeiro desenho.':`Depois, passe o celular: ${nm(quem(0))} faz o primeiro desenho.`}</p>`},
passe:()=>`${barra()}<div class="cen">${MAO}<p>Passe este celular para</p><div class="d">${nm(quem(k()))}</div><p>${tipo(k())==='d'?'Vem aí um desenho.':'Vem aí um palpite.'} Página ${k()+1} de ${total()}.</p></div><div class="foot">${b('sou1',`Sou ${nm(quem(k()))}, abrir`,'k big')}</div>`,
joga(){const d=tipo(k())==='d';return d?`${barra()}<div class="top" style="margin:0"><h2>Desenhe: ${esc(antes())}</h2></div><div class="folha" id="area">${desenho(C().tr,'id="tela"')}</div><div class="tin">${CORES.map(([n,c],i)=>`<button data-a="cor" data-i="${i}" style="background:${c}" aria-label="${n}"></button>`).join('')}<button data-a="cor" data-i="-1" aria-label="Borracha"><svg width="26" height="26" viewBox="0 0 26 26" style="display:block;margin:auto" aria-hidden="true"><g transform="rotate(-40 13 13)"><rect x="2" y="8" width="22" height="11" rx="3" fill="#ff86b8"/><path fill="#2467d1" d="M12 8h9a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-9z"/></g></svg></button></div><div class="fer">${[[.8,'Fino'],[1.4,'Médio'],[3.6,'Grosso']].map(([v,t])=>`<button data-a="gro" data-i="${v}">${t}</button>`).join('')}${b('volta1','Voltar')}${b('limpa','Limpar')}</div><div class="foot">${b('pronto','Pronto, passar','k big')}</div>`
 :`${barra()}<h2>O que é isto?</h2><div class="folha" style="width:min(100%,max(230px,calc(100vh - 340px)));margin:0 auto">${desenho(antes())}</div><input id="pal" aria-label="Seu palpite" maxlength="60" placeholder="Escreva o seu palpite" autocomplete="off"><div class="foot">${b('palpite','Pronto, passar','k big')}</div>`},
volta:()=>`${barra()}<div class="cen">${MAO}<p>Devolva o celular para</p><div class="d">${nm(C().dono)}</div><p>${cada()?'Quando todos os cadernos voltarem, cada dono mostra o seu, um de cada vez.':'Hora de ver o que aconteceu com a palavra.'}</p></div><div class="foot">${b('revela','Abrir o caderno','k big')}</div>`,
album(){const c=C(),v=c.ver,fim=v>c.pg.length;return`${barra()}<h2>${fim?'A história completa':'Vire as páginas em voz alta'}</h2><ol class="alb"><li><p>A palavra secreta de ${nm(c.dono)} era</p><div class="folha txt"><div class="d">${esc(c.w)}</div></div></li>${c.pg.slice(0,v-1).map((p,j)=>`<li id="pg${j}"><p><b>${nm(p.q)}</b> ${p.t==='d'?'desenhou':'achou que era'}</p>${pag(p,j)}${fim?`<button data-a="fav" data-i="${j}" aria-pressed="${(p.t==='d'?c.fd:c.fp)===j}">${p.t==='d'?'Melhor desenho':'Palpite mais engraçado'}</button>`:''}</li>`).join('')}</ol>${fim?`<h3>A palavra chegou igual ao fim?</h3><div class="two">${tog('igual','1','Sim, milagre!',c.igual)}${tog('igual','0','Não mesmo',!c.igual)}</div><p>${nm(c.dono)} escolhe os favoritos.</p>${b('soma','Dar os pontos','k big')}`:b('vira',v>c.pg.length-1?'Última página':'Virar a página','k big')}`},
placar(){const g=ganhos();return`${barra()}<h1>Placar</h1><p>${cada()?`${g.some(Boolean)?`Este caderno deu: ${g.flatMap((p,i)=>p?[`<b>${nm(i)} +${p}</b>`]:[]).join(', ')}.`:'Este caderno não deu pontos.'} Combinem um celular para somar tudo: nele, usem os botões para juntar os pontos dos outros cadernos.`:'Dá para ajustar com os botões.'}</p><ul class="pts">${S.names.map((n,i)=>[n,i]).sort((x,y)=>cada()?0:S.pts[y[1]]-S.pts[x[1]]).map(([n,i])=>`<li><b>${esc(n)}</b><button data-a="menos" data-i="${i}" aria-label="Tirar um ponto de ${esc(n)}">−</button><span class="n">${S.pts[i]}</span><button data-a="mais" data-i="${i}" aria-label="Dar um ponto a ${esc(n)}">+</button></li>`).join('')}</ul><div class="foot">${b('outro',cada()?'Nova rodada neste caderno':`Caderno de ${nm((C().dono+1)%N())}`,'k big')}${b('setup','Encerrar')}</div>`}
};
const pinta=()=>{document.querySelectorAll('[data-a=cor]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.i===cor));document.querySelectorAll('[data-a=gro]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.i===gro))};
const tela=()=>{$('#tela').innerHTML=C().tr.map(t=>traco(t)).join('');save()};
function lapis(){
  const e=$('#tela');if(!e)return;pinta();let t,p,u;const pt=ev=>{const r=e.getBoundingClientRect();return[Math.round((ev.clientX-r.left)/r.width*1000)/10,Math.round((ev.clientY-r.top)/r.height*1000)/10]};
  const solta=()=>{if(t){t=null;save()}};
  e.onpointerdown=ev=>{if(t)return;ev.preventDefault();e.setPointerCapture(ev.pointerId);u=pt(ev);t={c:cor,w:cor<0?gro*3:gro,d:`M${u}L${u}`};C().tr.push(t);e.insertAdjacentHTML('beforeend',traco(t));p=e.lastElementChild};
  e.onpointermove=ev=>{if(!t)return;for(const x of(ev.getCoalescedEvents?.().length?ev.getCoalescedEvents():[ev])){const q=pt(x);if(Math.hypot(q[0]-u[0],q[1]-u[1])<.6)continue;u=q;t.d+=`L${q}`}p.setAttribute('d',t.d)};
  e.onpointerup=e.onpointercancel=solta;
}
let lv='';
function render(){
  clearInterval(tid);const x=document.activeElement?.id;document.body.className=['joga','carta','passe'].includes(S.v)&&tipo(S.v==='carta'?0:k())==='p'?'p':'';app.innerHTML=V[S.v]();
  const kk=S.v+(S.cad?k():'');if(kk!==lv){scrollTo(0,0);lv=kk}else if(x)document.getElementById(x)?.focus({preventScroll:true});save();
  if(S.v==='album'&&C().ver>1&&C().ver<=C().pg.length)$('#b-vira').scrollIntoView({block:'end'});
  if(S.v!=='joga')return;lapis();const c=C();
  if(c.seg!=null){const f=Date.now()+c.seg*1000;tid=setInterval(()=>{const r=Math.max(0,Math.ceil((f-Date.now())/1000)),e=$('#rel');if(r===c.seg||!e)return;c.seg=r;e.textContent=r;if(r<=5)beep([[r?620:260,r?.1:.6]]);if(!r){clearInterval(tid);if(dlg.open)dlg.close();if(c.tr.length){guarda(c.tr);render()}else{c.seg=15;info('Acabou o tempo!','<p>Faça um rabisco rápido. Mais 15 segundos!</p>');render()}}},200)}
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;if(A[t.dataset.a](t.dataset.i)!==1)render()});
app.addEventListener('input',e=>{if(e.target.dataset.n!=null){S.names[e.target.dataset.n]=e.target.value;save()}});
app.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter')return;if(t.dataset.n!=null){const n=$('#n'+(+t.dataset.n+1));n?n.focus():t.blur()}else if(t.id==='pal')$('#b-palpite').click();else if(t.id==='wp')$('#b-propria').click()});
let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&V[s.v]&&(s.cad||s.v==='setup'||s.v==='sala'))S=s;
const c=convite(location.hash);if(c&&!(S.sala===c.sala&&S.v!=='setup'))S=c;
if(S.v==='setup'){turma.aplicar(S,10);while(N()<3)S.names.push('')}
render();
}
