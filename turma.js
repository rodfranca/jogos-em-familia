// Nomes da turma, compartilhados entre o menu e todos os jogos
window.turma={
  ler(){try{const t=JSON.parse(localStorage.getItem('turma1'));if(Array.isArray(t))return t.filter(Boolean)}catch(e){}try{return parent!==window&&parent.TURMA||[]}catch(e){return[]}},
  gravar(n){try{localStorage.setItem('turma1',JSON.stringify(n))}catch(e){}try{parent.TURMA=n}catch(e){}},
  // Guarda os nomes usados em um jogo, sem cortar quem ficou de fora por limite de jogadores
  guardar(n){const t=this.ler();if(!(t.length>n.length&&n.every((x,i)=>x===t[i])))this.gravar(n)},
  // Preenche a tela inicial de um jogo com os nomes da turma
  aplicar(S,max){const t=this.ler();if(S.v==='setup'&&t.length>1){S.names=t.slice(0,max);if(S.team)S.team=S.names.map((_,i)=>S.team[i]??i%2);if(S.drv>=S.names.length)S.drv=0}}
};
