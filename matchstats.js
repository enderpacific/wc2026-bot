const { SlashCommandBuilder, MessageFlags, EmbedBuilder } = require('discord.js');
const { readDB, getMatchById, getWinner, ALL_MATCHES } = require('../data');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('matchstats')
    .setDescription('See how the server voted on a match')
    .addStringOption(opt =>
      opt.setName('match')
        .setDescription('Type a team name or match ID (e.g. "Brazil" or "c1")')
        .setRequired(true)
        .setAutocomplete(true)),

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
    const matchId = interaction.options.getString('match');
    const match   = getMatchById(matchId);

    if (!match) {
      return interaction.reply({ content: '❌ Match not found. Please select from the autocomplete list.', flags: MessageFlags.Ephemeral });
    }

    const db = readDB();
    let homeV = 0, drawV = 0, awayV = 0;

    for (const preds of Object.values(db.predictions)) {
      const p = preds[matchId];
      if (p === 'home') homeV++;
      else if (p === 'draw') drawV++;
      else if (p === 'away') awayV++;
    }

    const total = homeV + drawV + awayV;
    const bar = n => {
      if (total === 0) return '░░░░░░░░░░ 0%';
      const pct    = Math.round(n / total * 100);
      const filled = Math.round(pct / 10);
      return '█'.repeat(filled) + '░'.repeat(10 - filled) + ` ${pct}% (${n} vote${n !== 1 ? 's' : ''})`;
    };

    const res = db.results[matchId];
    const actual = res ? getWinner(res.home, res.away) : null;
    let resultLine = '_No result entered yet_';
    if (res) {
      const wl = actual === 'home' ? match.home : actual === 'away' ? match.away : 'Draw';
      resultLine = `**${match.home} ${res.home}–${res.away} ${match.away}** → ${wl}`;
    }

    const embed = new EmbedBuilder()
      .setTitle(`📊 ${match.home} vs ${match.away}`)
      .setColor(0xD85A30)
      .setDescription(
        `Group ${match.group} · ${match.date} · ${match.venue}\n` +
        `${total} prediction${total !== 1 ? 's' : ''} · ${resultLine}`
      )
      .addFields(
        { name: `🏠 ${match.home} win`, value: bar(homeV), inline: false },
        { name: '🤝 Draw',              value: bar(drawV), inline: false },
        { name: `✈️ ${match.away} win`, value: bar(awayV), inline: false },
      );

    await interaction.reply({ embeds: [embed] });
  },
};
