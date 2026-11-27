const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const BOT_TOKEN = process.env.BOT_TOKEN;
const BANNED_USER_ID = process.env.BANNED_USER_ID;

client.once('ready', () => {
  console.log('Bot is online');
});

client.on('guildMemberAdd', async (member) => {
  if (member.id === BANNED_USER_ID) {
    await member.ban({ reason: 'Harassment' });
    console.log('Banned the user');
  }
});

client.login(BOT_TOKEN);
