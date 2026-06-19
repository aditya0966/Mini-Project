"use client";

/**
 * Scholarships Page
 * Displays all scholarships with search and filter functionality
 */

import { useState, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import Card from "@/components/Card";
import scholarships from "@/data/scholarships.json";

export default function ScholarshipsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories from data
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(scholarships.map((s) => s.category))];
    return cats;
  }, []);

  // Filter scholarships based on search and category
  const filteredScholarships = useMemo(() => {
    return scholarships.filter((scholarship) => {
      const matchesSearch =
        scholarship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scholarship.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scholarship.eligibility.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "All" || scholarship.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Page Header */}
      <div className="text-center mb-12">
        <span className="text-6xl mb-4 block">🎓</span>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Scholarships
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Find scholarships for students at all levels of education. 
          Don&apos;t miss out on financial support for your studies.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar 
          placeholder="Search scholarships..." 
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
                ? "bg-green-600 text-white shadow-md"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
        Showing {filteredScholarships.length} of {scholarships.length} scholarships
      </p>

      {/* Scholarships Grid */}
      {filteredScholarships.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
          <span className="text-6xl mb-4 block">🔍</span>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No scholarships found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScholarships.map((scholarship) => (
            <Card
              key={scholarship.id}
              icon={scholarship.icon}
              title={scholarship.title}
              description={scholarship.description}
              category={scholarship.category}
            >
              <div className="space-y-3">
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-medium mb-1">
                    Eligibility
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {scholarship.eligibility}
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded-lg">
                  <p className="text-xs text-green-600 dark:text-green-400 uppercase font-medium mb-1">
                    Benefit
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    {scholarship.benefit}
                  </p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/30 p-3 rounded-lg">
                  <p className="text-xs text-yellow-600 dark:text-yellow-400 uppercase font-medium mb-1">
                    Deadline
                  </p>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    {scholarship.deadline}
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
