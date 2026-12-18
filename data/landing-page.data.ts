
export const navigationLinks = [
  {
    label: "Features",
    type: "dropdown",
    columns: [
      [
        {
          label: "Create",
          description: "Create and organize your social media content.",
          icon: "create",
          href: "/features/create",
        },
        {
          label: "Insights",
          description: "Understand your performance and what to post next.",
          icon: "insights",
          href: "/features/insights",
          badge: "New",
        },
        {
          label: "Collaborate",
          description: "Work together seamlessly, from planning to publishing.",
          icon: "collaborate",
          href: "/features/collaborate",
        },
        {
          label: "API",
          description: "Connect Hervieo to your agents and automation tools.",
          icon: "api",
          href: "/features/api",
        },
      ],
      [
        {
          label: "Publish",
          description: "Plan and schedule your content across social platforms.",
          icon: "publish",
          href: "/features/publish",
        },
        {
          label: "Community",
          description: "Easily engage with your social media community.",
          icon: "community",
          href: "/features/community",
        },
        {
          label: "AI Assistant",
          description: "Get help creating, refining, and repurposing content.",
          icon: "ai",
          href: "/features/ai-assistant",
        },
        {
          label: "MCP",
          description: "Connect your publishing workflow to your favourite AI tools.",
          icon: "mcp",
          href: "/features/mcp",
        },
      ],
    ],
  },
  {
    label: "Integrations",
    type: "dropdown",
    channels: [
      { name: "Instagram", href: "/integrations/instagram" },
      { name: "Facebook", href: "/integrations/facebook" },
      { name: "TikTok", href: "/integrations/tiktok" },
      { name: "LinkedIn", href: "/integrations/linkedin" },
      { name: "X", href: "/integrations/x" },
      { name: "YouTube", href: "/integrations/youtube" },
      { name: "Threads", href: "/integrations/threads" },
      { name: "Pinterest", href: "/integrations/pinterest" },
      { name: "Bluesky", href: "/integrations/bluesky" },
      { name: "Mastodon", href: "/integrations/mastodon" },
      { name: "Google Business Profile", href: "/integrations/google-business-profile" },
      { name: "Substack", href: "/integrations/substack" },
    ],
    tools: [
      { name: "Canva", href: "/integrations/canva" },
      { name: "ChatGPT", href: "/integrations/chatgpt" },
      { name: "Zapier", href: "/integrations/zapier" },
      { name: "n8n", href: "/integrations/n8n" },
      { name: "Claude", href: "/integrations/claude" },
      { name: "Gemini", href: "/integrations/gemini" },
    ],
    allIntegrationsHref: "/integrations",
  },
  {
    label: "Made for",
    type: "dropdown",
    columns: [
      [
        {
          label: "Creators",
          description: "Grow your community and share your creativity.",
          href: "/made-for/creators",
        },
        {
          label: "Agencies",
          description: "Manage multiple clients and social accounts.",
          href: "/made-for/agencies",
        },
        {
          label: "Higher Education",
          description: "Social media management for schools and universities.",
          href: "/made-for/higher-education",
        },
        {
          label: "Publishers",
          description: "Manage and publish content across every channel.",
          href: "/made-for/publishers",
        },
      ],
      [
        {
          label: "Small Business",
          description: "A simpler way to manage your business's social media.",
          href: "/made-for/small-business",
        },
        {
          label: "Nonprofits",
          description: "Made for small teams doing meaningful work.",
          href: "/made-for/nonprofits",
        },
        {
          label: "Developers",
          description: "Add a social layer to whatever you're building.",
          href: "/made-for/developers",
        },
      ],
    ],
  },
  {
    label: "Resources",
    type: "dropdown",
    columns: [
      [
        {
          label: "Blog",
          description: "Ideas, tips, and insights for social media.",
          href: "/resources/blog",
        },
        {
          label: "Help Center",
          description: "Find answers and get help using Hervieo.",
          href: "/resources/help",
        },
      ],
    ],
  },
  {
    label: "Pricing",
    type: "link",
    href: "/pricing",
  },
];

export const heroContent = {
  eyebrow: "YOUR AI-POWERED SOCIAL MEDIA ASSISTANT",
  title: "One post. Every platform. All in sync.",
  description:
    "Create your content once. Hervieo uses AI to adapt it for each social platform, then helps you schedule and publish everything from one place.",
  inputPlaceholder: "Enter your email address",
  buttonText: "Get started",
  note: "Spend less time posting. More time growing.",
};

// SOCIAL PUBLISHING PLATFORMS
export const socialPlatforms = [
  {
    name: "Instagram",
    logo: "https://cdn.simpleicons.org/instagram/E4405F",
    category: "social",
  },
  {
    name: "Facebook",
    logo: "https://cdn.simpleicons.org/facebook/0866FF",
    category: "social",
  },
  {
    name: "X",
    logo: "https://cdn.simpleicons.org/x",
    category: "social",
  },
  {
    name: "LinkedIn",
    logo: "https://res.cloudinary.com/dqskhqati/image/upload/v1797586362/20261218_102734_auhatu.png",
    category: "social",
  },
  {
    name: "TikTok",
    logo: "https://cdn.simpleicons.org/tiktok",
    category: "social",
  },
  {
    name: "YouTube",
    logo: "https://cdn.simpleicons.org/youtube/FF0000",
    category: "social",
  },
  {
    name: "Pinterest",
    logo: "https://cdn.simpleicons.org/pinterest/BD081C",
    category: "social",
  },
  {
    name: "Threads",
    logo: "https://cdn.simpleicons.org/threads",
    category: "social",
  },
  {
    name: "Bluesky",
    logo: "https://cdn.simpleicons.org/bluesky/0285FF",
    category: "social",
  },
  {
    name: "Mastodon",
    logo: "https://cdn.simpleicons.org/mastodon/6364FF",
    category: "social",
  },
  {
    name: "Substack",
    logo: "https://cdn.simpleicons.org/substack/FF6719",
    category: "social",
  },
  {
    name: "Google Business Profile",
    logo: "https://res.cloudinary.com/dqskhqati/image/upload/v1797586362/20261218_102813_pquclk.png",
    category: "social",
  },
];

// DESIGN, AI AND PRODUCTIVITY TOOLS
export const creativeTools = [
  {
    name: "Canva",
    logo: "https://res.cloudinary.com/dqskhqati/image/upload/v1797586361/20261218_102932_tzdfkh.png",
    category: "design",
  },
  {
    name: "Adobe Express",
    logo: "https://res.cloudinary.com/dqskhqati/image/upload/v1797586361/20261218_102903_t5jtp0.png",
    category: "design",
  },
  {
    name: "Figma",
    logo: "https://cdn.simpleicons.org/figma/F24E1E",
    category: "design",
  },
  {
    name: "CapCut",
    logo: "https://res.cloudinary.com/dqskhqati/image/upload/v1797586360/20261218_103012_t3e1d7.png",
    category: "design",
  },
  {
    name: "ChatGPT",
    logo: "https://res.cloudinary.com/dqskhqati/image/upload/v1797586361/20261218_103043_fxdzye.png",
    category: "ai",
  },
  {
    name: "Claude",
    logo: "https://cdn.simpleicons.org/claude/D97757",
    category: "ai",
  },
  {
    name: "Gemini",
    logo: "https://cdn.simpleicons.org/googlegemini/8E75B2",
    category: "ai",
  },
  {
    name: "Perplexity",
    logo: "https://cdn.simpleicons.org/perplexity/1FB8CD",
    category: "ai",
  },
  {
    name: "Notion",
    logo: "https://cdn.simpleicons.org/notion/000000",
    category: "productivity",
  },
  {
    name: "Zapier",
    logo: "https://cdn.simpleicons.org/zapier/FF4A00",
    category: "productivity",
  },
  {
    name: "n8n",
    logo: "https://cdn.simpleicons.org/n8n/EA4B71",
    category: "productivity",
  },
];

// ALL LOGOS FOR THE FLOATING HERO DESIGN
export const heroLogos = [
  ...socialPlatforms,
  ...creativeTools,
];

export const landingSections = {
  connections: {
    id: "connections",
    eyebrow: "ONE PLACE, MANY PLATFORMS",
    title: "Bring your social accounts together.",
    description:
      "Connect your social media accounts and manage your publishing workflow from one convenient workspace.",
  },

  howItWorks: {
    id: "how-it-works",
    eyebrow: "HOW HERVIEO WORKS",
    title: "Create once. Reach everywhere.",
    description:
      "Stop rewriting the same post for different platforms. Hervieo helps you turn one idea into content ready for each connected channel.",
    steps: [
      {
        number: "01",
        title: "Create your content",
        description:
          "Write your post, add your media, and bring your idea into Hervieo.",
      },
      {
        number: "02",
        title: "Let AI adapt it",
        description:
          "Hervieo helps adjust your content to suit the style and format of each platform.",
      },
      {
        number: "03",
        title: "Schedule or publish",
        description:
          "Review your adapted posts, choose when to share them, and manage publishing in one place.",
      },
    ],
  },

  aiAdaptation: {
    id: "features",
    eyebrow: "SMARTER CONTENT CREATION",
    title: "The right content for every platform.",
    description:
      "Different platforms have different audiences and content styles. Hervieo helps adapt your message while keeping your original idea intact.",
    features: [
      {
        title: "Platform-ready captions",
        description:
          "Adapt your wording and captions to fit each destination.",
      },
      {
        title: "Content formatting",
        description:
          "Adjust the structure and presentation of your post for different platforms.",
      },
      {
        title: "Keep your original message",
        description:
          "Maintain your core message while giving each platform a more suitable version.",
      },
    ],
  },

  scheduling: {
    id: "scheduling",
    eyebrow: "PLAN AHEAD",
    title: "Your content, on your schedule.",
    description:
      "Plan your posts ahead of time, organize your publishing calendar, and keep your social media workflow moving.",
  },

  analytics: {
    id: "analytics",
    eyebrow: "UNDERSTAND YOUR GROWTH",
    title: "See how your content performs.",
    description:
      "Bring your social media performance into view and understand how your content is doing across your connected platforms.",
  },

  workflow: {
    id: "workflow",
    eyebrow: "MADE FOR YOUR WORKFLOW",
    title: "Everything works better together.",
    description:
      "Manage your content, connected accounts, scheduling, and publishing workflow without constantly switching between platforms.",
    features: [
      "Organize your content",
      "Manage connected social accounts",
      "Plan upcoming posts",
      "Keep your publishing workflow organized",
    ],
  },

  pricing: {
    id: "pricing",
    eyebrow: "SIMPLE AND FLEXIBLE",
    title: "A better way to manage social media.",
    description:
      "Explore a simpler way to create, adapt, schedule, and publish your social media content.",
    note: "Pricing and plan details will be announced soon.",
  },

  faqs: {
    id: "faqs",
    eyebrow: "GOT QUESTIONS?",
    title: "Frequently asked questions.",
    questions: [
      {
        question: "What is Hervieo?",
        answer:
          "Hervieo is an AI-powered social media assistant that helps you create content once, adapt it for different social platforms, and manage your publishing workflow in one place.",
      },
      {
        question: "How does posting to multiple platforms work?",
        answer:
          "You create your content in Hervieo, choose your connected platforms, review the adapted versions, and schedule or publish them through the available platform integrations.",
      },
      {
        question: "Does Hervieo use AI?",
        answer:
          "Yes. Hervieo is designed to use AI to help adapt your content to the format and style of different social platforms.",
      },
      {
        question: "Can I schedule posts?",
        answer:
          "Yes. Scheduling is part of Hervieo's planned publishing workflow, allowing you to organize content for future publication.",
      },
      {
        question: "Which social platforms can I connect?",
        answer:
          "Hervieo is being designed to support multiple social platforms. Available connections will depend on the integrations supported at launch.",
      },
    ],
  },

  finalCta: {
    eyebrow: "READY TO SIMPLIFY YOUR SOCIAL MEDIA?",
    title: "Create once. Let Hervieo handle the rest.",
    description:
      "Bring your ideas, platforms, and publishing workflow together.",
    buttonText: "Get started with Hervieo",
  },
};

export const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "/pricing" },
  ],
  company: [
    { label: "FAQs", href: "#faqs" },
    { label: "Contact", href: "mailto:hello@hervieo.com" },
  ],
};
