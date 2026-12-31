const L=t=>t.trim().split(';').map(x=>x.trim()),R=t=>t.trim().split('\n').map(x=>x.split('|'));
const CARTAS={
rapido:L(`marcas de carro;sabores de pizza;coisas que tem na praia;nomes com a letra B;cantores brasileiros;animais que voam;coisas redondas;países da Europa;frutas com casca grossa;coisas que tem no porta-malas;desculpas para chegar atrasado;filmes de animação;times de futebol;coisas que se faz no domingo;sobremesas;coisas que fazem barulho;profissões que usam uniforme;coisas geladas;palavras que rimam com “pão”;objetos do banheiro;capitais do Brasil;vilões de filme ou desenho;coisas que a sua mãe sempre diz;legumes;instrumentos musicais;motivos para parar o carro;coisas que custam menos de 5 reais;raças de cachorro;novelas;partes do corpo com quatro letras ou menos;coisas que as pessoas perdem;apelidos carinhosos;esportes sem bola;coisas verdes;sabores de sorvete;brinquedos antigos;super-heróis;cidades do litoral;coisas que dão medo;comidas de festa junina;palavras em inglês;coisas que se penduram na parede;bebidas quentes;músicas de Carnaval;coisas que cabem no bolso;insetos;motivos para ligar para a avó;coisas que tem na cozinha;personagens da Turma da Mônica;coisas que não se deve dizer em um casamento`),
corrente:L(`Frutas;Animais da fazenda;Marcas de carro;Países;Cidades do Brasil;Nomes de mulher;Nomes de homem;Coisas de cozinha;Cores;Times de futebol;Partes do corpo;Profissões;Coisas de mercado;Filmes;Cantores e bandas;Doces;Animais selvagens;Esportes;Peças de roupa;Bebidas;Coisas de escola;Estados do Brasil;Objetos de casa;Recheios de pastel;Desenhos animados;Coisas de praia;Meios de transporte;Verduras e legumes;Personagens famosos;Coisas de festa de aniversário`),
janela:L(`um caminhão vermelho;um cachorro;uma placa de restaurante;uma moto;um carro amarelo;uma ponte ou viaduto;uma igreja;alguém de boné;um posto de gasolina;uma bandeira;um ônibus;um carro com adesivo no vidro;uma árvore com flores;uma placa com o número 80;um passarinho;uma caixa-d’água;uma antena;uma bicicleta;um carro branco igual a outro ao lado;uma placa com nome de cidade;um muro pintado;uma vaca ou um cavalo;um carro com bagageiro no teto;uma farmácia;uma palmeira ou um coqueiro;um guarda-chuva ou guarda-sol;um caminhão com frase no para-choque;uma placa com a letra Z;alguém correndo ou caminhando;uma nuvem com formato de bicho`),
provavel:L(`dormir antes de chegar;esquecer a mala em casa;pedir para parar no banheiro primeiro;ficar rico e não contar para ninguém;se perder mesmo com GPS;chorar vendo desenho animado;ficar famoso por acaso;comer o lanche dos outros;falar com um desconhecido por uma hora;chegar atrasado no próprio casamento;sobreviver em uma ilha deserta;rir na hora errada;gastar tudo no primeiro dia de viagem;adotar cinco cachorros;cantar no karaokê sem ser chamado;esquecer o aniversário de alguém;ganhar uma discussão sem ter razão;fazer amizade com o garçom;levar roupa demais na mala;mandar mensagem para a pessoa errada;cair em um golpe óbvio;virar político;responder uma mensagem três dias depois;pular de paraquedas;ter medo de filme infantil;contar o final do filme;ligar para a mãe pedindo receita;escolher a música e não deixar ninguém trocar;fazer drama por um resfriado;planejar a viagem inteira em uma planilha`),
mito:R(`
O morcego é cego.|M|Todos os morcegos enxergam, e muitos também usam o som para se orientar.
O polvo tem três corações.|V|Dois bombeiam sangue para as brânquias e um para o resto do corpo.
A Muralha da China é vista a olho nu da Lua.|M|Ela é estreita demais para isso.
A banana é, para a botânica, um tipo de baga.|V|E o morango não é!
Um raio pode cair duas vezes no mesmo lugar.|V|Prédios altos são atingidos várias vezes.
Usamos só 10% do cérebro.|M|Usamos praticamente todo ele.
O avestruz enterra a cabeça na areia quando tem medo.|M|Ele abaixa a cabeça perto do chão, mas não a enterra.
O mel pode durar muitos anos sem estragar.|V|Bem fechado, ele tem pouquíssima água para os micróbios.
Vênus é mais quente que Mercúrio.|V|A atmosfera densa de Vênus prende o calor.
Os camelos guardam água nas corcovas.|M|As corcovas guardam gordura.
O coração do camarão fica na região da cabeça.|V|Fica na parte da frente, onde a cabeça se junta ao tórax.
O Brasil tem mais de um fuso horário.|V|São quatro.
Os touros ficam bravos com a cor vermelha.|M|O que chama a atenção é o movimento do pano.
A Torre Eiffel cresce um pouco no calor.|V|O metal se dilata alguns centímetros.
Estalar os dedos causa artrite.|M|Estudos não encontraram essa ligação.
Existem mais de 50 estados no Brasil.|M|São 26 estados e o Distrito Federal.
As girafas têm o mesmo número de vértebras no pescoço que nós.|V|São sete, só que bem maiores.
O Sol é uma estrela.|V|É a mais próxima da Terra.
Os peixes-dourados têm memória de três segundos.|M|Eles lembram coisas por semanas ou meses.
A água ferve a uma temperatura mais baixa no alto das montanhas.|V|A pressão do ar é menor.
Os pinguins vivem no Polo Norte.|M|Quase todos vivem no hemisfério sul.
O tomate é uma fruta para a botânica.|V|Ele nasce da flor e tem sementes.
Napoleão era muito mais baixo que a média da época.|M|Ele tinha altura comum para o seu tempo.
A baleia-azul é o maior animal que se conhece.|V|É maior até que os dinossauros conhecidos.
Cabelo raspado nasce mais grosso.|M|Só parece, porque a ponta fica reta.
O Vaticano é um país.|V|É o menor do mundo.
A Lua tem luz própria.|M|Ela reflete a luz do Sol.
Um dia em Vênus, girando sobre si mesmo, dura mais que o ano de lá.|V|São cerca de 243 dias terrestres contra 225.
O chocolate branco leva massa de cacau.|M|Leva só a manteiga do cacau.
Os flamingos ficam cor-de-rosa por causa do que comem.|V|A cor vem de pigmentos do alimento.`),
quem:R(`
Gato|Sou um animal|Durmo quase o dia todo|Tenho bigode|Gosto de caixas de papelão|Faço miau
Papai Noel|Trabalho muito em uma noite do ano|Moro longe e no frio|Tenho barba|Uso roupa vermelha|Entrego presentes
Relógio|Estou em muitas casas|Nunca paro de trabalhar|Tenho ponteiros, mas não espeto|Fico na parede ou no pulso|Digo as horas
Pelé|Sou brasileiro|Nasci em Minas Gerais|Fiquei famoso em Santos|Ganhei três Copas do Mundo|Me chamam de Rei do Futebol
Geladeira|Estou na cozinha|Trabalho dia e noite|As pessoas me abrem sem querer nada|Tenho uma luz dentro|Deixo tudo gelado
Cinderela|Sou de uma história antiga|Vivo com uma madrasta|Fui a um baile|Preciso voltar à meia-noite|Perdi um sapatinho
Praia|Sou um lugar|Fico cheia no verão|Tenho vendedores ambulantes|Tenho areia|Fico na beira do mar
Guarda-chuva|Todo mundo já me perdeu|Tenho cabo|Abro e fecho|Dizem que dá azar me abrir em casa|Sou usado na chuva
Girafa|Sou um animal africano|Durmo muito pouco|Tenho manchas|Como folhas do alto|Meu pescoço é enorme
Homem-Aranha|Sou jovem|Escondo minha identidade|Moro em Nova York|Subo pelas paredes|Solto teias
Celular|Vivo na sua mão|Fico sem energia todo dia|Tenho câmera|Toco e vibro|Também faço ligações
Monteiro Lobato|Sou brasileiro|Vivi do século 19 ao 20|Fui escritor|Escrevi para crianças|Criei a Emília e o Visconde
Lua|Muita gente olha para mim|Mudo de aparência|Influencio as marés|Já recebi visitantes|Apareço à noite no céu
Coxinha|Sou brasileira|Estou em festas e padarias|Tenho formato de gota|Sou frita|Tenho recheio de frango
Mosquito|Sou pequeno|Apareço mais no calor|Atrapalho o seu sono|Faço um zumbido|Pico as pessoas
Elevador|Vivo em prédios|Subo e desço o dia todo|Tenho botões|As pessoas ficam em silêncio dentro de mim|Evito a escada
Santos Dumont|Sou brasileiro|Nasci em Minas Gerais|Morei em Paris|Gostava de balões|Voei no 14-Bis
Travesseiro|Sou macio|Vivo no quarto|Tenho fronha|Já fui usado em guerras de brincadeira|Você deita a cabeça em mim
Cristo Redentor|Sou brasileiro|Fico no alto|Sou uma das sete novas maravilhas do mundo|Estou sempre de braços abertos|Moro no Corcovado
Pipoca|Faço barulho quando nasço|Posso ser doce ou salgada|Venho do milho|Sou vendida em sacos|Combino com cinema
Cebolinha|Sou de histórias em quadrinhos|Tenho planos infalíveis|Tenho cinco fios de cabelo|Troco uma letra por outra|Vivo fugindo da Mônica
Vaca|Sou um animal|Vivo no pasto|Tenho quatro patas e um rabo|Sou sagrada na Índia|Dou leite
Dentista|Sou uma profissão|Uso máscara e luvas|Algumas pessoas têm medo de mim|Peço para você abrir a boca|Cuido dos dentes
Semáforo|Fico na rua|Mando em muita gente|Não falo nada|Tenho três cores|Digo quando parar e quando andar
Tartaruga|Posso viver muitos anos|Boto ovos|Não tenho pressa|Já venci uma lebre em uma história|Carrego meu casco`)
};
