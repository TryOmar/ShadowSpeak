import { Client, GatewayIntentBits, EmbedBuilder } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

export async function postInfo(guild) {
  console.log(`[INFO] Posting #info embed for: ${guild.name}`);

  const infoChannel = guild.channels.cache.find((c) => c.name.includes('info'));
  if (!infoChannel) {
    console.error('! #info channel not found');
    return;
  }

  // Clear previous bot messages
  const messages = await infoChannel.messages.fetch({ limit: 10 });
  for (const msg of messages.values()) {
    if (msg.author.id === guild.client.user.id) {
      await msg.delete().catch(() => {});
    }
  }

  const embed = new EmbedBuilder()
    .setTitle('🎙️ Welcome to ShadowSpeak Community')
    .setDescription(
      `**${config.brand.tagline}**\n\n${config.brand.description}\n\n${config.symbols.divider}`
    )
    .setColor(config.colors.primaryIndigo)
    .addFields(
      {
        name: '🌐 Official Web Showcase',
        value: `[Launch Web App](${config.brand.links.website})\nSentence-by-sentence recording, instant playback & speed controls.`,
        inline: true,
      },
      {
        name: '💻 Open Source Codebase',
        value: `[GitHub Repository](${config.brand.links.github})\nCheck out our speech engine, star the repo & contribute!`,
        inline: true,
      },
      {
        name: '☕ Support the Project',
        value: `[Buy Me a Coffee](${config.brand.links.buyMeACoffee})\nHelp keep our free learning tools alive and hosted.`,
        inline: false,
      },
      {
        name: '⚡ How to Practice Shadowing Here',
        value:
          '1. Head to <#daily-shadowing> and post your sentence recordings.\n' +
          '2. Jump into **🔊・Shadowing Lounge** to practice speaking in real-time.\n' +
          '3. Pick your languages and practice focus in <#roles>!',
      }
    )
    .setFooter({
      text: 'ShadowSpeak • Master your speaking clarity sentence by sentence',
    })
    .setTimestamp();

  await infoChannel.send({ embeds: [embed] });
  console.log('✅ #info embed posted successfully!');
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await postInfo(guild);
    } catch (err) {
      console.error('Post info failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
