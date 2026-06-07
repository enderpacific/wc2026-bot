const { SlashCommandBuilder, MessageFlags, EmbedBuilder } = require('discord.js');
const { readDB, writeDB, getMatchById, getWinner, ALL_MATCHES } = require('../data');

// Stored pick values: home team name, away team name, or 'Draw'
// getWinner() returns 'home'|'away'|'draw' — we map country name → that key

module.exports = {
  data: new SlashCommandBuilder()
    .setName('predict')
    .setDescription('Predict the outcome of a match')
    .addStringOption(opt =>
      opt.setName('match')
        .setDescription('Type a team name or match ID (e.g. "Brazil" or "c1")')
        .setRequired(true)
        .setAutocomplete(true))
    .addStringOption(opt =>
      opt.setName('pick')
        .setDescription('Who wins? Type a country name or Draw')
        .setRequired(true)
        .setAutocomplete(true)),

  async autocomplete(interaction) {
    const focusedOption = interaction.options.getFocused(true);
    const focused       = focusedOption.value.toLowerCase();

    // ── Autocomplete for 'match' ──────────────────────────────
    if (focusedOption.name === 'match') {
      const db = readDB();
      const filtered = ALL_MATCHES
        .filter(m =>
          !db.results[m.id] &&
          (m.id.includes(focused) ||
           m.home.toLowerCase().includes(focused) ||
           m.away.toLowerCase().includes(focused) ||
           m.group.toLowerCase().includes(focused))
        )
        .slice(0, 25)
        .map(m => ({
          name:  `${m.id.toUpperCase()} · ${m.home} vs ${m.away} (Grp ${m.group} · ${m.date})`,
          value: m.id,
        }));
      return interaction.respond(filtered);
    }

    // ── Autocomplete for 'pick' ───────────────────────────────
    if (focusedOption.name === 'pick') {
      const matchId = interaction.options.getString('match');
      const match   = matchId ? getMatchById(matchId) : null;

      // If a match is already selected, offer its two teams + Draw
      if (match) {
        const options = [
          { name: match.home, value: match.home },
          { name: match.away, value: match.away },
          { name: 'Draw',     value: 'Draw'      },
        ].filter(o => o.name.toLowerCase().includes(focused) || focused === '');
        return interaction.respond(options);
      }

      // No match selected yet — show generic hint
      return interaction.respond([
        { name: 'Select a match first, then pick the winner', value: 'Draw' },
      ]);
    }
  },

  async execute(interaction) {
    const matchId  = interaction.options.getString('match');
    const pick     = interaction.options.getString('pick'); // country name or 'Draw'
    const userId   = interaction.user.id;
    const username = interaction.user.username;
    const match    = getMatchById(matchId);

    if (!match) {
      return interaction.reply({ content: '❌ Match not found. Please select from the autocomplete list.', flags: MessageFlags.Ephemeral });
    }

    // Validate the pick is one of the two teams or Draw
    const validPicks = [match.home, match.away, 'Draw'];
    if (!validPicks.includes(pick)) {
      return interaction.reply({
        content: `❌ Invalid pick. Please choose **${match.home}**, **${match.away}**, or **Draw**.`,
        flags: MessageFlags.Ephemeral,
      });
    }

    const db = readDB();

    if (db.results[matchId]) {
      return interaction.reply({
        content: `⛔ **${match.home} vs ${match.away}** has already finished — predictions are locked.`,
        flags: MessageFlags.Ephemeral,
      });
    }

    // Store the pick as home team name | away team name | 'Draw'
    // Internally map to 'home'|'away'|'draw' for getWinner() comparison
    const pickKey = pick === match.home ? 'home' : pick === match.away ? 'away' : 'draw';

    const existing = db.predictions[userId]?.[matchId];
    if (!db.predictions[userId]) db.predictions[userId] = {};
    db.predictions[userId][matchId] = pickKey;
    writeDB(db);

    const pickLabel = pick === 'Draw' ? 'Draw' : `${pick} win`;
    const verb      = existing ? 'updated' : 'saved';

    const embed = new EmbedBuilder()
      .setColor(0x5DCAA5)
      .setTitle(`✅ Prediction ${verb}`)
      .setDescription(`**${match.home} vs ${match.away}**\nGroup ${match.group} · ${match.date} · ${match.venue}`)
      .addFields({ name: 'Your pick', value: pickLabel })
      .setFooter({ text: `Predicted by ${username}` });

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
  },
};
