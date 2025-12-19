/**
 * DiLEMA Bot - Main Entry Point
 * Digital Intelligence Learning & Execution Machine Assistant
 */

require('dotenv').config();
const DiLEMABot = require('./core/bot');
const { logger } = require('./utils/logger');

async function main() {
  try {
    logger.info('🤖 Initializing DiLEMA Bot...');
    
    const bot = new DiLEMABot({
      name: process.env.BOT_NAME || 'DiLEMA',
      openaiApiKey: process.env.OPENAI_API_KEY,
      twitterConfig: {
        apiKey: process.env.TWITTER_API_KEY,
        apiSecret: process.env.TWITTER_API_SECRET,
        accessToken: process.env.TWITTER_ACCESS_TOKEN,
        accessTokenSecret: process.env.TWITTER_ACCESS_TOKEN_SECRET,
        bearerToken: process.env.TWITTER_BEARER_TOKEN
      }
    });

    await bot.initialize();
    logger.info('✅ DiLEMA Bot initialized successfully');

    // Check command line arguments
    const args = process.argv.slice(2);
    const mode = args[0] || 'interactive';

    if (mode === 'autonomous') {
      logger.info('🚀 Starting autonomous mode...');
      await bot.startAutonomous({
        interval: parseInt(process.env.POSTING_INTERVAL) || 3600000
      });
    } else {
      logger.info('💬 Starting interactive mode...');
      await bot.startInteractive();
    }

  } catch (error) {
    logger.error('❌ Failed to start DiLEMA Bot:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  logger.info('\n🛑 Shutting down DiLEMA Bot...');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('\n🛑 Shutting down DiLEMA Bot...');
  process.exit(0);
});

main();

