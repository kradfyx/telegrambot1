const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

const FRASES = [
  "A vida é curta demais para café ruim. ☕",
  "Quem não arrisca, não petisca. 🎲",
  "Hoje é um bom dia para um bom dia. 🌞",
  "Feito é melhor que perfeito. 🚀",
  "O sucesso é a soma de pequenos esforços repetidos. 💪",
  "Não existe elevador para o sucesso. Use as escadas. 🏃",
  "Errar faz parte. Aprender é a arte. 🎯",
];

async function sendMessage(chatId, text, extra = {}) {
  await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", ...extra }),
  });
}

async function handleUpdate(update) {
  const msg = update.message || update.edited_message;
  if (!msg || !msg.text) return;

  const chatId = msg.chat.id;
  const text = msg.text.trim();
  const firstName = msg.from?.first_name || "amigo";

  // /start
  if (text.startsWith("/start")) {
    await sendMessage(
      chatId,
      `👋 Olá, <b>${firstName}</b>! Bem-vindo ao bot.\n\nUse /ajuda para ver os comandos disponíveis.`
    );
    return;
  }

  // /ajuda
  if (text.startsWith("/ajuda")) {
    await sendMessage(
      chatId,
      `📋 <b>Comandos disponíveis:</b>\n\n` +
      `/start — Mensagem de boas-vindas\n` +
      `/ajuda — Lista de comandos\n` +
      `/dado — Rola um dado de 6 lados 🎲\n` +
      `/frase — Frase motivacional aleatória 💬\n` +
      `/eco [texto] — Repete o que você escrever 🔁`
    );
    return;
  }

  // /dado
  if (text.startsWith("/dado")) {
    const resultado = Math.floor(Math.random() * 6) + 1;
    const emoji = ["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣","6️⃣"][resultado - 1];
    await sendMessage(chatId, `🎲 Você rolou: <b>${resultado}</b> ${emoji}`);
    return;
  }

  // /frase
  if (text.startsWith("/frase")) {
    const frase = FRASES[Math.floor(Math.random() * FRASES.length)];
    await sendMessage(chatId, `💬 ${frase}`);
    return;
  }

  // /eco
  if (text.startsWith("/eco")) {
    const eco = text.replace("/eco", "").trim();
    if (!eco) {
      await sendMessage(chatId, "❗ Use assim: /eco Olá mundo!");
    } else {
      await sendMessage(chatId, `🔁 ${eco}`);
    }
    return;
  }

  // Mensagem não reconhecida
  await sendMessage(
    chatId,
    `🤔 Não entendi. Use /ajuda para ver o que eu sei fazer.`
  );
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("Bot ativo ✅");
  }

  try {
    const update = req.body;
    await handleUpdate(update);
  } catch (err) {
    console.error("Erro ao processar update:", err);
  }

  res.status(200).json({ ok: true });
}
