import dotenv from 'dotenv';
dotenv.config();

export const config = {
  // Authentication & Guild
  token: process.env.DISCORD_TOKEN || '',
  clientId: process.env.CLIENT_ID || '1538247541311930539',
  guildId: process.env.GUILD_ID || '',

  // Visual Styling & Colors
  colors: {
    primaryIndigo: '#4F46E5',
    electricCyan: '#06B6D4',
    emeraldGreen: '#10B981',
    goldAmber: '#F59E0B',
    royalPurple: '#8B5CF6',
    dangerCrimson: '#F43F5E',
    darkObsidian: '#0F172A',
    slateMuted: '#94A3B8',
  },

  // Formatting Dividers
  symbols: {
    divider: '────────────────────────────────────────',
    subDivider: '┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄',
  },

  // Ecosystem Brand Data
  brand: {
    name: 'ShadowSpeak',
    tagline: 'Listen. Shadow. Record. Speak with native clarity and confidence.',
    description:
      'An interactive speech-shadowing platform designed to elevate pronunciation, fluency, and vocal clarity through sentence-by-sentence recording and native audio comparison.',
    links: {
      website: 'https://tryomar.github.io/shadow-speak-website/',
      github: 'https://github.com/TryOmar/ShadowSpeak',
      buyMeACoffee: 'https://buymeacoffee.com/tryomar',
      feedbackForm: 'https://forms.gle/ShadowSpeakFeedback',
    },
  },

  // Role Definitions (STRICTLY NO EMOJIS IN ROLE NAMES)
  roles: [
    // 1. Staff & Permissions
    {
      name: 'Founder',
      color: '#F59E0B',
      hoist: true,
      permissions: ['Administrator'],
      mentionable: true,
      key: 'founder',
    },
    {
      name: 'Admin',
      color: '#10B981',
      hoist: true,
      permissions: [
        'ManageMessages',
        'KickMembers',
        'BanMembers',
        'ModerateMembers',
        'ManageThreads',
        'ViewAuditLog',
      ],
      mentionable: true,
      key: 'admin',
    },
    {
      name: 'Bot',
      color: '#06B6D4',
      hoist: true,
      permissions: [
        'ManageChannels',
        'ManageRoles',
        'EmbedLinks',
        'AttachFiles',
        'ManageMessages',
      ],
      mentionable: false,
      key: 'bot',
    },
    {
      name: 'Supporter',
      color: '#8B5CF6',
      hoist: true,
      permissions: ['ChangeNickname', 'UseExternalEmojis', 'AttachFiles'],
      mentionable: false,
      key: 'supporter',
    },
    {
      name: 'Member',
      color: '#99AAB5',
      hoist: false,
      permissions: [],
      key: 'member',
    },

    // 2. Learning Languages (Self-Assignable)
    { name: 'English Learner', color: '#06B6D4', hoist: false, key: 'role_learn_en' },
    { name: 'Arabic Learner', color: '#10B981', hoist: false, key: 'role_learn_ar' },
    { name: 'Spanish Learner', color: '#EF4444', hoist: false, key: 'role_learn_es' },
    { name: 'French Learner', color: '#3B82F6', hoist: false, key: 'role_learn_fr' },
    { name: 'German Learner', color: '#EAB308', hoist: false, key: 'role_learn_de' },
    { name: 'Japanese Learner', color: '#EC4899', hoist: false, key: 'role_learn_ja' },
    { name: 'Turkish Learner', color: '#DC2626', hoist: false, key: 'role_learn_tr' },

    // 3. Native Language (Self-Assignable)
    { name: 'Native English', color: '#38BDF8', hoist: false, key: 'role_native_en' },
    { name: 'Native Arabic', color: '#059669', hoist: false, key: 'role_native_ar' },
    { name: 'Native Spanish', color: '#F87171', hoist: false, key: 'role_native_es' },
    { name: 'Native French', color: '#60A5FA', hoist: false, key: 'role_native_fr' },
    { name: 'Native German', color: '#FBBF24', hoist: false, key: 'role_native_de' },

    // 4. Practice Focus (Self-Assignable)
    { name: 'Daily Shadowing', color: '#A78BFA', hoist: false, key: 'role_focus_daily' },
    { name: 'Pronunciation Feedback', color: '#F472B6', hoist: false, key: 'role_focus_feedback' },
    { name: 'Language Exchange', color: '#34D399', hoist: false, key: 'role_focus_exchange' },
    { name: 'Public Speaking', color: '#FB923C', hoist: false, key: 'role_focus_speaking' },

    // 5. Platforms (Self-Assignable)
    { name: 'Web User', color: '#FBBF24', hoist: false, key: 'role_platform_web' },
    { name: 'Mobile User', color: '#4ADE80', hoist: false, key: 'role_platform_mobile' },

    // 6. Notifications (Self-Assignable)
    { name: 'App Releases & Updates', color: '#10B981', hoist: false, key: 'role_notify_releases' },
    { name: 'Announcements', color: '#F59E0B', hoist: false, key: 'role_notify_announcements' },
    { name: 'Community Challenges', color: '#8B5CF6', hoist: false, key: 'role_notify_challenges' },
  ],

  // Categories & Channels Layout (info 1st, roles last!)
  categories: [
    {
      name: '⛩️・SANCTUARY',
      type: 'category',
      readOnly: true,
      channels: [
        {
          name: '💎・info',
          type: 'text',
          topic: 'About ShadowSpeak, official app portals, shadowing guide, and roadmap.',
          embedType: 'info',
        },
        {
          name: '📜・rules',
          type: 'text',
          topic: 'Community guidelines, mutual respect, and speaking practice etiquette.',
          embedType: 'rules',
        },
        {
          name: '📢・announcements',
          type: 'text',
          topic: 'Official ShadowSpeak feature updates, releases, and milestones.',
        },
        {
          name: '📚・resources',
          type: 'text',
          topic: 'Curated speech shadowing texts, IPA pronunciation charts, and audio tools.',
          embedType: 'resources',
        },
        {
          name: '🎭・roles',
          type: 'text',
          topic: 'Select your learning languages, native language, practice focus, and notifications.',
          embedType: 'roles',
        },
      ],
    },
    {
      name: '🎙️・SHADOWING-HUBS',
      type: 'category',
      readOnly: false,
      channels: [
        {
          name: '💬・general',
          type: 'text',
          topic: 'General discussion for language learners, accent training, and community chat.',
        },
        {
          name: '🗣️・daily-shadowing',
          type: 'text',
          topic: 'Share your daily shadowing audio recordings, practice logs, and streaks.',
        },
        {
          name: '🎯・pronunciation-feedback',
          type: 'text',
          topic: 'Post specific difficult words, phrases, and get feedback from native speakers.',
        },
        {
          name: '💡・feedback',
          type: 'text',
          topic: 'Suggest new ShadowSpeak features, UI improvements, or report speech engine bugs.',
        },
      ],
    },
    {
      name: '⚡・DEVELOPMENT',
      type: 'category',
      readOnly: true,
      channels: [
        {
          name: '💻・github',
          type: 'text',
          topic: 'Automated GitHub feed for the ShadowSpeak web app and speech engines.',
        },
      ],
    },
    {
      name: '🔊・VOICE-ROOMS',
      type: 'category',
      readOnly: false,
      channels: [
        { name: '🔊・Shadowing Lounge', type: 'voice', userLimit: 0 },
        { name: '👥・Duo Practice Room', type: 'voice', userLimit: 2 },
        { name: '🎙️・Speaking Stage', type: 'voice', userLimit: 0 },
        { name: '🌙・Silent Study / AFK', type: 'voice', userLimit: 0 },
      ],
    },
    {
      name: '🔒・STAFF',
      type: 'category',
      readOnly: false,
      staffOnly: true,
      channels: [
        {
          name: '🛡️・staff',
          type: 'text',
          topic: 'Internal moderation, audit logs, and community management.',
        },
      ],
    },
  ],
};
