const { SlashCommandBuilder, MessageFlags, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { readDB, writeDB, getMatchById, getWinner, ALL_MATCHES } = require('../data');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('result')
    .setDescription('Enter the final score for a match (admin only)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption(opt =>
      opt.setName('match')
        .setDescription('Type a team name or match ID (e.g. "Brazil" or "c1")')
        .setRequired(true)
        .setAutocomplete(true))
    .addIntegerOption(opt =>
      opt.setName('home_score').setDescription('Home team goals').setRequired(true).setMinValue(0).setMaxValue(20))
    .addIntegerOption(opt =>
      opt.setName('away_score').setDescription('Away team goals').setRequired(true).setMinValue(0).setMaxValue(20)),

  async autocomplete(interaction) {
    const focused = interaction.options.getFocused().toLowerCase();
    const filtered = ALL_MATCHES
      .filter(m =>
        m.id.includes(focused) ||
        m.home.toLowerCase().includes(focused) ||
        m.away.toLowerCase().includes(focused) ||
        m.group.toLowerCase().includes(focused)
      )
      .slice(0, 25)
      .map(m => ({
        name: `${m.id.toUpperCase()} · ${m.home} vs ${m.away} (Grp ${m.group} · ${m.date})`,
        value: m.id,
      }));
    await interaction.respond(filtered);
  },

  async execute(interaction) {
    const matchId   = interaction.options.getString('match');
    const homeScore = interaction.options.getInteger('home_score');
    const awayScore = interaction.options.getInteger('away_score');
    const match     = getMatchById(matchId);

    if (!match) {
      return interaction.reply({ content: '❌ Match not found. Please select from the autocomplete list.', flags: MessageFlags.Ephemeral });
    }

    const db     = readDB();
    const winner = getWinner(homeScore, awayScore);
    db.results[matchId] = { home: homeScore, away: awayScore };
    writeDB(db);

    const winnerLabel = winner === 'home' ? match.home : winner === 'away' ? match.away : 'Draw';

    let correct = [], wrong = [];
    for (const [userId, preds] of Object.entries(db.predictions)) {
      const pred = preds[matchId];
      if (!pred) continue;
      if (pred === winner) correct.push(`<@${userId}>`);
      else wrong.push(`<@${userId}>`);
    }

    const embed = new EmbedBuilder()
      .setTitle('📊 Result entered')
      .setColor(0x378ADD)
      .setDescription(
        `**${match.home} ${homeScore}–${awayScore} ${match.away}**\n` +
        `Group ${match.group} · ${match.date} · ${match.venue}\n` +
        `Result: **${winnerLabel}**`
      )
      .addFields(
        { name: `✅ Correct (${correct.length})`, value: correct.length ? correct.join(', ') : 'Nobody', inline: true },
        { name: `❌ Wrong (${wrong.length})`,     value: wrong.length   ? wrong.join(', ')   : 'Nobody', inline: true },
      )
      .setFooter({ text: `Entered by ${interaction.user.username}` });

    await interaction.reply({ embeds: [embed] });
  },
};
