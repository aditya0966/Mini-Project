"use client";

/**
 * Career Tips Page
 * Displays career advice and tips with search and filter functionality
 */

import { useState, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import Card from "@/components/Card";
import careerTips from "@/data/career-tips.json";

export default function CareerTipsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories from data
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(careerTips.map((t) => t.category))];
    return cats;
  }, []);

  // Filter tips based on search and category
  const filteredTips = useMemo(() => {
    return careerTips.filter((tip) => {
      const matchesSearch =
        tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tip.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tip.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "All" || tip.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Page Header */}
      <div className="text-center mb-12">
        <span className="text-6xl mb-4 block">💼</span>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Career Tips
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Get expert advice on building a successful career. 
          From resume building to interview preparation, we&apos;ve got you covered.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar 
          placeholder="Search career tips..." 
          onSearch={setSearchQuery} 
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? "bg-purple-600 text-white shadow-md"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
        Showing {filteredTips.length} of {careerTips.length} tips
      </p>

      {/* Tips Grid */}
      {filteredTips.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
          <span className="text-6xl mb-4 block">🔍</span>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No tips found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => (
            <Card
              key={tip.id}
              icon={tip.icon}
              title={tip.title}
              description={tip.description}
              category={tip.category}
            >
              {/* Tips List */}
              <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg">
                <p className="text-xs text-purple-600 dark:text-purple-400 uppercase font-medium mb-2">
                  Key Points
                </p>
                <ul className="space-y-2">
                  {tip.tips.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-purple-500 mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
