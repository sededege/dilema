/**
 * Task Scheduler
 * Handles scheduled tasks and cron jobs
 */

const cron = require('node-cron');
const { logger } = require('../utils/logger');

class TaskScheduler {
  constructor() {
    this.tasks = new Map();
    this.cronJobs = new Map();
  }

  /**
   * Schedule a one-time task
   */
  async schedule({ type, executeAt, data, handler }) {
    const now = new Date();
    const executeTime = new Date(executeAt);
    const delay = executeTime.getTime() - now.getTime();

    if (delay < 0) {
      throw new Error('Scheduled time must be in the future');
    }

    const taskId = `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const timeout = setTimeout(async () => {
      try {
        logger.info(`Executing scheduled task: ${type}`);
        await handler(data);
        this.tasks.delete(taskId);
      } catch (error) {
        logger.error(`Error executing scheduled task ${taskId}:`, error);
      }
    }, delay);

    this.tasks.set(taskId, {
      type,
      executeAt,
      timeout,
      handler,
      data
    });

    logger.info(`Task scheduled: ${taskId} for ${executeAt}`);
    return taskId;
  }

  /**
   * Schedule a recurring cron task
   */
  scheduleCron({ name, cronExpression, handler }) {
    if (this.cronJobs.has(name)) {
      this.cancelCron(name);
    }

    const job = cron.schedule(cronExpression, async () => {
      try {
        logger.info(`Executing cron job: ${name}`);
        await handler();
      } catch (error) {
        logger.error(`Error executing cron job ${name}:`, error);
      }
    });

    this.cronJobs.set(name, job);
    logger.info(`Cron job scheduled: ${name} with expression ${cronExpression}`);
    return name;
  }

  /**
   * Cancel a scheduled task
   */
  cancel(taskId) {
    const task = this.tasks.get(taskId);
    if (task) {
      clearTimeout(task.timeout);
      this.tasks.delete(taskId);
      logger.info(`Task cancelled: ${taskId}`);
      return true;
    }
    return false;
  }

  /**
   * Cancel a cron job
   */
  cancelCron(name) {
    const job = this.cronJobs.get(name);
    if (job) {
      job.stop();
      this.cronJobs.delete(name);
      logger.info(`Cron job cancelled: ${name}`);
      return true;
    }
    return false;
  }

  /**
   * Get all scheduled tasks
   */
  getTasks() {
    return Array.from(this.tasks.entries()).map(([id, task]) => ({
      id,
      type: task.type,
      executeAt: task.executeAt
    }));
  }

  /**
   * Get all cron jobs
   */
  getCronJobs() {
    return Array.from(this.cronJobs.keys());
  }

  /**
   * Clear all tasks
   */
  clear() {
    this.tasks.forEach((task, id) => {
      clearTimeout(task.timeout);
    });
    this.tasks.clear();

    this.cronJobs.forEach((job, name) => {
      job.stop();
    });
    this.cronJobs.clear();

    logger.info('All tasks cleared');
  }
}

module.exports = TaskScheduler;

