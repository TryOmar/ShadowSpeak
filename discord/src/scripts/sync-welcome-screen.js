import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

export async function syncWelcomeScreen(guild) {
  console.log(`[WELCOME] Configuring Welcome Screen for: ${guild.name}`);

  const rulesChannel = guild.channels.cache.find((c) => c.name.includes('rules'));
  const infoChannel = guild.channels.cache.find((c) => c.name.includes('info'));
  const rolesChannel = guild.channels.cache.find((c) => c.name.includes('roles'));
  const dailyChannel = guild.channels.cache.find((c) => c.name.includes('daily-shadowing'));

  const welcomeChannels = [];

  if (rulesChannel) {
    welcomeChannels.push({
      channel: rulesChannel.id,
      description: 'Read the speaking code of conduct & guidelines',
      emoji: '📜',
    });
  }
  if (infoChannel) {
    welcomeChannels.push({
      channel: infoChannel.id,
      description: 'Explore the ShadowSpeak web app & roadmap',
      emoji: '💎',
    });
  }
  if (rolesChannel) {
    welcomeChannels.push({
      channel: rolesChannel.id,
      description: 'Select your learning & native languages',
      emoji: '🎭',
    });
  }
  if (dailyChannel) {
    welcomeChannels.push({
      channel: dailyChannel.id,
      description: 'Post your daily shadowing recording',
      emoji: '🗣️',
    });
  }

  try {
    await guild.editWelcomeScreen({
      enabled: true,
      description:
        'Welcome to ShadowSpeak! Listen. Shadow. Record. Speak with native clarity and confidence.',
      welcomeChannels: welcomeChannels,
    });
    console.log('✅ Welcome Screen configured successfully!');
  } catch (err) {
    console.error('! Failed to configure welcome screen:', err.message);
  }
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await syncWelcomeScreen(guild);
    } catch (err) {
      console.error('Welcome screen script failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
