/* Teste de nivelamento do Hablemos
   15 perguntas, do mais fácil (A1) ao mais difícil (B1), sempre nesta ordem.
   Campos:
   nivel: faixa da pergunta (A1, A2 ou B1)
   tema: o que a pergunta testa
   q: a pergunta (___ marca a lacuna)
   pt: tradução da frase, mostrada depois de responder
   ops: opções; a PRIMEIRA é sempre a certa (embaralhe na tela)
   porque: explicação curta, mostrada depois de responder

   REGRAS DO RESULTADO
   - O teste para se a pessoa errar 3 perguntas seguidas.
   - Uma faixa conta como aprovada com 4 ou mais acertos nas 5 perguntas dela.
   - A faixa B1 só conta se A1 e A2 também foram aprovadas.
   - Resultado:
     A1 não aprovada            -> nível A1: começa do início da trilha.
     A1 aprovada, A2 não        -> nível A2: etapas do A1 marcadas como concluídas pelo teste.
     A1 e A2 aprovadas, B1 não  -> nível B1: etapas do A1 e do A2 marcadas como concluídas pelo teste.
     As três aprovadas          -> nível B1: etapas do A1 e do A2 concluídas, com a mensagem
                                   "Você já domina o básico. O B1 vai deixar seu espanhol afiado."
   - "Concluída pelo teste" é uma marca própria da etapa. Não conta como frases aprendidas
     nem mexe na revisão espaçada: as frases continuam disponíveis para estudar. */
const NIVELAMENTO=[
{nivel:"A1",tema:"Vocabulário básico",q:"¿Cómo se dice «obrigada» en español?",pt:"Como se diz obrigada em espanhol?",
ops:["Gracias","Obrigado","De nada","Por favor"],porque:"Gracias é obrigado ou obrigada. De nada é a resposta, e por favor é para pedir."},
{nivel:"A1",tema:"Ser e estar",q:"Yo ___ de Brasil.",pt:"Eu sou do Brasil.",
ops:["soy","estoy","es","eres"],porque:"Origem usa ser. E com yo a forma é soy."},
{nivel:"A1",tema:"Presente",q:"Nosotros ___ español todos los días.",pt:"Nós estudamos espanhol todos os dias.",
ops:["estudiamos","estudian","estudio","estudiáis"],porque:"Com nosotros, o verbo termina em -amos. Estudiáis é para vosotros."},
{nivel:"A1",tema:"Artigos e gênero",q:"___ leche está fría.",pt:"O leite está frio.",
ops:["La","El","Lo","Los"],porque:"Pegadinha: leche é feminina em espanhol, ao contrário do português."},
{nivel:"A1",tema:"Perguntas",q:"¿___ te llamas?",pt:"Como você se chama?",
ops:["Cómo","Qué","Quién","Dónde"],porque:"Para perguntar o nome: ¿Cómo te llamas? Ou ¿Cuál es tu nombre?"},
{nivel:"A2",tema:"Onde fica",q:"¿Dónde ___ el baño?",pt:"Onde fica o banheiro?",
ops:["está","es","son","hay"],porque:"Para dizer onde algo fica, usa-se estar. Hay só serviria com un: ¿Dónde hay un baño?"},
{nivel:"A2",tema:"Gustar",q:"A mi hermana le ___ los perros.",pt:"Minha irmã gosta de cachorros.",
ops:["gustan","gusta","gustas","gusto"],porque:"O verbo concorda com o que se gosta: los perros é plural, então gustan."},
{nivel:"A2",tema:"Verbos irregulares",q:"Yo no ___ ir hoy, tengo que trabajar.",pt:"Eu não posso ir hoje, tenho que trabalhar.",
ops:["puedo","podo","puede","poder"],porque:"Poder muda o para ue: puedo. Podo é do verbo podar, cortar plantas!"},
{nivel:"A2",tema:"Passado",q:"Ayer nosotros ___ al cine.",pt:"Ontem nós fomos ao cinema.",
ops:["fuimos","vamos","fueron","iremos"],porque:"Ir no passado: fui, fuiste, fue, fuimos, fueron. Com ayer, o verbo fica no passado."},
{nivel:"A2",tema:"Falsos amigos",q:"Si un plato está «exquisito», está…",pt:"Se um prato está exquisito, ele está…",
ops:["delicioso","esquisito","caro","frio"],porque:"Exquisito quer dizer delicioso. Para esquisito, o espanhol usa raro."},
{nivel:"B1",tema:"Passado irregular",q:"¿Qué ___ tú el fin de semana pasado?",pt:"O que você fez no fim de semana passado?",
ops:["hiciste","haciste","hizo","harás"],porque:"Hacer no passado é irregular: hice, hiciste, hizo."},
{nivel:"B1",tema:"Futuro",q:"Mañana ___ más tiempo para estudiar.",pt:"Amanhã eu terei mais tempo para estudar.",
ops:["tendré","teneré","tenré","tuve"],porque:"Tener é irregular no futuro: tendré, tendrás, tendrá."},
{nivel:"B1",tema:"Subjuntivo",q:"Espero que ___ un buen viaje.",pt:"Espero que você tenha uma boa viagem.",
ops:["tengas","tienes","tendrás","tenías"],porque:"Depois de espero que vem o subjuntivo: tengas, como no português tenha."},
{nivel:"B1",tema:"Cuando + futuro",q:"Te llamo cuando ___ a casa.",pt:"Te ligo quando eu chegar em casa.",
ops:["llegue","llegar","llegaré","llegaba"],porque:"Pegadinha de brasileiro: o português usa quando eu chegar, mas o espanhol usa o subjuntivo presente, cuando llegue."},
{nivel:"B1",tema:"Conectores",q:"Estudié mucho; ___, no aprobé el examen.",pt:"Estudei muito; no entanto, não passei na prova.",
ops:["sin embargo","por lo tanto","además","por eso"],porque:"Sin embargo indica oposição, como no entanto. Por lo tanto e por eso indicam consequência."}];
