# Hablemos

App de espanhol (PWA) publicado em https://isabelleecass.github.io/hablemos/

- **Nuvem:** perfis e todo o progresso salvos no Firebase (Firestore) e em todos os
  aparelhos da família. Funciona sem internet e sincroniza quando a conexão volta.
- **Lembrete diário:** notificação push no horário que cada perfil escolher, só para
  quem ainda não estudou no dia, com o número de revisões pendentes.

Sem configurar o Firebase, o app funciona normalmente, salvando só no aparelho.

### Onde fica cada coisa

Barra inferior: **Início · Estudar · Ranking · América Latina · Leituras**.

- **Início:** "¡Hola, nome!" com o avatar (abre *Meu perfil*), o cartão **Hoje** (anel da meta,
  dias seguidos e um botão **Continuar**, que leva a: revisões pendentes → próxima etapa da
  trilha → escrita do dia) e até 3 **Missões do dia**, que ficam verdes quando feitas.
- **Estudar:** seletor **Trilha | Treinos**. A trilha abre no nível atual (A1, A2 e B1 no
  topo). Tocar numa etapa abre o conteúdo dela (frases, gramática, vocabulário ou leitura) e as
  escritas daquela etapa. Treinos: quiz, ditado, fala, diálogos e revisão.
- **Ranking:** aba própria.
- **Leituras:** Novela, Artigos e Indicações.
- **Meu perfil** (toque no avatar): evolução completa, Meu caderno de escrita, conquistas,
  configurações (lembrete e voz) e trocar de perfil.

### Continuar de onde parou
A cada resposta o app guarda o ponto de lições, revisão do dia, quizzes, gramática, escrita,
diálogos e capítulos da novela. Ao abrir de novo uma atividade que ficou pela metade, ela
continua dali, com o aviso "Continuando da frase 6 de 15" e um botão "Recomeçar". O botão
"Continuar" do Início leva primeiro à atividade pela metade mais recente. Atividades concluídas
abrem normalmente. A revisão do dia só continua no mesmo dia. Esse ponto fica guardado por perfil
neste aparelho (não vai para a nuvem, para não precisar mudar as regras do Firestore).

### Voz do celular
Textos sem voz gravada usam a voz do aparelho. O app usa só vozes em espanhol (nunca português)
e escolhe a melhor: nomes com Premium, Enhanced, Melhorada, Natural ou Google primeiro, depois a do
país do texto. Novela, leituras, diálogos e América Latina são lidos frase por frase, com uma pausa
curta, na velocidade 0,85. Em Meu perfil > Configurações dá para fixar a voz (com botão Testar) e
escolher a velocidade: devagar, normal ou rápido. Se o aparelho não tiver voz em espanhol, aparece
o passo a passo para instalar no iPhone e no Android.

### Sons
Todos os exercícios tocam um som curto e alegre no acerto, um som grave e suave no erro e um
som especial ao terminar a lição ou atividade. Os sons são gerados na hora (Web Audio), sem
arquivos. No Android o celular vibra de leve no erro (o iPhone não permite vibrar pelo navegador).
Liga e desliga em Meu perfil > Configurações > Sons; o iPhone no modo silencioso também não toca.

### Sem internet

Depois de aberto uma vez com internet, o app funciona **totalmente offline**: lições,
revisões, gramática, leituras e quiz estão todos dentro dele. Só precisam de internet:

- **Ranking** e **perfis de outras pessoas**: sem conexão, aparece o da última vez, com um aviso.
- **Microfone** do treino de fala: sem conexão, o treino vira "ouça, repita e avalie".
- **"Procurar ↗" / "Ver fotos reais"**: abrem buscas no Google.

Uma faixa discreta no topo ("Sem internet · seu progresso fica salvo aqui") mostra quando
o aparelho está offline. O progresso sobe para a nuvem sozinho quando a conexão volta.

### Áudios

Frases, palavras, exemplos, leituras, gramática e a Argentina (na aba América Latina) têm
áudio gravado com a voz **Daniela** (espanhol da Argentina), gerada com o [Piper](https://github.com/rhasspy/piper),
um programa de voz gratuito e de código aberto. Os arquivos ficam em `audio/`, um por texto,
e são baixados aos poucos para tocar sem internet. O botão "Devagar" toca o mesmo arquivo
mais lento. Se algum texto não tiver áudio, o app usa a voz do celular. Em *Meu perfil → Voz*
dá para usar sempre a voz do celular e deixar a fala mais devagar.

**Mudou ou acrescentou um texto?** Gere os áudios que faltam (os que já existem são mantidos):

```sh
python3 -m venv venv && ./venv/bin/pip install piper-tts      # uma vez
# baixe es_AR-daniela-high.onnx e .onnx.json de huggingface.co/rhasspy/piper-voices
#   (es/es_AR/daniela/high) para a pasta ferramentas/
node ferramentas/textos_falados.mjs > textos.json
./venv/bin/python ferramentas/gerar_audios.py textos.json audio
```

Precisa do `ffmpeg`. Áudios de textos que saíram do app podem ser apagados à mão.

### Teste de nivelamento

As 15 perguntas e as regras do resultado estão em [`nivelamento.js`](nivelamento.js). O teste é
oferecido ao criar um perfil e pode ser refeito em **Evolução** ou em **Editar perfil**. As
etapas puladas aparecem na trilha como "Concluída pelo teste": não contam como frases
aprendidas nem mexem nas revisões.

### Diálogos

Seis conversas em [`dialogos.js`](dialogos.js), com as regras de pontuação no começo do
arquivo. Os cenários e os avatares estão em `ilustracoes.js`. A melhor nota de cada diálogo
fica no perfil, dentro do campo `gram` com o nome `dlg-<id>`, que as regras do Firestore já
aceitam. O diálogo da Argentina tem áudio gravado com a voz Daniela; os outros usam a voz do
aparelho com o sotaque do país.

### Escrita

53 exercícios de escrita ligados às etapas da trilha, em [`escrita.js`](escrita.js) (formato e
regras de correção explicados no começo do arquivo): um exercício em cada uma das 33 etapas e os 20
do arquivo enviado, cada um junto da etapa do campo "etapa". A1: completar frases sobre si mesma;
A2: textos curtos no presente e no passado; B1: opinião, desejos com subjuntivo, mensagens e
pequenas histórias. Cada exercício é liberado junto com a sua etapa.

- Antes de escrever, um formulário pede os dados da pessoa (texto, número ou lista). Eles ficam
  guardados e voltam preenchidos da próxima vez, podendo ser mudados.
- A correção é frase por frase: aceita as variações listadas, ignora maiúsculas e pontuação,
  avisa acento e ñ faltando, aceita com aviso um erro de digitação pequeno (uma letra numa palavra
  de 5 letras ou mais, que não vire outra palavra), destaca as palavras erradas, explica os erros
  comuns e mostra a dica.
- No fim aparece o texto inteiro como parágrafo, com botão de ouvir, o texto modelo e o desafio
  livre (opcional, sem correção automática), que também vai para o caderno.
- A "Escrita do dia" é o próximo exercício liberado ainda não feito (ou o feito há mais tempo).
  A primeira escrita do dia vale 10 XP e conta para a sequência de dias; as outras valem 2 XP por
  frase certa.
- **Privacidade:** o "Meu caderno" e os dados que a pessoa preenche (nome, cidade…) ficam só no
  aparelho, separados por perfil (`S.esc` no armazenamento local). Não vão para o Firestore,
  para a família nem para o ranking. Só o XP e a sessão "Escrita: …" sincronizam.

### Novela

"El secreto de Rosa", em [`novela.js`](novela.js) (temporada 1, capítulos 1 a 6) e
[`novela_t2.js`](novela_t2.js) (temporada 2, capítulos 7 a 12), com as regras no começo de
cada arquivo. As capas e as cenas dos capítulos estão em `ilustracoes.js` (`ILU_AL.NOV`).

- O capítulo 1 libera no dia em que a pessoa abre a Novela pela primeira vez. Cada capítulo
  seguinte libera 7 dias depois do anterior ou quando a pessoa termina o anterior, o que vier
  primeiro. A temporada 2 só libera quando o capítulo 6 é concluído.
- Concluir um capítulo dá 20 XP (reler dá 5) e põe as 6 palavras na revisão espaçada, com a
  primeira revisão no dia seguinte. Terminar o capítulo 12 mostra o fim da temporada 2 e dá
  50 XP de bônus, uma vez.
- O progresso usa campos que as regras do Firestore já aceitam: `lidos['nov-ini']` (início),
  `lidos['nov-<n>']` (dia em que terminou o capítulo; entre aparelhos vale o mais antigo) e
  `comp['nov-<n>']` (melhor número de acertos).
- O capítulo 1 (Buenos Aires) tem áudio gravado com a voz Daniela; os outros usam a voz do
  aparelho com o sotaque do país.

### Aba América Latina

Tem 18 países. Os textos de cada país ficam em [`paises.js`](paises.js) e os desenhos em
[`ilustracoes.js`](ilustracoes.js) (a Argentina usa os desenhos de sempre, que estão no
`index.html`). O app lembra o último país escolhido.

Nos outros países o ▶ usa a voz do aparelho com o sotaque do campo `voz` (por exemplo
`es-MX`). Se o aparelho não tiver essa voz, usa `es-419` (espanhol latino-americano) e
depois `es-ES`. Para ter mais sotaques no celular, instale vozes em espanhol nas
configurações de idioma ou de leitura em voz alta.

---

A seção **Música** de cada país vem de [`musica.js`](musica.js): 3 ou 4 gêneros (nome, termo
de busca, explicação em es/pt) e 3 artistas (nome, gênero, frase em es/pt). Os botões
"Ouvir no Spotify" e "Ouvir no YouTube" abrem só a página de busca, nunca uma música
específica, e não há letras de música no app. Os textos da Argentina têm áudio da Daniela.

## Parte 1: criar o projeto e ligar a nuvem (grátis, tudo pelo navegador)

Leva uns 10 minutos. Dá para fazer no celular, mas no computador é mais confortável.

### 1. Criar o projeto

1. Abra https://console.firebase.google.com e entre com a sua conta Google.
2. Toque em **Criar um projeto** (ou *Começar com um projeto do Firebase*).
3. Nome: `hablemos`. Aceite os termos e continue.
4. Quando perguntar sobre o **Google Analytics**, pode **desativar**. Toque em *Criar projeto*.
5. Anote o **ID do projeto**, que aparece embaixo do nome (algo como `hablemos-1a2b3`).

O projeto começa no plano **Spark**, que é gratuito e não pede cartão. A nuvem cabe
nele com folga.

### 2. Criar o banco de dados (Firestore)

1. No menu da esquerda: **Criação → Firestore Database** (em alguns menus aparece só
   *Firestore*). Toque em **Criar banco de dados**.
2. Edição: **Standard**, se perguntar.
3. Local: **southamerica-east1 (São Paulo)**. Não dá para mudar depois.
4. Regras: escolha **Iniciar no modo de produção**. Já vamos trocar pelas nossas.
5. Toque em **Criar**.

### 3. Colar as regras de segurança

1. Ainda no Firestore, abra a aba **Regras**.
2. Apague tudo o que estiver lá e cole o conteúdo do arquivo
   [`firestore.rules`](firestore.rules) deste repositório (no GitHub, abra o arquivo,
   toque em *Raw* e copie tudo).
3. Toque em **Publicar**.

O que essas regras fazem está explicado mais abaixo, em *Regras de segurança*.

### 4. Ligar o login anônimo

O app não pede e-mail nem senha. Cada aparelho entra com um login anônimo, que o
Firebase cria sozinho, e as regras exigem esse login.

1. Menu: **Criação → Authentication → Vamos começar**.
2. Aba **Método de login** → **Anônimo** → ative → **Salvar**.

### 5. Registrar o app da Web e pegar a configuração

1. Toque na **engrenagem** ao lado de *Visão geral do projeto* → **Configurações do projeto**.
2. Na aba **Geral**, desça até *Seus apps* e toque no ícone **`</>`** (Web).
3. Apelido: `Hablemos`. Não marque *Firebase Hosting*. Toque em **Registrar app**.
4. Ele mostra um bloco `const firebaseConfig = { ... }` com `apiKey`, `authDomain`,
   `projectId`, `storageBucket`, `messagingSenderId` e `appId`.
5. Copie esses valores para o arquivo [`firebase-config.js`](firebase-config.js), ou
   **mande para o Claude preencher**. Não são senhas: o Firebase foi feito para que
   eles fiquem no site. Quem protege os dados são as regras.

### 6. Usar a nuvem no app

1. Depois que o `firebase-config.js` estiver preenchido e publicado, abra o Hablemos no
   aparelho que já tem os perfis.
2. Na tela de escolher o perfil, toque em **☁ Nuvem** → **Criar código da família**.
   Os perfis desse aparelho sobem para a nuvem.
3. Toque em **Enviar link para outro aparelho** e mande pelo WhatsApp.
4. No outro aparelho, abra o link (ou toque em **☁ Nuvem** e digite o código). Aparece a
   lista *Já tenho perfil*: toque no seu perfil para usá-lo ali também.

Pronto: o que for estudado em um aparelho aparece no outro em segundos.

---

## Regras de segurança (`firestore.rules`)

### Perfis: `familias/{código}/perfis/{perfil}`

- **O código da família é a chave.** Ele tem 12 letras e números sorteados
  (ex.: `K7QM-3XPA-H9TD`), quase 800 quatrilhões de combinações. Só quem sabe o código
  chega aos perfis daquela família.
- **Ninguém consegue descobrir códigos.** Não existe regra que permita listar as famílias
  nem buscar perfis de todas as famílias de uma vez, então o Firestore recusa essas
  consultas.
- **Precisa estar logado (anônimo).** Sem login, nada é lido nem gravado.
- **Códigos fracos são recusados.** A regra só aceita códigos no formato sorteado pelo
  app, então ninguém cria uma "família" chamada `teste` ou `123`.
- **Os dados precisam ter o formato do app:** só os campos esperados, nome de 1 a 20
  letras, XP como número e nunca negativo, no máximo 40 atividades recentes, e assim por
  diante. Isso impede gravar lixo ou documentos enormes. O resultado do teste de
  nivelamento é o campo `niv`. Com regras antigas, que não têm esse campo, o resto do
  perfil continua sincronizando e o resultado fica só no aparelho até as regras serem
  atualizadas.
- **Ninguém apaga perfis de verdade.** Apagar um perfil grava uma marca de "apagado",
  para os outros aparelhos apagarem também. Uma vez apagado, o perfil não volta, nem se
  um aparelho desatualizado tentar regravá-lo.

**Limite desse modelo:** quem tem o código pode ver e mudar todos os perfis da família.
Para duas irmãs isso é o esperado (é assim que o ranking funciona), mas mande o código
só para quem é da família. Se ele vazar, crie outra família: em cada aparelho toque em
**Desconectar este aparelho** e depois em **Criar código da família** no primeiro.

### Lembretes: `lembretes/{aparelho}_{perfil}`

- Cada aparelho só cria, muda e apaga os próprios lembretes (o documento leva o
  identificador do login anônimo do aparelho).
- Nenhum aparelho lê os lembretes de outro; só a função do servidor lê.
- O horário precisa ser válido (`00:00` a `23:59`), e o campo "último aviso enviado"
  só pode ser mudado pela função.

---

## Como a sincronização funciona

- Cada perfil fica salvo **no aparelho** (localStorage) e **na nuvem**.
- Toda mudança entra numa **fila salva no aparelho**. Com internet, ela sobe em cerca de
  1 segundo. Sem internet, ela espera, mesmo se o app for fechado, e sobe quando a
  conexão voltar ou na próxima vez que o app abrir.
- Cada envio **junta** o que está na nuvem com o que está no aparelho, em vez de
  sobrescrever. Por exemplo: frases aprendidas ficam com a revisão mais recente, e as
  atividades dos dois aparelhos entram na lista. Assim, estudar em dois aparelhos sem
  internet não apaga nada.
- **XP e meta do dia:** se o mesmo perfil ganhar XP em dois aparelhos sem internet no
  mesmo dia, fica valendo o maior valor, não a soma.
- O app fica escutando a nuvem: o que muda num aparelho aparece no outro em segundos.
- O selo na tela diz o estado: *Tudo salvo na nuvem*, *Enviando…* ou *Sem internet…*.

| Arquivo | O que faz |
|---|---|
| `firebase-config.js` | Dados públicos do projeto Firebase. Vazio = só no aparelho. |
| `index.html` | O app, incluindo a sincronização (seção NUVEM) e os lembretes. |
| `paises.js`, `ilustracoes.js` | Textos e desenhos da aba América Latina. |
| `sw.js` | Funcionamento offline (guarda inclusive o Firebase) e notificações. |
| `firestore.rules` | Regras de segurança explicadas acima. |
| `functions/` | Envio dos lembretes (`github.js` roda no GitHub Actions). |
| `.github/workflows/lembretes.yml` | Agenda o envio a cada 15 minutos. |

---

## Parte 2: lembrete diário (grátis, pelo GitHub)

Os avisos saem do **GitHub Actions** ([`.github/workflows/lembretes.yml`](.github/workflows/lembretes.yml)),
de graça, sem o plano Blaze. A cada 15 minutos ele lê os lembretes no Firestore e manda
as notificações pelo Firebase Cloud Messaging (grátis no plano Spark).

1. **Chave de push (pública):** *Configurações do projeto* → **Cloud Messaging** →
   *Certificados push da Web* → **Gerar par de chaves**. Ela vai no `vapidKey` do
   `firebase-config.js` (já preenchido).
2. **Chave do servidor (secreta, nunca no chat nem no código):** *Configurações do projeto*
   → **Contas de serviço** → **Gerar nova chave privada**. Baixa um arquivo `.json`.
3. No GitHub: repositório → **Settings → Secrets and variables → Actions → New repository
   secret**. Nome `FIREBASE_SERVICE_ACCOUNT`; valor: o conteúdo inteiro do `.json`. Depois
   apague o arquivo do aparelho.
4. Para testar na hora: aba **Actions** → *Lembretes* → **Run workflow**.

Limites do GitHub: o agendamento pode atrasar de 5 a 20 minutos, e é pausado se o
repositório ficar **60 dias sem nenhuma mudança**. Para religar: aba **Actions** →
*Lembretes* → **Enable workflow**.

Se um dia o projeto for para o plano Blaze, a mesma lógica pode rodar como função do
Firebase (`functions/index.js`): `npx firebase-tools deploy --only functions --project ID`.
Nesse caso, desligue o workflow do GitHub para não mandar aviso em dobro.

### Como o lembrete funciona

Cada perfil escolhe o horário em **Meu perfil → Lembrete diário** (toque no avatar). A cada 15 minutos o
GitHub confere quem chegou no horário e **ainda não estudou hoje**, e manda:
*"¡Hola, Ana! Você ainda não estudou hoje e tem 4 revisões pendentes. ¡Vamos!"*.
No máximo um aviso por dia, até 1 hora depois do horário escolhido.

- **Android:** Chrome.
- **iPhone/iPad:** iOS 16.4 ou mais novo, **com o app na tela de início**
  (Safari → Compartilhar → Adicionar à Tela de Início).

**Testar:** ative o lembrete para daqui a uns 5 minutos e não estude nesse perfil. O
aviso chega até uns 20 minutos depois do horário (ou na hora, se você rodar o workflow à
mão). O que aconteceu em cada rodada fica na aba **Actions** do GitHub → *Lembretes*.

---

## Desenvolvimento

```sh
cd functions && npm install && npm test   # quem recebe o lembrete e o texto do aviso
```
