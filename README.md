# DiLEMA Bot 🤖

<div align="center">
  <img src="./public/logo.jpeg" alt="DiLEMA Bot Logo" width="400" />
  
  **An Advanced AI Reasoning Bot with Twitter Integration and Web App Generation**
</div>

---

## 🌟 Overview

**DiLEMA** (Digital Intelligence Learning & Execution Machine Assistant) is an advanced AI-powered bot capable of sophisticated reasoning, autonomous Twitter posting, and dynamic web application generation. Built with Node.js, DiLEMA combines cutting-edge AI reasoning capabilities with practical automation tools to create, think, and interact in the digital world.

### Key Features

- 🧠 **Advanced Reasoning Engine**: Processes complex queries, analyzes context, and makes intelligent decisions
- 🐦 **Twitter Integration**: Automatically creates and posts thoughtful content to Twitter
- 🌐 **Web App Generation**: Dynamically creates and deploys web applications based on natural language descriptions
- ⚡ **Node.js Execution**: Fast, scalable, and efficient server-side processing
- 🔄 **Autonomous Operation**: Can run continuously, making decisions and executing tasks independently
- 🎨 **Creative Capabilities**: Generates content, designs interfaces, and creates solutions from imagination

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Twitter Developer Account (for Twitter features)
- OpenAI API key or compatible AI service (for reasoning)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dilema
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your credentials:
   ```env
   # Twitter API Credentials
   TWITTER_API_KEY=your_api_key
   TWITTER_API_SECRET=your_api_secret
   TWITTER_ACCESS_TOKEN=your_access_token
   TWITTER_ACCESS_TOKEN_SECRET=your_access_token_secret
   TWITTER_BEARER_TOKEN=your_bearer_token
   
   # AI Service (OpenAI or compatible)
   OPENAI_API_KEY=your_openai_key
   
   # Bot Configuration
   BOT_NAME=DiLEMA
   POSTING_INTERVAL=3600000  # 1 hour in milliseconds
   REASONING_MODEL=gpt-4
   ```

4. **Run the bot**
   ```bash
   npm run bot
   ```

---

## 🏗️ Architecture

### Core Components

```
dilema/
├── bot/
│   ├── core/
│   │   ├── reasoning.js      # AI reasoning engine
│   │   ├── memory.js         # Context and memory management
│   │   └── decision.js       # Decision-making logic
│   ├── integrations/
│   │   ├── twitter.js        # Twitter API integration
│   │   └── webgen.js         # Web app generator
│   ├── tasks/
│   │   ├── scheduler.js      # Task scheduling
│   │   └── executor.js       # Task execution
│   └── index.js              # Main bot entry point
├── generated/                 # Generated web apps
├── app/                      # Next.js web interface
└── README.md
```

### Reasoning Engine

The DiLEMA bot uses an advanced reasoning engine that:

1. **Analyzes Context**: Understands the current situation, user intent, and available resources
2. **Generates Hypotheses**: Creates multiple potential solutions or approaches
3. **Evaluates Options**: Weighs pros and cons using logical frameworks
4. **Makes Decisions**: Selects the best course of action based on reasoning
5. **Learns from Outcomes**: Updates its understanding based on results

### Twitter Integration

The bot can autonomously:

- Generate thoughtful, contextually relevant tweets
- Schedule posts at optimal times
- Engage with trending topics intelligently
- Respond to mentions and direct messages
- Analyze engagement metrics to improve content

### Web App Generator

DiLEMA can create complete web applications by:

- Understanding natural language requirements
- Generating HTML, CSS, and JavaScript code
- Setting up project structures
- Creating responsive, modern UIs
- Deploying to various platforms

---

## 📖 Usage Examples

### Basic Reasoning

```javascript
const { DiLEMABot } = require('./bot');

const bot = new DiLEMABot();

// Ask the bot to reason about a problem
const result = await bot.reason({
  question: "What's the best approach to reduce carbon emissions in urban areas?",
  context: "Urban planning, technology, and policy"
});

console.log(result.reasoning);
console.log(result.recommendation);
```

### Twitter Posting

```javascript
// Generate and post a tweet
await bot.postToTwitter({
  topic: "AI and ethics",
  tone: "thoughtful",
  includeHashtags: true
});

// Schedule a post
await bot.scheduleTweet({
  content: "Exploring the future of AI...",
  scheduledTime: new Date('2024-12-25T10:00:00Z')
});
```

### Web App Generation

```javascript
// Generate a web app from description
const app = await bot.generateWebApp({
  description: "A todo list app with dark mode and local storage",
  features: ["add tasks", "mark complete", "delete tasks", "dark mode"],
  style: "modern"
});

console.log(`App generated at: ${app.path}`);
console.log(`Preview: ${app.previewUrl}`);
```

### Autonomous Operation

```javascript
// Start the bot in autonomous mode
await bot.start({
  mode: "autonomous",
  tasks: [
    "monitor_trends",
    "generate_content",
    "post_twitter",
    "create_apps"
  ],
  interval: 3600000 // 1 hour
});
```

---

## 🔧 Configuration

### Reasoning Models

DiLEMA supports multiple AI reasoning backends:

- **OpenAI GPT-4**: Advanced reasoning (default)
- **Claude (Anthropic)**: Alternative reasoning engine
- **Local Models**: Run on your own infrastructure

### Posting Strategies

Configure how the bot posts to Twitter:

```javascript
{
  frequency: "adaptive", // or "fixed", "trending"
  contentTypes: ["insights", "questions", "observations"],
  engagementThreshold: 0.7,
  maxPostsPerDay: 10
}
```

### Web App Templates

Choose from various templates:

- **Minimal**: Clean, simple designs
- **Modern**: Contemporary UI with animations
- **Corporate**: Professional business apps
- **Creative**: Artistic and experimental

---

## 🧪 Advanced Features

### Memory System

DiLEMA maintains context across sessions:

```javascript
// Store important information
await bot.memory.store({
  key: "user_preferences",
  value: { theme: "dark", language: "en" }
});

// Retrieve context
const context = await bot.memory.retrieve("user_preferences");
```

### Custom Reasoning Frameworks

Define your own reasoning patterns:

```javascript
bot.addReasoningFramework({
  name: "scientific_method",
  steps: [
    "observe",
    "hypothesize",
    "experiment",
    "analyze",
    "conclude"
  ]
});
```

### Plugin System

Extend DiLEMA with custom plugins:

```javascript
bot.use({
  name: "custom_integration",
  hooks: {
    beforeReason: async (context) => { /* ... */ },
    afterPost: async (result) => { /* ... */ }
  }
});
```

---

## 📊 Monitoring & Analytics

Track bot performance:

```javascript
// Get analytics
const stats = await bot.getAnalytics({
  period: "last_7_days",
  metrics: ["posts", "engagement", "apps_created", "reasoning_queries"]
});

console.log(stats);
```

---

## 🔒 Security & Best Practices

1. **API Keys**: Never commit API keys to version control
2. **Rate Limiting**: Respect API rate limits
3. **Content Moderation**: Review generated content before posting
4. **Error Handling**: Implement robust error handling
5. **Logging**: Maintain detailed logs for debugging

---

## 🛠️ Development

### Running in Development Mode

```bash
npm run dev        # Start Next.js dev server
npm run bot:dev    # Start bot in development mode
npm run bot:watch  # Watch mode with auto-reload
```

### Testing

```bash
npm test           # Run all tests
npm test:unit      # Unit tests
npm test:integration # Integration tests
```

### Building

```bash
npm run build      # Build Next.js app
npm run bot:build  # Build bot for production
```

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- Built with Next.js and Node.js
- Powered by advanced AI reasoning models
- Twitter API for social integration

---

## 📞 Support

For questions, issues, or contributions:

- Open an issue on GitHub
- Check the documentation
- Join our community discussions

---

<div align="center">
  <strong>Built with ❤️ by the DiLEMA Team</strong>
</div>
