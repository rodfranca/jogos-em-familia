# Jogos em família

22 jogos de festa em português, para um celular só ou com cada pessoa no seu.

**Jogar:** https://rodfranca.github.io/jogos-em-familia/

## Como está organizado

- `index.html`: menu com as capas.
- `capas.js`: catálogo dos jogos. Para acrescentar um, inclua uma linha em `JOGOS`.
- `turma.js`: nomes da turma, compartilhados entre os jogos e guardados só no aparelho.
- `herois/` e `rabisco/`: jogos com sala por QR Code. O link da sala leva o sorteio e os nomes.
- `novos/`: quiz, bingo, mímica e outros, com um motor comum em `motor.js`.
- `jogos/`: jogos independentes.

Não há etapa de instalação nem de compilação: são arquivos HTML e JavaScript simples.
Para testar no computador, rode `python3 -m http.server` nesta pasta.

`herois/qrcode.js` é a biblioteca qrcode-generator, de Kazuhiko Arase (licença MIT).
