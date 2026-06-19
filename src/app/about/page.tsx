/**
 * About Us Page
 * Information about the Local Info Portal and its mission
 */

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Page Header */}
      <div className="text-center mb-16">
        <span className="text-6xl mb-4 block">ℹ️</span>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          About Us
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Learn more about Local Info Portal and our mission to make 
          important information accessible to everyone.
        </p>
      </div>

      {/* Mission Section */}
      <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          🎯 Our Mission
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          Local Info Portal was created with a simple mission: to make important 
          information easily accessible to everyone in our community. We believe 
          that access to information about government schemes, educational 
          opportunities, career guidance, health tips, and emergency contacts 
          should not be a privilege but a right for all.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Our goal is to bridge the information gap and empower individuals 
          with the knowledge they need to make informed decisions about their 
          lives, careers, and well-being.
        </p>
      </section>

      {/* What We Offer Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          📦 What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <span className="text-4xl block mb-3">🏛️</span>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Government Schemes
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Comprehensive information about various government schemes 
              and benefits available to citizens.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <span className="text-4xl block mb-3">🎓</span>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Scholarships
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Information about scholarships for students at all levels, 
              including eligibility and deadlines.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <span className="text-4xl block mb-3">💼</span>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Career Tips
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Expert advice on resume building, interview preparation, 
              and career development.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <span className="text-4xl block mb-3">❤️</span>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Health Tips
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Practical health and wellness tips for a healthier, 
              happier life.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <span className="text-4xl block mb-3">🚨</span>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Emergency Contacts
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Quick access to important emergency numbers for 
              immediate assistance.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <span className="text-4xl block mb-3">🔍</span>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Search Functionality
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Easy-to-use search feature to quickly find the 
              information you need.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">
          ✨ Platform Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🌙</span>
            <div>
              <h3 className="font-bold">Dark Mode Support</h3>
              <p className="text-white/80 text-sm">
                Easy on your eyes with automatic dark mode that adapts to your preference.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <span className="text-2xl">📱</span>
            <div>
              <h3 className="font-bold">Fully Responsive</h3>
              <p className="text-white/80 text-sm">
                Works perfectly on all devices - desktop, tablet, and mobile.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <span className="text-2xl">⚡</span>
            <div>
              <h3 className="font-bold">Fast & Lightweight</h3>
              <p className="text-white/80 text-sm">
                Built with Next.js for blazing fast performance.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🎨</span>
            <div>
              <h3 className="font-bold">Modern Design</h3>
              <p className="text-white/80 text-sm">
                Clean, modern UI with smooth animations and transitions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          👥 Our Team
        </h2>
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            Local Info Portal is developed and maintained by a passionate team 
            of developers and content creators who believe in the power of 
            information to transform lives.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            We are constantly working to improve our platform and add new 
            features to better serve our community.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          📬 Get In Touch
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Have suggestions or want to contribute? We&apos;d love to hear from you!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-white dark:bg-gray-700 px-6 py-4 rounded-xl">
            <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
            <p className="font-medium text-gray-900 dark:text-white">info@localinfoportal.com</p>
          </div>
          <div className="bg-white dark:bg-gray-700 px-6 py-4 rounded-xl">
            <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
            <p className="font-medium text-gray-900 dark:text-white">+91 1800-XXX-XXXX</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-8 text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Ready to explore our platform?
        </p>
        <Link
          href="/"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-colors"
        >
          Go to Home Page →
        </Link>
      </section>
    </div>
  );
}
