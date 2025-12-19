/**
 * DiLEMA Bot Core Class
 * Main orchestrator for reasoning, Twitter, and web app generation
 */

const ReasoningEngine = require('./reasoning');
const Memory = require('./memory');
const TwitterIntegration = require('../integrations/twitter');
const WebAppGenerator = require('../integrations/webgen');
const TaskScheduler = require('../tasks/scheduler');
const { logger } = require('../utils/logger');

class DiLEMABot {
  constructor(config) {
    this.name = config.name || 'DiLEMA';
    this.reasoning = new ReasoningEngine({
      apiKey: config.openaiApiKey,
      model: config.reasoningModel || 'gpt-4'
    });
    this.memory = new Memory();
    this.twitter = new TwitterIntegration(config.twitterConfig);
    this.webGen = new WebAppGenerator();
    this.scheduler = new TaskScheduler();
    this.isRunning = false;
  }

  async initialize() {
    logger.info('Initializing bot components...');
    
    await this.memory.initialize();
    await this.twitter.initialize();
    
    logger.info('Bot components initialized');
  }

  /**
   * Core reasoning method
   */
  async reason({ question, context = {}, options = {} }) {
    logger.info(`🧠 Reasoning about: ${question}`);
    
    const reasoningResult = await this.reasoning.think({
      question,
      context: {
        ...context,
        botMemory: await this.memory.getRelevantContext(question),
        timestamp: new Date().toISOString()
      },
      ...options
    });

    // Store reasoning in memory
    await this.memory.store({
      type: 'reasoning',
      question,
      result: reasoningResult,
      timestamp: new Date()
    });

    return reasoningResult;
  }

  /**
   * Generate and post to Twitter
   */
  async postToTwitter({ topic, tone = 'thoughtful', includeHashtags = true, customContent = null }) {
    logger.info(`🐦 Generating Twitter post about: ${topic}`);

    let content = customContent;

    if (!content) {
      // Use reasoning to generate thoughtful content
      const reasoning = await this.reason({
        question: `Generate a thoughtful, engaging tweet about ${topic}. Keep it under 280 characters.`,
        context: { tone, includeHashtags }
      });

      content = reasoning.content || reasoning.recommendation;
    }

    // Ensure content fits Twitter's character limit
    if (content.length > 280) {
      content = content.substring(0, 277) + '...';
    }

    try {
      const result = await this.twitter.post(content);
      logger.info(`✅ Posted to Twitter: ${result.id}`);
      
      await this.memory.store({
        type: 'twitter_post',
        content,
        tweetId: result.id,
        timestamp: new Date()
      });

      return result;
    } catch (error) {
      logger.error('Failed to post to Twitter:', error);
      throw error;
    }
  }

  /**
   * Schedule a tweet
   */
  async scheduleTweet({ content, scheduledTime }) {
    return await this.scheduler.schedule({
      type: 'twitter_post',
      executeAt: scheduledTime,
      data: { content },
      handler: async (data) => {
        return await this.postToTwitter({ customContent: data.content });
      }
    });
  }

  /**
   * Generate a web application
   */
  async generateWebApp({ description, features = [], style = 'modern' }) {
    logger.info(`🌐 Generating web app: ${description}`);

    // Use reasoning to understand requirements
    const analysis = await this.reason({
      question: `Analyze this web app requirement: ${description}. Features needed: ${features.join(', ')}. Style: ${style}. Provide a detailed technical plan.`,
      context: { type: 'web_app_generation' }
    });

    // Generate the app
    const app = await this.webGen.generate({
      description,
      features,
      style,
      technicalPlan: analysis
    });

    logger.info(`✅ Web app generated at: ${app.path}`);

    await this.memory.store({
      type: 'web_app',
      description,
      path: app.path,
      timestamp: new Date()
    });

    return app;
  }

  /**
   * Start autonomous mode
   */
  async startAutonomous({ interval = 3600000 }) {
    this.isRunning = true;
    logger.info(`🚀 Starting autonomous mode (interval: ${interval}ms)`);

    const autonomousLoop = async () => {
      while (this.isRunning) {
        try {
          // Monitor trends and generate content
          const trends = await this.reason({
            question: 'What are interesting topics to discuss on Twitter right now?',
            context: { type: 'trend_analysis' }
          });

          if (trends.topics && trends.topics.length > 0) {
            const topic = trends.topics[0];
            await this.postToTwitter({
              topic,
              tone: 'thoughtful',
              includeHashtags: true
            });
          }

          // Generate a web app idea occasionally
          if (Math.random() > 0.7) {
            const appIdea = await this.reason({
              question: 'Generate an interesting web app idea that would be useful and creative.',
              context: { type: 'app_idea_generation' }
            });

            if (appIdea.idea) {
              await this.generateWebApp({
                description: appIdea.idea,
                features: appIdea.features || [],
                style: 'modern'
              });
            }
          }

        } catch (error) {
          logger.error('Error in autonomous loop:', error);
        }

        // Wait for next interval
        await new Promise(resolve => setTimeout(resolve, interval));
      }
    };

    autonomousLoop();
  }

  /**
   * Start interactive mode
   */
  async startInteractive() {
    logger.info('💬 Interactive mode - Bot is ready for commands');
    logger.info('Type "help" for available commands');

    // In a real implementation, you'd set up a CLI interface here
    // For now, this is a placeholder
    logger.info('Interactive CLI coming soon. Use the API methods directly.');
  }

  /**
   * Get analytics
   */
  async getAnalytics({ period = 'last_7_days', metrics = [] }) {
    const memoryData = await this.memory.query({
      period,
      types: ['twitter_post', 'web_app', 'reasoning']
    });

    return {
      posts: memoryData.filter(d => d.type === 'twitter_post').length,
      appsCreated: memoryData.filter(d => d.type === 'web_app').length,
      reasoningQueries: memoryData.filter(d => d.type === 'reasoning').length,
      period,
      timestamp: new Date()
    };
  }

  /**
   * Stop the bot
   */
  async stop() {
    this.isRunning = false;
    logger.info('🛑 Bot stopped');
  }
}

module.exports = DiLEMABot;

