/* Diálogos interativos do Hablemos
   Seis conversas em situações reais, cada uma com 7 trocas.
   Campos:
   pais: id do país no paises.js (para a voz e a ilustração)
   cena: descrição da ilustração do cenário
   personagem: nome e papel de quem fala com você
   intro: [es, pt] contexto mostrado antes de começar
   passos: cada passo tem a fala do personagem ([es, pt]) e 3 opções de resposta.
     Em cada passo, a ORDEM no arquivo é: natural, estranha, errada (embaralhe na tela).
     natural  = o que um nativo diria (3 pontos)
     estranha = gramaticalmente certa, mas formal demais ou com cara de tradução (1 ponto)
     errada   = erro típico de quem fala português, o portunhol (0 ponto)
     porque: explicação curta em português
     reacao (opcional): reação especial do personagem a essa opção
   reacoes: reação padrão do personagem a uma resposta estranha ou errada,
     quando a opção não tem reação própria. Depois da reação, a conversa continua.
   fim: [es, pt] fecho da conversa
   vocab: palavras para revisar no fim [es, pt]
   Resultado: até 21 pontos. 18+ = 3 estrelas, 12+ = 2 estrelas, menos = 1 estrela. */
const DIALOGOS=[
{id:"lima-restaurante",titulo:"En una cevichería de Lima",tituloPt:"Numa cevicheria em Lima",pais:"peru",nivel:"A2",
cena:"cevicheria colorida com mesas na calçada e o mar ao fundo",
personagem:{nome:"Jorge",papel:"garçom"},
intro:["Llegas con tu hermana a una cevichería en Miraflores, a la hora del almuerzo.","Você chega com sua irmã a uma cevicheria em Miraflores, na hora do almoço."],
reacoes:{estranha:["Ah… ¡claro, claro!","Ah… claro, claro!"],errada:["¿Perdón? Ah, ya entendí.","Perdão? Ah, entendi."]},
passos:[
{fala:["¡Buenas tardes! ¿Mesa para cuántas personas?","Boa tarde! Mesa para quantas pessoas?"],ops:[
{es:"Para dos, por favor.",pt:"Para duas, por favor.",tipo:"natural",porque:"Curto e educado, do jeito que um nativo diria."},
{es:"Nosotras somos dos personas que queremos comer.",pt:"Nós somos duas pessoas que queremos comer.",tipo:"estranha",porque:"Está correto, mas ninguém fala assim: é tradução palavra por palavra."},
{es:"Para dois, por favor.",pt:"Para duas, por favor.",tipo:"errada",porque:"Dois é português. Em espanhol é dos."}]},
{fala:["Aquí tienen la carta. ¿Qué les provoca tomar?","Aqui está o cardápio. O que vocês querem beber?"],ops:[
{es:"Una chicha morada, por favor.",pt:"Uma chicha morada, por favor.",tipo:"natural",porque:"Chicha morada é um refresco de milho roxo, típico do Peru. E no Peru, ¿qué le provoca? quer dizer o que você tem vontade.",reacao:["¡Buena elección! Es la más pedida.","Boa escolha! É a mais pedida."]},
{es:"Yo quisiera beber una bebida.",pt:"Eu gostaria de beber uma bebida.",tipo:"estranha",porque:"Correto, mas vago e repetitivo. Diga qual bebida.",reacao:["Claro… ¿pero cuál? Tenemos chicha morada, limonada e Inca Kola.","Claro… mas qual? Temos chicha morada, limonada e Inca Kola."]},
{es:"Un vaso de água, por favor.",pt:"Um copo de água, por favor.",tipo:"errada",porque:"Água é português. Em espanhol é agua, sem acento: un agua, por favor."}]},
{fala:["¿Ya saben qué van a pedir?","Já sabem o que vão pedir?"],ops:[
{es:"Sí, queremos un ceviche para compartir.",pt:"Sim, queremos um ceviche para dividir.",tipo:"natural",porque:"Compartir é o verbo para dividir comida."},
{es:"Sí, deseamos ordenar un ceviche en este momento.",pt:"Sim, desejamos pedir um ceviche neste momento.",tipo:"estranha",porque:"Formal demais. Queremos ou vamos a pedir soa muito mais natural."},
{es:"Sí, queremos un ceviche para partilhar.",pt:"Sim, queremos um ceviche para compartilhar.",tipo:"errada",porque:"Partilhar é português. Em espanhol: compartir."}]},
{fala:["¿Lo quieren picante?","Vocês querem apimentado?"],ops:[
{es:"Poquito, por favor. No estamos acostumbradas.",pt:"Um pouquinho, por favor. Não estamos acostumadas.",tipo:"natural",porque:"Poquito, no diminutivo, é bem natural na América Latina."},
{es:"Queremos una cantidad moderada de picante.",pt:"Queremos uma quantidade moderada de pimenta.",tipo:"estranha",porque:"Correto, mas parece um manual técnico."},
{es:"Sí, pero no muy apimentado.",pt:"Sim, mas não muito apimentado.",tipo:"errada",porque:"Apimentado é português. Em espanhol: picante."}]},
{fala:["¿Qué tal todo? ¿Les gustó?","Tudo bem? Gostaram?"],ops:[
{es:"¡Buenísimo! Estaba muy rico.",pt:"Ótimo! Estava muito gostoso.",tipo:"natural",porque:"Rico, para comida, é gostoso. Elogio perfeito."},
{es:"Sí, la comida tuvo un buen sabor.",pt:"Sim, a comida teve um bom sabor.",tipo:"estranha",porque:"Correto, mas frio demais para um elogio."},
{es:"¡Sí! Me gustó mucho el polvo.",pt:"Sim! Gostei muito do polvo.",tipo:"errada",porque:"Cuidado: polvo em espanhol é poeira! O animal é pulpo.",reacao:["¿El polvo? ¡Ja, ja! Supongo que el pulpo. ¡Gracias!","O pó? Ha, ha! Acho que você quis dizer o polvo. Obrigado!"]}]},
{fala:["¿Algo más? ¿Un postre?","Mais alguma coisa? Uma sobremesa?"],ops:[
{es:"No, gracias. ¿Nos trae la cuenta, por favor?",pt:"Não, obrigada. Pode trazer a conta, por favor?",tipo:"natural",porque:"Jeito educado e comum de pedir a conta."},
{es:"No. Ahora deseo pagar el dinero.",pt:"Não. Agora desejo pagar o dinheiro.",tipo:"estranha",porque:"Pagar o dinheiro soa estranho. O normal é pedir la cuenta."},
{es:"No, gracias. ¿Nos trae la conta?",pt:"Não, obrigada. Pode trazer a conta?",tipo:"errada",porque:"Conta é português. Em espanhol: la cuenta."}]},
{fala:["Aquí tiene. ¿Va a pagar con tarjeta o en efectivo?","Aqui está. Vai pagar com cartão ou em dinheiro?"],ops:[
{es:"Con tarjeta, por favor. ¿La propina está incluida?",pt:"Com cartão, por favor. A gorjeta está incluída?",tipo:"natural",porque:"Propina é gorjeta. Perguntar se está incluída é bem comum."},
{es:"Con una tarjeta de plástico.",pt:"Com um cartão de plástico.",tipo:"estranha",porque:"Correto, mas ninguém precisa dizer de plástico."},
{es:"Con cartón, por favor.",pt:"Com cartão, por favor.",tipo:"errada",porque:"Cartón é papelão! Cartão é tarjeta.",reacao:["¿Cartón? Ah, ¿con tarjeta? ¡Claro!","Papelão? Ah, com cartão? Claro!"]}]}],
fim:["¡Gracias por venir! ¡Vuelvan pronto!","Obrigado pela visita! Voltem logo!"],
vocab:[["la carta","o cardápio"],["¿qué le provoca?","o que você tem vontade? (Peru)"],["compartir","dividir"],["picante","apimentado"],["rico","gostoso"],["la cuenta","a conta"],["la tarjeta","o cartão"],["en efectivo","em dinheiro"],["la propina","a gorjeta"]]},

{id:"bogota-direcciones",titulo:"Perdida en Bogotá",tituloPt:"Perdida em Bogotá",pais:"colombia",nivel:"A2",
cena:"rua de casas coloniais coloridas em La Candelaria, com montanhas verdes ao fundo",
personagem:{nome:"Doña Marta",papel:"senhora que mora no bairro"},
intro:["Estás en La Candelaria y quieres ir al Museo del Oro. Una señora te ve con el mapa.","Você está em La Candelaria e quer ir ao Museu do Ouro. Uma senhora vê você com o mapa."],
reacoes:{estranha:["Ay, ¡qué formal, mi reina!","Ai, que formal, querida!"],errada:["¿Cómo así? Ah, ya le entendí.","Como assim? Ah, entendi."]},
passos:[
{fala:["Buenas, ¿le colaboro en algo?","Oi, posso ajudar em algo?"],ops:[
{es:"Sí, señora, muy amable. ¿Cómo llego al Museo del Oro?",pt:"Sim, senhora, muito gentil. Como chego ao Museu do Ouro?",tipo:"natural",porque:"Educado e direto. E repare: na Colômbia, colaborar é muito usado para ajudar."},
{es:"Sí. Necesito información sobre la ubicación de un museo.",pt:"Sim. Preciso de informação sobre a localização de um museu.",tipo:"estranha",porque:"Correto, mas parece um robô falando."},
{es:"Sí, estoy perdida. ¿Onde queda el Museo del Oro?",pt:"Sim, estou perdida. Onde fica o Museu do Ouro?",tipo:"errada",porque:"Onde é português. Em espanhol: dónde."}]},
{fala:["Ah, sumercé está cerquita. Siga derecho tres cuadras por la Séptima.","Ah, você está pertinho. Siga reto três quarteirões pela Sétima."],ops:[
{es:"¿Tres cuadras derecho? ¿Y después?",pt:"Três quarteirões reto? E depois?",tipo:"natural",porque:"Repetir para confirmar é muito natural. E sumercé é um jeito carinhoso de dizer você em Bogotá."},
{es:"Comprendo perfectamente sus indicaciones.",pt:"Compreendo perfeitamente suas indicações.",tipo:"estranha",porque:"Correto, mas formal demais, e ela ainda nem terminou de explicar."},
{es:"¿Tres quarteirões? ¿Y después?",pt:"Três quarteirões? E depois?",tipo:"errada",porque:"Quarteirão em espanhol é cuadra."}]},
{fala:["Después voltea a la derecha en el parque Santander, y ahí lo ve.","Depois vire à direita no parque Santander, e lá você vê."],ops:[
{es:"Listo, a la derecha en el parque. ¿Está lejos caminando?",pt:"Beleza, à direita no parque. É longe a pé?",tipo:"natural",porque:"Listo é o ok dos colombianos. Voltear é virar."},
{es:"Entiendo. Doblaré a la derecha en la esquina.",pt:"Entendo. Dobrarei à direita na esquina.",tipo:"estranha",porque:"O futuro doblaré soa formal demais numa conversa rápida."},
{es:"Vale, a la direita en el parque.",pt:"Ok, à direita no parque.",tipo:"errada",porque:"Direita é português. Em espanhol: derecha."}]},
{fala:["No, son como diez minutos. ¿Es la primera vez que viene a Bogotá?","Não, são uns dez minutos. É a primeira vez que vem a Bogotá?"],ops:[
{es:"Sí, llegué ayer. ¡Me encanta la ciudad!",pt:"Sim, cheguei ontem. Estou adorando a cidade!",tipo:"natural",porque:"Natural e simpático."},
{es:"Afirmativo, esta es mi primera visita.",pt:"Afirmativo, esta é minha primeira visita.",tipo:"estranha",porque:"Afirmativo parece fala de rádio da polícia!"},
{es:"Sí, cheguei ayer.",pt:"Sim, cheguei ontem.",tipo:"errada",porque:"Cheguei é português. Em espanhol: llegué."}]},
{fala:["¡Qué chévere! Tómese un tinto por ahí, que está haciendo frío.","Que legal! Tome um cafezinho por aí, que está fazendo frio."],ops:[
{es:"¡Sí, qué frío! ¿Dónde me recomienda tomar un tinto?",pt:"Sim, que frio! Onde a senhora recomenda tomar um café?",tipo:"natural",porque:"Na Colômbia, tinto é café preto, não vinho."},
{es:"Prefiero no beber vino a esta hora.",pt:"Prefiro não beber vinho a esta hora.",tipo:"estranha",porque:"A frase está certa, mas é um mal-entendido: ela falou de café!",reacao:["¡Ja, ja! No, mi reina, tinto acá es café.","Ha, ha! Não, querida, tinto aqui é café."]},
{es:"Sí, estoy con mucho frío.",pt:"Sim, estou com muito frio.",tipo:"errada",porque:"Em espanhol se diz tengo frío, não estoy con frío."}]},
{fala:["En la esquina hay una panadería muy buena. Pida un tinto con almojábana.","Na esquina tem uma padaria muito boa. Peça um café com almojábana."],ops:[
{es:"¡Gracias, lo voy a probar! Muy amable, señora.",pt:"Obrigada, vou experimentar! Muito gentil, senhora.",tipo:"natural",porque:"Almojábana é um pãozinho de queijo colombiano. Agradecer assim é perfeito."},
{es:"Gracias por la recomendación gastronómica.",pt:"Obrigada pela recomendação gastronômica.",tipo:"estranha",porque:"Correto, mas soa como um crítico de restaurante."},
{es:"¡Obrigada, señora!",pt:"Obrigada, senhora!",tipo:"errada",porque:"Obrigada é português. Em espanhol: gracias."}]},
{fala:["Con mucho gusto, mi reina. ¡Que le vaya bien!","De nada, querida. Boa sorte!"],ops:[
{es:"¡Igualmente! Que tenga un buen día.",pt:"Igualmente! Tenha um bom dia.",tipo:"natural",porque:"Resposta educada. Mi reina é um jeito carinhoso de tratar as pessoas na Colômbia."},
{es:"Adiós. Terminamos la conversación.",pt:"Tchau. Terminamos a conversa.",tipo:"estranha",porque:"Gramaticalmente certo, mas seco demais."},
{es:"¡Tchau, até logo!",pt:"Tchau, até logo!",tipo:"errada",porque:"Até logo é português. Em espanhol: ¡Chao, hasta luego!"}]}],
fim:["Sigues las indicaciones y en diez minutos llegas al Museo del Oro.","Você segue as indicações e em dez minutos chega ao Museu do Ouro."],
vocab:[["colaborar","ajudar (Colômbia)"],["sumercé","você, carinhoso (Bogotá)"],["la cuadra","o quarteirão"],["voltear","virar"],["listo","ok, beleza"],["el tinto","o café preto (Colômbia)"],["tengo frío","estou com frio"],["la almojábana","pãozinho de queijo colombiano"]]},

{id:"buenosaires-hotel",titulo:"Check-in en Buenos Aires",tituloPt:"Check-in em Buenos Aires",pais:"argentina",nivel:"A2",
cena:"recepção de hotel antigo com lustre e um recepcionista sorridente",
personagem:{nome:"Martín",papel:"recepcionista do hotel"},
intro:["Llegas al hotel con tu hermana después de un largo viaje. Son las diez de la noche.","Você chega ao hotel com sua irmã depois de uma longa viagem. São dez da noite."],
reacoes:{estranha:["Je, je, ¡qué formalidad!","Ha, ha, quanta formalidade!"],errada:["¿Cómo? Ah, sí, sí, entiendo.","Como? Ah, sim, sim, entendo."]},
passos:[
{fala:["¡Buenas noches! Bienvenidas. ¿Tienen reserva?","Boa noite! Bem-vindas. Vocês têm reserva?"],ops:[
{es:"Sí, tenemos una reserva a nombre de Lucía Souza.",pt:"Sim, temos uma reserva no nome de Lucía Souza.",tipo:"natural",porque:"Claro e completo."},
{es:"Sí, poseemos una reservación.",pt:"Sim, possuímos uma reserva.",tipo:"estranha",porque:"Poseer é formal demais. E na Argentina se diz reserva, não reservación."},
{es:"Sí, temos una reserva.",pt:"Sim, temos uma reserva.",tipo:"errada",porque:"Temos é português. Em espanhol: tenemos."}]},
{fala:["Perfecto, acá está. Son tres noches, ¿no? ¿Me prestás tu pasaporte?","Perfeito, aqui está. São três noites, né? Me empresta seu passaporte?"],ops:[
{es:"Sí, tres noches. Acá tenés.",pt:"Sim, três noites. Aqui está.",tipo:"natural",porque:"Acá tenés é o jeito argentino de entregar algo, usando vos."},
{es:"Sí. Le hago entrega de mi documento de identidad.",pt:"Sim. Faço a entrega do meu documento de identidade.",tipo:"estranha",porque:"Correto, mas parece um cartório."},
{es:"Sí, três noches. Aquí está.",pt:"Sim, três noites. Aqui está.",tipo:"errada",porque:"Três é português. Em espanhol: tres, sem acento."}]},
{fala:["Genial. El desayuno es de siete a diez, en el primer piso.","Ótimo. O café da manhã é das sete às dez, no primeiro andar."],ops:[
{es:"¡Bárbaro! ¿Y el wifi tiene contraseña?",pt:"Ótimo! E o wi-fi tem senha?",tipo:"natural",porque:"Bárbaro é ótimo na Argentina. Contraseña é senha."},
{es:"Comprendo el horario del desayuno.",pt:"Compreendo o horário do café da manhã.",tipo:"estranha",porque:"Certo, mas soa como quem está assinando um contrato."},
{es:"¿Y el wifi tiene senha?",pt:"E o wi-fi tem senha?",tipo:"errada",porque:"Senha em espanhol é contraseña."}]},
{fala:["Sí, está en la tarjetita de la llave. Su habitación es la 305.","Sim, está no cartãozinho da chave. O quarto de vocês é o 305."],ops:[
{es:"Gracias. ¿El ascensor está por allá?",pt:"Obrigada. O elevador fica por ali?",tipo:"natural",porque:"Ascensor é o elevador."},
{es:"Gracias. ¿Dónde se halla el elevador?",pt:"Obrigada. Onde se encontra o elevador?",tipo:"estranha",porque:"Se halla é muito formal. E o mais comum é ascensor."},
{es:"Gracias. ¿Dónde fica el ascensor?",pt:"Obrigada. Onde fica o elevador?",tipo:"errada",porque:"Fica é português. Em espanhol: dónde está o dónde queda."}]},
{fala:["A la derecha. Si necesitan algo, me avisan. ¿Ya conocen Buenos Aires?","À direita. Se precisarem de algo, me avisem. Já conhecem Buenos Aires?"],ops:[
{es:"No, es la primera vez. ¿Qué nos recomendás?",pt:"Não, é a primeira vez. O que você recomenda?",tipo:"natural",porque:"Recomendás é a forma do vos. Os argentinos vão adorar."},
{es:"No. Solicito una recomendación turística.",pt:"Não. Solicito uma recomendação turística.",tipo:"estranha",porque:"Parece um formulário."},
{es:"No, es la primeira vez.",pt:"Não, é a primeira vez.",tipo:"errada",porque:"Primeira é português. Em espanhol: primera."}]},
{fala:["Tienen que ir a la feria de San Telmo el domingo. Y comer un buen asado.","Vocês precisam ir à feira de San Telmo no domingo. E comer um bom churrasco."],ops:[
{es:"¡Dale, anotado! ¿Y dónde podemos ver tango?",pt:"Beleza, anotado! E onde podemos ver tango?",tipo:"natural",porque:"Dale é o ok dos argentinos."},
{es:"Tomaré nota de su sugerencia culinaria.",pt:"Tomarei nota da sua sugestão culinária.",tipo:"estranha",porque:"Formal demais para uma conversa simpática."},
{es:"¡Legal! ¿Y onde podemos ver tango?",pt:"Legal! E onde podemos ver tango?",tipo:"errada",porque:"Legal e onde são português. Diga ¡Genial! e dónde."}]},
{fala:["En San Telmo y en La Boca hay milongas. Bueno, ¡que disfruten!","Em San Telmo e em La Boca tem milongas. Bom, aproveitem!"],ops:[
{es:"¡Muchas gracias, Martín! Buenas noches.",pt:"Muito obrigada, Martín! Boa noite.",tipo:"natural",porque:"Usar o nome da pessoa deixa o agradecimento mais caloroso."},
{es:"Disfrutaremos nuestra estadía según lo previsto.",pt:"Desfrutaremos nossa estadia conforme o previsto.",tipo:"estranha",porque:"Parece o folheto do hotel."},
{es:"¡Muito obrigada! ¡Boa noite!",pt:"Muito obrigada! Boa noite!",tipo:"errada",porque:"Tudo em português! Em espanhol: ¡Muchas gracias! ¡Buenas noches!"}]}],
fim:["Suben a la habitación 305. ¡Buenos Aires las espera!","Vocês sobem para o quarto 305. Buenos Aires espera por vocês!"],
vocab:[["acá","aqui (Argentina)"],["prestás, recomendás","formas do vos"],["bárbaro","ótimo (Argentina)"],["la contraseña","a senha"],["el ascensor","o elevador"],["el piso","o andar"],["dale","beleza, ok"],["la milonga","salão para dançar tango"]]},

{id:"mexico-ropa",titulo:"De compras en la Ciudad de México",tituloPt:"Compras na Cidade do México",pais:"mexico",nivel:"A2",
cena:"loja de roupas colorida com papel picado pendurado no teto",
personagem:{nome:"Lupita",papel:"vendedora"},
intro:["Entras en una tienda de ropa en Coyoacán. Una vendedora se acerca.","Você entra numa loja de roupas em Coyoacán. Uma vendedora se aproxima."],
reacoes:{estranha:["Ay, ¡qué propia!","Ai, que formal!"],errada:["¿Mande? Ah, ya, ya le entendí.","Como? Ah, tá, entendi."]},
passos:[
{fala:["¡Buenas tardes! ¿Le ayudo en algo o nomás está viendo?","Boa tarde! Posso ajudar ou só está olhando?"],ops:[
{es:"Nomás estoy viendo, gracias.",pt:"Só estou olhando, obrigada.",tipo:"natural",porque:"Nomás quer dizer só, bem mexicano."},
{es:"No requiero asistencia en este momento.",pt:"Não necessito de assistência neste momento.",tipo:"estranha",porque:"Correto, mas soa frio, como uma mensagem automática."},
{es:"Só estoy mirando, gracias.",pt:"Só estou olhando, obrigada.",tipo:"errada",porque:"Só é português. Em espanhol: solo ou nomás."}]},
{fala:["Esa blusa está muy bonita, ¿verdad? Es nueva.","Essa blusa é muito bonita, né? É nova."],ops:[
{es:"Sí, está padrísima. ¿La tiene en talla mediana?",pt:"Sim, é lindíssima. Tem no tamanho médio?",tipo:"natural",porque:"Padrísimo é muito legal no México. E para roupa, tamanho é talla."},
{es:"Sí, es una prenda de vestir atractiva.",pt:"Sim, é uma peça de vestuário atraente.",tipo:"estranha",porque:"Prenda de vestir parece texto de catálogo."},
{es:"Sí. ¿La tiene en tamaño médio?",pt:"Sim. Tem no tamanho médio?",tipo:"errada",porque:"Para roupa se diz talla, e médio é mediana."}]},
{fala:["¿Mediana? Sí, ahorita se la traigo.","Média? Sim, já já eu trago."],ops:[
{es:"Gracias. ¿Me la puedo probar?",pt:"Obrigada. Posso experimentar?",tipo:"natural",porque:"Para roupa, experimentar é probarse."},
{es:"Gracias. Deseo colocar la prenda sobre mi cuerpo.",pt:"Obrigada. Desejo colocar a peça sobre meu corpo.",tipo:"estranha",porque:"Gramaticalmente certo, mas engraçado!"},
{es:"Gracias. ¿Puedo experimentarla?",pt:"Obrigada. Posso experimentá-la?",tipo:"errada",porque:"Experimentar não se usa para roupa em espanhol. O certo é probarse."}]},
{fala:["Claro, los probadores están al fondo. … ¿Cómo le quedó?","Claro, os provadores ficam no fundo. … Como ficou?"],ops:[
{es:"Me queda un poco grande. ¿Tiene una más chica?",pt:"Ficou um pouco grande. Tem uma menor?",tipo:"natural",porque:"Com roupa se usa quedar. E no México, chica é pequena."},
{es:"Su dimensión excede la de mi cuerpo.",pt:"A dimensão dela excede a do meu corpo.",tipo:"estranha",porque:"Parece um relatório de engenharia!"},
{es:"Me fica un poco grande.",pt:"Fica um pouco grande em mim.",tipo:"errada",porque:"Fica é português. Com roupa se usa quedar: me queda."}]},
{fala:["Aquí está la chica. ¡Le queda perfecta!","Aqui está a menor. Ficou perfeita!"],ops:[
{es:"¡Me encanta! ¿Cuánto cuesta?",pt:"Adorei! Quanto custa?",tipo:"natural",porque:"Me encanta é o adorei do espanhol."},
{es:"Me agrada. Infórmeme el valor monetario.",pt:"Me agrada. Informe-me o valor monetário.",tipo:"estranha",porque:"Valor monetário soa como um banco."},
{es:"¡Adoré! ¿Quanto custa?",pt:"Adorei! Quanto custa?",tipo:"errada",porque:"Adoré e quanto custa são português: ¡Me encanta! ¿Cuánto cuesta?"}]},
{fala:["Cuesta 450 pesos, pero hoy tiene diez por ciento de descuento.","Custa 450 pesos, mas hoje tem dez por cento de desconto."],ops:[
{es:"¡Qué buena onda! Me la llevo.",pt:"Que legal! Vou levar.",tipo:"natural",porque:"Qué buena onda é que legal. Me la llevo é vou levar."},
{es:"Acepto la oferta comercial.",pt:"Aceito a oferta comercial.",tipo:"estranha",porque:"Parece que você está fechando um contrato."},
{es:"¡Que legal! La voy a levar.",pt:"Que legal! Vou levar.",tipo:"errada",porque:"Legal e levar são português. Em espanhol: ¡Qué padre! Me la llevo."}]},
{fala:["Perfecto. ¿Le doy una bolsa?","Perfeito. Quer uma sacola?"],ops:[
{es:"No, gracias, traigo la mía.",pt:"Não, obrigada, trouxe a minha.",tipo:"natural",porque:"Bolsa é sacola, e traigo la mía é estou com a minha."},
{es:"Negativo. Poseo mi propia bolsa.",pt:"Negativo. Possuo minha própria sacola.",tipo:"estranha",porque:"Negativo e poseo deixam a frase dura."},
{es:"No, gracias, tengo mi sacola.",pt:"Não, obrigada, tenho minha sacola.",tipo:"errada",porque:"Sacola em espanhol é bolsa."}]}],
fim:["¡Gracias por su compra! Que le vaya bonito.","Obrigada pela compra! Tudo de bom."],
vocab:[["nomás","só (México)"],["padrísimo","lindíssimo, muito legal (México)"],["la talla","o tamanho de roupa"],["ahorita","já já (México)"],["probarse","experimentar roupa"],["me queda grande","fica grande em mim"],["chico, chica","pequeno, pequena"],["buena onda","legal"],["la bolsa","a sacola"]]},

{id:"santiago-medico",titulo:"En el médico en Santiago",tituloPt:"No médico em Santiago",pais:"chile",nivel:"B1",
cena:"consultório claro com uma médica de jaleco e janela com vista para os Andes",
personagem:{nome:"Dra. Fernández",papel:"médica"},
intro:["Te despertaste con dolor de garganta y fuiste a un centro médico en Santiago.","Você acordou com dor de garganta e foi a um centro médico em Santiago."],
reacoes:{estranha:["Ya… entiendo.","Tá… entendo."],errada:["¿Perdón? Ah, ya, ya.","Perdão? Ah, tá, tá."]},
passos:[
{fala:["Buenos días, adelante. Cuénteme, ¿qué le pasa?","Bom dia, pode entrar. Me conta, o que você tem?"],ops:[
{es:"Buenos días, doctora. Me duele mucho la garganta desde ayer.",pt:"Bom dia, doutora. Minha garganta dói muito desde ontem.",tipo:"natural",porque:"Me duele + parte do corpo é o jeito certo de dizer que algo dói."},
{es:"Buenos días. Mi garganta experimenta dolor.",pt:"Bom dia. Minha garganta experimenta dor.",tipo:"estranha",porque:"Correto, mas parece um livro de medicina."},
{es:"Buenos días. Estoy con dolor de garganta.",pt:"Bom dia. Estou com dor de garganta.",tipo:"errada",porque:"Em espanhol não se diz estoy con dolor. Diga me duele la garganta ou tengo dolor de garganta."}]},
{fala:["Ya. ¿Ha tenido fiebre?","Certo. Teve febre?"],ops:[
{es:"Sí, anoche tuve un poco de fiebre.",pt:"Sim, ontem à noite tive um pouco de febre.",tipo:"natural",porque:"Anoche é ontem à noite. Tuve é o passado de tener."},
{es:"Sí, mi temperatura corporal estuvo elevada.",pt:"Sim, minha temperatura corporal esteve elevada.",tipo:"estranha",porque:"Correto, mas técnico demais."},
{es:"Sí, anoche tive febre.",pt:"Sim, ontem à noite tive febre.",tipo:"errada",porque:"Tive e febre são português. Em espanhol: tuve fiebre."}]},
{fala:["¿Es alérgica a algún medicamento?","Você é alérgica a algum remédio?"],ops:[
{es:"No, que yo sepa no.",pt:"Não, que eu saiba não.",tipo:"natural",porque:"Que yo sepa é que eu saiba, com subjuntivo. Muito natural."},
{es:"No poseo alergias conocidas a fármacos.",pt:"Não possuo alergias conhecidas a fármacos.",tipo:"estranha",porque:"Parece o prontuário, não uma conversa."},
{es:"No, no soy alérgica a ninguno remédio.",pt:"Não, não sou alérgica a nenhum remédio.",tipo:"errada",porque:"Remédio é português (em espanhol: remedio ou medicamento). E antes de substantivo masculino, ninguno vira ningún."}]},
{fala:["Abra la boca y diga aaa… Ya, tiene la garganta inflamada, pero no es grave.","Abra a boca e diga aaa… Certo, a garganta está inflamada, mas não é grave."],ops:[
{es:"¡Qué alivio! ¿Qué tengo que hacer?",pt:"Que alívio! O que eu tenho que fazer?",tipo:"natural",porque:"Natural e espontâneo."},
{es:"Me alivia que la situación no sea grave.",pt:"Me alivia que a situação não seja grave.",tipo:"estranha",porque:"Ótimo uso do subjuntivo, mas formal demais para o momento."},
{es:"¡Que bom! ¿Qué tengo que fazer?",pt:"Que bom! O que eu tenho que fazer?",tipo:"errada",porque:"Que bom e fazer são português: ¡Qué bueno! ¿Qué tengo que hacer?"}]},
{fala:["Tome este antiinflamatorio cada ocho horas, por tres días, y tome harto líquido.","Tome este anti-inflamatório a cada oito horas, por três dias, e beba bastante líquido."],ops:[
{es:"Cada ocho horas por tres días. Perfecto.",pt:"A cada oito horas por três dias. Perfeito.",tipo:"natural",porque:"Repetir a instrução ajuda a não esquecer. E no Chile, harto quer dizer muito."},
{es:"Ingeriré el fármaco con la frecuencia indicada.",pt:"Ingerirei o fármaco com a frequência indicada.",tipo:"estranha",porque:"Correto, mas parece um robô."},
{es:"Cada oito horas por três días.",pt:"A cada oito horas por três dias.",tipo:"errada",porque:"Oito e três são português: ocho e tres."}]},
{fala:["Y descanse. Si en tres días no mejora, vuelva al tiro.","E descanse. Se em três dias não melhorar, volte na hora."],ops:[
{es:"Sí, doctora. ¿Hay una farmacia por acá cerca?",pt:"Sim, doutora. Tem uma farmácia aqui perto?",tipo:"natural",porque:"Hay é o tem de existir. E no Chile, al tiro é imediatamente."},
{es:"Comprendo. ¿Existe una farmacia en las proximidades?",pt:"Compreendo. Existe uma farmácia nas proximidades?",tipo:"estranha",porque:"Correto, mas soa como um GPS."},
{es:"Sí. ¿Tem una farmacia aquí cerca?",pt:"Sim. Tem uma farmácia aqui perto?",tipo:"errada",porque:"Tem é português. Para dizer que algo existe, use hay."}]},
{fala:["Sí, a la vuelta de la esquina. Que se mejore.","Sim, virando a esquina. Melhoras."],ops:[
{es:"Muchas gracias, doctora. Hasta luego.",pt:"Muito obrigada, doutora. Até logo.",tipo:"natural",porque:"Que se mejore é o melhoras do espanhol."},
{es:"Agradezco su atención médica.",pt:"Agradeço sua atenção médica.",tipo:"estranha",porque:"Educado, mas parece uma carta."},
{es:"¡Gracias! ¡Melhoras para usted también!",pt:"Obrigada! Melhoras para a senhora também!",tipo:"errada",porque:"Melhoras é português. E quem está doente é você!",reacao:["¡Ja, ja! Gracias, pero la enferma es usted.","Ha, ha! Obrigada, mas a doente é você."]}]}],
fim:["Sales del centro médico con la receta en la mano. ¡A descansar!","Você sai do centro médico com a receita na mão. Hora de descansar!"],
vocab:[["me duele","dói"],["la fiebre","a febre"],["anoche","ontem à noite"],["que yo sepa","que eu saiba"],["harto","muito (Chile)"],["al tiro","na hora (Chile)"],["hay","tem (existe)"],["que se mejore","melhoras"],["la receta","a receita"]]},

{id:"montevideo-fiesta",titulo:"Una fiesta en Montevideo",tituloPt:"Uma festa em Montevidéu",pais:"uruguai",nivel:"B1",
cena:"terraço de casa com luzinhas penduradas, pessoas conversando e uma cuia de mate",
personagem:{nome:"Sofi",papel:"amiga de uma amiga"},
intro:["Estás en el cumpleaños de Martina, una compañera de trabajo. Una chica se acerca a hablar contigo.","Você está no aniversário da Martina, uma colega de trabalho. Uma moça se aproxima para conversar."],
reacoes:{estranha:["Ta… ¡qué seria!","Tá… que séria!"],errada:["¿Eh? Ah, ta, ta.","Hein? Ah, tá, tá."]},
passos:[
{fala:["¡Hola! ¿Vos sos amiga de Martina? No te conozco.","Oi! Você é amiga da Martina? Não te conheço."],ops:[
{es:"¡Hola! Sí, trabajamos juntas. Me llamo Lucía, ¿y vos?",pt:"Oi! Sim, a gente trabalha junto. Me chamo Lucía, e você?",tipo:"natural",porque:"Responder com vos, como os uruguaios, cria simpatia na hora."},
{es:"Saludos. Confirmo que soy amiga de Martina.",pt:"Saudações. Confirmo que sou amiga da Martina.",tipo:"estranha",porque:"Saludos e confirmo deixam a conversa fria."},
{es:"¡Oi! Sí, trabajo con ella. ¿Y você?",pt:"Oi! Sim, trabalho com ela. E você?",tipo:"errada",porque:"Oi e você são português. Em espanhol: ¡Hola! ¿Y vos?"}]},
{fala:["Yo soy Sofi. ¿De dónde sos? Tenés un acento diferente.","Eu sou a Sofi. De onde você é? Você tem um sotaque diferente."],ops:[
{es:"Soy de Brasil. Estoy aprendiendo español.",pt:"Sou do Brasil. Estou aprendendo espanhol.",tipo:"natural",porque:"Simples e simpático."},
{es:"Mi nacionalidad es brasileña.",pt:"Minha nacionalidade é brasileira.",tipo:"estranha",porque:"Parece que você está na imigração."},
{es:"Soy brasileña. Estoy aprendendo español.",pt:"Sou brasileira. Estou aprendendo espanhol.",tipo:"errada",porque:"Aprendendo é português. Em espanhol: aprendiendo."}]},
{fala:["¡Ah, qué bueno! Hablás re bien. ¿Hace cuánto que estudiás?","Ah, que legal! Você fala muito bem. Faz quanto tempo que você estuda?"],ops:[
{es:"Hace unos meses. ¡Gracias, pero todavía me equivoco mucho!",pt:"Faz uns meses. Obrigada, mas ainda erro muito!",tipo:"natural",porque:"Para tempo passado, use hace. E re, em Montevidéu, quer dizer muito."},
{es:"Inicié mis estudios hace aproximadamente seis meses.",pt:"Iniciei meus estudos há aproximadamente seis meses.",tipo:"estranha",porque:"Correto, mas parece uma entrevista de emprego."},
{es:"Faz unos meses. ¡Gracias!",pt:"Faz uns meses. Obrigada!",tipo:"errada",porque:"Faz é português. Para tempo, o espanhol usa hace."}]},
{fala:["¿Querés un mate? Está recién hecho.","Quer um mate? Acabou de ser feito."],ops:[
{es:"¡Dale, gracias!",pt:"Opa, obrigada!",tipo:"natural",porque:"Dale aceita na hora. E lembre: na roda de mate, só diga gracias quando não quiser mais."},
{es:"Sí, acepto la infusión.",pt:"Sim, aceito a infusão.",tipo:"estranha",porque:"Infusión é a palavra técnica. Ninguém fala assim numa festa."},
{es:"Sim, quero sim.",pt:"Sim, quero sim.",tipo:"errada",porque:"Sim é português. Em espanhol: sí."}]},
{fala:["¿Y qué te parece Montevideo?","E o que você está achando de Montevidéu?"],ops:[
{es:"¡Me encanta! La rambla es hermosa, sobre todo al atardecer.",pt:"Estou adorando! A orla é linda, principalmente no fim da tarde.",tipo:"natural",porque:"Sobre todo é principalmente. Atardecer é o fim da tarde."},
{es:"Considero que es una ciudad agradable.",pt:"Considero que é uma cidade agradável.",tipo:"estranha",porque:"Certo, mas morno demais para uma festa."},
{es:"¡Me encanta! La rambla es muy bonita, sobretudo de tarde.",pt:"Estou adorando! A orla é muito bonita, principalmente à tarde.",tipo:"errada",porque:"Sobretudo, junto, é português. Em espanhol são duas palavras: sobre todo."}]},
{fala:["El sábado vamos a un toque de candombe en Barrio Sur. ¿Te prendés?","No sábado vamos a um show de candombe no Barrio Sur. Topa?"],ops:[
{es:"¡Me prendo! ¿A qué hora nos encontramos?",pt:"Topo! A que horas a gente se encontra?",tipo:"natural",porque:"Prenderse é topar, bem do Rio da Prata. E toque é uma apresentação de música."},
{es:"Acepto la invitación al evento musical.",pt:"Aceito o convite para o evento musical.",tipo:"estranha",porque:"Parece uma resposta de e-mail."},
{es:"¡Bora! ¿A que horas?",pt:"Bora! Que horas?",tipo:"errada",porque:"Bora é português. Diga ¡Me prendo! ou ¡Vamos!, e ¿a qué hora?"}]},
{fala:["A las ocho. Pasame tu número y te escribo.","Às oito. Me passa seu número que eu te escrevo."],ops:[
{es:"Dale, te lo paso. ¡Qué bueno conocerte!",pt:"Beleza, te passo. Que bom te conhecer!",tipo:"natural",porque:"Te lo paso: o pronome lo representa o número."},
{es:"Procedo a proporcionarle mi número telefónico.",pt:"Procedo a fornecer-lhe meu número telefônico.",tipo:"estranha",porque:"Formal demais e ainda trocou vos por usted."},
{es:"Dale, te passo. ¡Foi un placer!",pt:"Beleza, te passo. Foi um prazer!",tipo:"errada",porque:"Passo e foi são português. Em espanhol: te lo paso, ¡fue un placer!"}]}],
fim:["Guardás el número de Sofi. ¡Ya tenés planes para el sábado!","Você salva o número da Sofi. Já tem planos para o sábado!"],
vocab:[["sos, tenés, hablás, querés","formas do vos"],["re","muito (Rio da Prata)"],["hace unos meses","faz uns meses"],["dale","beleza, opa"],["sobre todo","principalmente"],["el atardecer","o fim da tarde"],["¿te prendés?","topa? (Rio da Prata)"],["un toque","uma apresentação de música"]]}];
