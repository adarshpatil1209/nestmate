'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUp, PenTool, Filter, ChevronRight } from 'lucide-react';

// Mock data for community posts
const mockPosts = [
  {
    id: '1',
    title: 'Best PGs near Symbiosis Pune with good WiFi',
    category: 'Housing Tips',
    author: 'Rahul S.',
    college: 'Symbiosis Pune',
    date: '2 days ago',
    preview: 'Looking for recommendations for PGs within 2km of Symbiosis campus. Need reliable WiFi for online classes...',
    upvotes: 24,
    categoryColor: 'bg-blue-100 text-blue-700'
  },
  {
    id: '2',
    title: 'Avoid these common PG scams in Bangalore',
    category: 'Safety',
    author: 'Priya M.',
    college: 'Christ University',
    date: '1 week ago',
    preview: 'Almost fell victim to a fake PG listing. Here are red flags to watch out for when searching for accommodation...',
    upvotes: 89,
    categoryColor: 'bg-red-100 text-red-700'
  },
  {
    id: '3',
    title: 'Food options near VIT Vellore campus',
    category: 'Food & Living',
    author: 'Aman K.',
    college: 'VIT Vellore',
    date: '3 days ago',
    preview: 'Compiled a list of budget-friendly mess and tiffin services near campus. Prices range from ₹3000-5000/month...',
    upvotes: 45,
    categoryColor: 'bg-green-100 text-green-700'
  },
  {
    id: '4',
    title: 'Roommate wanted for 2BHK near IIT Bombay',
    category: 'Roommates',
    author: 'Neha R.',
    college: 'IIT Bombay',
    date: '5 days ago',
    preview: 'Looking for a female roommate to share a 2BHK apartment. Rent is ₹8000 per person per month. Available from June...',
    upvotes: 12,
    categoryColor: 'bg-purple-100 text-purple-700'
  },
  {
    id: '5',
    title: 'Transportation guide for DTU Delhi students',
    category: 'Transportation',
    author: 'Karan S.',
    college: 'DTU Delhi',
    date: '4 days ago',
    preview: 'Complete guide on metro routes, bus stops, and auto-rickshaw fares from different areas to DTU campus...',
    upvotes: 67,
    categoryColor: 'bg-yellow-100 text-yellow-700'
  },
  {
    id: '6',
    title: 'Best libraries for studying near JNU Delhi',
    category: 'Study Spaces',
    author: 'Anjali P.',
    college: 'JNU Delhi',
    date: '1 day ago',
    preview: 'Found some amazing quiet libraries and study cafes near campus. Perfect for exam preparation...',
    upvotes: 34,
    categoryColor: 'bg-indigo-100 text-indigo-700'
  }
];

const categories = [
  { name: 'All', count: 156 },
  { name: 'Housing Tips', count: 45 },
  { name: 'Safety', count: 23 },
  { name: 'Food & Living', count: 38 },
  { name: 'Roommates', count: 19 },
  { name: 'Transportation', count: 15 },
  { name: 'Study Spaces', count: 16 }
];

export default function CommunityPageClient() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredPosts = selectedCategory === 'All' 
    ? mockPosts 
    : mockPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Student Community</h1>
              <p className="text-gray-600 mt-2">
                Real insights from students living near your college
              </p>
            </div>
            <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2">
              <PenTool className="w-4 h-4" />
              Write a Post
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Categories</h3>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden p-1 rounded hover:bg-gray-100"
                >
                  <Filter className="w-4 h-4" />
                </button>
              </div>
              
              <div className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-2`}>
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === category.name
                        ? 'bg-teal-50 text-teal-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{category.name}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Posts Feed */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                Showing {filteredPosts.length} posts in "{selectedCategory}"
              </p>
              <button className="text-teal-600 hover:text-teal-700 text-sm font-medium">
                <Filter className="w-4 h-4 inline mr-1" />
                More filters
              </button>
            </div>

            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.categoryColor}`}>
                          {post.category}
                        </span>
                        <span className="text-sm text-gray-500">{post.date}</span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-teal-600 cursor-pointer">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-3 line-clamp-2">
                        {post.preview}
                      </p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.college}</span>
                      </div>
                    </div>
                    
                    <button className="flex items-center gap-1 text-gray-400 hover:text-teal-600 transition-colors ml-4">
                      <ArrowUp className="w-4 h-4" />
                      <span className="text-sm font-medium">{post.upvotes}</span>
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t">
                    <button className="text-teal-600 hover:text-teal-700 text-sm font-medium flex items-center gap-1">
                      Read more
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    
                    <div className="flex items-center gap-4">
                      <button className="text-gray-400 hover:text-gray-600 text-sm">
                        Share
                      </button>
                      <button className="text-gray-400 hover:text-gray-600 text-sm">
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <button className="text-teal-600 hover:text-teal-700 font-medium">
                Load more posts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
