const { SlashCommandBuilder, MessageFlags, EmbedBuilder } = require('discord.js');
const { GROUPS, readDB, getWinner, isPredictionOpen, timeUntilKickoff } = require('../data');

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
    const db     = readDB();
    const filter = interaction.options.getString('group');
    const groups = filter ? GROUPS.filter(g => g.g === filter) : GROUPS;
    const embeds = [];

    for (const { g, teams, matches } of groups) {
      const lines = matches.map(m => {
        const res    = db.results[m.id];
        const winner = res ? getWinner(res.home, res.away) : null;
        const open   = isPredictionOpen(m);

        // Status line
        let status;
        if (res) {
          const wl = winner === 'home' ? `${m.home} win` : winner === 'away' ? `${m.away} win` : 'Draw';
          status = `**${res.home}–${res.away}** (${wl})`;
        } else if (open) {
          status = `⏳ Kicks off in ${timeUntilKickoff(m)}`;
        } else {
          status = '🔒 In progress / predictions closed';
        }

        // Kick-off in UTC
        const ko = new Date(m.kickoff).toUTCString().replace(':00 GMT', ' UTC');
        return `\`${m.id.toUpperCase()}\` ${m.home} vs ${m.away}\n${ko}\n${status}`;
      });

      embeds.push(
        new EmbedBuilder()
          .setTitle(`🏆 Group ${g} — ${teams.join(' · ')}`)
          .setColor(0x5DCAA5)
          .setDescription(lines.join('\n\n'))
      );
    }

    embeds[embeds.length - 1].setFooter({ text: 'Predictions lock automatically at kick-off · /predict to make your picks' });

    for (let i = 0; i < embeds.length; i += 10) {
      const batch = embeds.slice(i, i + 10);
      if (i === 0) await interaction.editReply({ embeds: batch });
      else         await interaction.followUp({ embeds: batch });
    }
  },
};
