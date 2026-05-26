# 🤖 Bot Telegram — Vercel

Bot simples para Telegram rodando como serverless function na Vercel.

---

## 📁 Estrutura

```
telegram-bot/
├── api/
│   └── webhook.js   ← lógica do bot
├── vercel.json      ← config de rotas
└── package.json
```

---

## 🚀 Como fazer o deploy

### 1. Criar o bot no Telegram

1. Abra o Telegram e procure por **@BotFather**
2. Envie `/newbot` e siga as instruções
3. Copie o **token** gerado (ex: `123456:ABCdef...`)

---

### 2. Deploy na Vercel

1. Suba este projeto para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Em **Environment Variables**, adicione:
   - `TELEGRAM_BOT_TOKEN` = seu token do BotFather

4. Clique em **Deploy**
5. Copie a URL gerada (ex: `https://seu-bot.vercel.app`)

---

### 3. Registrar o Webhook no Telegram

Abra esse URL no navegador (substitua os valores):

```
https://api.telegram.org/bot<SEU_TOKEN>/setWebhook?url=https://seu-bot.vercel.app/api/webhook
```

Se retornar `{"ok":true}`, está funcionando! ✅

---

## 🎮 Comandos disponíveis

| Comando | Descrição |
|---------|-----------|
| `/start` | Mensagem de boas-vindas |
| `/ajuda` | Lista de comandos |
| `/dado` | Rola um dado de 6 lados 🎲 |
| `/frase` | Frase motivacional aleatória 💬 |
| `/eco [texto]` | Repete o texto 🔁 |

---

## ✏️ Como adicionar novos comandos

No arquivo `api/webhook.js`, dentro da função `handleUpdate`, adicione um bloco:

```js
if (text.startsWith("/meucomando")) {
  await sendMessage(chatId, "Resposta do meu comando!");
  return;
}
```

---

## 🔧 Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `TELEGRAM_BOT_TOKEN` | Token do bot (obrigatório) |
