import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { config } from '../config.js';
import { syncRoles } from './sync-roles.js';
import { syncChannels } from './sync-channels.js';
import { postInfo } from './post-info.js';
import { postRules } from './post-rules.js';
import { postRoles } from './post-roles.js';
import { postResources } from './post-resources.js';
import { syncOnboarding } from './sync-onboarding.js';
import { syncWelcomeScreen } from './sync-welcome-screen.js';

dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

client.once('ready', async () => {
  try {
    if (!config.guildId || config.guildId === 'your_shadowspeak_guild_id_here') {
      console.error('⚠️ Please set GUILD_ID in your .env file before running deploy:all');
      process.exit(1);
    }

    const guild = await client.guilds.fetch(config.guildId);
    console.log('\n======================================================');
    console.log(`🚀 DEPLOYING FULL SHADOWSPEAK SERVER ARCHITECTURE`);
    console.log(`Target: ${guild.name} (${guild.id})`);
    console.log('======================================================\n');

    console.log('\n>>> STEP 1: Syncing Roles...');
    await syncRoles(guild);

    console.log('\n>>> STEP 2: Syncing Channels & Categories...');
    await syncChannels(guild);

    console.log('\n>>> STEP 3: Posting Channel Embeds...');
    await postInfo(guild);
    await postRules(guild);
    await postRoles(guild);
    await postResources(guild);

    console.log('\n>>> STEP 4: Configuring Native Onboarding & Welcome Screen...');
    await syncOnboarding(client, guild);
    await syncWelcomeScreen(guild);

    console.log('\n======================================================');
    console.log('🎉 SHADOWSPEAK DISCORD SERVER DEPLOYMENT COMPLETE!');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Deployment error:', err);
  } finally {
    client.destroy();
  }
});

client.login(config.token);
