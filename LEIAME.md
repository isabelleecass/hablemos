# Hablemos

App de espanhol (PWA) publicado em https://isabelleecass.github.io/hablemos/

## Lembrete diário (notificação push)

Cada perfil escolhe um horário em **Início → Lembrete diário**. A cada 15 minutos uma
função agendada no Firebase confere quem chegou no horário e **ainda não estudou hoje**,
e manda uma notificação dizendo quantas revisões estão pendentes. Quem já estudou não
recebe nada. No máximo um aviso por dia, até 1 hora depois do horário escolhido.

- **Android:** Chrome, instalado ou não.
- **iPhone/iPad:** iOS 16.4 ou mais novo, **com o app adicionado à tela de início**
  (Safari → Compartilhar → Adicionar à Tela de Início). No Safari comum não funciona;
  isso é regra da Apple.

O lembrete vale por aparelho: se as duas irmãs usam o mesmo celular, cada perfil ativa o seu.

### Como funciona

| Arquivo | O que faz |
|---|---|
| `firebase-config.js` | Dados públicos do projeto Firebase. Vazio = app sem lembretes. |
| `index.html` | Cartão "Lembrete diário"; pede permissão, pega o token do aparelho e guarda em `lembretes/{aparelho}_{perfil}` o horário, o fuso, o último dia de estudo e as revisões por data. Atualiza sozinho quando a pessoa estuda. |
| `sw.js` | Mostra a notificação e, ao tocar, abre o app direto no perfil. |
| `functions/` | Função `lembreteDiario` (a cada 15 min, região São Paulo). Apaga cadastros de aparelhos que não recebem mais. |
| `firestore.rules` | Cada aparelho (login anônimo) só mexe nos próprios cadastros; ninguém lê os dos outros. |

## Configurar o Firebase (uma vez só)

Dá para fazer tudo pelo navegador, até no celular, mas no computador é mais confortável.

1. **Criar o projeto:** em https://console.firebase.google.com toque em *Criar projeto*,
   dê o nome `hablemos` (o Google Analytics pode ficar desligado). Anote o **ID do projeto**
   (aparece embaixo do nome, algo como `hablemos-1a2b3`).
2. **Plano Blaze:** no menu, *Fazer upgrade* → **Blaze**. Funções agendadas só rodam nesse
   plano e ele pede cartão, mas o uso do Hablemos fica dentro da cota gratuita (a função
   roda ~3 mil vezes por mês; a cota grátis é de 2 milhões). Para ficar tranquila, crie um
   **alerta de orçamento** de R$ 5 quando o Firebase oferecer.
3. **Banco de dados:** *Criação → Firestore Database → Criar banco de dados*, local
   **southamerica-east1 (São Paulo)**, modo **produção**.
4. **Login anônimo:** *Criação → Authentication → Vamos começar → Anônimo → Ativar → Salvar*.
5. **App da Web:** em *Configurações do projeto* (engrenagem) → *Geral* → *Seus apps*,
   toque em **`</>`**, dê o nome `Hablemos` e registre (não precisa marcar Hosting).
   Ele mostra um `firebaseConfig` com `apiKey`, `authDomain`, `projectId`,
   `messagingSenderId` e `appId`.
6. **Chave de push:** ainda em *Configurações do projeto* → aba **Cloud Messaging** →
   *Certificados push da Web* → **Gerar par de chaves**. Copie a chave (é o `vapidKey`).
7. **Preencher `firebase-config.js`** com os valores dos passos 5 e 6 (ou mande os valores
   para o Claude preencher). Esses dados não são senha; podem ficar no site.
8. **Publicar a função e as regras:** abra https://console.cloud.google.com, escolha o projeto
   no topo e toque no ícone **Cloud Shell** (`>_`). No terminal que abrir, cole:

   ```sh
   git clone https://github.com/isabelleecass/hablemos && cd hablemos
   (cd functions && npm install)
   npx firebase-tools deploy --only functions,firestore:rules --project ID-DO-PROJETO
   ```

   - Se pedir login, rode `npx firebase-tools login --no-localhost` e siga o link.
   - Na primeira vez ele ativa várias APIs do Google e pode perguntar sobre "cleanup policy":
     responda **Y** (sim). Se falhar dizendo que as permissões ainda estão sendo criadas,
     espere 2 minutos e rode o `deploy` de novo.
   - Se o código estiver em outro branch, rode `git checkout NOME-DO-BRANCH` antes do `deploy`.

### Testar

Abra o Hablemos instalado, vá em **Início → Lembrete diário**, escolha um horário uns
5 minutos à frente e toque em **Ativar lembrete** (aceite a permissão). Não estude nada
nesse perfil. A notificação chega na primeira rodada da função depois do horário, ou seja,
em até 15 minutos.

Para ver o que a função fez: Firebase → *Functions* → `lembreteDiario` → *Registros*.

### Desenvolvimento

```sh
cd functions && npm install && npm test   # testa quem recebe e o texto do aviso
```
