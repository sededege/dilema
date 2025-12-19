/**
 * DiLEMA Bot Usage Examples
 * This file demonstrates how to use the DiLEMA bot
 */

require('dotenv').config();
const DiLEMABot = require('../core/bot');

async function examples() {
  const bot = new DiLEMABot({
    name: 'DiLEMA',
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

  // Example 1: Basic Reasoning
  console.log('\n=== Example 1: Basic Reasoning ===');
  const reasoning = await bot.reason({
    question: "What are the key considerations when designing a user-friendly interface?",
    context: { type: 'design_question' }
  });
  console.log('Reasoning Result:', reasoning);

  // Example 2: Generate and Post to Twitter
  console.log('\n=== Example 2: Twitter Posting ===');
  try {
    const tweet = await bot.postToTwitter({
      topic: "AI and human creativity",
      tone: "thoughtful",
      includeHashtags: true
    });
    console.log('Tweet posted:', tweet);
  } catch (error) {
    console.log('Twitter posting skipped (credentials not configured)');
  }

  // Example 3: Generate Web App
  console.log('\n=== Example 3: Web App Generation ===');
  const webApp = await bot.generateWebApp({
    description: "A simple note-taking app with markdown support",
    features: ["create notes", "edit notes", "delete notes", "markdown preview"],
    style: "modern"
  });
  console.log('Web app generated:', webApp);

  // Example 4: Get Analytics
  console.log('\n=== Example 4: Analytics ===');
  const analytics = await bot.getAnalytics({
    period: 'last_7_days',
    metrics: ['posts', 'apps_created', 'reasoning_queries']
  });
  console.log('Analytics:', analytics);
}

// Run examples if this file is executed directly
if (require.main === module) {
  examples().catch(console.error);
}

module.exports = { examples };

