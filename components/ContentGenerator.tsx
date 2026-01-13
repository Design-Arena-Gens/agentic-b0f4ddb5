'use client'

import { useState } from 'react'
import { Sparkles, Copy, Download, RefreshCw } from 'lucide-react'

const platforms = ['Twitter/X', 'LinkedIn', 'Instagram', 'Facebook', 'TikTok']
const contentTypes = ['Educational', 'Promotional', 'Engagement', 'Story', 'Tips', 'News']
const tones = ['Professional', 'Casual', 'Inspiring', 'Humorous', 'Authoritative']

export default function ContentGenerator() {
  const [platform, setPlatform] = useState('Twitter/X')
  const [contentType, setContentType] = useState('Educational')
  const [tone, setTone] = useState('Professional')
  const [topic, setTopic] = useState('')
  const [generatedContent, setGeneratedContent] = useState('')
  const [hashtags, setHashtags] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const generateContent = async () => {
    if (!topic.trim()) return

    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, contentType, tone, topic }),
      })

      const data = await response.json()
      setGeneratedContent(data.content)
      setHashtags(data.hashtags)
    } catch (error) {
      console.error('Error generating content:', error)
      setGeneratedContent('Error generating content. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = () => {
    const fullContent = `${generatedContent}\n\n${hashtags.join(' ')}`
    navigator.clipboard.writeText(fullContent)
  }

  const downloadContent = () => {
    const fullContent = `${generatedContent}\n\n${hashtags.join(' ')}`
    const blob = new Blob([fullContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${platform}-${Date.now()}.txt`
    a.click()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-8 h-8 text-purple-600" />
        <h2 className="text-3xl font-bold dark:text-white">AI Content Generator</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">Platform</label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {platforms.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">Content Type</label>
          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {contentTypes.map((ct) => (
              <option key={ct} value={ct}>{ct}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">Tone</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {tones.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2 dark:text-gray-300">Topic / Description</label>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter your topic or what you want to talk about..."
          className="w-full p-3 border rounded-lg h-24 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>

      <button
        onClick={generateContent}
        disabled={isGenerating || !topic.trim()}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Content
          </>
        )}
      </button>

      {generatedContent && (
        <div className="mt-6 space-y-4">
          <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold dark:text-white">Generated Content</h3>
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                  title="Copy to clipboard"
                >
                  <Copy className="w-5 h-5 dark:text-white" />
                </button>
                <button
                  onClick={downloadContent}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                  title="Download"
                >
                  <Download className="w-5 h-5 dark:text-white" />
                </button>
              </div>
            </div>
            <p className="whitespace-pre-wrap dark:text-gray-300">{generatedContent}</p>
          </div>

          {hashtags.length > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2 dark:text-white">Recommended Hashtags</h4>
              <div className="flex flex-wrap gap-2">
                {hashtags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
