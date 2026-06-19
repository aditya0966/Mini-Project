"use client";

/**
 * Home Page
 * Landing page with hero section, search, and feature cards
 * Shows quick access to all sections
 */

import { useState } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";

// All data imports for search functionality
import governmentSchemes from "@/data/government-schemes.json";
import scholarships from "@/data/scholarships.json";
import careerTips from "@/data/career-tips.json";
import healthTips from "@/data/health-tips.json";
import emergencyContacts from "@/data/emergency-contacts.json";

// Feature sections for the homepage
const features = [
  {
    title: "Government Schemes",
    description: "Discover various government schemes and benefits available for citizens.",
    icon: "🏛️",
    href: "/government-schemes",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Scholarships",
    description: "Find scholarships for students at all levels of education.",
    icon: "🎓",
    href: "/scholarships",
    color: "from-green-500 to-green-600",
  },
  {
    title: "Career Tips",
    description: "Get expert advice on building a successful career.",
    icon: "💼",
    href: "/career-tips",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Health Tips",
    description: "Learn about maintaining good health and wellness.",
    icon: "❤️",
    href: "/health-tips",
    color: "from-red-500 to-red-600",
  },
  {
    title: "Emergency Contacts",
    description: "Quick access to important emergency numbers.",
    icon: "🚨",
    href: "/emergency-contacts",
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "About Us",
    description: "Learn more about our mission and team.",
    icon: "ℹ️",
    href: "/about",
    color: "from-teal-500 to-teal-600",
  },
];

// Type for search results
type SearchResult = {
  type: string;
  title: string;
  description: string;
  icon: string;
  href: string;
};

export default function HomePage() {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Handle search across all data
  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const lowerQuery = query.toLowerCase();

    // Search through all data sources
    const results: SearchResult[] = [];

    // Search government schemes
    governmentSchemes.forEach((scheme) => {
      if (
        scheme.title.toLowerCase().includes(lowerQuery) ||
        scheme.description.toLowerCase().includes(lowerQuery) ||
        scheme.category.toLowerCase().includes(lowerQuery)
      ) {
        results.push({
          type: "Government Schemes",
          title: scheme.title,
          description: scheme.description,
          icon: scheme.icon,
          href: "/government-schemes",
        });
      }
    });

    // Search scholarships
    scholarships.forEach((scholarship) => {
      if (
        scholarship.title.toLowerCase().includes(lowerQuery) ||
        scholarship.description.toLowerCase().includes(lowerQuery) ||
        scholarship.category.toLowerCase().includes(lowerQuery)
      ) {
        results.push({
          type: "Scholarships",
          title: scholarship.title,
          description: scholarship.description,
          icon: scholarship.icon,
          href: "/scholarships",
        });
      }
    });

    // Search career tips
    careerTips.forEach((tip) => {
      if (
        tip.title.toLowerCase().includes(lowerQuery) ||
        tip.description.toLowerCase().includes(lowerQuery) ||
        tip.category.toLowerCase().includes(lowerQuery)
      ) {
        results.push({
          type: "Career Tips",
          title: tip.title,
          description: tip.description,
          icon: tip.icon,
          href: "/career-tips",
        });
      }
    });

    // Search health tips
    healthTips.forEach((tip) => {
      if (
        tip.title.toLowerCase().includes(lowerQuery) ||
        tip.description.toLowerCase().includes(lowerQuery) ||
        tip.category.toLowerCase().includes(lowerQuery)
      ) {
        results.push({
          type: "Health Tips",
          title: tip.title,
          description: tip.description,
          icon: tip.icon,
          href: "/health-tips",
        });
      }
    });

    // Search emergency contacts
    emergencyContacts.forEach((contact) => {
      if (
        contact.name.toLowerCase().includes(lowerQuery) ||
        contact.description.toLowerCase().includes(lowerQuery) ||
        contact.category.toLowerCase().includes(lowerQuery) ||
        contact.number.includes(lowerQuery)
      ) {
        results.push({
          type: "Emergency Contacts",
          title: `${contact.name} - ${contact.number}`,
          description: contact.description,
          icon: contact.icon,
          href: "/emergency-contacts",
        });
      }
    });

    setSearchResults(results);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-yellow-300">Local Info Portal</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Your one-stop destination for government schemes, scholarships, 
            career tips, health advice, and emergency contacts.
          </p>
          
          {/* Search Bar */}
          <SearchBar 
            placeholder="Search schemes, scholarships, tips, contacts..." 
            onSearch={handleSearch} 
          />
        </div>
      </section>

      {/* Search Results Section */}
      {isSearching && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            🔍 Search Results ({searchResults.length} found)
          </h2>
          
          {searchResults.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
              <span className="text-6xl mb-4 block">😕</span>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No results found. Try different keywords.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((result, index) => (
                <Link
                  key={index}
                  href={result.href}
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-start space-x-4">
                    <span className="text-3xl">{result.icon}</span>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {result.type}
                      </span>
                      <h3 className="font-bold text-gray-900 dark:text-white truncate">
                        {result.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {result.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Features Grid */}
      {!isSearching && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Explore Our Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                href={feature.href}
                className="animate-stagger group"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 h-full">
                  {/* Icon with gradient background */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                  
                  {/* Learn More Link */}
                  <div className="mt-4 text-blue-600 dark:text-blue-400 font-medium flex items-center">
                    Learn More 
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Quick Stats Section */}
      {!isSearching && (
        <section className="bg-gray-100 dark:bg-gray-800 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <span className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {governmentSchemes.length}+
                </span>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Govt Schemes</p>
              </div>
              <div>
                <span className="text-4xl font-bold text-green-600 dark:text-green-400">
                  {scholarships.length}+
                </span>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Scholarships</p>
              </div>
              <div>
                <span className="text-4xl font-bold text-purple-600 dark:text-purple-400">
                  {careerTips.length}+
                </span>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Career Tips</p>
              </div>
              <div>
                <span className="text-4xl font-bold text-orange-600 dark:text-orange-400">
                  {emergencyContacts.length}+
                </span>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Emergency Contacts</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
