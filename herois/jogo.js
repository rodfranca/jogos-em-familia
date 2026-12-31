{
// Endereço que vai no QR Code: o próprio site, ou o app do Claude quando aberto lá
const NOCLAUDE=/claude|anthropic/.test(location.hostname)||location.protocol==='file:',LINK=NOCLAUDE?'https://claude.ai/artifact/FCrHDyKFYTiP7Y744oMwGm':new URL('../',location.href).href.split('#')[0];
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg');
const esc=window.esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='herois1',novoP=(n,h)=>({n,h,nv:1,at:[0,1,2,3].map(i=>+(i===HEROIS[h].at)),it:{p:1,c:1,f:1}});
const TIPO=[['Prova de força','#c94a26'],['Voto do coração','#c42f5b'],['Corrida','#1b6fae'],['Pergunta mágica','#6a3fb8'],['O dragão','#2b1836']];
let S={v:'setup',modo:'um',names:['','','','',''],her:[0,1,2,3,4],n:8,sala:'',host:1,eu:-1,g:null},H=[],tid;
// Sorteio repetível: o mesmo código de sala gera a mesma aventura em todos os celulares
function sorte(cod){let a=2166136261;for(const c of cod)a=Math.imul(a^c.charCodeAt(0),16777619);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const emb=(l,r)=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
let cache={};
function aventura(){
  const k=S.sala+S.n;if(cache.k===k)return cache.l;const r=sorte(S.sala),B=[emb(FORCA,r),emb(CORACAO,r),emb(VELOCIDADE,r),emb(MAGIA,r),emb(CHEFE,r)],l=[];
  const quiz=(t,x)=>({t,q:x[0],ops:emb(x.slice(1),r),c:x[1]});
  while(l.length<S.n)for(const t of emb([0,1,2,3],r)){const x=B[t].pop();l.push(t===3?quiz(3,x):t===0?{t,q:x[1],s:+x[0]}:{t,q:x})}
  for(let i=0;i<3;i++)l.push(quiz(4,B[4].pop()));cache={k,l};return l;
}
const R=()=>aventura()[S.g.i],cada=()=>S.modo==='cada',eu=()=>S.g.ps[S.eu];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const mark=()=>{H.push(JSON.stringify(S));if(H.length>60)H.shift()};
let ac;const beep=q=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();let t=ac.currentTime+.01;for(const[h,d]of q){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);t+=d*.8}}catch(e){}};
const bom=()=>beep([[523,.12],[659,.12],[784,.12],[1047,.35]]);
const info=(t,h)=>{dlg.innerHTML=`<h2>${t}</h2>${h}<button class="k big" data-a="close">Fechar</button>`;dlg.showModal();dlg.scrollTop=0;return 1};
const b=(a,t,c='',x='')=>`<button id="b-${a}" data-a="${a}" class="${c}" ${x}>${t}</button>`,tog=(a,i,t,on,c='',x='')=>`<button data-a="${a}" data-i="${i}" class="${c}" aria-pressed="${!!on}" ${x}>${t}</button>`;
// Convite no endereço: sala, tamanho, heróis e nomes, só com letras, números e hífens
const cod=()=>'sala-'+S.sala+'-'+S.n+'-'+S.her.join('')+'-'+[...new TextEncoder().encode(S.names.join('\n'))].map(x=>x.toString(16).padStart(2,'0')).join('');
function convite(h){const m=/^#sala-([A-Z0-9]{4})-(8|12|16)-([0-7]{2,8})-((?:[0-9a-f]{2})+)$/.exec(h);if(!m)return;try{const names=new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(m[4].match(/../g).map(x=>parseInt(x,16)))).split('\n').map(x=>x.trim().slice(0,14));if(names.length!==m[3].length||names.some(x=>!x))return;return{v:'sala',modo:'cada',names,her:[...m[3]].map(Number),n:+m[2],sala:m[1],host:0,eu:-1,g:null}}catch(e){}}
const comeca=()=>{S.g={i:0,ps:S.names.map((n,i)=>novoP(n,S.her[i])),m:[],r:null};zera();S.v='q'};
const zera=()=>{const g=S.g;g.m=S.names.map(()=>({}));g.r=null;g.seg=null};
function aplica(){
  const g=S.g,x=R(),lista=cada()?[S.eu]:S.names.map((_,i)=>i);
  lista.forEach(i=>{const p=g.ps[i],m=g.m[i],certo=m.ok||m.c;let d=0;
    if(certo){d=x.t===4?(m.esp?3:1):1;if(m.p)d*=2;const a=x.t===4?3:x.t;p.at[a]=Math.min(3,p.at[a]+1)}else if(x.t===4&&m.esp)d=-1;
    if(m.f){m.dado=1+Math.floor(Math.random()*6);if(m.dado>3)d+=2}
    for(const k of'pcf')if(m[k])p.it[k]=0;const a=p.nv;p.nv=Math.max(1,p.nv+d);m.d=p.nv-a});
  S.v='sobe';lista.some(i=>g.m[i].d>0)?bom():beep([[300,.2],[220,.35]]);
}
const heroLivre=()=>[0,1,2,3,4,5,6,7].find(h=>!S.her.includes(h));
const A={
  modo(x){S.modo=x},n(x){S.n=+x},add(){S.her.push(heroLivre());S.names.push('');render();$('#n'+(S.names.length-1)).focus();return 1},del(i){S.names.splice(+i,1);S.her.splice(+i,1)},
  heroi(i){dlg.innerHTML=`<h2>Escolha o herói</h2><div class="gr">${HEROIS.map((h,k)=>`<button data-a="esc" data-i="${i}-${k}" aria-pressed="${S.her[i]===k}">${busto(k)}<span>${h.n} ${h.cl}</span></button>`).join('')}</div><p>Se outra pessoa já tem o herói, vocês trocam.</p>${b('close','Fechar','big')}`;dlg.showModal();return 1},
  esc(s){const[i,k]=s.split('-').map(Number),o=S.her.indexOf(k);if(o>=0)S.her[o]=S.her[i];S.her[i]=k;dlg.close()},
  start(){const ix=S.names.map((n,i)=>n.trim()?i:-1).filter(i=>i>=0);if(ix.length<2)return info('Faltam heróis','<p>Escreva o nome de pelo menos duas pessoas.</p>');S.her=ix.map(i=>S.her[i]);S.names=ix.map(i=>S.names[i].trim());turma.guardar(S.names);A.nova()},
  nova(){H=[];const L='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';S.sala=Array.from({length:4},()=>L[Math.floor(Math.random()*L.length)]).join('');S.host=1;S.eu=-1;S.g=null;if(cada())S.v='sala';else comeca()},
  sou(i){S.eu=+i;comeca();bom()},link(){const t=LINK+'#'+cod();(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>{$('#b-link').textContent='Copiado! Cole no grupo'},()=>info('Copie o link',`<textarea readonly rows="6">${t}</textarea>`));return 1},
  setup(){H=[];S.g=null;S.v='setup';S.host=1},undo(){if(H.length)S=JSON.parse(H.pop())},close(){dlg.close();return 1},
  resp(i){S.g.r=+i},voto(i){S.g.r=+i},arma(x){S.g.m[S.eu].esp=x==='1'},item(k){const m=S.g.m[S.eu];m[k]=m[k]?0:1},
  mostra(){mark();S.g.seg=null;if(cada()){if(R().t===1){S.v='voto';return}const x=R();S.g.m[S.eu].ok=x.ops[S.g.r]===x.c}S.v='r'},
  conta(){let n=3;const go=()=>{app.innerHTML=`<div class="voto" role="status"><div class="d" style="font-size:${n?170:64}px">${n||'Apontem!'}</div></div>`;beep(n?[[520,.12]]:[[880,.4]]);if(n--)tid=setTimeout(go,750);else tid=setTimeout(()=>{mark();S.v='r';render()},1200)};go();return 1},
  tempo(){S.g.seg=R().s;beep([[700,.2]])},feito(){mark();S.g.seg=null;S.v='r'},
  sim(){S.g.m[S.eu].ok=1},nao(){S.g.m[S.eu].ok=0},
  ok(i){const m=S.g.m[i];m.ok=m.ok?0:1;if(m.ok)m.c=0},it(s){const[i,k]=s.split('-'),m=S.g.m[i];m[k]=m[k]?0:1},esp(i){const m=S.g.m[i];m.esp=!m.esp},
  aplica(){mark();aplica()},prox(){mark();if(S.g.i+1>=aventura().length){S.v='end';bom()}else{S.g.i++;zera();S.v='q';if(R().t===4)beep([[160,.3],[120,.5]])}},pula(){mark();zera();if(S.g.i+1>=aventura().length)S.v='end';else S.g.i++;S.v=S.v==='end'?'end':'q'},
  fichas(){return info(cada()?'Sua ficha':'As fichas',(cada()?[eu()]:S.g.ps).map(ficha).join(''))},
  quit(){dlg.innerHTML=`<h2>Abandonar a aventura?</h2><p>${cada()?'Só este celular sai. Os outros continuam.':'Os níveis desta partida serão perdidos.'}</p><div class="two">${b('bye','Sair')}${b('close','Continuar','k')}</div>`;dlg.showModal();return 1},bye(){dlg.close();A.setup()},
  regras(){return info('Como jogar',`<p>Cada pessoa é um herói com ficha. Vencer um desafio sobe o nível e pinta um atributo.</p><p><b>Pergunta mágica:</b> escolha a resposta certa.<br><b>Voto do coração:</b> vote em alguém. Vence quem votar com a maioria.<br><b>Prova de força:</b> todos tentam juntos. Quem não puder fazer uma prova pode pular ou escolher outra parecida. Pode haver vários vencedores.<br><b>Corrida:</b> só quem terminar primeiro vence.</p><p><b>Talentos</b>, um uso cada. <b>Poção:</b> dobra o ganho da rodada, avise antes da resposta. <b>Coração:</b> errou, mas ganha mesmo assim. <b>Folha da sorte:</b> joga um dado, e de 4 a 6 vale mais 2 níveis.</p><p><b>O dragão</b> aparece nas 3 últimas rodadas. Com a <b>espada</b>, acertar vale 3 níveis e errar tira 1. Com o <b>escudo</b>, acertar vale 1 e errar não custa nada.</p><p><b>Cada um no seu celular:</b> todos leem o mesmo QR Code e recebem a mesma aventura. Os celulares não conversam entre si, então mostrem as respostas juntos e avancem juntos. Cada celular cuida da ficha do seu dono.</p>`)}
};
const head=()=>`<div class="top">${b('undo','Desfazer','link',H.length?'':'disabled')}<span>${S.g.i+1} de ${aventura().length}</span><span>${b('fichas',cada()?'Ficha':'Fichas','link')}${b('quit','Sair','link')}</span></div><div class="trilha" aria-hidden="true">${aventura().map((x,i)=>`<i class="${i<=S.g.i?'f':''} ${x.t===4?'b':''}"></i>`).join('')}</div>`;
const tit=x=>`${x.t===4&&S.v==='q'?CHEFAO:''}<div class="tipo">${TIC[x.t]}<h2>${x.t===4&&S.g.i===S.n?'O dragão acordou!':TIPO[x.t][0]}</h2></div>`;
const relog=()=>S.g.seg==null?'':`<div class="rel" id="rel" role="timer">${S.g.seg||'Tempo!'}</div>`;
const pocao=()=>eu().it.p?`<div class="its">${tog('item','p',ICO.p+'<span>Poção: dobrar o ganho desta rodada</span>',S.g.m[S.eu].p)}</div>`:'';
const V={
setup:()=>`<div class="hero"><h1>Turma de heróis</h1><p>Suba de nível e derrote o dragão</p><svg viewBox="0 0 400 215" aria-hidden="true"><circle cx="318" cy="62" r="34" fill="#ffe28a"/><path fill="#6cb98a" d="M0 130c70-60 130-20 200-34s140-50 200 0v119H0z"/><path fill="${INK}" opacity=".12" d="M40 110l30-50 26 44zM300 96l34-54 30 50z"/><path fill="#2e7d57" d="M0 190c120-40 280-40 400 0v25H0z"/>${[[4,8,86,.92],[1,92,62,1.02],[0,206,58,1.05],[5,300,88,.9]].map(([h,x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${G_(HEROIS[h].s)}</g>`).join('')}<path fill="#2e7d57" d="M0 206c120-14 280-14 400 0v10H0z"/></svg></div>
<h3>Como vão jogar?</h3><div class="modes">${tog('modo','um','<b>Um celular só</b>Uma pessoa lê e marca quem venceu.',S.modo==='um')}${tog('modo','cada','<b>Cada um no seu</b>Todos entram pelo QR Code. Resposta secreta e ficha própria.',cada())}</div>
<h3>Quem são os heróis?</h3><p>Toque no desenho para trocar de herói.</p><ul class="names">${S.names.map((n,i)=>`<li><button class="hb" data-a="heroi" data-i="${i}" aria-label="Trocar o herói ${i+1}">${busto(S.her[i])}</button><input type="text" id="n${i}" data-n="${i}" value="${esc(n)}" placeholder="Jogador ${i+1}" aria-label="Nome do jogador ${i+1}" maxlength="14" autocomplete="off">${S.names.length>2?`<button class="x" data-a="del" data-i="${i}" aria-label="Remover jogador ${i+1}">×</button>`:''}</li>`).join('')}</ul>${S.names.length<8?b('add','Adicionar herói'):''}
${b('start',cada()?'Criar a sala':'Começar a aventura','k big')}
<h3>Tamanho da aventura</h3><div class="seg">${[[8,'Curta'],[12,'Média'],[16,'Longa']].map(([n,t])=>tog('n',n,t,S.n===n)).join('')}</div>${b('regras','Como jogar','link')}`,
sala(){let q='';if(S.host)try{const c=qrcode(0,'L');c.addData(LINK+'#'+cod());c.make();q=c.createSvgTag({cellSize:4,margin:8,scalable:true})}catch(e){}
return`<div class="top">${b('setup','Voltar','link')}${b('regras','Como jogar','link')}</div><h1 class="mid">Sala ${S.sala}</h1>${S.host?`<p class="mid">Apontem a câmera do celular para entrar.</p>${q?`<div class="qr">${q}</div>`:''}${b('link','Copiar o link da sala')}<p class="mid">O link leva os nomes da turma.${NOCLAUDE?' Para abrir no celular dos outros, o app precisa estar compartilhado por você.':''}</p>`:'<p class="mid">Todos entram na mesma aventura.</p>'}<h2 class="mid">Quem é você?</h2><div class="gr">${S.names.map((n,i)=>`<button data-a="sou" data-i="${i}">${busto(S.her[i])}<span>${esc(n)}</span></button>`).join('')}</div>`},
q(){const x=R(),g=S.g,m=cada()?g.m[S.eu]:0,fac=x.t===0||x.t===2;
return`${head()}${tit(x)}<section class="pap"><div class="d">${x.t===1?'Quem daqui '+esc(x.q)+'?':esc(x.q)}</div>${x.t===2?'<p>Só o primeiro a terminar vence.</p>':''}</section>${
 fac?`${relog()}<div class="foot">${x.t===0&&g.seg==null?b('tempo',`Já! Contar ${x.s} segundos`,'k big')+b('feito','Terminamos'):b('feito',x.t===2?'Alguém terminou':'Ver quem venceu','k big')}`:
 x.t===1?(cada()?`<div class="gr">${S.names.map((n,i)=>`<button data-a="voto" data-i="${i}" aria-pressed="${g.r===i}">${busto(S.her[i])}<span>${esc(n)}</span></button>`).join('')}</div>${pocao()}<div class="foot">${b('mostra','Votei! Mostrar juntos','k big',g.r===null?'disabled':'')}`:`<div class="foot"><p class="mid">Vale votar em si mesmo.</p>${b('conta','3, 2, 1, apontem!','k big')}`):
 `${cada()&&x.t===4?`<div class="two">${tog('arma','1',ICO.esp+'Espada: +3 ou −1',m.esp===true)}${tog('arma','0',ICO.esc+'Escudo: +1 ou 0',m.esp===false)}</div>`:''}<div class="ops">${x.ops.map((o,i)=>cada()?`<button data-a="resp" data-i="${i}" aria-pressed="${g.r===i}"><b>${i+1}</b><span>${esc(o)}</span></button>`:`<li><b>${i+1}</b><span>${esc(o)}</span></li>`).join('')}</div>${cada()?pocao():''}<div class="foot">${cada()?'':`<p class="mid">${x.t===4?'Cada um avisa se usa espada ou escudo. Depois, todos respondem com os dedos.':'Todos respondem com os dedos ao mesmo tempo.'}</p>`}${b('mostra',cada()?'Mostrar juntos':'Mostrar a resposta','k big',cada()&&(g.r===null||x.t===4&&m.esp===undefined)?'disabled':'')}`
}${b('pula',cada()?'Todos vão pular':'Pular','link')}</div>`},
voto(){const i=S.g.r;return`<p class="mid" style="padding-top:8px">Levante o celular! ${esc(S.names[S.eu])} votou em</p><div class="voto">${busto(S.her[i])}<div class="d">${esc(S.names[i])}</div></div><div class="foot">${b('feito','Já vimos os votos','k big')}</div>`},
r(){const x=R(),g=S.g,quiz=x.t>2;let h=`${head()}${tit(x)}`;
if(quiz)h+=`<p>${esc(x.q)}</p><ol class="ops">${x.ops.map((o,i)=>o===x.c||cada()&&g.r===i?`<li class="${o===x.c?'ok':'er'}"><b>${i+1}</b><span>${esc(o)}</span></li>`:'').join('')}</ol>`;
if(cada()){const m=g.m[S.eu],p=eu(),def=m.ok!==undefined;
 return h+`${quiz?`<h2 class="mid">${m.ok?'Você acertou!':'Não foi dessa vez'}</h2>`:`<h2>${x.t===1?'Você votou com a maioria?':x.t===2?'Você terminou primeiro?':'Você venceu a prova?'}</h2><div class="two">${tog('sim','','Sim!',m.ok===1,'big')}${tog('nao','','Não',m.ok===0,'big')}</div>`}<div class="its">${p.it.p&&!quiz&&x.t!==1&&m.ok?tog('item','p',ICO.p+'<span>Usei a poção: ganho dobrado</span>',m.p):''}${p.it.c&&def&&!m.ok?tog('item','c',ICO.c+'<span>Coração: ganhar mesmo assim</span>',m.c):''}${p.it.f?tog('item','f',ICO.f+'<span>Folha da sorte: jogar o dado</span>',m.f):''}</div><div class="foot">${b('aplica','Ver minha ficha','k big',def?'':'disabled')}</div>`}
return h+`<h3>${x.t===1?'Quem apontou para a pessoa mais votada?':x.t===2?'Quem terminou primeiro?':quiz?'Quem acertou?':'Quem venceu a prova?'}</h3><ul class="mar">${g.ps.map((p,i)=>{const m=g.m[i];return`<li>${busto(p.h)}<b>${esc(p.n)}</b>${tog('ok',i,m.ok?'Venceu':'Não',m.ok,'ac')}<div class="it">${x.t===4?tog('esp',i,(m.esp?ICO.esp+'Espada':ICO.esc+'Escudo'),m.esp):''}${p.it.p?tog('it',i+'-p',ICO.p+'Poção',m.p):''}${p.it.c&&!m.ok?tog('it',i+'-c',ICO.c+'Coração',m.c):''}${p.it.f?tog('it',i+'-f',ICO.f+'Folha',m.f):''}</div></li>`}).join('')}</ul><div class="foot">${b('aplica','Subir de nível','k big')}</div>`},
sobe(){const g=S.g,msg=(m)=>`${m.d>0?`+${m.d} ${m.d===1?'nível':'níveis'}`:m.d<0?'−1 nível':'Mesmo nível'}${m.dado?`. Dado da folha: ${m.dado}${m.dado>3?', deu sorte!':', nada desta vez'}`:''}`;
 const go=`<div class="foot">${b('prox',g.i+1>=aventura().length?'Ver o fim da história':'Próximo desafio','k big')}</div>`;
 if(cada()){const m=g.m[S.eu];return`${head()}<h1 class="mid">${m.d>0?'Subiu!':'Força, herói!'}</h1><p class="mid">${msg(m)}</p><div class="sobe">${ficha(eu())}</div><p class="mid">Esperem todos ficarem prontos antes de avançar.</p>${go}`}
 return`${head()}<h1>Os heróis avançam</h1><ul class="mar">${g.ps.map((p,i)=>[p,g.m[i]]).sort((x,y)=>y[0].nv-x[0].nv).map(([p,m])=>`<li>${busto(p.h)}<div><b>${esc(p.n)}</b><p style="font-size:18px">${msg(m)}</p></div><span class="nv"><small>nível</small>${p.nv}</span></li>`).join('')}</ul>${go}`},
end(){const g=S.g,TI=['Braço de Ferro','Coração Valente','Pé de Vento','Mestre dos Feitiços'],ti=p=>TI[p.at.indexOf(Math.max(...p.at))];
 if(cada()){const p=eu();return`<h1 class="mid" style="padding-top:12px">Fim da aventura!</h1><p class="mid">${esc(p.n)}, ${ti(p)}</p>${ficha(p)}<section class="pap mid"><p>Levantem os celulares. O maior nível vence!</p><div class="d">Nível ${p.nv}</div></section><div class="foot">${S.host?b('nova','Criar outra sala','k big'):'<p class="mid">Para jogar de novo, leiam o QR Code da próxima sala.</p>'}${b('setup','Voltar ao início')}</div>`}
 const l=[...g.ps].sort((x,y)=>y.nv-x.nv),w=l.filter(p=>p.nv===l[0].nv);return`<div class="top">${b('undo','Desfazer','link',H.length?'':'disabled')}<span></span></div><p class="mid">${w.length>1?'As lendas do reino':'A lenda do reino'}</p><h1 class="mid">${w.map(p=>esc(p.n)).join(' e ')}</h1>${l.map(p=>`<div>${ficha(p)}<p class="mid">${esc(p.n)}, ${ti(p)}</p></div>`).join('')}<div class="foot">${b('nova','Jogar de novo','k big')}${b('setup','Mudar heróis ou modo')}</div>`}
};
let lv='';
function render(){
  clearInterval(tid);const x=document.activeElement?.id,t=S.g&&['q','r','voto'].includes(S.v)?R().t:-1;document.body.style.background=t<0?'':TIPO[t][1];app.innerHTML=V[S.v]();
  const k=S.v+(S.g?.i??'');if(k!==lv){scrollTo(0,0);lv=k}else if(x)document.getElementById(x)?.focus({preventScroll:true});save();
  const g=S.g;if(g?.seg>0&&$('#rel')){const f=Date.now()+g.seg*1000;tid=setInterval(()=>{const r=Math.max(0,Math.ceil((f-Date.now())/1000)),e=$('#rel');if(r===g.seg||!e)return;g.seg=r;e.textContent=r||'Tempo!';if(r<4)beep([[r?620:260,r?.1:.6]]);if(!r){clearInterval(tid)}},200)}
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;if(A[t.dataset.a](t.dataset.i)!==1)render()});
app.addEventListener('input',e=>{if(e.target.dataset.n!=null){S.names[e.target.dataset.n]=e.target.value;save()}});
app.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.dataset.n!=null){const n=$('#n'+(+t.dataset.n+1));n?n.focus():t.blur()}});
let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&V[s.v]&&(s.g||s.v==='setup'||s.v==='sala'))S=s;
const c=convite(location.hash);if(c&&!(S.sala===c.sala&&S.v!=='setup'))S=c;
if(S.v==='setup'){turma.aplicar(S,8);S.names=S.names.slice(0,8);S.her=[...new Set(S.her)].slice(0,S.names.length);while(S.her.length<S.names.length)S.her.push(heroLivre())}
render();
}
