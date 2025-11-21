import { Link } from 'react-router-dom'

export default function TailwindDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            🎨 Tailwind CSS Demo
          </h1>
          <p className="text-xl text-white/90">
            Utility-first CSS framework for rapid UI development
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Card 1 - Gradient */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-2xl">⚡</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Lightning Fast
            </h2>
            <p className="text-gray-600">
              Build modern websites with utility classes that are optimized for performance and developer experience.
            </p>
          </div>

          {/* Card 2 - Responsive */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-2xl">📱</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Responsive Design
            </h2>
            <p className="text-gray-600">
              Every utility class can be applied conditionally at different breakpoints with responsive modifiers.
            </p>
          </div>

          {/* Card 3 - Customizable */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-2xl">🎨</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Fully Customizable
            </h2>
            <p className="text-gray-600">
              Customize colors, spacing, typography, and more through the tailwind.config.js file.
            </p>
          </div>

          {/* Card 4 - Dark Mode */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-2xl">🌙</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Dark Mode Ready
            </h2>
            <p className="text-gray-600">
              Built-in dark mode support with the dark: variant to style your site for dark mode.
            </p>
          </div>
        </div>

        {/* Interactive Elements */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Interactive Components</h3>
          
          <div className="space-y-4">
            {/* Buttons */}
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 active:scale-95 transition-all shadow-lg hover:shadow-xl">
                Primary Button
              </button>
              <button className="px-6 py-3 bg-white text-gray-800 rounded-lg hover:bg-gray-100 active:scale-95 transition-all shadow-lg hover:shadow-xl">
                Secondary Button
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 active:scale-95 transition-all shadow-lg hover:shadow-xl">
                Gradient Button
              </button>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                Success
              </span>
              <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                Warning
              </span>
              <span className="px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                Error
              </span>
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                Info
              </span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-white text-sm">
                <span>Progress</span>
                <span>75%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 h-full rounded-full w-3/4 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-gray-900 rounded-2xl shadow-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Example Code</h3>
          <pre className="text-green-400 text-sm overflow-x-auto">
            <code>{`<div className="bg-gradient-to-r from-blue-500 to-purple-600 
     rounded-lg shadow-xl p-6">
  <h2 className="text-2xl font-bold text-white">
    Hello Tailwind!
  </h2>
</div>`}</code>
          </pre>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-block px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100 active:scale-95 transition-all shadow-lg hover:shadow-xl"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
