import {
  ChannelType,
  Client,
  GatewayIntentBits,
  PermissionFlagsBits,
} from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function syncChannels(guild) {
  console.log('\n======================================================');
  console.log(`[CHANNELS] Syncing categories & channels for: ${guild.name}`);
  console.log('======================================================\n');

  const everyoneRole = guild.roles.everyone;
  const staffRoles = guild.roles.cache.filter((r) =>
    ['Founder', 'Admin'].includes(r.name)
  );

  let categoryPosition = 0;

  for (const catDef of config.categories) {
    let category = guild.channels.cache.find(
      (c) => c.type === ChannelType.GuildCategory && c.name === catDef.name
    );

    const categoryPerms = [];

    if (catDef.staffOnly) {
      categoryPerms.push({
        id: everyoneRole.id,
        deny: [PermissionFlagsBits.ViewChannel],
      });
      staffRoles.forEach((r) => {
        categoryPerms.push({
          id: r.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.ReadMessageHistory,
          ],
        });
      });
    }

    if (!category) {
      try {
        category = await guild.channels.create({
          name: catDef.name,
          type: ChannelType.GuildCategory,
          position: categoryPosition++,
          permissionOverwrites: categoryPerms,
          reason: 'ShadowSpeak Category Setup',
        });
        console.log(`+ Created Category: "${catDef.name}"`);
        await delay(400);
      } catch (err) {
        console.error(`! Failed to create category "${catDef.name}":`, err.message);
        continue;
      }
    } else {
      console.log(`✓ Category Exists: "${catDef.name}"`);
    }

    // Sync Child Channels
    let channelPosition = 0;
    for (const chanDef of catDef.channels) {
      const isVoice = chanDef.type === 'voice';
      const channelType = isVoice
        ? ChannelType.GuildVoice
        : ChannelType.GuildText;

      let existingChannel = guild.channels.cache.find(
        (c) => c.name === chanDef.name && c.parentId === category.id
      );

      const channelPerms = [];

      if (catDef.readOnly && !isVoice) {
        channelPerms.push({
          id: everyoneRole.id,
          deny: [
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.CreatePublicThreads,
            PermissionFlagsBits.CreatePrivateThreads,
            PermissionFlagsBits.AddReactions,
          ],
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.ReadMessageHistory,
          ],
        });
        staffRoles.forEach((r) => {
          channelPerms.push({
            id: r.id,
            allow: [
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.EmbedLinks,
              PermissionFlagsBits.AttachFiles,
              PermissionFlagsBits.ManageMessages,
            ],
          });
        });
      }

      if (!existingChannel) {
        try {
          existingChannel = await guild.channels.create({
            name: chanDef.name,
            type: channelType,
            parent: category.id,
            position: channelPosition++,
            topic: chanDef.topic || '',
            userLimit: chanDef.userLimit || 0,
            permissionOverwrites: channelPerms.length > 0 ? channelPerms : undefined,
            reason: 'ShadowSpeak Channel Setup',
          });
          console.log(`  + Created Channel: #${chanDef.name}`);
          await delay(400);
        } catch (err) {
          console.error(`  ! Failed to create channel #${chanDef.name}:`, err.message);
        }
      } else {
        console.log(`  ✓ Channel Exists: #${chanDef.name}`);
      }
    }
  }

  console.log('\n✅ Channel Hierarchy Sync Complete!');
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await syncChannels(guild);
    } catch (err) {
      console.error('Channel sync failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
