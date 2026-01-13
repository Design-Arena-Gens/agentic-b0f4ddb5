'use client'

import { useState } from 'react'
import { Users, Target, TrendingUp, Search } from 'lucide-react'

interface Lead {
  id: string
  name: string
  platform: string
  engagement: string
  relevance: number
  suggestion: string
}

export default function LeadGenerator() {
  const [niche, setNiche] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [interests, setInterests] = useState('')
  const [leads, setLeads] = useState<Lead[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const generateLeads = async () => {
    if (!niche.trim() || !targetAudience.trim()) return

    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche, targetAudience, interests }),
      })

      const data = await response.json()
      setLeads(data.leads)
    } catch (error) {
      console.error('Error generating leads:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Users className="w-8 h-8 text-blue-600" />
        <h2 className="text-3xl font-bold dark:text-white">AI Lead Generator</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">Your Niche / Industry</label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g., Digital Marketing, Fitness Coaching, SaaS..."
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">Target Audience</label>
          <input
            type="text"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            placeholder="e.g., Small business owners, Tech founders, Content creators..."
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">Interests / Keywords (Optional)</label>
          <input
            type="text"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="e.g., AI, growth hacking, productivity..."
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
      </div>

      <button
        onClick={generateLeads}
        disabled={isGenerating || !niche.trim() || !targetAudience.trim()}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <Search className="w-5 h-5 animate-pulse" />
            Finding Leads...
          </>
        ) : (
          <>
            <Target className="w-5 h-5" />
            Generate Lead Opportunities
          </>
        )}
      </button>

      {leads.length > 0 && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold dark:text-white">Lead Opportunities</h3>
            <span className="text-sm text-gray-600 dark:text-gray-400">{leads.length} leads found</span>
          </div>

          <div className="space-y-3">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 p-5 rounded-lg border border-blue-200 dark:border-gray-500"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-lg dark:text-white">{lead.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{lead.platform}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">
                      <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-medium text-green-700 dark:text-green-300">
                        {lead.relevance}% match
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-medium">Engagement:</span> {lead.engagement}
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-3 rounded border-l-4 border-purple-500">
                  <p className="text-sm font-medium text-purple-700 dark:text-purple-300 mb-1">
                    Engagement Strategy:
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{lead.suggestion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-700">
        <h4 className="font-semibold mb-2 text-yellow-900 dark:text-yellow-200">Organic Lead Generation Tips</h4>
        <ul className="text-sm text-yellow-800 dark:text-yellow-300 space-y-1 list-disc list-inside">
          <li>Engage authentically - comment with value, not sales pitches</li>
          <li>Share helpful content consistently in your niche</li>
          <li>Join relevant conversations and communities</li>
          <li>Build relationships before making offers</li>
          <li>Use AI suggestions as starting points, personalize your approach</li>
        </ul>
      </div>
    </div>
  )
}
