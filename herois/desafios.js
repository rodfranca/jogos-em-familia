// Magia: pergunta|certa|erradas
const _q=t=>t.trim().split('\n').map(l=>l.split('|'));
const MAGIA=_q(`
Qual bicho dorme de cabeça para baixo?|Morcego|Coruja|Esquilo|Tatu
Que gás as plantas puxam do ar para fazer a fotossíntese?|Gás carbônico|Hélio|Hidrogênio|Ozônio
Qual é o maior bioma do Brasil?|Amazônia|Cerrado|Pantanal|Caatinga
Em qual estado fica a cidade de Ouro Preto?|Minas Gerais|Bahia|Goiás|Rio de Janeiro
Qual roedor é o maior do mundo?|Capivara|Castor|Paca|Ratazana
Quantas cordas tem um cavaquinho comum?|Quatro|Seis|Cinco|Oito
De qual planta vem a tapioca?|Mandioca|Milho|Batata-doce|Inhame
Qual destes instrumentos é de sopro?|Flauta|Harpa|Pandeiro|Cavaquinho
Em que país fica Machu Picchu?|Peru|Bolívia|México|Chile
Qual animal aparece na nota de 50 reais?|Onça-pintada|Arara|Garça|Lobo-guará
Que nome se dá ao filhote da ovelha?|Cordeiro|Bezerro|Potro|Leitão
Qual personagem folclórico tem uma perna só?|Saci|Curupira|Boitatá|Boto
Qual personagem do folclore tem os pés virados para trás?|Curupira|Saci|Iara|Lobisomem
Quem escreveu “Dom Casmurro”?|Machado de Assis|Jorge Amado|Clarice Lispector|José de Alencar
Quantos jogadores de cada time ficam em quadra no vôlei?|Seis|Cinco|Sete|Onze
Qual é a língua mais falada na Argentina?|Espanhol|Português|Italiano|Inglês
Que parte da planta é a cenoura?|Raiz|Fruto|Folha|Flor
Qual destes é um inseto?|Joaninha|Aranha|Escorpião|Minhoca
O que um paleontólogo estuda?|Fósseis|Estrelas|Vulcões|Moedas
De que é feito o tofu?|Soja|Leite de vaca|Arroz|Trigo
Qual planeta é famoso pelos anéis?|Saturno|Marte|Vênus|Mercúrio
Quantos lados tem um dodecágono?|Doze|Dez|Vinte|Oito
Qual cidade brasileira tem o Elevador Lacerda?|Salvador|Recife|Fortaleza|Belém
Que país tem o formato parecido com uma bota?|Itália|Grécia|Portugal|Noruega
Qual destes animais bota ovo?|Tartaruga|Golfinho|Morcego|Canguru
Qual cor aparece ao misturar tinta azul e amarela?|Verde|Roxo|Laranja|Marrom
Quem pintou “Abaporu”?|Tarsila do Amaral|Anita Malfatti|Candido Portinari|Di Cavalcanti
Qual é o ponto mais alto do Brasil?|Pico da Neblina|Pico da Bandeira|Pão de Açúcar|Dedo de Deus
Que doce leva leite condensado e chocolate enrolado em bolinha?|Brigadeiro|Quindim|Cocada|Bem-casado
Qual destes esportes usa um arco com aro e tabela?|Basquete|Handebol|Tênis|Hóquei
Em que continente fica o Quênia?|África|Ásia|Oceania|Europa
O que a bússola aponta?|O norte|O leste|O mar|O sol
Qual destes é um peixe?|Cavalo-marinho|Baleia|Golfinho|Lula
Quantas pontas tem uma estrela-do-mar comum?|Cinco|Três|Sete|Quatro
Qual é o nome do ritmo de Luiz Gonzaga?|Baião|Frevo|Axé|Samba
Que metal é líquido em temperatura ambiente?|Mercúrio|Chumbo|Estanho|Zinco
Qual frase o gênio da lâmpada costuma cumprir em número?|Três desejos|Dois desejos|Sete desejos|Cinco desejos
Qual destes rios fica no Brasil?|São Francisco|Nilo|Danúbio|Sena
Qual é a capital do Canadá?|Ottawa|Toronto|Vancouver|Montreal
O que mede um termômetro?|Temperatura|Peso|Distância|Velocidade`);
MAGIA[36]=['Quantos desejos o gênio da lâmpada costuma dar?','Três','Dois','Sete','Cinco'];
const CHEFE=_q(`
Qual é o osso mais longo do corpo humano?|Fêmur|Tíbia|Úmero|Rádio
Qual é o país com a maior área do mundo?|Rússia|Canadá|China|Brasil
Que cidade sediou a primeira Olimpíada moderna?|Atenas|Paris|Londres|Roma
Quantos corações tem um polvo?|Três|Um|Dois|Oito
Qual destes países não faz fronteira com o Brasil?|Chile|Bolívia|Peru|Guiana
Em que ano o ser humano pisou na Lua pela primeira vez?|1969|1959|1975|1982
Qual é o elemento químico de símbolo Fe?|Ferro|Flúor|Fósforo|Frâncio
Quem compôs “As Quatro Estações”?|Vivaldi|Mozart|Bach|Chopin
Qual é a menor unidade da vida?|Célula|Átomo|Órgão|Tecido
Qual é a moeda do Japão?|Iene|Yuan|Won|Rupia
Quem foi a primeira mulher a presidir o Brasil?|Dilma Rousseff|Marina Silva|Princesa Isabel|Rachel de Queiroz
Qual é o maior órgão do corpo humano?|Pele|Fígado|Pulmão|Intestino
Quantos minutos tem um dia?|1.440|1.240|1.640|2.400
Que mar separa a Europa da África?|Mediterrâneo|Vermelho|Negro|Báltico
Quem escreveu “Romeu e Julieta”?|Shakespeare|Cervantes|Camões|Dante
Qual destes números é primo?|29|27|21|33
Em que cidade fica o Museu do Louvre?|Paris|Madri|Viena|Bruxelas
Que planeta é conhecido como planeta vermelho?|Marte|Júpiter|Vênus|Netuno`);
const _t=t=>t.trim().split('\n').map(l=>l.trim());
// Coração: completa "Quem daqui..."
const CORACAO=_t(`
cuidaria melhor de um dragão bebê
abriria uma porta com a placa “não abra”
faria amizade com o monstro
esqueceria a espada em casa
dormiria durante a batalha
comeria a poção achando que era suco
se perderia com o mapa na mão
negociaria com o vilão e sairia lucrando
levaria comida para a viagem inteira
gritaria com um rato antes de enfrentar o dragão
seria escolhido rei ou rainha do vilarejo
inventaria uma história para escapar da masmorra
daria a própria capa a quem estivesse com frio
gastaria todo o ouro no primeiro mercado
faria a turma rir no pior momento
tropeçaria no próprio escudo
lideraria a missão sem ninguém pedir
reclamaria do caminho do começo ao fim
adotaria todos os bichos da floresta
descobriria a passagem secreta
cantaria na fogueira até amanhecer
desafiaria um gigante para uma queda de braço
transformaria alguém em sapo sem querer
voltaria para buscar um amigo
guardaria o melhor tesouro sem contar a ninguém
faria o melhor banquete da taverna
conversaria com uma árvore por uma hora
seria reconhecido em todos os reinos
trocaria o cavalo por um lanche
leria o manual antes de usar a varinha
contaria o plano secreto para o inimigo
acordaria todo mundo antes do sol
usaria magia para arrumar o quarto
pediria autógrafo ao vilão
sobreviveria um mês sozinho na floresta
choraria na despedida
faria trapaça no jogo da taverna
enfrentaria o chefão sem pensar duas vezes
perguntaria “já chegamos?” a cada cinco minutos
viraria lenda`);
// Força: todos ao mesmo tempo. segundos|desafio
const FORCA=_q(`
20|Fiquem em um pé só, de braços abertos. Quem não encostar o outro pé no chão vence.
20|Encarem a pessoa ao lado sem piscar nem rir.
15|Equilibrem um objeto leve na cabeça sem usar as mãos.
20|Fiquem imóveis como estátuas. Quem se mexer perde.
20|Sentem e levantem da cadeira 5 vezes sem usar as mãos.
15|Segurem os braços esticados para a frente, com as palmas para cima.
20|Mantenham um sorriso enorme sem fazer nenhum som.
15|Toquem a ponta do nariz com o dedo, de olhos fechados, 5 vezes sem errar.
20|Bata na cabeça com uma mão e faça círculos na barriga com a outra, sem parar.
15|Falem “três pratos de trigo para três tigres tristes” 3 vezes sem errar.
20|Fiquem na ponta dos pés sem encostar o calcanhar.
20|Façam a melhor pose de herói. A turma escolhe quem vence.
15|Imitem o rugido do monstro mais assustador. A turma escolhe quem vence.
20|Girem uma mão para a frente e a outra para trás sem parar.
15|Digam o alfabeto pulando uma letra: A, C, E... Quem chegar ao M vence.
20|Fiquem sérios enquanto uma pessoa tenta fazer rir. Quem não rir vence.
15|Levantem uma sobrancelha só. A turma julga.
20|Façam uma careta e segurem até o fim, sem rir.`);
MAGIA.forEach(x=>Object.freeze(x));
FORCA[8][1]='Batam na cabeça com uma mão e façam círculos na barriga com a outra, sem parar.';
// Velocidade: quem terminar primeiro vence
const VELOCIDADE=_t(`
Mostre algo vermelho
Encoste em algo de madeira
Diga 5 frutas
Diga 4 animais com a letra C
Conte de 20 até 0 sem errar
Diga 5 países
Mostre algo redondo
Fale o nome de 3 pessoas da mesa de trás para frente
Diga 4 times de futebol
Diga os dias da semana de trás para frente
Encoste no chão com as duas mãos e volte
Diga 5 palavras que rimam com “dragão”
Encontre algo com um número escrito
Diga 4 coisas que se leva para acampar
Bata 10 palmas e diga o seu nome de herói
Diga 5 coisas que cabem no bolso
Diga 4 comidas que começam com P
Diga 3 filmes com magia
Mostre algo mais velho que você
Diga 5 objetos da cozinha
Diga 4 cidades do Brasil com a letra S
Mostre algo que brilha
Diga 5 partes do corpo com a letra C
Diga 4 coisas azuis`);
VELOCIDADE[22]='Diga 5 partes do corpo que vêm em par';
