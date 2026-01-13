'use client'

import { useState } from 'react'
import { Sparkles, Users, TrendingUp, Calendar, Download } from 'lucide-react'
import ContentGenerator from '@/components/ContentGenerator'
import LeadGenerator from '@/components/LeadGenerator'
import ScheduleCalendar from '@/components/ScheduleCalendar'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'content' | 'leads' | 'schedule'>('content')

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 text-purple-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              AI Social Media Agents
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Generate engaging content and leads organically with AI-powered agents
          </p>
        </header>

        <div className="max-w-6xl mx-auto">
          {/* Navigation Tabs */}
          <div className="flex gap-4 mb-8 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-lg">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-md transition-all ${
                activeTab === 'content'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              Content Generator
            </button>
            <button
              onClick={() => setActiveTab('leads')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-md transition-all ${
                activeTab === 'leads'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Users className="w-5 h-5" />
              Lead Generator
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-md transition-all ${
                activeTab === 'schedule'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Calendar className="w-5 h-5" />
              Content Calendar
            </button>
          </div>

          {/* Content Area */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8">
            {activeTab === 'content' && <ContentGenerator />}
            {activeTab === 'leads' && <LeadGenerator />}
            {activeTab === 'schedule' && <ScheduleCalendar />}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <Sparkles className="w-10 h-10 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-2 dark:text-white">AI Content Creation</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Generate engaging posts, captions, and hashtags for all major platforms
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <Users className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2 dark:text-white">Organic Lead Generation</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Identify and engage with your ideal audience authentically
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <TrendingUp className="w-10 h-10 text-green-600 mb-4" />
            <h3 className="text-xl font-bold mb-2 dark:text-white">Growth Analytics</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Track performance and optimize your social media strategy
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
