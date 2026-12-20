import { Client, GatewayIntentBits, REST, Routes, SnowflakeUtil } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

export async function syncOnboarding(client, guild) {
  console.log('\n======================================================');
  console.log(`[ONBOARDING] Configuring Community Onboarding for: ${guild.name} (${guild.id})`);
  console.log('======================================================\n');

  await guild.fetch();
  const hasCommunity = guild.features.includes('COMMUNITY');
  console.log(`[Status] Community Feature Enabled: ${hasCommunity ? 'YES' : 'NO'}`);

  const targetChannelNames = [
    '💎・info',
    '📜・rules',
    '📢・announcements',
    '📚・resources',
    '💬・general',
    '🗣️・daily-shadowing',
    '💡・feedback',
  ];

  const defaultChannelIds = [];
  for (const name of targetChannelNames) {
    const ch = guild.channels.cache.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    if (ch) {
      defaultChannelIds.push(ch.id);
      console.log(`  + Default Channel: #${ch.name} (${ch.id})`);
    }
  }

  const getRoleId = (roleName) => {
    const role = guild.roles.cache.find(
      (r) => r.name.toLowerCase() === roleName.toLowerCase()
    );
    return role ? role.id : null;
  };

  const memberRoleId = getRoleId('Member');
  console.log(`  + Auto-Role: Member (${memberRoleId})`);

  const attachMember = (roleId) => {
    const roles = [];
    if (roleId) roles.push(roleId);
    if (memberRoleId && !roles.includes(memberRoleId)) roles.push(memberRoleId);
    return roles;
  };

  const prompts = [
    // Question 1: Learning Language (Required & Pre-Join -> Auto-grants Member role)
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'What languages are you currently practicing / shadowing?',
      single_select: false,
      required: true,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'English',
          description: 'Practice English phonetics, linking, and fluency',
          emoji: { name: '🇬🇧' },
          role_ids: attachMember(getRoleId('English Learner')),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Arabic',
          description: 'Practice Arabic articulation, Tajweed, or dialect shadowing',
          emoji: { name: '🇸🇦' },
          role_ids: attachMember(getRoleId('Arabic Learner')),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Spanish',
          description: 'Practice Spanish cadence and rolled Rs',
          emoji: { name: '🇪🇸' },
          role_ids: attachMember(getRoleId('Spanish Learner')),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'French',
          description: 'Practice French nasal vowels and liaisons',
          emoji: { name: '🇫🇷' },
          role_ids: attachMember(getRoleId('French Learner')),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'German',
          description: 'Practice German consonant clusters and pitch accents',
          emoji: { name: '🇩🇪' },
          role_ids: attachMember(getRoleId('German Learner')),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Japanese',
          description: 'Practice Japanese pitch accent and mora timing',
          emoji: { name: '🇯🇵' },
          role_ids: attachMember(getRoleId('Japanese Learner')),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Turkish',
          description: 'Practice Turkish vowel harmony and speech flow',
          emoji: { name: '🇹🇷' },
          role_ids: attachMember(getRoleId('Turkish Learner')),
        },
      ],
    },

    // Question 2: Native Language (Optional)
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'What is your native language?',
      single_select: true,
      required: false,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Native English',
          description: 'Help others with English pronunciation',
          emoji: { name: '🗣️' },
          role_ids: [getRoleId('Native English')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Native Arabic',
          description: 'Help others with Arabic pronunciation',
          emoji: { name: '🗣️' },
          role_ids: [getRoleId('Native Arabic')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Native Spanish',
          description: 'Help others with Spanish pronunciation',
          emoji: { name: '🗣️' },
          role_ids: [getRoleId('Native Spanish')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Native French',
          description: 'Help others with French pronunciation',
          emoji: { name: '🗣️' },
          role_ids: [getRoleId('Native French')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Native German',
          description: 'Help others with German pronunciation',
          emoji: { name: '🗣️' },
          role_ids: [getRoleId('Native German')].filter(Boolean),
        },
      ],
    },

    // Question 3: Practice Focus & Goals
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'What is your primary speech practice goal?',
      single_select: false,
      required: false,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Daily Shadowing Streak',
          description: 'Consistent daily sentence practice and habit building',
          emoji: { name: '🔥' },
          role_ids: [getRoleId('Daily Shadowing')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Pronunciation Feedback',
          description: 'Detailed critique on phonetics and vowel accuracy',
          emoji: { name: '🎯' },
          role_ids: [getRoleId('Pronunciation Feedback')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Language Exchange',
          description: 'Voice room practice with native speakers',
          emoji: { name: '👥' },
          role_ids: [getRoleId('Language Exchange')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Public Speaking',
          description: 'Vocal projection, cadence, and presentation clarity',
          emoji: { name: '🎙️' },
          role_ids: [getRoleId('Public Speaking')].filter(Boolean),
        },
      ],
    },

    // Question 4: Notifications
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'Which notifications would you like to receive?',
      single_select: false,
      required: false,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'App Releases & Updates',
          description: 'New ShadowSpeak web app features & tools',
          emoji: { name: '🚀' },
          role_ids: [getRoleId('App Releases & Updates')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Announcements',
          description: 'Community news, events, and milestones',
          emoji: { name: '📢' },
          role_ids: [getRoleId('Announcements')].filter(Boolean),
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Community Challenges',
          description: 'Weekly shadowing challenges & speaking practice',
          emoji: { name: '🏆' },
          role_ids: [getRoleId('Community Challenges')].filter(Boolean),
        },
      ],
    },
  ];

  const payload = {
    prompts: prompts,
    default_channel_ids: defaultChannelIds,
    enabled: true,
    mode: 0,
  };

  const rest = new REST({ version: '10' }).setToken(config.token);

  try {
    await rest.put(Routes.guildOnboarding(guild.id), { body: payload });
    console.log('\n✅ Native Discord Onboarding Configured Successfully!');
  } catch (err) {
    console.error('\n! Failed to push onboarding via REST API:', err.message);
  }
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await syncOnboarding(client, guild);
    } catch (err) {
      console.error('Onboarding script failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
