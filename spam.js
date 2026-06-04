const { Bot } = require('grammy');
const bot = new Bot('Токен вашего бота');

bot.on('message:text', async (ctx) => {
  if (ctx.message.text.trim().toLowerCase() !== '!снос') return;
  const chatId = ctx.chat.id;
  const spamText = 'вот сюда текст';
  for (let i = 0; i < 100; i++) {
    await ctx.api.sendMessage(chatId, spamText).catch(() => {});
  }
  await ctx.reply(' Спам 100 раз отправлен');
});

bot.start();
console.log('Спам-бот запущен');
