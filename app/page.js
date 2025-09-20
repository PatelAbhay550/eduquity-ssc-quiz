'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-[#f8fafc] relative">
      {/* Top Fade Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e2e8f0 1px, transparent 1px),
            linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
          `,
          backgroundSize: "20px 30px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)",
        }}
      />
      
      {/* Content Container */}
      <div className="relative z-10">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Eduquity</h1>
                <p className="text-sm text-teal-600">SSC Quiz Platform</p>
              </div>
            </div>
            <a
              href="https://github.com/PatelAbhay550/eduquity-ssc-quiz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <span>⭐</span>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            Live Demo Available
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to
            <span className="block bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Eduquity SSC Quiz
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Experience the most advanced SSC examination platform. Practice with real exam interface, 
            live proctoring features, and comprehensive question banks designed for SSC aspirants.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/ssc-quiz"
              className="bg-gradient-to-r from-teal-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Try Demo Quiz →
            </Link>
            <a
              href="https://github.com/PatelAbhay550/eduquity-ssc-quiz"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
            >
              View Source Code
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Real Exam Interface</h3>
            <p className="text-gray-600">
              Experience the exact same interface used in actual SSC examinations with timer, 
              question navigation, and review functionality.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <span className="text-2xl">📹</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Live Proctoring</h3>
            <p className="text-gray-600">
              Advanced proctoring features with camera monitoring to simulate real exam conditions 
              and ensure test integrity.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Comprehensive Practice</h3>
            <p className="text-gray-600">
              Complete question banks covering all SSC exam patterns including General Knowledge, 
              Reasoning, and Quantitative Aptitude.
            </p>
          </div>
        </div>

        {/* Demo Information */}
        <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience SSC Quiz?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Our demo includes a complete SSC General Knowledge quiz with 5 sample questions, 
            live timer, camera proctoring, and all the features of a real examination.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <h4 className="font-semibold text-lg mb-2">🎮 Interactive Demo</h4>
              <p className="opacity-90">Complete quiz experience with real questions and timer</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <h4 className="font-semibold text-lg mb-2">🔒 Secure Environment</h4>
              <p className="opacity-90">Camera monitoring and anti-cheating features</p>
            </div>
          </div>

          <Link
            href="/ssc-quiz"
            className="inline-block bg-white text-teal-600 px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Start Demo Quiz Now
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 text-center">
          <div className="flex items-center justify-center space-x-6 mb-4">
            <a
              href="https://github.com/PatelAbhay550/eduquity-ssc-quiz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-teal-600 transition-colors"
            >
              GitHub Repository
            </a>
            <span className="text-gray-300">•</span>
            <Link href="/ssc-quiz" className="text-gray-600 hover:text-teal-600 transition-colors">
              Demo Quiz
            </Link>
          </div>
          <p className="text-gray-500">
            © 2025 Eduquity SSC Quiz Platform. Built for SSC exam preparation.
          </p>
        </footer>
      </main>
      </div>
    </div>
  );
}