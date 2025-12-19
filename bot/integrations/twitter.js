/**
 * Twitter Integration
 * Handles Twitter API interactions
 */

const { TwitterApi } = require('twitter-api-v2');
const { logger } = require('../utils/logger');

class TwitterIntegration {
  constructor(config) {
    this.config = config;
    this.client = null;
  }

  async initialize() {
    if (!this.config || !this.config.apiKey) {
      logger.warn('Twitter credentials not provided. Twitter features will be disabled.');
      return;
    }

    try {
      this.client = new TwitterApi({
        appKey: this.config.apiKey,
        appSecret: this.config.apiSecret,
        accessToken: this.config.accessToken,
        accessSecret: this.config.accessTokenSecret
      });

      // Test connection
      const me = await this.client.v2.me();
      logger.info(`✅ Twitter connected as: @${me.data.username}`);
    } catch (error) {
      logger.error('Failed to initialize Twitter:', error.message);
      this.client = null;
    }
  }

  async post(content) {
    if (!this.client) {
      throw new Error('Twitter client not initialized. Please provide Twitter API credentials.');
    }

    try {
      // Ensure content fits Twitter's limit
      if (content.length > 280) {
        content = content.substring(0, 277) + '...';
      }

      const tweet = await this.client.v2.tweet(content);
      logger.info(`✅ Tweet posted: ${tweet.data.id}`);
      
      return {
        id: tweet.data.id,
        text: tweet.data.text,
        url: `https://twitter.com/i/web/status/${tweet.data.id}`
      };
    } catch (error) {
      logger.error('Failed to post tweet:', error);
      throw error;
    }
  }

  async getTimeline(count = 10) {
    if (!this.client) {
      throw new Error('Twitter client not initialized');
    }

    try {
      const timeline = await this.client.v2.homeTimeline({ max_results: count });
      return timeline.data.data || [];
    } catch (error) {
      logger.error('Failed to get timeline:', error);
      throw error;
    }
  }

  async search(query, count = 10) {
    if (!this.client) {
      throw new Error('Twitter client not initialized');
    }

    try {
      const results = await this.client.v2.search(query, { max_results: count });
      return results.data.data || [];
    } catch (error) {
      logger.error('Failed to search tweets:', error);
      throw error;
    }
  }

  isInitialized() {
    return this.client !== null;
  }
}

module.exports = TwitterIntegration;

