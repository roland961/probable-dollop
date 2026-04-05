// Mock data for AI Writing Assistant SaaS

export const mockData = {
  // Hero section
  hero: {
    announcement: "🚀 New: GPT-5 Integration Available",
    title: "Write Anything, Instantly",
    subtitle: "Your AI-powered writing companion that transforms ideas into polished content in seconds. From blogs to emails, creative stories to business reports.",
    cta: {
      primary: "Start Writing Free",
      secondary: "Watch Demo"
    }
  },

  // Features
  features: [
    {
      id: 1,
      icon: "FileText",
      title: "Content Writing",
      description: "Generate blogs, articles, and social media posts that engage your audience and rank on search engines."
    },
    {
      id: 2,
      icon: "Mail",
      title: "Professional Writing",
      description: "Craft compelling emails, reports, and documents with the perfect tone for business communication."
    },
    {
      id: 3,
      icon: "Sparkles",
      title: "Creative Writing",
      description: "Unlock your creativity with AI-assisted story writing, poetry, scripts, and imaginative content."
    },
    {
      id: 4,
      icon: "Zap",
      title: "Instant Generation",
      description: "Get high-quality content in seconds, not hours. Speed up your writing workflow by 10x."
    },
    {
      id: 5,
      icon: "Languages",
      title: "Multi-Language",
      description: "Write in 50+ languages with native-level fluency and cultural awareness."
    },
    {
      id: 6,
      icon: "RefreshCw",
      title: "Unlimited Revisions",
      description: "Refine and regenerate content until it's perfect. No limits on iterations."
    }
  ],

  // Writing categories for demo
  writingCategories: [
    { id: "blog", label: "Blog Post", icon: "FileText" },
    { id: "email", label: "Email", icon: "Mail" },
    { id: "social", label: "Social Media", icon: "Share2" },
    { id: "story", label: "Creative Story", icon: "BookOpen" },
    { id: "report", label: "Business Report", icon: "Briefcase" }
  ],

  // Mock AI responses for demo
  demoResponses: {
    blog: {
      prompt: "Write a blog post about productivity tips for remote workers",
      response: "# 10 Productivity Tips for Remote Workers\n\nWorking from home has become the new normal, but staying productive can be challenging. Here are proven strategies to maximize your efficiency:\n\n**1. Create a Dedicated Workspace**\nDesignate a specific area in your home exclusively for work. This mental separation helps you focus and maintain work-life balance.\n\n**2. Stick to a Routine**\nMaintain consistent work hours, even when working remotely. Your brain thrives on predictability and structure.\n\n**3. Take Regular Breaks**\nUse the Pomodoro Technique: 25 minutes of focused work followed by 5-minute breaks. This prevents burnout and maintains mental clarity.\n\n**4. Minimize Distractions**\nTurn off social media notifications during work hours. Use apps like Freedom or Cold Turkey to block distracting websites.\n\n**5. Use Project Management Tools**\nTools like Asana, Trello, or Notion help you track tasks and deadlines efficiently.\n\nImplement these strategies gradually, and watch your productivity soar! 🚀"
    },
    email: {
      prompt: "Write a professional follow-up email after a job interview",
      response: "Subject: Thank You - Marketing Manager Interview\n\nDear Ms. Johnson,\n\nThank you for taking the time to meet with me yesterday regarding the Marketing Manager position at TechCorp. I truly enjoyed our conversation about the company's innovative approach to digital marketing.\n\nI'm particularly excited about the opportunity to lead the content strategy initiative we discussed. My experience in scaling content operations at my previous role aligns perfectly with your team's goals for Q1 2025.\n\nOur discussion reinforced my enthusiasm for this role and TechCorp's mission. I'm confident that my skills in data-driven marketing and team leadership would make me a valuable addition to your team.\n\nPlease don't hesitate to reach out if you need any additional information. I look forward to hearing about the next steps in the process.\n\nBest regards,\nSarah Mitchell\n(555) 123-4567\nsarah.mitchell@email.com"
    },
    social: {
      prompt: "Create an engaging LinkedIn post about a product launch",
      response: "🎉 Big news! We're launching WriteAI 2.0 today! 🚀\n\nAfter 6 months of development and feedback from 10,000+ users, we're thrilled to introduce:\n\n✨ GPT-5 integration for 3x better content\n🌍 Support for 50+ languages\n⚡ 10x faster generation speed\n🎨 New creative writing modes\n\nWhat makes v2.0 special? We listened to YOU.\n\nEvery feature was built based on direct user feedback. This isn't just an update—it's a complete transformation of how you create content.\n\nSpecial launch offer: 50% off Pro plans for the first 1,000 signups! ⏰\n\nReady to write smarter? Link in comments 👇\n\n#AI #ContentCreation #ProductLaunch #Writing #Innovation"
    },
    story: {
      prompt: "Write the opening paragraph of a sci-fi mystery story",
      response: "The message arrived at 3:47 AM, exactly as the old fortune teller had predicted three decades ago.\n\nDr. Elena Vasquez stared at the holographic display hovering above her desk, her coffee growing cold in the dim blue light. The transmission originated from Kepler-442b, a planet 1,200 light-years away—a planet that, according to every astronomical survey, was completely uninhabited.\n\nBut the message wasn't random stellar noise. It was a sequence. A pattern. And most unsettling of all, it contained her name.\n\nElena's fingers trembled as she decoded the first line: \"Remember what you forgot on the day you turned seven.\"\n\nShe hadn't thought about that day in years. The day her sister disappeared. The day her memories became fragments, puzzle pieces that never quite fit together.\n\nNow, someone—or something—1,200 light-years away was asking her to remember."
    },
    report: {
      prompt: "Create an executive summary for Q4 sales performance",
      response: "**Q4 2024 SALES PERFORMANCE - EXECUTIVE SUMMARY**\n\n**Overview:**\nQ4 2024 delivered exceptional results, exceeding targets by 23% and marking our strongest quarter to date.\n\n**Key Metrics:**\n• Total Revenue: $12.4M (↑23% vs. target, ↑34% YoY)\n• New Customer Acquisition: 1,847 accounts (↑28% vs. Q3)\n• Customer Retention Rate: 94% (↑3% vs. Q3)\n• Average Deal Size: $6,720 (↑15% vs. Q3)\n\n**Top Performing Segments:**\n1. Enterprise Sales: $7.2M (58% of total revenue)\n2. Mid-Market: $3.8M (31% of total revenue)\n3. SMB: $1.4M (11% of total revenue)\n\n**Strategic Wins:**\n• Closed 3 Fortune 500 accounts (TechCorp, GlobalBank, MediHealth)\n• Expanded partnerships in APAC region (+42% regional growth)\n• Launched new product tier, contributing $2.1M in revenue\n\n**Q1 2025 Outlook:**\nProjected 18% growth based on strong pipeline ($18.5M) and market expansion initiatives.\n\n**Recommendation:**\nIncrease sales team headcount by 5 FTEs to capitalize on momentum and support Q1 targets."
    }
  },

  // Pricing tiers
  pricingTiers: [
    {
      id: "free",
      name: "Free",
      price: "0",
      period: "forever",
      description: "Perfect for trying out AI writing",
      features: [
        "5,000 words/month",
        "Basic writing templates",
        "3 writing styles",
        "Email support",
        "Community access"
      ],
      limitations: [
        "No API access",
        "Standard processing speed"
      ],
      cta: "Get Started",
      popular: false,
      accent: "grey"
    },
    {
      id: "starter",
      name: "Starter",
      price: "19",
      period: "month",
      description: "For individuals and freelancers",
      features: [
        "50,000 words/month",
        "All writing templates",
        "10+ writing styles",
        "Priority email support",
        "Chrome extension",
        "Plagiarism checker",
        "Export to PDF/DOCX"
      ],
      limitations: [],
      cta: "Start Free Trial",
      popular: false,
      accent: "blue"
    },
    {
      id: "pro",
      name: "Pro",
      price: "49",
      period: "month",
      description: "For professionals and small teams",
      features: [
        "200,000 words/month",
        "All Starter features",
        "50+ writing styles",
        "Custom brand voice",
        "Team collaboration (5 seats)",
        "API access (10K calls/month)",
        "24/7 priority support",
        "Advanced analytics",
        "SEO optimization"
      ],
      limitations: [],
      cta: "Start Free Trial",
      popular: true,
      accent: "purple"
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For large teams and organizations",
      features: [
        "Unlimited words",
        "All Pro features",
        "Unlimited team seats",
        "Dedicated account manager",
        "Custom AI model training",
        "Unlimited API access",
        "SSO & advanced security",
        "SLA guarantee (99.9% uptime)",
        "Custom integrations",
        "On-premise deployment option"
      ],
      limitations: [],
      cta: "Contact Sales",
      popular: false,
      accent: "orange"
    }
  ],

  // Competitor comparison
  competitorComparison: {
    features: [
      "Words per month (Pro plan)",
      "Writing styles",
      "Multi-language support",
      "API access",
      "Custom brand voice",
      "Team collaboration",
      "Plagiarism checker",
      "SEO optimization",
      "Chrome extension",
      "24/7 support",
      "Price (Pro plan)"
    ],
    competitors: [
      {
        name: "WriteAI (Us)",
        values: ["200,000", "50+", "✓ 50+ languages", "✓", "✓", "✓", "✓", "✓", "✓", "✓", "$49/mo"],
        highlight: true
      },
      {
        name: "Jasper",
        values: ["100,000", "25+", "✓ 30+ languages", "✓", "✗", "✓", "✓", "✗", "✓", "✗", "$59/mo"],
        highlight: false
      },
      {
        name: "Copy.ai",
        values: ["75,000", "20+", "✓ 25+ languages", "Limited", "✗", "✓", "✗", "✗", "✓", "✗", "$49/mo"],
        highlight: false
      },
      {
        name: "Writesonic",
        values: ["100,000", "30+", "✓ 25+ languages", "✓", "✗", "✗", "✓", "✓", "✓", "✗", "$49/mo"],
        highlight: false
      }
    ]
  },

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Content Marketing Manager",
      company: "TechFlow Inc.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      content: "WriteAI has transformed our content production. We've increased output by 300% while maintaining quality. The custom brand voice feature is a game-changer.",
      rating: 5
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Freelance Writer",
      company: "Independent",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      content: "As a freelancer, time is money. WriteAI helps me deliver first drafts 10x faster, giving me more time for creative refinement and client work.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "CEO & Founder",
      company: "GrowthLabs",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      content: "The ROI is incredible. We replaced 3 content writers with WriteAI Pro and invested those resources into strategy. Quality actually improved.",
      rating: 5
    },
    {
      id: 4,
      name: "David Park",
      role: "Social Media Director",
      company: "BrandBox",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      content: "Managing 20+ client accounts, I need to create diverse content fast. WriteAI's multi-style writing and tone adjustment is absolutely perfect.",
      rating: 5
    },
    {
      id: 5,
      name: "Priya Sharma",
      role: "Digital Marketing Lead",
      company: "EcomGrowth",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
      content: "The SEO optimization feature helped us rank for 50+ keywords in 3 months. The content is not just fast—it's strategically effective.",
      rating: 5
    },
    {
      id: 6,
      name: "Alex Thompson",
      role: "Product Manager",
      company: "InnovateTech",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      content: "We use WriteAI for product docs, release notes, and user guides. It's consistent, accurate, and saves our team 15 hours per week.",
      rating: 5
    }
  ],

  // Chatbot mock responses
  chatbotResponses: [
    {
      keywords: ["pricing", "cost", "price", "plan"],
      response: "We offer 4 pricing tiers:\n\n• **Free**: $0 - 5K words/month\n• **Starter**: $19/mo - 50K words/month\n• **Pro**: $49/mo - 200K words/month (Most popular!)\n• **Enterprise**: Custom pricing - Unlimited\n\nAll paid plans include a 14-day free trial. Would you like to start a trial?"
    },
    {
      keywords: ["feature", "what can", "capabilities", "does it"],
      response: "WriteAI helps you create:\n\n✍️ **Content Writing**: Blogs, articles, social media\n📧 **Professional Writing**: Emails, reports, documents\n🎨 **Creative Writing**: Stories, poetry, scripts\n\nKey features:\n• 50+ writing styles\n• 50+ languages\n• Custom brand voice\n• SEO optimization\n• Team collaboration\n• API access\n\nWant to try the live demo?"
    },
    {
      keywords: ["how", "work", "use"],
      response: "Getting started is super easy:\n\n1. **Choose** a writing type (blog, email, etc.)\n2. **Describe** what you want to write\n3. **Generate** content in seconds\n4. **Refine** with unlimited iterations\n\nNo technical skills needed! Try our live demo above to see it in action. 🚀"
    },
    {
      keywords: ["trial", "free", "demo"],
      response: "Yes! We offer:\n\n• **Free Forever Plan**: 5K words/month, no credit card required\n• **14-day Free Trial**: Full access to Starter or Pro features\n\nYou can try the live demo on this page right now—no signup needed! Click \"Start Writing Free\" to begin. 😊"
    },
    {
      keywords: ["support", "help", "contact"],
      response: "We're here to help!\n\n📧 **Email**: support@writeai.com\n💬 **Live Chat**: Available on Pro/Enterprise plans (24/7)\n📚 **Help Center**: docs.writeai.com\n👥 **Community**: community.writeai.com\n\nFree users get email support (24-48hr response). What can I help you with?"
    },
    {
      keywords: ["refund", "cancel", "money back"],
      response: "We offer a **30-day money-back guarantee** on all paid plans—no questions asked!\n\nYou can cancel anytime:\n• Monthly plans: Cancel before next billing cycle\n• Annual plans: Full refund within 30 days\n\nNo contracts, no commitments. We're confident you'll love WriteAI! 💙"
    },
    {
      keywords: ["language", "languages"],
      response: "WriteAI supports **50+ languages** including:\n\nEnglish, Spanish, French, German, Italian, Portuguese, Chinese, Japanese, Korean, Arabic, Hindi, Russian, and many more!\n\nAll writing features work across all languages with native-level fluency. 🌍"
    },
    {
      keywords: ["api", "integration", "developer"],
      response: "Yes! API access is available on **Pro and Enterprise plans**:\n\n• **Pro**: 10K API calls/month\n• **Enterprise**: Unlimited API calls\n\nFull REST API with comprehensive documentation. Perfect for integrating AI writing into your own apps!\n\nCheck our API docs at docs.writeai.com/api 👨‍💻"
    },
    {
      keywords: ["team", "collaboration", "users"],
      response: "Team collaboration is available on **Pro and Enterprise plans**:\n\n• **Pro**: Up to 5 team members\n• **Enterprise**: Unlimited team members\n\nFeatures:\n✓ Shared workspace\n✓ Role-based permissions\n✓ Team analytics\n✓ Shared brand voices\n\nPerfect for agencies and marketing teams! 👥"
    },
    {
      keywords: ["hello", "hi", "hey"],
      response: "Hello! 👋 Welcome to WriteAI!\n\nI'm here to answer questions about our AI writing assistant. Ask me about:\n\n• Pricing & plans\n• Features & capabilities\n• How it works\n• Free trial\n• Language support\n\nWhat would you like to know?"
    },
    {
      keywords: ["thank", "thanks"],
      response: "You're welcome! 😊\n\nIs there anything else you'd like to know about WriteAI? I'm here to help!"
    }
  ],

  defaultChatbotResponse: "That's a great question! Let me connect you with our team for the best answer.\n\nYou can also:\n• Check our **FAQ section** below\n• Email us at support@writeai.com\n• Try our **live demo** to see WriteAI in action\n\nWhat else can I help you with? 💬"
};
