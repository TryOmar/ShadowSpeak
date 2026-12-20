import {
  Client,
  GatewayIntentBits,
  PermissionFlagsBits,
  PermissionsBitField,
} from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function syncRoles(guild) {
  console.log('\n======================================================');
  console.log(`[ROLES] Syncing clean roles for: ${guild.name} (${guild.id})`);
  console.log('======================================================\n');

  let rolesDeleted = 0;
  let rolesCreated = 0;
  let rolesUpdated = 0;

  const allowedRoleNames = config.roles.map((r) => r.name.toLowerCase());

  // 1. Cleanup Obsolete Roles
  console.log('[1/3] Checking for obsolete roles...');
  for (const role of guild.roles.cache.values()) {
    if (role.name === '@everyone' || role.managed) continue;

    const isObsolete = !allowedRoleNames.includes(role.name.toLowerCase());
    if (isObsolete && (role.name.includes('//') || role.name.startsWith('@'))) {
      try {
        console.log(`  - Deleting obsolete role: "${role.name}"`);
        await role.delete('Clean role restructuring');
        rolesDeleted++;
        await delay(350);
      } catch (err) {
        console.error(`  ! Could not delete role "${role.name}":`, err.message);
      }
    }
  }

  // 2. Sync Clean Roles
  console.log('\n[2/3] Syncing Clean Roles (No Emojis)...');

  for (const roleDef of config.roles) {
    let existingRole = guild.roles.cache.find(
      (r) => r.name.toLowerCase() === roleDef.name.toLowerCase()
    );

    const perms = (roleDef.permissions || []).map(
      (p) => PermissionFlagsBits[p] || PermissionsBitField.Flags[p]
    );

    if (!existingRole) {
      try {
        existingRole = await guild.roles.create({
          name: roleDef.name,
          color: roleDef.color || '#99AAB5',
          hoist: !!roleDef.hoist,
          permissions: perms,
          mentionable: !!roleDef.mentionable,
          reason: 'ShadowSpeak Clean Role Architecture',
        });
        console.log(`  + Created Role: "${roleDef.name}" (${roleDef.color})`);
        rolesCreated++;
        await delay(350);
      } catch (err) {
        console.error(`  - Failed to create role "${roleDef.name}":`, err.message);
      }
    } else {
      let needsUpdate = false;
      const updates = {};

      if (roleDef.color && existingRole.hexColor.toLowerCase() !== roleDef.color.toLowerCase()) {
        updates.color = roleDef.color;
        needsUpdate = true;
      }
      if (roleDef.hoist !== undefined && existingRole.hoist !== roleDef.hoist) {
        updates.hoist = roleDef.hoist;
        needsUpdate = true;
      }
      if (roleDef.mentionable !== undefined && existingRole.mentionable !== roleDef.mentionable) {
        updates.mentionable = roleDef.mentionable;
        needsUpdate = true;
      }

      if (needsUpdate) {
        try {
          await existingRole.edit(updates, 'ShadowSpeak Role Sync');
          console.log(`  ~ Updated Role: "${roleDef.name}"`);
          rolesUpdated++;
          await delay(350);
        } catch (err) {
          console.error(`  ! Failed to update role "${roleDef.name}":`, err.message);
        }
      }
    }
  }

  console.log(`\n✅ Role Sync Complete! (+${rolesCreated} created, ~${rolesUpdated} updated, -${rolesDeleted} deleted)`);
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await syncRoles(guild);
    } catch (err) {
      console.error('Role sync script failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
