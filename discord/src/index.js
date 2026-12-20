import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { config } from './config.js';

dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once('ready', () => {
  console.log('======================================================');
  console.log(`🎙️ ShadowSpeak Discord Architect Online as ${client.user.tag}`);
  console.log(`Guild ID: ${config.guildId || 'Not configured in .env'}`);
  console.log('======================================================');
});

if (config.token) {
  client.login(config.token).catch((err) => {
    console.error('Failed to login:', err.message);
  });
} else {
  console.warn('⚠️ No DISCORD_TOKEN found in .env');
}
