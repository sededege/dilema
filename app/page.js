import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 font-sans">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-between py-16 px-8 sm:px-16">
        <div className="w-full flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="relative w-64 h-64 mb-4">
            <Image
              src="/logo.jpeg"
              alt="DiLEMA Bot Logo"
              fill
              className="rounded-full object-cover shadow-2xl border-4 border-white/20"
              priority
            />
          </div>

          {/* Title */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight">
              DiLEMA Bot
            </h1>
            <p className="text-xl sm:text-2xl text-blue-200 font-light">
              Digital Intelligence Learning & Execution Machine Assistant
            </p>
          </div>

          {/* Description */}
          <div className="max-w-2xl text-center space-y-4">
            <p className="text-lg text-blue-100 leading-relaxed">
              An advanced AI-powered bot capable of sophisticated reasoning, autonomous Twitter posting, 
              and dynamic web application generation. Built with Node.js, DiLEMA combines cutting-edge 
              AI reasoning capabilities with practical automation tools.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl mt-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🧠</div>
              <h3 className="text-white font-semibold mb-2">Advanced Reasoning</h3>
              <p className="text-blue-100 text-sm">Processes complex queries and makes intelligent decisions</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🐦</div>
              <h3 className="text-white font-semibold mb-2">Twitter Integration</h3>
              <p className="text-blue-100 text-sm">Automatically creates and posts thoughtful content</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🌐</div>
              <h3 className="text-white font-semibold mb-2">Web App Generation</h3>
              <p className="text-blue-100 text-sm">Dynamically creates web applications from descriptions</p>
            </div>
          </div>

          {/* Quick Start */}
          <div className="mt-12 w-full max-w-2xl">
            <div className="bg-black/30 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-white font-semibold text-xl mb-4">Quick Start</h2>
              <div className="space-y-3 font-mono text-sm">
                <div className="text-blue-200">
                  <span className="text-green-400">$</span> npm install
                </div>
                <div className="text-blue-200">
                  <span className="text-green-400">$</span> cp .env.example .env
                </div>
                <div className="text-blue-200">
                  <span className="text-green-400">$</span> npm run bot
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a
              href="https://github.com"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-blue-900 font-semibold transition-all hover:bg-blue-50 hover:scale-105 shadow-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
            <a
              href="/README.md"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 px-6 text-white font-semibold transition-all hover:bg-white/20 hover:scale-105"
            >
              Read Documentation
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
