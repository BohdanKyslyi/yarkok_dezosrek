require('dotenv').config();

const { Telegraf } = require('telegraf');
const fs = require('fs');

const bot = new Telegraf(process.env.BOT_TOKEN);

const messages = JSON.parse(
  fs.readFileSync('./messages.json', 'utf8')
);

// Лічильники повідомлень для кожного чату
const chatCounters = {};

bot.on('text', async (ctx) => {
  const chatId = ctx.chat.id;

  // Якщо чату ще нема — створюємо
  if (!chatCounters[chatId]) {
    chatCounters[chatId] = 0;
  }

  chatCounters[chatId]++;

  // Випадкове число від 5 до 12
  const triggerNumber = Math.floor(Math.random() * 8) + 5;

  if (chatCounters[chatId] >= triggerNumber) {

    // Скидаємо лічильник
    chatCounters[chatId] = 0;

    // Випадкове повідомлення
    const randomMessage =
      messages[Math.floor(Math.random() * messages.length)];

    await ctx.reply(randomMessage);
  }
});

bot.launch();

console.log('Бот запущений');