import { Client, GatewayIntentBits, EmbedBuilder } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

export async function postRoles(guild) {
  console.log(`[ROLES] Posting #roles embed for: ${guild.name}`);

  const rolesChannel = guild.channels.cache.find((c) => c.name.includes('roles'));
  if (!rolesChannel) {
    console.error('! #roles channel not found');
    return;
  }

  const messages = await rolesChannel.messages.fetch({ limit: 10 });
  for (const msg of messages.values()) {
    if (msg.author.id === guild.client.user.id) {
      await msg.delete().catch(() => {});
    }
  }

  const embed = new EmbedBuilder()
    .setTitle('🎭 Community Roles & Learning Preferences')
    .setDescription(
      `Customize your ShadowSpeak profile to connect with learners practicing the same languages and find practice partners.\n\n` +
      `*Use the native Discord **Channels & Roles** tab at the top of the server to assign and update your roles at any time.*\n\n${config.symbols.divider}`
    )
    .setColor(config.colors.royalPurple)
    .addFields(
      {
        name: '🌍 1. Learning Languages',
        value:
          '• `English Learner`\n' +
          '• `Arabic Learner`\n' +
          '• `Spanish Learner`\n' +
          '• `French Learner`\n' +
          '• `German Learner`\n' +
          '• `Japanese Learner`\n' +
          '• `Turkish Learner`',
        inline: true,
      },
      {
        name: '🗣️ 2. Native Speaker Badges',
        value:
          '• `Native English`\n' +
          '• `Native Arabic`\n' +
          '• `Native Spanish`\n' +
          '• `Native French`\n' +
          '• `Native German`',
        inline: true,
      },
      {
        name: '🎯 3. Practice Goals & Platforms',
        value:
          '• `Daily Shadowing` • `Pronunciation Feedback`\n' +
          '• `Language Exchange` • `Public Speaking`\n' +
          '• `Web User` • `Mobile User`',
        inline: false,
      },
      {
        name: '🔔 4. Notifications',
        value:
          '• `App Releases & Updates`\n' +
          '• `Announcements`\n' +
          '• `Community Challenges`',
        inline: false,
      }
    )
    .setFooter({
      text: 'ShadowSpeak • Roles update automatically via Onboarding',
    })
    .setTimestamp();

  await rolesChannel.send({ embeds: [embed] });
  console.log('✅ #roles embed posted successfully!');
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await postRoles(guild);
    } catch (err) {
      console.error('Post roles failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
