/**
 * Logger Utility
 * Simple logging system with colors
 */

const chalk = require('chalk');

const logger = {
  info: (...args) => {
    console.log(chalk.blue('ℹ'), ...args);
  },
  
  success: (...args) => {
    console.log(chalk.green('✅'), ...args);
  },
  
  warn: (...args) => {
    console.log(chalk.yellow('⚠'), ...args);
  },
  
  error: (...args) => {
    console.error(chalk.red('❌'), ...args);
  },
  
  debug: (...args) => {
    if (process.env.DEBUG) {
      console.log(chalk.gray('🔍'), ...args);
    }
  }
};

module.exports = { logger };

