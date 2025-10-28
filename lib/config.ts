// Platform Configuration
export const PAYMENT_WALLET = "0xb6A07b23939B36b208CB692c8DE2DbF60DF5F094" as const;

// Polygon Mainnet
export const CHAIN_ID = 137;

// USDC on Polygon
export const USDC_ADDRESS = "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359" as const;
export const USDC_DECIMALS = 6;

// Services Configuration
export const SERVICES = [
  {
    id: "content-gen",
    name: "AI Content Generation",
    description: "High-quality blog posts, articles, and marketing copy",
    price: 5,
    unit: "1000 words",
    deliveryTime: "Instant",
    icon: "✍️",
    features: [
      "SEO-optimized content",
      "Multiple writing styles",
      "Plagiarism-free",
      "Unlimited revisions"
    ]
  },
  {
    id: "data-processing",
    name: "Data Processing",
    description: "Clean, transform, and analyze your data with AI",
    price: 20,
    unit: "per job",
    deliveryTime: "5-30 minutes",
    icon: "📊",
    features: [
      "Data cleaning",
      "Format conversion",
      "Statistical analysis",
      "Visualization"
    ]
  },
  {
    id: "doc-analysis",
    name: "Document Analysis",
    description: "Extract insights and summarize documents automatically",
    price: 15,
    unit: "per document",
    deliveryTime: "Instant",
    icon: "📄",
    features: [
      "Key insights extraction",
      "Automated summarization",
      "Entity recognition",
      "Sentiment analysis"
    ]
  },
  {
    id: "custom-report",
    name: "Custom Report",
    description: "Comprehensive market research and business reports",
    price: 50,
    unit: "per report",
    deliveryTime: "1-24 hours",
    icon: "📈",
    features: [
      "Market research",
      "Competitor analysis",
      "Industry insights",
      "Data-driven recommendations"
    ]
  },
  {
    id: "api-access",
    name: "API Access",
    description: "Programmatic access to all AI services",
    price: 29,
    unit: "per month",
    deliveryTime: "Instant",
    icon: "🔌",
    features: [
      "RESTful API",
      "Dedicated API key",
      "10,000 requests/month",
      "Priority support"
    ]
  }
] as const;

export type Service = typeof SERVICES[number];
export type ServiceId = Service['id'];

