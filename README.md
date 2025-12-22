# 🎮 Interactive Gamified Portfolio

An interactive, gamified portfolio experience built with Next.js, TypeScript, and shadcn/ui. This isn't just a portfolio — it's a playground that keeps visitors engaged through game mechanics, unlockable content, and interactive features.

## ✨ Features

### 🤖 1. Gamified AI Chat Companion

- Personality-driven chatbot that knows your projects
- Contextual responses based on user journey mode
- Unlockable commands (`/skills`, `/projects`, `/architecture`, etc.)
- Time-based reactions and engagement tracking

### 🎯 2. Journey Mode Selection

Choose your experience:

- **Recruiter Mode**: Focus on impact and results
- **Founder Mode**: Highlight product thinking and execution
- **Developer Mode**: Deep-dive into architecture and code quality

### 🔓 3. Progress-Based Unlock System

- 5 explorer levels with visual progress tracking
- Content unlocks as users interact
- Projects, features, and secrets revealed through exploration
- Real-time progress feedback

### 💻 4. Interactive Terminal

- Retro terminal interface with custom commands
- `whoami`, `projects`, `skills`, `open <project>`, etc.
- Secret commands and easter eggs
- Press 'T' to toggle terminal anywhere

### 🏗️ 5. Interactive System Architecture

- Clickable architecture diagram
- Explore different components (Frontend, Backend, Database, etc.)
- Toggle between Monolith vs Microservices views
- Detailed tech stack for each component

### 🏆 6. Achievement System

- Track user progress and milestones
- Unlock badges through exploration
- Visual feedback for achievements
- Examples: Curious Explorer, Power User, Architect, etc.

### 🥚 7. Easter Eggs & Secrets

- **Konami Code**: ↑↑↓↓←→←→BA - Unlock secret project
- **Logo Clicks**: Click name 5 times for dev mode
- **Typed Secret**: Type "secret" anywhere to discover hidden content
- **Secret Routes**: `/debug` and `/terminal` routes

### 📊 8. Real-time Analytics

- Tracks clicks, scroll depth, time spent
- Chat interactions and terminal usage
- Diagram interactions
- All used to calculate explorer level

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 🎨 Customization Guide

### 1. Update Personal Information

Edit `components/hero-section.tsx`:

```tsx
// Change name and titles
<h1>Your Name</h1>
```

### 2. Add Your Projects

Edit `components/projects-section.tsx`:

```tsx
const projects: Project[] = [
  {
    id: "your-project",
    title: "Your Project Name",
    description: "Project description",
    tech: ["React", "Node.js"],
    // ... more config
  },
];
```

### 3. Customize Chat Bot Responses

Edit `components/chat-npc.tsx`:

```tsx
const getBotResponse = (userMessage: string): BotResponse => {
  // Add your custom responses
};
```

### 4. Add Terminal Commands

Edit `components/terminal.tsx`:

```tsx
const executeCommand = (cmd: string) => {
  switch (trimmedCmd) {
    case "your-command":
      output = "Your output";
      break;
  }
};
```

### 5. Update Contact Links

Edit `app/page.tsx`:

```tsx
<a href="mailto:your.email@example.com">Get in Touch</a>
<a href="https://github.com/yourusername">GitHub</a>
```

## 🎮 Interactive Features Guide

### For Visitors

1. **Choose Your Journey**: Select your role (Recruiter/Founder/Developer) for a customized experience
2. **Explore & Level Up**: Click around, scroll, chat with the AI — every interaction counts
3. **Unlock Content**: Projects and features unlock as you progress
4. **Try the Terminal**: Press 'T' or click the terminal icon for a command-line experience
5. **Find Easter Eggs**: Hidden secrets are everywhere — be curious!

### Achievement Guide

- 🏅 **Curious Explorer**: Click 10+ items
- 🧠 **Architect**: Open the system diagram
- 🔥 **Power User**: Unlock terminal access
- 💬 **Conversationalist**: Send 10+ chat messages
- ⏱️ **Persistent**: Spend 3+ minutes exploring
- 🥚 **Secret Finder**: Find a hidden easter egg

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 Project Structure

```
personal-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with PortfolioProvider
│   ├── page.tsx             # Main portfolio page
│   └── globals.css          # Global styles
├── components/
│   ├── achievement-badges.tsx    # Achievement display
│   ├── chat-npc.tsx             # AI Chat companion
│   ├── easter-eggs.tsx          # Easter egg handlers
│   ├── hero-section.tsx         # Landing section
│   ├── interactive-architecture.tsx  # System diagram
│   ├── journey-selector.tsx     # Journey mode selector
│   ├── progress-tracker.tsx     # Level progress display
│   ├── projects-section.tsx     # Projects showcase
│   └── terminal.tsx             # Terminal interface
├── lib/
│   ├── portfolio-context.tsx    # Global state management
│   ├── types.ts                 # TypeScript types
│   └── utils.ts                 # Utility functions
└── components/ui/              # shadcn/ui components
```

## 🎯 Progression System

Users level up (1-5) based on interactions:

- **Level 1** (0-9 points): Just started
- **Level 2** (10-29 points): Getting curious
- **Level 3** (30-59 points): Terminal unlocked
- **Level 4** (60-99 points): Power user
- **Level 5** (100+ points): Master explorer

Points are earned through:

- Clicks: 1 point each
- Scroll depth: 2 points
- Chat messages: 3 points each
- Diagram interactions: 4 points each
- Terminal commands: 5 points each

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

This is a standard Next.js app and can be deployed to:

- Netlify
- Railway
- AWS Amplify
- Self-hosted with Docker

## 📝 License

MIT License - feel free to use this for your own portfolio!

---

**Made with ❤️ using Next.js, TypeScript, and shadcn/ui**

Ready to make your portfolio unforgettable? Start customizing and deploy! 🚀
