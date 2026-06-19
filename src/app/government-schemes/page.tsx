"use client";

/**
 * Government Schemes Page
 * Displays all government schemes with search and filter functionality
 */

import { useState, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import Card from "@/components/Card";
import schemes from "@/data/government-schemes.json";

export default function GovernmentSchemesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories from data
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(schemes.map((s) => s.category))];
    return cats;
  }, []);

  // Filter schemes based on search and category
  const filteredSchemes = useMemo(() => {
    return schemes.filter((scheme) => {
      const matchesSearch =
        scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.eligibility.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "All" || scheme.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Page Header */}
      <div className="text-center mb-12">
        <span className="text-6xl mb-4 block">🏛️</span>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Government Schemes
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Discover various government schemes and benefits available for citizens. 
          Find the right scheme for your needs.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar 
          placeholder="Search government schemes..." 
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
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
        Showing {filteredSchemes.length} of {schemes.length} schemes
      </p>

      {/* Schemes Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
          <span className="text-6xl mb-4 block">🔍</span>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No schemes found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme) => (
            <Card
              key={scheme.id}
              icon={scheme.icon}
              title={scheme.title}
              description={scheme.description}
              category={scheme.category}
            >
              <div className="space-y-3">
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-medium mb-1">
                    Eligibility
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {scheme.eligibility}
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded-lg">
                  <p className="text-xs text-green-600 dark:text-green-400 uppercase font-medium mb-1">
                    Benefit
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    {scheme.benefit}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
