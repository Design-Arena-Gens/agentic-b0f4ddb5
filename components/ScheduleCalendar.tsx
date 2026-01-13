'use client'

import { useState } from 'react'
import { Calendar, Clock, Plus, Trash2 } from 'lucide-react'
import { format, addDays, startOfWeek } from 'date-fns'

interface ScheduledPost {
  id: string
  content: string
  platform: string
  scheduledDate: Date
  time: string
}

export default function ScheduleCalendar() {
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newPost, setNewPost] = useState({
    content: '',
    platform: 'Twitter/X',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '09:00',
  })

  const addScheduledPost = () => {
    if (!newPost.content.trim()) return

    const post: ScheduledPost = {
      id: Date.now().toString(),
      content: newPost.content,
      platform: newPost.platform,
      scheduledDate: new Date(newPost.date),
      time: newPost.time,
    }

    setScheduledPosts([...scheduledPosts, post])
    setNewPost({
      content: '',
      platform: 'Twitter/X',
      date: format(new Date(), 'yyyy-MM-dd'),
      time: '09:00',
    })
    setShowAddForm(false)
  }

  const deletePost = (id: string) => {
    setScheduledPosts(scheduledPosts.filter((post) => post.id !== id))
  }

  const weekStart = startOfWeek(new Date())
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Calendar className="w-8 h-8 text-green-600" />
          <h2 className="text-3xl font-bold dark:text-white">Content Calendar</h2>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Schedule Post
        </button>
      </div>

      {showAddForm && (
        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg border-2 border-green-200 dark:border-green-700">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Schedule New Post</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 dark:text-gray-300">Content</label>
              <textarea
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                placeholder="Enter your post content..."
                className="w-full p-3 border rounded-lg h-24 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Platform</label>
                <select
                  value={newPost.platform}
                  onChange={(e) => setNewPost({ ...newPost, platform: e.target.value })}
                  className="w-full p-3 border rounded-lg dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                >
                  <option>Twitter/X</option>
                  <option>LinkedIn</option>
                  <option>Instagram</option>
                  <option>Facebook</option>
                  <option>TikTok</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Date</label>
                <input
                  type="date"
                  value={newPost.date}
                  onChange={(e) => setNewPost({ ...newPost, date: e.target.value })}
                  className="w-full p-3 border rounded-lg dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Time</label>
                <input
                  type="time"
                  value={newPost.time}
                  onChange={(e) => setNewPost({ ...newPost, time: e.target.value })}
                  className="w-full p-3 border rounded-lg dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={addScheduledPost}
                className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700"
              >
                Schedule
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-white py-2 px-6 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Week View */}
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day) => (
          <div
            key={day.toISOString()}
            className="bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 min-h-[150px]"
          >
            <div className="font-semibold text-center mb-2 dark:text-white">
              {format(day, 'EEE')}
              <div className="text-sm text-gray-500 dark:text-gray-400">{format(day, 'MMM d')}</div>
            </div>
            <div className="space-y-2">
              {scheduledPosts
                .filter((post) => format(post.scheduledDate, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'))
                .map((post) => (
                  <div
                    key={post.id}
                    className="bg-green-100 dark:bg-green-900/30 p-2 rounded text-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-green-800 dark:text-green-200">{post.time}</span>
                      <button
                        onClick={() => deletePost(post.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-gray-700 dark:text-gray-300 truncate">{post.content}</div>
                    <div className="text-gray-500 dark:text-gray-400 mt-1">{post.platform}</div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Posts List */}
      {scheduledPosts.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4 dark:text-white">All Scheduled Posts</h3>
          <div className="space-y-3">
            {scheduledPosts
              .sort((a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime())
              .map((post) => (
                <div
                  key={post.id}
                  className="bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 flex items-start justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                        {post.platform}
                      </span>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4" />
                        {format(post.scheduledDate, 'MMM d, yyyy')} at {post.time}
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{post.content}</p>
                  </div>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="ml-4 text-red-600 hover:text-red-800 p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
