import { NextRequest, NextResponse } from 'next/server'

interface Lead {
  id: string
  name: string
  platform: string
  engagement: string
  relevance: number
  suggestion: string
}

export async function POST(req: NextRequest) {
  try {
    const { niche, targetAudience, interests } = await req.json()

    // Simulated lead generation (replace with actual AI/API integration)
    const leads = generateMockLeads(niche, targetAudience, interests)

    return NextResponse.json({ leads })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate leads' },
      { status: 500 }
    )
  }
}

function generateMockLeads(niche: string, targetAudience: string, interests: string): Lead[] {
  const platforms = ['Twitter/X', 'LinkedIn', 'Instagram', 'Facebook', 'Reddit']
  const engagementTypes = [
    'Frequently posts about related topics',
    'High engagement with industry content',
    'Actively seeking solutions in this space',
    'Runs a community/group in this niche',
    'Regularly shares valuable insights',
  ]

  const suggestions = [
    `Comment on their recent post about ${niche} with a valuable insight. Don't pitch - add genuine value.`,
    `Share their content with your perspective. Tag them and start a conversation.`,
    `Answer their question with a detailed, helpful response. Build credibility first.`,
    `Send a personalized connection request mentioning their recent work on ${niche}.`,
    `Engage with 3-5 of their posts over the next week before reaching out directly.`,
    `Join their community and contribute value. Become known before making any offers.`,
    `Reference their content in your next post and tag them. Start building familiarity.`,
  ]

  return Array.from({ length: 8 }, (_, i) => ({
    id: `lead-${i + 1}`,
    name: `${targetAudience} Professional ${i + 1}`,
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    engagement: engagementTypes[Math.floor(Math.random() * engagementTypes.length)],
    relevance: Math.floor(75 + Math.random() * 25),
    suggestion: suggestions[Math.floor(Math.random() * suggestions.length)],
  }))
}
