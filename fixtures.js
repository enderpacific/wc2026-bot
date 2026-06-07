const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { GROUPS, readDB, getWinner } = require('../data');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('fixtures')
    .setDescription('Show World Cup 2026 group stage fixtures')
    .addStringOption(opt =>
      opt.setName('group')
        .setDescription('Filter by group (A–L)')
        .addChoices(
          { name: 'Group A', value: 'A' }, { name: 'Group B', value: 'B' },
          { name: 'Group C', value: 'C' }, { name: 'Group D', value: 'D' },
          { name: 'Group E', value: 'E' }, { name: 'Group F', value: 'F' },
          { name: 'Group G', value: 'G' }, { name: 'Group H', value: 'H' },
          { name: 'Group I', value: 'I' }, { name: 'Group J', value: 'J' },
          { name: 'Group K', value: 'K' }, { name: 'Group L', value: 'L' },
        )),

  async execute(interaction) {
    await interaction.deferReply();

    const db = readDB();
    const filter = interaction.options.getString('group');
    const groups = filter ? GROUPS.filter(g => g.g === filter) : GROUPS;

    // With 12 groups Discord embed field limit (25) means we show 2 groups per embed
    // or filter to one group. For all groups we send multiple embeds.
    const embeds = [];

    for (const { g, teams, matches } of groups) {
      const lines = matches.map(m => {
        const res    = db.results[m.id];
        const winner = res ? getWinner(res.home, res.away) : null;
        let status   = '`TBD`';
        if (res) {
          const wl = winner === 'home' ? `${m.home} win` : winner === 'away' ? `${m.away} win` : 'Draw';
          status = `**${res.home}–${res.away}** (${wl})`;
        }
        return `\`${m.id.toUpperCase()}\` ${m.home} vs ${m.away} · ${m.date}\n${status}`;
      });

      embeds.push(
        new EmbedBuilder()
          .setTitle(`🏆 Group ${g} — ${teams.join(' · ')}`)
          .setColor(0x5DCAA5)
          .setDescription(lines.join('\n\n'))
      );
    }

    const last = embeds[embeds.length - 1];
    last.setFooter({ text: 'Use /predict to make your picks · /matchstats for voting breakdown' });

    // Discord allows up to 10 embeds per message; send in batches if needed
    for (let i = 0; i < embeds.length; i += 10) {
      const batch = embeds.slice(i, i + 10);
      if (i === 0) {
        await interaction.editReply({ embeds: batch });
      } else {
        await interaction.followUp({ embeds: batch });
      }
    }
  },
};
