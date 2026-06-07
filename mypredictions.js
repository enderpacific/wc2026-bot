const { SlashCommandBuilder, MessageFlags, EmbedBuilder } = require('discord.js');
const { readDB, calcUserStats, ALL_MATCHES, getWinner, GROUPS } = require('../data');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mypredictions')
    .setDescription("See all your predictions and how they've done"),

  async execute(interaction) {
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const db       = readDB();
    const userId   = interaction.user.id;
    const userPreds = db.predictions[userId] || {};

    if (Object.keys(userPreds).length === 0) {
      return interaction.editReply("You haven't made any predictions yet. Use `/predict` to get started!");
    }

    const { correct, wrong, pending } = calcUserStats(userId, db);
    const played = correct + wrong;
    const pct    = played > 0 ? `${Math.round(correct / played * 100)}%` : '—';

    // Build one embed per group (only groups where user has predictions)
    const embeds = [];

    for (const { g, matches } of GROUPS) {
      const groupPreds = matches.filter(m => userPreds[m.id]);
      if (groupPreds.length === 0) continue;

      const lines = matches.map(m => {
        const pred = userPreds[m.id];
        if (!pred) return null;
        const res    = db.results[m.id];
        const actual = res ? getWinner(res.home, res.away) : null;
        let icon     = '⏳';
        if (actual) icon = pred === actual ? '✅' : '❌';
        const predLabel = pred === 'home' ? `${m.home} win` : pred === 'away' ? `${m.away} win` : 'Draw';
        return `${icon} \`${m.id.toUpperCase()}\` ${m.home} vs ${m.away} · ${m.date}\n　→ ${predLabel}`;
      }).filter(Boolean);

      embeds.push(
        new EmbedBuilder()
          .setTitle(`📋 Group ${g} predictions`)
          .setColor(0x7F77DD)
          .setDescription(lines.join('\n'))
      );
    }

    if (embeds.length === 0) {
      return interaction.editReply('No predictions found.');
    }

    embeds[0].setAuthor({ name: `${interaction.user.username}'s predictions` });
    embeds[embeds.length - 1].setFooter({
      text: `${correct} correct · ${wrong} wrong · ${pending} pending · ${pct} accuracy`
    });

    // Send in batches of 10
    for (let i = 0; i < embeds.length; i += 10) {
      const batch = embeds.slice(i, i + 10);
      if (i === 0) await interaction.editReply({ embeds: batch });
      else await interaction.followUp({ embeds: batch, flags: MessageFlags.Ephemeral });
    }
  },
};
