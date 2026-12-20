import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { config } from '../config.js';

dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once('ready', async () => {
  try {
    const guild = await client.guilds.fetch(config.guildId);
    console.log('\n======================================================');
    console.log(`[INSPECT] Server: ${guild.name} (ID: ${guild.id})`);
    console.log(`Members: ${guild.memberCount}`);
    console.log('======================================================\n');

    console.log('--- ROLES ---');
    const roles = await guild.roles.fetch();
    roles
      .sort((a, b) => b.position - a.position)
      .forEach((r) => {
        console.log(`  [${r.position}] ${r.name} (${r.hexColor}) - ID: ${r.id}`);
      });

    console.log('\n--- CHANNELS ---');
    const channels = await guild.channels.fetch();
    channels
      .sort((a, b) => (a.rawPosition || 0) - (b.rawPosition || 0))
      .forEach((c) => {
        if (c.type === 4) {
          console.log(`\n📁 CATEGORY: ${c.name} (ID: ${c.id})`);
        } else {
          console.log(`   # ${c.name} (${c.type === 2 ? 'VOICE' : 'TEXT'}) - ID: ${c.id}`);
        }
      });

    console.log('\n======================================================\n');
  } catch (err) {
    console.error('Inspection failed:', err.message);
  } finally {
    client.destroy();
  }
});

client.login(config.token);
