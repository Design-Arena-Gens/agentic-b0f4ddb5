# AI Social Media Agents - Content & Lead Generation

An intelligent social media platform that uses AI agents to generate engaging content and identify organic lead generation opportunities.

## Features

### 🎨 Content Generator
- Multi-platform support (Twitter/X, LinkedIn, Instagram, Facebook, TikTok)
- Multiple content types (Educational, Promotional, Engagement, Story, Tips, News)
- Customizable tone (Professional, Casual, Inspiring, Humorous, Authoritative)
- AI-powered hashtag recommendations
- One-click copy and download

### 👥 Lead Generator
- Identify ideal prospects based on your niche
- Organic engagement strategies
- Platform-specific lead opportunities
- Relevance scoring
- Personalized outreach suggestions

### 📅 Content Calendar
- Schedule posts across platforms
- Visual weekly calendar view
- Time management for posts
- Easy content planning

## Getting Started

### Installation

```bash
npm install
```

### Environment Setup

Create a `.env.local` file:

```
OPENAI_API_KEY=your_openai_api_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 14
- **UI**: React with Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **AI Integration**: Ready for OpenAI API

## Usage

1. **Generate Content**: Select platform, content type, and tone. Enter your topic and let AI create engaging posts
2. **Find Leads**: Define your niche and target audience to discover organic engagement opportunities
3. **Schedule Posts**: Plan your content calendar and maintain consistency

## Deployment

Deploy to Vercel:

```bash
vercel deploy --prod
```

## License

MIT
