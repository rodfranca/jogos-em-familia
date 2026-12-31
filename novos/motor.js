// Motor comum: telas, nomes, desfazer, cronômetro, sons e placar.
// Cada jogo entra em G[id] com: regras, op (opções), ini(g), V (telas), A (ações) e, se precisar, pos (depois de desenhar a tela).
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uma=a=>a[Math.floor(Math.random()*a.length)],join=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a.at(-1):a[0]||'';
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),num=s=>{const x=String(s).trim().replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');return x!==''&&isFinite(x)?+x:null};
const CORES=['#ff86b8','#ffb52e','#4fd1ff','#c9ff52','#ff6d4d','#b79bff','#5fe3a1','#ffe9c9','#ff9d6b','#8fb4ff'];
const f=i=>`<svg class="f" viewBox="8 8 84 84" aria-hidden="true"><circle cx="50" cy="50" r="41" fill="${CORES[i%10]}"/><path fill="#101020" opacity=".16" d="M76 18a41 41 0 1 1-61 52c35 14 69-11 61-52z"/>${olhos(49,43,10,28)}${boca(49,59,34)}</svg>`;
const G={},id=location.hash.slice(1),J=JOGOS.find(j=>j.id===id&&!j.url)||JOGOS.find(j=>j.id==='quiz'),KEY='novo-'+J.id;
let S={v:'setup',names:['','','','',''],o:{},used:{},g:null},H=[],tid,E;
const nm=i=>esc(S.names[i]);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const mark=()=>{H.push(JSON.stringify(S));if(H.length>60)H.shift()};
let ac;const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
const nota=(h,t,d,v=.18,tipo='triangle')=>{const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=h;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);return o};
const beep=q=>{try{let t=audio().currentTime+.01;for(const[h,d]of q){nota(h,t,d);t+=d*.8}}catch(e){}};
const bom=()=>beep([[523,.12],[784,.12],[1047,.3]]),ruim=()=>beep([[300,.2],[200,.4]]);
const info=(t,h)=>{dlg.innerHTML=`<h2>${t}</h2>${h}<button class="k big" data-a="close">Fechar</button>`;dlg.showModal();dlg.scrollTop=0;return 1};
const b=(a,t,c='',x='')=>`<button id="b-${a}" data-a="${a}" class="${c}" ${x}>${t}</button>`;
const tog=(a,k,t,on,c='')=>`<button data-a="${a}" data-i="${k}" class="${c}" aria-pressed="${!!on}">${t}</button>`;
const head=(t='')=>`<div class="top">${b('undo','Desfazer','link',H.length?'':'disabled')}<span class="mid">${t}</span><span>${b('placar','Placar','link')}${b('quit','Parar','link')}</span></div>`;
const conta=()=>`${S.g.i+1} de ${S.g.it.length}`;
const pick=(a,on,fora=-1)=>`<div class="pick">${S.names.map((n,i)=>i===fora?'':`<button data-a="${a}" data-i="${i}" ${on?`aria-pressed="${on.includes(i)}"`:''}>${f(i)}<span>${esc(n)}</span></button>`).join('')}</div>`;
const passa=(i,sub,btn,a)=>`<div class="cen">${f(i)}<p>Passe o celular para</p><div class="d">${nm(i)}</div><p>${sub}</p></div><div class="foot">${b(a,btn,'k big')}</div>`;
const rel=()=>S.g.resta==null?'':`<div class="rel${S.g.resta?'':' fim'}" id="rel" role="timer">${S.g.resta||'Tempo!'}</div>`;
// Tira n itens de um banco sem repetir até ele acabar
function tirar(chave,banco,n,k=x=>x[0]){
  let u=S.used[chave]=S.used[chave]||[],l=banco.filter(x=>!u.includes(k(x)));
  if(l.length<n){const t=banco.map(k);u=S.used[chave]=u.filter(x=>!t.includes(x));l=banco}
  const r=shuf(l).slice(0,n);u.push(...r.map(k));return r;
}
const placar=()=>{const g=S.g,l=g.tp?g.tp.map((p,i)=>[TIMES[i],p]):S.names.map((n,i)=>[n,g.pts[i],i]);return`<ul class="lin">${l.sort((x,y)=>y[1]-x[1]).map(([n,p,i])=>`<li>${i==null?'<span></span>':f(i)}<b>${esc(n)}</b><b>${p}</b></li>`).join('')}</ul>`};
const TIMES=['Time roxo','Time amarelo'];
const fim=()=>{S.v='end';bom()};
// Dá os pontos da rodada (g.vale para cada um em g.sel) e avança
function avancar(){const g=S.g;g.sel.forEach(i=>g.pts[i]+=g.vale);g.sel=[];g.vale=100;if(g.i+1>=g.it.length)return fim();g.i++;E.nova?.(g);S.v=E.v1}
function contagem(txt,cb){let n=3;const go=()=>{app.innerHTML=`<div class="cen" role="status"><div class="d ${n?'cnt':''}">${n||txt}</div></div>`;beep(n?[[520,.12]]:[[880,.4]]);if(n--)tid=setTimeout(go,750);else tid=setTimeout(()=>{cb();render()},1200)};clearTimeout(tid);go();return 1}
const A={
  opt(x){const i=x.indexOf(':'),k=x.slice(0,i),v=x.slice(i+1),o=E.op.find(o=>o.k===k);if(o.m){const l=S.o[k];if(!l.includes(v))l.push(v);else if(l.length>1)S.o[k]=l.filter(y=>y!==v)}else S.o[k]=typeof o.d==='number'?+v:v},
  add(){S.names.push('');if(S.team)S.team.push(S.names.length%2);render();$('#n'+(S.names.length-1)).focus();return 1},del(i){S.names.splice(+i,1);S.team?.splice(+i,1)},time(i){S.team[i]=1-S.team[i]},
  start(){
    const ok=S.names.map((n,i)=>n.trim()?i:-1).filter(i=>i>=0),min=E.min||2;if(ok.length<min)return info('Faltam jogadores',`<p>Escreva o nome de pelo menos ${min===2?'duas':min===3?'três':'quatro'} pessoas.</p>`);
    const e=E.checa?.(ok);if(e)return info('Falta um detalhe',`<p>${e}</p>`);
    if(S.team)S.team=ok.map(i=>S.team[i]);S.names=ok.map(i=>S.names[i].trim());turma.guardar(S.names);A.again()},
  again(){H=[];S.g={pts:S.names.map(()=>0),i:0,sel:[],vale:100};S.v=E.v1;E.ini(S.g);E.nova?.(S.g)},
  setup(){H=[];S.g=null;S.v='setup'},undo(){if(H.length){S=JSON.parse(H.pop());if(S.g)delete S.g.auto}},
  sel(i){i=+i;const s=S.g.sel;S.g.sel=s.includes(i)?s.filter(x=>x!==i):[...s,i]},
  prox(){mark();avancar()},pular(){mark();S.g.sel=[];avancar()},
  placar(){return info('Placar',placar())},rules(){return info('Como jogar',E.regras)},close(){dlg.close();return 1},
  quit(){dlg.innerHTML=`<h2>Parar por aqui?</h2><p>A partida termina e vocês voltam à tela inicial do jogo.</p><div class="two"><button data-a="bye">Parar</button><button class="k" data-a="close">Continuar</button></div>`;dlg.showModal();return 1},bye(){dlg.close();A.setup()}
};
const V={
  setup:()=>`<div class="ini">${capa(J)}<div><h1>${J.nome}</h1><p>${J.desc}</p>${b('rules','Como jogar')}</div></div>${E.antes?.()||''}
<h3>Quem vai jogar?</h3><ul class="names">${S.names.map((n,i)=>`<li>${f(i)}<input type="text" id="n${i}" data-n="${i}" value="${esc(n)}" placeholder="Jogador ${i+1}" aria-label="Nome do jogador ${i+1}" maxlength="14" autocomplete="off">${S.team?`<button class="tm" data-a="time" data-i="${i}" style="background:${S.team[i]?'#ffb703;color:#101020':'#7357ff'}" aria-label="Trocar o time do jogador ${i+1}">${S.team[i]?'Amarelo':'Roxo'}</button>`:''}${S.names.length>2?`<button data-a="del" data-i="${i}" aria-label="Remover jogador ${i+1}">×</button>`:''}</li>`).join('')}</ul>${S.names.length<12?b('add','Adicionar jogador'):''}
${b('start','Começar','k big')}
${E.op.map(o=>`<h3>${o.t}</h3>`+(o.txt?`<textarea id="o-${o.k}" data-o="${o.k}" aria-label="${o.t}" maxlength="3000">${esc(S.o[o.k])}</textarea>`:o.num?`<input id="o-${o.k}" data-o="${o.k}" inputmode="decimal" value="${esc(S.o[o.k])}" aria-label="${o.t}" placeholder="${o.num}">`:`<div class="${o.m?'chips':'seg'}">${(o.l||o.m).map(x=>{const[v,t]=Array.isArray(x)?x:[x,x];return tog('opt',o.k+':'+v,t,o.m?S.o[o.k].includes(v):S.o[o.k]===v)}).join('')}</div>`)).join('')}${E.depois?.()||''}`,
  end(){const g=S.g,l=g.tp||g.pts,m=Math.max(...l),w=l.flatMap((x,i)=>x===m?[i]:[]);return`<div class="top"><span></span><span style="padding:12px 8px">Fim de jogo</span></div><div class="cen" style="margin:0 auto">${m?`${g.tp?'':`<div style="display:flex">${w.slice(0,3).map(f).join('')}</div>`}<p>${w.length>1?'Empate no topo':'Vitória de'}</p><div class="d">${esc(join(w.map(i=>g.tp?TIMES[i]:S.names[i])))}</div>`:'<div class="d">Ninguém pontuou</div>'}</div>${placar()}${finais()}`}
};
const finais=(x='')=>`<div class="foot">${b('again','Jogar de novo','k big')}${x}${b('setup','Mudar jogadores ou opções')}</div>`;
let lastV='';
function render(){
  clearInterval(tid);pararSom?.();const x=document.activeElement?.id,v=(E.V[S.v]||V[S.v]);app.innerHTML=v();
  const k=S.v+(S.g?.i??'')+(S.g?.passo??'');if(k!==lastV){scrollTo(0,0);lastV=k}else if(x)document.getElementById(x)?.focus({preventScroll:true});
  save();const g=S.g;
  if(g&&$('#rel')&&g.resta>0){const t=Date.now()+g.resta*1000;tid=setInterval(()=>{const r=Math.max(0,Math.ceil((t-Date.now())/1000)),e=$('#rel');if(r===g.resta||!e)return;g.resta=r;e.textContent=r||'Tempo!';if(r<=5)beep([[r?620:260,r?.1:.6]]);if(!r){clearInterval(tid);e.classList.add('fim');if(E.acabou)E.acabou(g)!==1&&render()}},200)}
  E.pos?.[S.v]?.(g);
}
let pararSom;
function iniciar(){
  E=G[J.id];document.documentElement.style.setProperty('--c',J.fundo);document.documentElement.style.setProperty('--t',{mimica:'#2a0310'}[J.id]||J.tinta);document.title=J.nome;
  if(E.times)S.team=[0,1,0,1,0];
  let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(s&&(V[s.v]||E.V[s.v])&&(s.v==='setup'||s.g)&&!(s.g?.midia))S=s;
  for(const o of E.op)if(S.o[o.k]===undefined)S.o[o.k]=o.d;if(S.g)delete S.g.auto;
  document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;const a=(E.A?.[t.dataset.a]||A[t.dataset.a]);if(a(t.dataset.i)!==1)render()});
  document.addEventListener('input',e=>{const t=e.target;if(t.dataset.n!=null)S.names[t.dataset.n]=t.value;else if(t.dataset.o)S.o[t.dataset.o]=t.value;else if(t.dataset.g!=null)E.campo(t.dataset.g,t.value);save()});
  document.addEventListener('change',e=>{if(e.target.type==='file')E.arquivo([...e.target.files])});
  document.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.tagName==='INPUT'){const l=[...document.querySelectorAll('input:not([type=file])')],n=l[l.indexOf(t)+1];n?n.focus():t.blur()}});
  turma.aplicar(S,12);render();
}
