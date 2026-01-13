import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { platform, contentType, tone, topic } = await req.json()

    // Simulated AI generation (replace with actual OpenAI API call if API key is available)
    const content = generateMockContent(platform, contentType, tone, topic)
    const hashtags = generateHashtags(topic, platform)

    return NextResponse.json({ content, hashtags })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}

function generateMockContent(platform: string, contentType: string, tone: string, topic: string): string {
  const templates: Record<string, string[]> = {
    'Twitter/X': [
      `🚀 ${topic}\n\nHere's what you need to know:\n\n✓ Key insight #1\n✓ Key insight #2\n✓ Key insight #3\n\nWhat's your take on this?`,
      `${topic} - a thread 🧵\n\n1/ Let me break this down for you...\n\n2/ The most important thing to understand is...\n\n3/ Here's how you can apply this today:`,
    ],
    'LinkedIn': [
      `${topic}\n\nAfter years in the industry, I've learned that:\n\n→ Point 1: [Key insight]\n→ Point 2: [Strategic approach]\n→ Point 3: [Actionable takeaway]\n\nWhat strategies have worked for you? Let's discuss in the comments.`,
      `3 lessons I learned about ${topic}:\n\n1. [First lesson]\n2. [Second lesson]\n3. [Third lesson]\n\nThe bottom line? Success comes from consistent action.\n\nWhat would you add to this list?`,
    ],
    'Instagram': [
      `${topic} ✨\n\nSwipe to learn more! 👉\n\nSave this for later and share with someone who needs to see this! 💫\n\nDouble tap if you agree! ❤️`,
      `Ready to transform your approach to ${topic}?\n\nHere's your guide:\n\n🎯 Step 1: [Action]\n🎯 Step 2: [Action]\n🎯 Step 3: [Action]\n\nTag a friend who needs this!`,
    ],
    'Facebook': [
      `Let's talk about ${topic}! 🌟\n\nI've been seeing a lot of questions about this lately, so here's my perspective:\n\n[Key point 1]\n[Key point 2]\n[Key point 3]\n\nWhat do you think? Drop your thoughts in the comments below! 👇`,
    ],
    'TikTok': [
      `POV: You finally understand ${topic} 😎\n\n#1 - Mind blown moment\n#2 - The game changer\n#3 - What you need to do NOW\n\nLike and follow for more! 🔥`,
    ],
  }

  const platformTemplates = templates[platform] || templates['Twitter/X']
  const template = platformTemplates[Math.floor(Math.random() * platformTemplates.length)]

  return template
}

function generateHashtags(topic: string, platform: string): string[] {
  const words = topic.toLowerCase().split(' ')
  const baseHashtags = words
    .filter(word => word.length > 3)
    .slice(0, 3)
    .map(word => `#${word.replace(/[^a-z0-9]/gi, '')}`)

  const platformSpecific: Record<string, string[]> = {
    'Twitter/X': ['#Twitter', '#SocialMedia', '#ContentCreation'],
    'LinkedIn': ['#LinkedIn', '#ProfessionalDevelopment', '#CareerGrowth'],
    'Instagram': ['#InstaGood', '#Viral', '#Trending'],
    'Facebook': ['#Facebook', '#Community', '#Engagement'],
    'TikTok': ['#TikTok', '#ForYou', '#Viral'],
  }

  return [...baseHashtags, ...(platformSpecific[platform] || [])].slice(0, 5)
}
