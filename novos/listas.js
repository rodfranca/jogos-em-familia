const _l=t=>t.trim().split(/\s*;\s*/),_r=t=>t.trim().split('\n').map(x=>x.split('|'));
MITOS.push(..._r(`
A capital da Austrália é Sydney.|F|É Camberra.
O sangue humano é azul dentro do corpo.|F|Ele é sempre vermelho. As veias só parecem azuis através da pele.
As abelhas têm cinco olhos.|V|Dois grandes e três pequenos no alto da cabeça.
O Brasil já ganhou cinco Copas do Mundo masculinas até 2022.|V|1958, 1962, 1970, 1994 e 2002.
O deserto do Saara fica na América do Sul.|F|Fica na África.
O ornitorrinco é um mamífero que bota ovos.|V|As equidnas também botam.
A Antártida é considerada um deserto.|V|Quase não chove nem neva lá.
Tomar banho depois de comer sempre causa congestão.|F|Um banho comum não costuma fazer mal.
O coração humano fica totalmente do lado direito do peito.|F|Ele fica no centro, com a ponta virada para a esquerda.
O amendoim é uma leguminosa, como o feijão.|V|Ele não é uma noz.
O pão francês foi inventado na França com essa mesma receita.|F|A versão que comemos aqui é brasileira.
Santos Dumont nasceu em Minas Gerais.|V|A cidade hoje leva o nome dele.
A água-viva não tem cérebro.|V|Ela tem uma rede de nervos.
O Everest cresce alguns milímetros por ano.|V|As placas da Terra continuam se empurrando.
Existem ursos-polares na Antártida.|F|Eles vivem no Ártico.
O xadrez tem 64 casas.|V|São 8 por 8.
O português é a língua oficial de Angola.|V|E também de Moçambique e Cabo Verde, entre outros.
Os dinossauros e os seres humanos viveram na mesma época.|F|Há mais de 60 milhões de anos entre eles, sem contar as aves.
O cacau vem de uma árvore.|V|O cacaueiro dá frutos no tronco.
A baleia é um peixe.|F|É um mamífero.
O ano bissexto tem 366 dias.|V|O dia extra é 29 de fevereiro.
O Cristo Redentor fica no Pão de Açúcar.|F|Fica no morro do Corcovado.
Uma semana tem mais de 150 horas.|V|São 168.
A Torre de Pisa fica na Espanha.|F|Fica na Itália.
A cenoura já existia em cor roxa antes de a laranja ficar comum.|V|As roxas e amarelas são mais antigas.
O som viaja mais rápido que a luz.|F|Por isso vemos o raio antes de ouvir o trovão.
Os gatos enxergam em total escuridão.|F|Eles precisam de um pouco de luz.
O maior oceano do mundo é o Atlântico.|F|É o Pacífico.
O violão comum tem seis cordas.|V|Existem versões com sete e doze.
Brasília já nasceu como a primeira capital do Brasil.|F|Antes vieram Salvador e Rio de Janeiro.`));
const MAIORIA=_r(`
Melhor viagem|Praia|Montanha|Cidade grande|Fazenda
Melhor pizza|Calabresa|Marguerita|Quatro queijos|Portuguesa
Melhor dia da semana|Sexta|Sábado|Domingo|Quinta
Superpoder|Voar|Ficar invisível|Ler mentes|Viajar no tempo
Animal de estimação|Cachorro|Gato|Papagaio|Peixe
Café da manhã ideal|Pão com manteiga|Tapioca|Bolo|Fruta
Pior tarefa da casa|Lavar louça|Passar roupa|Limpar banheiro|Tirar o lixo
Sorvete preferido|Chocolate|Morango|Creme|Limão
Melhor festa|Natal|Carnaval|Festa junina|Ano-Novo
Como você vai na maior parte das vezes|Adiantado|Na hora|Um pouco atrasado|Muito atrasado
Ilha deserta: leve uma coisa|Faca|Isqueiro|Livro|Violão
Filme de hoje|Comédia|Terror|Romance|Ação
Doce de festa|Brigadeiro|Beijinho|Cajuzinho|Bicho de pé
Salgado de festa|Coxinha|Bolinha de queijo|Quibe|Empada
O que não pode faltar no churrasco|Picanha|Linguiça|Pão de alho|Farofa
Melhor estação do ano|Verão|Outono|Inverno|Primavera
Som para relaxar|Chuva|Mar|Silêncio|Música
Bebida no calor|Água de coco|Suco|Refrigerante|Água
O primeiro gasto com um milhão|Casa|Viagem|Carro|Guardar tudo
Medo maior|Barata|Altura|Escuro|Falar em público
Melhor hora do dia|Manhã cedo|Tarde|Noite|Madrugada
Comida para sempre|Pizza|Arroz e feijão|Hambúrguer|Macarrão
Feijão no prato|Por cima do arroz|Por baixo do arroz|Ao lado|Sem feijão
Jeito de dormir|De lado|De barriga para cima|De bruços|Todo torto
Mensagem ou ligação|Texto|Áudio|Ligação|Só figurinha
Na praia você é quem|Fica no mar|Fica na sombra|Joga bola|Só come
Se fosse um bicho|Leão|Preguiça|Golfinho|Águia
Se chover na festa|Dança na chuva|Corre para dentro|Culpa São Pedro|Vai embora
Época para visitar|Dinossauros|Egito antigo|Anos 1980|Futuro
Fruta preferida|Manga|Morango|Uva|Banana
Desculpa para faltar|Doença|Trânsito|Problema em casa|Fala a verdade
O melhor da padaria|Pão quente|Sonho|Pão de queijo|Café
Quem manda na televisão|O mais velho|O mais novo|Quem chegou primeiro|Ninguém concorda
Esporte para assistir|Futebol|Vôlei|Ginástica|Fórmula 1
Trabalho dos sonhos|Artista|Atleta|Cientista|Viajante
Presente ideal|Dinheiro|Roupa|Experiência|Algo feito à mão
Molho|Ketchup|Maionese|Mostarda|Pimenta
Lugar no cinema|No fundo|No meio|Na frente|No corredor
Uva-passa no arroz|Adoro|Tolero|Tiro uma por uma|Proibido
Biscoito ou bolacha?|Biscoito|Bolacha`);
const DESENHOS=_l(`Casa;Sol;Bicicleta;Elefante;Guarda-chuva;Sorvete;Foguete;Pirata;Castelo;Peixe;Borboleta;Violão;Óculos;Cacto;Coroa;Dinossauro;Avião;Pinguim;Hambúrguer;Balão;Robô;Fantasma;Tartaruga;Árvore de Natal;Caracol;Escada;Chuveiro;Polvo;Trem;Relógio;Girafa;Ilha;Vulcão;Sereia;Abacaxi;Cobra;Aranha;Mala;Tesoura;Palhaço;Farol;Barco;Cachoeira;Boneco de neve;Vampiro;Pizza;Telefone;Lâmpada;Ponte;Arco-íris;Âncora;Caveira;Chave;Coruja;Bolo de aniversário;Morcego;Skate;Submarino;Guitarra;Moinho;Dragão;Extraterrestre;Piscina;Banana;Meia;Escova de dentes;Montanha-russa;Caranguejo;Livro;Nariz;Pipa;Igreja;Unicórnio;Semáforo;Pipoca;Fogueira;Galinha;Mapa do tesouro;Espantalho;Ventilador;Baleia;Lua;Jacaré;Microfone;Coelho;Sapato;Caminhão;Xícara;Múmia;Cadeado`);
const MIMICAS={
acoes:_l(`Escovar os dentes;Dirigir no trânsito;Trocar uma lâmpada;Dar banho no cachorro;Pescar;Fritar um ovo;Passar roupa;Andar de skate;Montar a cavalo;Tocar bateria;Remar;Estender roupa no varal;Tirar selfie;Trocar a fralda de um bebê;Jogar boliche;Matar mosquito;Fazer a barba;Andar na corda bamba;Digitar no computador;Tomar injeção;Descascar cebola;Pular corda;Encher um balão;Colocar lente de contato;Jogar pingue-pongue`),
animais:_l(`Macaco;Pinguim;Elefante;Galinha;Canguru;Cobra;Gato;Sapo;Caranguejo;Girafa;Cavalo;Polvo;Coelho;Leão;Águia;Tartaruga;Jacaré;Abelha;Pavão;Tubarão;Bicho-preguiça;Gorila;Camelo;Pato;Aranha`),
profissoes:_l(`Dentista;Bombeiro;Maestro;Garçom;Astronauta;Pintor;Juiz de futebol;Cabeleireiro;Fotógrafo;Goleiro;Padeiro;Mágico;Pedreiro;Médico;Carteiro;Policial;Costureira;Surfista;Bailarina;Professor;Motorista de ônibus;Lixeiro;Cantor;Boxeador;Jardineiro`),
situacoes:_l(`Pisar em um chiclete;Perder o ônibus;Entrar na água gelada;Comer pimenta;Ver uma barata;Ficar preso no elevador;Achar dinheiro na rua;Topada com o dedinho;Acordar atrasado;Dedo preso na porta;Procurar sinal de celular;Segurar o riso na hora errada;Cachorro roubando comida;Chave que não abre;Andar em chão molhado;Dormir em pé no metrô;Receber um presente ruim;Carregar muitas sacolas;Dançar lambada;Ganhar na loteria;Abrir pote emperrado;Soluço em reunião;Óculos embaçado;Foto de família;Cair da rede`),
filmes:_l(`Titanic;Homem-Aranha;O Rei Leão;Harry Potter;Procurando Nemo;Tubarão;King Kong;Superman;Shrek;Frozen;Star Wars;Pinóquio;Branca de Neve;O Exorcista;Karatê Kid;Crepúsculo;Mary Poppins;Tarzan;Indiana Jones;Piratas do Caribe;Matrix;E.T.;Rocky;Cinderela;Jurassic Park`)};
const ORDENS=_r(`
Do mais perto ao mais longe do Sol|Mercúrio|Vênus|Terra|Marte|Júpiter
Do menor ao maior planeta|Mercúrio|Marte|Terra|Netuno|Júpiter
Da invenção mais antiga à mais nova|Prensa de Gutenberg|Telefone|Televisão|Internet|iPhone
Do fato mais antigo ao mais novo|Chegada de Cabral|Independência do Brasil|Lei Áurea|Proclamação da República|Inauguração de Brasília
Do país menos ao mais populoso|Uruguai|Portugal|Argentina|Brasil|Índia
Do bicho mais leve ao mais pesado|Formiga|Rato|Cachorro|Cavalo|Elefante
Do bicho mais lento ao mais rápido|Lesma|Tartaruga|Galinha|Cavalo|Guepardo
Do mais baixo ao mais alto|Pessoa|Girafa|Cristo Redentor|Torre Eiffel|Monte Everest
De quem tem menos a mais patas|Galinha|Cachorro|Formiga|Aranha|Centopeia
De menos a mais lados|Triângulo|Quadrado|Pentágono|Hexágono|Octógono
Do filme mais antigo ao mais novo|Toy Story|Procurando Nemo|Up: Altas Aventuras|Divertida Mente|Viva: A Vida É uma Festa
Copas que o Brasil venceu, da primeira à última|Suécia|Chile|México|Estados Unidos|Japão e Coreia
Da cidade mais perto à mais longe de São Paulo|Santos|Rio de Janeiro|Brasília|Recife|Lisboa
Do mais frio ao mais quente|Gelo derretendo|Corpo humano|Água fervendo|Forno de pizza a lenha|Superfície do Sol
Do menor ao maior estado|Sergipe|Rio de Janeiro|São Paulo|Minas Gerais|Amazonas
Do norte ao sul do Brasil|Boa Vista|Fortaleza|Salvador|Belo Horizonte|Porto Alegre
Notas do real pelo bicho, da menor à maior|Tartaruga marinha|Garça|Arara|Mico-leão-dourado|Onça-pintada
Presidentes, do mais antigo ao mais novo|Juscelino Kubitschek|José Sarney|Fernando Collor|Fernando Henrique|Dilma Rousseff
Videogames, do mais antigo ao mais novo|Atari 2600|Super Nintendo|PlayStation 1|PlayStation 2|Nintendo Switch
Internet, do mais antigo ao mais novo|E-mail|Google|YouTube|Instagram|TikTok
Do menor ao maior país|Vaticano|Portugal|Alemanha|Argentina|Rússia
Do menor ao maior oceano|Ártico|Antártico|Índico|Atlântico|Pacífico
Livros de Harry Potter, em ordem|Pedra Filosofal|Câmara Secreta|Prisioneiro de Azkaban|Cálice de Fogo|Ordem da Fênix
Artistas, do mais antigo ao mais novo|Mozart|Elvis Presley|Michael Jackson|Beyoncé|Taylor Swift
Construções, da mais antiga à mais nova|Pirâmides de Gizé|Coliseu|Taj Mahal|Torre Eiffel|Cristo Redentor
Novelas, da mais antiga à mais nova|Roque Santeiro|Vale Tudo, de 1988|O Clone|Avenida Brasil|Pantanal, de 2022
Vida da borboleta, em ordem|Ovo|Lagarta|Crisálida|Borboleta
Do menor ao maior tempo|Segundo|Minuto|Hora|Dia|Semana
Passos de um bolo|Misturar a massa|Pôr na forma|Assar|Deixar esfriar|Cobrir com calda
De menos a mais jogadores em um time|Vôlei de praia|Basquete|Vôlei de quadra|Handebol|Futebol`);
// Emojis servem de imagem escondida
const IMAGENS=_r(`
🐘|Elefante
🍕|Pizza
🚲|Bicicleta
🦒|Girafa
🎸|Guitarra
🚀|Foguete
🍍|Abacaxi
🐙|Polvo
⚽|Bola de futebol
🎂|Bolo de aniversário
🦁|Leão
🚁|Helicóptero
🍔|Hambúrguer
🐧|Pinguim
🌵|Cacto
🎈|Balão
👑|Coroa
🐢|Tartaruga
🍉|Melancia
🚒|Caminhão de bombeiro
🦋|Borboleta
☂️|Guarda-chuva
🎩|Cartola
🐊|Jacaré
🍓|Morango
🚂|Trem
🦉|Coruja
⏰|Despertador
🥑|Abacate
🐝|Abelha
🎻|Violino
🌈|Arco-íris
🦀|Caranguejo
🍿|Pipoca
👻|Fantasma
🛹|Skate
🦜|Papagaio
🧀|Queijo
🔑|Chave
🦖|Dinossauro
🍦|Sorvete
⛵|Barco à vela
🐼|Panda
🎯|Alvo
🥥|Coco
🕷️|Aranha
🤖|Robô
🌋|Vulcão
🥕|Cenoura
🐳|Baleia
🔭|Telescópio
🎡|Roda-gigante
🦔|Porco-espinho
🍋|Limão
🎺|Trompete
🐌|Caracol
🏰|Castelo
🧲|Ímã
🍩|Rosquinha
🦩|Flamingo`);
// Melodias: nota + oitava, dois-pontos e duração em tempos. "-" é pausa
const MUSICAS=_r(`
Brilha, Brilha, Estrelinha|Canção de ninar|160|C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2
Parabéns pra Você|Todo ano você ouve|150|G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4:2
Jingle Bells, ou Bate o Sino|Dezembro|200|E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4
Ode à Alegria, de Beethoven|Música clássica|160|E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2
Frère Jacques|Canção infantil da França|170|C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4
Noite Feliz|Dezembro|110|G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3
Für Elise, de Beethoven|Caminhão de gás em muitas cidades|220|E5 D#5 E5 D#5 E5 B4 D5 C5 A4:3 C4 E4 A4 B4:3 E4 G#4 B4 C5:3
Quinta Sinfonia, de Beethoven|Suspense clássico|200|G4 G4 G4 D#4:4 -:1 F4 F4 F4 D4:4
When the Saints Go Marching In|Jazz de Nova Orleans|190|C4 E4 F4 G4:4 -:1 C4 E4 F4 G4:4 -:1 C4 E4 F4 G4:2 E4:2 C4:2 E4:2 D4:4
Marcha Nupcial, de Wagner|A noiva chegou|120|C4 F4:.75 F4:.25 F4:2 C4 G4:.75 E4:.25 F4:2
La Cucaracha|Tradicional do México|220|C4 C4 C4 F4:2 A4:2 C4 C4 C4 F4:2 A4:3 F4:1.5 F4:.5 E4 E4 D4 D4 C4:2
Atirei o Pau no Gato|Cantiga de roda|190|G4 F4 E4 D4 E4 F4 G4 G4 G4:2 A4 G4 F4 F4 F4:2 G4 F4 E4 E4 E4:2
A Dona Aranha|Subiu pela parede|230|G4 C5 C5 C5 D5 E5:2 E5 E5 D5 C5 D5 E5 C5:3
Can-can, de Offenbach|Dança francesa|260|C4:4 D4 F4 E4 D4 G4:2 G4:2 G4 A4 E4 F4 D4:2 D4:2 D4 F4 E4 D4 C4 C5 B4 A4 G4 F4 E4 D4 C4:2
Primavera, de Vivaldi|Uma das Quatro Estações|190|C4 E4 E4 E4 D4:.5 C4:.5 G4:3 G4:.5 F4:.5 E4 E4 E4 D4:.5 C4:.5 G4:3
Abertura de Guilherme Tell|Cavalo galopando|320|G4 G4 G4:2 G4 G4 G4:2 G4 G4 C5:2 D5:2 E5:2
Seu Lobato Tinha um Sítio|Ia, ia, ô|190|C5 C5 C5 G4 A4 A4 G4:2 E5 E5 D5 D5 C5:3
Tocata e Fuga, de Bach|Castelo assombrado|190|A4:.5 G4:.5 A4:4 G4:.5 F4:.5 E4:.5 D4:.5 C#4:2 D4:4
Marcha Fúnebre, de Chopin|Alguém perdeu o jogo|130|C4:2 C4:1.5 C4:.5 C4:2 D#4:1.5 D4:.5 D4:1.5 C4:.5 C4:1.5 B3:.5 C4:2`);
