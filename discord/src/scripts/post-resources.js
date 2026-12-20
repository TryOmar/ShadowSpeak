import { Client, GatewayIntentBits, EmbedBuilder } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

export async function postResources(guild) {
  console.log(`[RESOURCES] Posting #resources embed for: ${guild.name}`);

  const resourcesChannel = guild.channels.cache.find((c) =>
    c.name.includes('resources')
  );
  if (!resourcesChannel) {
    console.error('! #resources channel not found');
    return;
  }

  const messages = await resourcesChannel.messages.fetch({ limit: 10 });
  for (const msg of messages.values()) {
    if (msg.author.id === guild.client.user.id) {
      await msg.delete().catch(() => {});
    }
  }

  const embed = new EmbedBuilder()
    .setTitle('📚 Shadowing Guides & Pronunciation Resources')
    .setDescription(
      `Mastering the art of speech shadowing requires a systematic approach. Use these curated guidelines and tools to maximize your practice sessions.\n\n${config.symbols.divider}`
    )
    .setColor(config.colors.emeraldGreen)
    .addFields(
      {
        name: '🎧 1. The 4-Step Shadowing Method',
        value:
          '1. **Listen First**: Play the sentence once without speaking to internalize rhythm and intonation.\n' +
          '2. **Shadow in Sync**: Speak simultaneously with the audio playback, mimicking pitch curves.\n' +
          '3. **Record & Self-Audit**: Record your voice and play it back to detect dropped consonants or vowel shifts.\n' +
          '4. **Repeat 3-5 Times**: Repeat until your recording feels effortless and natural.',
      },
      {
        name: '⚙️ 2. Recommended Browser Voice Setup',
        value:
          '• Use **Microsoft Edge / Google Chrome** for access to high-fidelity Natural Neural TTS voices.\n' +
          '• Set playback speed to `0.85x` when encountering complex phonetic clusters, then scale to `1.0x` and `1.15x`.',
      },
      {
        name: '🎙️ 3. Audio Practice Prompts',
        value:
          'Post your daily practice recordings in <#daily-shadowing> with the tag of your target language!',
      }
    )
    .setFooter({
      text: 'ShadowSpeak • Scientific Speech Training',
    })
    .setTimestamp();

  await resourcesChannel.send({ embeds: [embed] });
  console.log('✅ #resources embed posted successfully!');
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await postResources(guild);
    } catch (err) {
      console.error('Post resources failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
