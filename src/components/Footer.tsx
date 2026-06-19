/**
 * Footer Component
 * Simple footer with copyright and quick links
 */

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🏛️</span>
              <span className="font-bold text-xl">Local Info Portal</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your one-stop portal for government schemes, scholarships, 
              career tips, health advice, and emergency contacts.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/government-schemes" className="hover:text-white transition-colors">
                  Government Schemes
                </Link>
              </li>
              <li>
                <Link href="/scholarships" className="hover:text-white transition-colors">
                  Scholarships
                </Link>
              </li>
              <li>
                <Link href="/career-tips" className="hover:text-white transition-colors">
                  Career Tips
                </Link>
              </li>
              <li>
                <Link href="/health-tips" className="hover:text-white transition-colors">
                  Health Tips
                </Link>
              </li>
            </ul>
          </div>

          {/* Emergency Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Emergency Numbers</h3>
            <ul className="space-y-2 text-gray-400">
              <li>🚔 Police: 100</li>
              <li>🚒 Fire: 101</li>
              <li>🚑 Ambulance: 108</li>
              <li>📞 Emergency: 112</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Local Info Portal. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ for the community</p>
        </div>
      </div>
    </footer>
  );
}
