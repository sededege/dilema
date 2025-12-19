/**
 * Reasoning Engine
 * Handles AI-powered reasoning and decision making
 */

const OpenAI = require('openai');
const { logger } = require('../utils/logger');

class ReasoningEngine {
  constructor(config) {
    this.apiKey = config.apiKey;
    this.model = config.model || 'gpt-4';
    this.client = config.apiKey ? new OpenAI({ apiKey: config.apiKey }) : null;
  }

  /**
   * Main reasoning method
   */
  async think({ question, context = {}, options = {} }) {
    if (!this.client) {
      logger.warn('OpenAI client not initialized. Using fallback reasoning.');
      return this.fallbackReasoning(question, context);
    }

    try {
      const systemPrompt = this.buildSystemPrompt(context);
      const userPrompt = this.buildUserPrompt(question, context);

      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 1000
      });

      const content = response.choices[0].message.content;
      
      // Parse structured response if possible
      return this.parseResponse(content, question, context);

    } catch (error) {
      logger.error('Reasoning error:', error);
      return this.fallbackReasoning(question, context);
    }
  }

  /**
   * Build system prompt for reasoning
   */
  buildSystemPrompt(context) {
    return `You are DiLEMA, an advanced AI reasoning bot. Your purpose is to:
1. Analyze questions deeply and thoughtfully
2. Consider multiple perspectives
3. Provide well-reasoned conclusions
4. Generate creative and useful content
5. Make intelligent decisions

You have access to context about previous interactions and can learn from them.
Always be thoughtful, accurate, and helpful.`;
  }

  /**
   * Build user prompt
   */
  buildUserPrompt(question, context) {
    let prompt = `Question: ${question}\n\n`;

    if (context.botMemory && context.botMemory.length > 0) {
      prompt += `Relevant context from memory:\n`;
      context.botMemory.forEach((item, idx) => {
        prompt += `${idx + 1}. ${item.summary || item.content}\n`;
      });
      prompt += '\n';
    }

    if (context.type) {
      prompt += `Context type: ${context.type}\n`;
    }

    if (context.tone) {
      prompt += `Tone: ${context.tone}\n`;
    }

    prompt += `\nPlease provide a thoughtful, well-reasoned response.`;

    return prompt;
  }

  /**
   * Parse AI response into structured format
   */
  parseResponse(content, question, context) {
    // Try to extract structured data
    const result = {
      content,
      reasoning: content,
      recommendation: content,
      confidence: 0.8,
      timestamp: new Date()
    };

    // If it's a tweet generation request, extract just the tweet
    if (context.type === 'twitter_post' || question.includes('tweet')) {
      // Extract tweet content (remove explanations)
      const lines = content.split('\n');
      const tweetLine = lines.find(line => 
        line.length <= 280 && 
        !line.startsWith('Here') && 
        !line.startsWith('I') &&
        line.trim().length > 0
      );
      if (tweetLine) {
        result.content = tweetLine.trim();
        result.recommendation = tweetLine.trim();
      }
    }

    // Try to extract topics if it's a trend analysis
    if (context.type === 'trend_analysis') {
      const topics = [];
      const lines = content.split('\n');
      lines.forEach(line => {
        if (line.match(/^\d+\.|^[-*]/)) {
          const topic = line.replace(/^\d+\.|^[-*]\s*/, '').trim();
          if (topic.length > 0 && topic.length < 100) {
            topics.push(topic);
          }
        }
      });
      if (topics.length > 0) {
        result.topics = topics;
      }
    }

    // Try to extract app idea
    if (context.type === 'app_idea_generation') {
      const ideaMatch = content.match(/(?:idea|app|application):\s*(.+?)(?:\n|$)/i);
      if (ideaMatch) {
        result.idea = ideaMatch[1].trim();
      } else {
        // Take first substantial sentence
        const sentences = content.split(/[.!?]\s+/);
        if (sentences[0] && sentences[0].length > 20) {
          result.idea = sentences[0];
        }
      }

      // Extract features
      const features = [];
      const featureLines = content.match(/features?:?\s*([^\n]+)/i);
      if (featureLines) {
        featureLines[1].split(',').forEach(f => {
          const feature = f.trim();
          if (feature.length > 0) {
            features.push(feature);
          }
        });
      }
      if (features.length > 0) {
        result.features = features;
      }
    }

    return result;
  }

  /**
   * Fallback reasoning when AI is not available
   */
  fallbackReasoning(question, context) {
    logger.warn('Using fallback reasoning');
    
    return {
      content: `Based on the question "${question}", I would need to analyze this carefully. However, AI reasoning is currently unavailable.`,
      reasoning: 'Fallback mode - AI service not configured',
      recommendation: 'Please configure OpenAI API key for full reasoning capabilities',
      confidence: 0.3,
      timestamp: new Date()
    };
  }
}

module.exports = ReasoningEngine;

