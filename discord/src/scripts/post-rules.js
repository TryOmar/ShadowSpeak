import { Client, GatewayIntentBits, EmbedBuilder } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

export async function postRules(guild) {
  console.log(`[RULES] Posting #rules embed for: ${guild.name}`);

  const rulesChannel = guild.channels.cache.find((c) => c.name.includes('rules'));
  if (!rulesChannel) {
    console.error('! #rules channel not found');
    return;
  }

  const messages = await rulesChannel.messages.fetch({ limit: 10 });
  for (const msg of messages.values()) {
    if (msg.author.id === guild.client.user.id) {
      await msg.delete().catch(() => {});
    }
  }

  const embed = new EmbedBuilder()
    .setTitle('📜 Community Code of Conduct & Speaking Etiquette')
    .setDescription(
      `Welcome to **ShadowSpeak**! We are a constructive, encouraging community for language learners and public speakers. Please uphold these standards:\n\n${config.symbols.divider}`
    )
    .setColor(config.colors.electricCyan)
    .addFields(
      {
        name: '1. 🤝 Mutual Encouragement & Psychological Safety',
        value: 'Learning to speak a new language requires courage. Never mock or belittle anyone’s accent, pronunciation, or mistakes.',
      },
      {
        name: '2. 🎯 Constructive Pronunciation Feedback Only',
        value: 'Provide specific, polite, and helpful guidance (e.g. vowel length, intonation) rather than generic criticism.',
      },
      {
        name: '3. 🚫 Zero Harassment, Hate Speech or Toxicity',
        value: 'Strictly no hate speech, discrimination, offensive content, or unwarranted spam across any text or voice channel.',
      },
      {
        name: '4. 🎙️ Voice Room Courtesy',
        value: 'Use Push-to-Talk or Krisp noise suppression in practice voice channels to prevent background noise during recording passes.',
      },
      {
        name: '5. 🔗 No Unsolicited Promotion or DM Spam',
        value: 'Do not promote external paid courses or DM members with unsolicited services without prior staff authorization.',
      }
    )
    .setFooter({
      text: 'ShadowSpeak • Respect, Consistency, and Fluency',
    })
    .setTimestamp();

  await rulesChannel.send({ embeds: [embed] });
  console.log('✅ #rules embed posted successfully!');
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.once('ready', async () => {
    try {
      const guild = await client.guilds.fetch(config.guildId);
      await postRules(guild);
    } catch (err) {
      console.error('Post rules failed:', err.message);
    } finally {
      client.destroy();
    }
  });
  client.login(config.token);
}
