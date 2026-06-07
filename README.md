# WC2026 Prediction Bot

A Discord bot for running a FIFA World Cup 2026 match prediction game on your server.

## Commands

| Command | Who | Description |
|---|---|---|
| `/fixtures` | Everyone | List all group stage matches and current scores |
| `/fixtures group:A` | Everyone | Filter fixtures by group |
| `/predict` | Everyone | Pick home win / draw / away win for any match |
| `/mypredictions` | Everyone | See all your picks and ✅/❌ results (private) |
| `/leaderboard` | Everyone | Server-wide ranked leaderboard |
| `/matchstats` | Everyone | See how the whole server voted on a match |
| `/result` | Admins only | Enter the actual score for a match |

## Setup

### 1. Create a Discord application

1. Go to https://discord.com/developers/applications
2. Click **New Application**, give it a name
3. Go to **Bot** → click **Add Bot**
4. Under **Token**, click **Reset Token** and copy it
5. Enable **Server Members Intent** under Privileged Gateway Intents
6. Go to **OAuth2 → URL Generator**:
   - Scopes: `bot`, `applications.commands`
   - Bot permissions: `Send Messages`, `Embed Links`, `Read Message History`
7. Copy the generated URL and open it to invite the bot to your server

### 2. Get your IDs

- **Client ID**: OAuth2 → General → Client ID
- **Guild ID**: Right-click your server name in Discord → Copy Server ID  
  (You need Developer Mode on: Settings → Advanced → Developer Mode)

### 3. Install and configure

```bash
# Install dependencies
npm install

# Copy the env file and fill in your values
cp .env.example .env
```

Edit `.env`:
```
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_application_client_id_here
GUILD_ID=your_discord_server_id_here
```

### 4. Run the bot

```bash
npm start
```

The bot registers slash commands automatically on startup (guild-scoped, instant).  
You should see:
```
Slash commands registered.
Logged in as YourBot#1234
```

## How the game works

1. **Players** use `/predict` before each match to pick the outcome
2. Picks lock automatically once an admin enters the result with `/result`
3. After each result, the bot shows who got it right/wrong in the channel
4. `/leaderboard` shows the current standings at any time
5. `/matchstats` shows the split of how everyone voted — great to post before kick-off

## Scoring

- 1 point per correct prediction (home win / draw / away win)
- Predictions are locked as soon as a result is entered
- No partial points — correct outcome only

## Data storage

Predictions and results are stored in `db.json` in the project folder.  
Back this file up if you want to preserve data across restarts.

For production deployments (Railway, Fly.io, VPS), mount a persistent volume  
at the project directory so `db.json` survives redeploys.

## Updating fixtures

When the official 2026 draw is confirmed, edit `data.js` — the `GROUPS` array  
at the top has all 24 matches. Update team names there and restart the bot.
