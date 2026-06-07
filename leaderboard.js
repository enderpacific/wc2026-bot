const { SlashCommandBuilder, MessageFlags, EmbedBuilder } = require('discord.js');
const { readDB, calcUserStats, ALL_MATCHES } = require('../data');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('leaderboard')
    .setDescription('Show the prediction leaderboard'),

  async execute(interaction) {
    const db = readDB();
    const userIds = Object.keys(db.predictions);

    if (userIds.length === 0) {
      return interaction.reply({ content: 'No predictions yet! Use `/predict` to get started.', flags: MessageFlags.Ephemeral });
    }

    await interaction.deferReply();

    const entries = await Promise.all(userIds.map(async userId => {
      const { correct, wrong, pending } = calcUserStats(userId, db);
      const played = correct + wrong;
      const pct = played > 0 ? Math.round(correct / played * 100) : 0;
      let username = `User ${userId}`;
      try {
        const member = await interaction.guild.members.fetch(userId);
        username = member.displayName;
      } catch (_) {}
      return { username, correct, wrong, pending, pct, played };
    }));

    entries.sort((a, b) => b.correct - a.correct || b.pct - a.pct);

    const medals  = ['🥇', '🥈', '🥉'];
    const lines   = entries.map((e, i) => {
      const rank   = medals[i] || `**${i + 1}.**`;
      const acc    = e.played > 0 ? ` · ${e.pct}%` : '';
      return `${rank} **${e.username}** — ${e.correct} correct, ${e.wrong} wrong, ${e.pending} pending${acc}`;
    });

    const resultsIn = Object.keys(db.results).length;

    const embed = new EmbedBuilder()
      .setTitle('🏆 World Cup 2026 — Prediction Leaderboard')
      .setColor(0xEF9F27)
      .setDescription(lines.join('\n') || 'No scores yet.')
      .setFooter({ text: `${resultsIn} of ${ALL_MATCHES.length} results entered` });

    await interaction.editReply({ embeds: [embed] });
  },
};
