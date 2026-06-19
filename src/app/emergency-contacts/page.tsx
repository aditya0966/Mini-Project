"use client";

/**
 * Emergency Contacts Page
 * Displays emergency contact numbers with search and filter functionality
 * Includes a prominent display of critical emergency numbers
 */

import { useState, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import emergencyContacts from "@/data/emergency-contacts.json";

export default function EmergencyContactsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories from data
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(emergencyContacts.map((c) => c.category))];
    return cats;
  }, []);

  // Filter contacts based on search and category
  const filteredContacts = useMemo(() => {
    return emergencyContacts.filter((contact) => {
      const matchesSearch =
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.number.includes(searchQuery) ||
        contact.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "All" || contact.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Critical emergency numbers for prominent display
  const criticalNumbers = emergencyContacts.filter((c) => 
    ["100", "101", "108", "112"].includes(c.number)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Page Header */}
      <div className="text-center mb-12">
        <span className="text-6xl mb-4 block">🚨</span>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Emergency Contacts
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Important emergency numbers you should always have handy. 
          Save these numbers for quick access during emergencies.
        </p>
      </div>

      {/* Critical Emergency Numbers - Prominent Display */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 mb-12 text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">
          🆘 Critical Emergency Numbers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {criticalNumbers.map((contact) => (
            <a
              key={contact.id}
              href={`tel:${contact.number}`}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-4 text-center transition-all"
            >
              <span className="text-3xl block mb-2">{contact.icon}</span>
              <p className="font-bold text-xl">{contact.number}</p>
              <p className="text-sm text-white/80">{contact.name}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar 
          placeholder="Search emergency contacts..." 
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
                ? "bg-orange-600 text-white shadow-md"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
        Showing {filteredContacts.length} of {emergencyContacts.length} contacts
      </p>

      {/* Contacts Grid */}
      {filteredContacts.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
          <span className="text-6xl mb-4 block">🔍</span>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No contacts found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700"
            >
              {/* Card Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{contact.icon}</span>
                  <span className="px-3 py-1 text-xs font-medium bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full">
                    {contact.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {contact.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {contact.description}
                </p>

                {/* Phone Number - Clickable */}
                <a
                  href={`tel:${contact.number}`}
                  className="flex items-center justify-center space-x-2 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl transition-colors"
                >
                  <span>📞</span>
                  <span className="text-xl tracking-wider">{contact.number}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Safety Tips */}
      <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <h3 className="font-bold text-blue-800 dark:text-blue-200 mb-3">
          📋 Emergency Tips
        </h3>
        <ul className="space-y-2 text-blue-700 dark:text-blue-300 text-sm">
          <li>• Keep your phone charged and accessible at all times</li>
          <li>• Share your location with trusted family members</li>
          <li>• Know the address of your nearest hospital and police station</li>
          <li>• Stay calm and speak clearly when calling for help</li>
        </ul>
      </div>
    </div>
  );
}
