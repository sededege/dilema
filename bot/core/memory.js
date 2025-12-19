/**
 * Memory System
 * Stores and retrieves context for the bot
 */

const fs = require('fs-extra');
const path = require('path');
const { logger } = require('../utils/logger');

class Memory {
  constructor() {
    this.memoryPath = path.join(__dirname, '../../data/memory.json');
    this.memories = [];
  }

  async initialize() {
    try {
      await fs.ensureDir(path.dirname(this.memoryPath));
      
      if (await fs.pathExists(this.memoryPath)) {
        const data = await fs.readJson(this.memoryPath);
        this.memories = data.memories || [];
        logger.info(`Loaded ${this.memories.length} memories`);
      } else {
        this.memories = [];
        await this.save();
      }
    } catch (error) {
      logger.error('Failed to initialize memory:', error);
      this.memories = [];
    }
  }

  async save() {
    try {
      await fs.writeJson(this.memoryPath, {
        memories: this.memories,
        lastUpdated: new Date().toISOString()
      }, { spaces: 2 });
    } catch (error) {
      logger.error('Failed to save memory:', error);
    }
  }

  async store({ type, ...data }) {
    const memory = {
      id: this.generateId(),
      type,
      ...data,
      timestamp: new Date().toISOString()
    };

    this.memories.push(memory);
    
    // Keep only last 1000 memories to prevent unbounded growth
    if (this.memories.length > 1000) {
      this.memories = this.memories.slice(-1000);
    }

    await this.save();
    return memory;
  }

  async retrieve(key) {
    return this.memories.find(m => m.key === key);
  }

  async query({ period, types = [] }) {
    let filtered = [...this.memories];

    // Filter by type
    if (types.length > 0) {
      filtered = filtered.filter(m => types.includes(m.type));
    }

    // Filter by period
    if (period) {
      const cutoffDate = this.getCutoffDate(period);
      filtered = filtered.filter(m => new Date(m.timestamp) >= cutoffDate);
    }

    return filtered;
  }

  async getRelevantContext(query, limit = 5) {
    // Simple keyword matching for relevance
    const queryLower = query.toLowerCase();
    const queryWords = queryLower.split(/\s+/);

    const scored = this.memories.map(memory => {
      const content = JSON.stringify(memory).toLowerCase();
      let score = 0;
      
      queryWords.forEach(word => {
        if (content.includes(word)) {
          score += 1;
        }
      });

      return { memory, score };
    });

    scored.sort((a, b) => b.score - a.score);
    
    return scored
      .filter(item => item.score > 0)
      .slice(0, limit)
      .map(item => item.memory);
  }

  getCutoffDate(period) {
    const now = new Date();
    
    switch (period) {
      case 'last_24_hours':
        return new Date(now - 24 * 60 * 60 * 1000);
      case 'last_7_days':
        return new Date(now - 7 * 24 * 60 * 60 * 1000);
      case 'last_30_days':
        return new Date(now - 30 * 24 * 60 * 60 * 1000);
      default:
        return new Date(0);
    }
  }

  generateId() {
    return `mem_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async clear() {
    this.memories = [];
    await this.save();
    logger.info('Memory cleared');
  }
}

module.exports = Memory;

