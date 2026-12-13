// Metadata & automatic ModernLearnGuide adapter for Paid and Free Trial Learn pages.
// Preserves each article's editorial copy while rendering it in the modern layout.
import { trialAppsData } from './appsData';

export const PAID_APP_GUIDE_META = {
  mindstudio: {
    name: 'MindStudio',
    url: 'https://get.mindstudio.ai/BAIB',
    displayDomain: 'MindStudio.ai',
    category: 'AI & Automation',
    accessLabel: 'Paid / Enterprise',
    tagline: 'Build custom AI agents, assistants, and automated workflows without writing code.',
    primaryCtaLabel: 'Visit MindStudio',
    stats: [
      { label: 'Category', value: 'AI & Automation' },
      { label: 'Build Style', value: 'No-Code Agent Studio' },
      { label: 'Capabilities', value: 'Multi-Agent Workflows' },
      { label: 'Pricing', value: 'Paid & Custom Plans' }
    ],
    showcaseCta: {
      title: 'Launch Custom AI Agents in Minutes, Not Months.',
      subtitle:
        'Design multi-step workflows, connect APIs, and deploy production AI assistants without engineering bottlenecks.',
      buttonLabel: 'Explore MindStudio'
    },
    showcaseBg: '#0b131e',
    motto: 'Design smarter workflows. Deploy custom AI agents. Scale without code.'
  },
  runpod: {
    name: 'RunPod',
    url: 'https://get.runpod.io/w3na2cm4xdjp',
    displayDomain: 'RunPod.io',
    category: 'AI Infrastructure',
    accessLabel: 'Pay-Per-Use Cloud',
    tagline: 'Train, fine-tune, and deploy AI models on on-demand cloud GPUs with zero infrastructure headaches.',
    primaryCtaLabel: 'Launch on RunPod',
    stats: [
      { label: 'Category', value: 'AI Infrastructure' },
      { label: 'Compute', value: 'On-Demand & Serverless GPUs' },
      { label: 'Pricing Model', value: 'Pay Per Use' },
      { label: 'Deployment', value: 'Global Cloud Scaling' }
    ],
    showcaseCta: {
      title: 'GPU Compute That Scales Only When You Need It.',
      subtitle:
        'Spin up cloud GPUs or serverless AI endpoints in seconds with transparent pay-per-use billing.',
      buttonLabel: 'Visit RunPod.io'
    },
    showcaseBg: '#0c1020',
    motto: 'Zero infrastructure overhead. Instant GPU scale. Built for AI builders.'
  },
  'viral-launch': {
    name: 'Viral Launch AI',
    url: 'https://affiliate.viral-launch.com/BAIB',
    displayDomain: 'Viral-Launch.com',
    category: 'E-commerce & Amazon',
    accessLabel: '$48-$199/mo Plans',
    tagline: 'Discover winning Amazon products, research high-converting keywords, and optimize listings with data.',
    primaryCtaLabel: 'Explore Viral Launch AI',
    stats: [
      { label: 'Category', value: 'E-commerce & Amazon' },
      { label: 'Core Edge', value: 'Product & Market Intelligence' },
      { label: 'Pricing', value: '$48-$199/month' },
      { label: 'Best For', value: 'Amazon FBA Sellers & Brands' }
    ],
    showcaseCta: {
      title: 'Data-Backed Amazon Product Research & Listing Optimization.',
      subtitle:
        'Uncover profitable niches, track competitors, and launch listings backed by real marketplace intelligence.',
      buttonLabel: 'Visit Viral Launch'
    },
    showcaseBg: '#0b1422',
    motto: 'Validate smarter. Optimize faster. Scale your Amazon brand with confidence.'
  },
  omniseo: {
    name: 'OmniSEO',
    url: 'https://get.omniseo.com/BAIB',
    displayDomain: 'OmniSEO.com',
    category: 'SEO & Digital Marketing',
    accessLabel: 'Paid Plans',
    tagline: 'Monitor and grow your brand visibility across ChatGPT, Perplexity, Google AI Overviews, and AI search engines.',
    primaryCtaLabel: 'Explore OmniSEO',
    stats: [
      { label: 'Category', value: 'AI Search & SEO' },
      { label: 'Coverage', value: 'ChatGPT, Perplexity & AI Overviews' },
      { label: 'Core Feature', value: 'Citation & Competitor Tracking' },
      { label: 'Access', value: 'Paid Plans (Promo Available)' }
    ],
    showcaseCta: {
      title: 'Track How AI Search Engines Recommend Your Brand.',
      subtitle:
        'Monitor citations, uncover high-intent prompts, and outperform competitors across modern AI discovery channels.',
      buttonLabel: 'Visit OmniSEO'
    },
    showcaseBg: '#0c1624',
    motto: 'See where AI cites you. Close visibility gaps. Win the AI search era.'
  },
  compliancely: {
    name: 'Compliancely',
    url: 'https://get.compliancely.com/gwmdzyd8i95g',
    displayDomain: 'Compliancely.com',
    category: 'Compliance & Verification',
    accessLabel: 'Paid / Demo',
    tagline: 'Automate real-time TIN matching, KYB/KYC identity verification, watchlist screening, and IRS tax transcripts.',
    primaryCtaLabel: 'Explore Compliancely',
    stats: [
      { label: 'Category', value: 'Compliance & Verification' },
      { label: 'Core Checks', value: 'TIN, KYB/KYC & Watchlists' },
      { label: 'Speed', value: 'Real-Time & Bulk Verification' },
      { label: 'Access', value: 'Request Demo / Paid Plans' }
    ],
    showcaseCta: {
      title: 'Fast, Accurate Verification Built for Fintech, Lending & Onboarding.',
      subtitle:
        'Verify vendors, businesses, and identities in real time with unified API and bulk workflows.',
      buttonLabel: 'Visit Compliancely'
    },
    showcaseBg: '#0c1624',
    motto: 'Verify faster. Reduce compliance risk. Onboard with confidence.'
  },
  teikametrics: {
    name: 'Teikametrics',
    url: 'https://join.teikametrics.com/BAIB',
    displayDomain: 'Teikametrics.com',
    category: 'E-commerce & Marketplace Analytics',
    accessLabel: 'Paid Plans / Demo',
    tagline: 'AI marketplace optimization for Amazon, Walmart, and TikTok Shop across ads, listings, and profitability.',
    primaryCtaLabel: 'Explore Teikametrics',
    stats: [
      { label: 'Category', value: 'Marketplace Analytics' },
      { label: 'Channels', value: 'Amazon, Walmart & TikTok Shop' },
      { label: 'Core Strength', value: 'Full-Funnel AI Ad Optimization' },
      { label: 'Access', value: 'SMB Trial / Team Demo' }
    ],
    showcaseCta: {
      title: 'Unify Advertising, Listings & Analytics Across Every Marketplace.',
      subtitle:
        'Scale profitable growth on Amazon, Walmart, and TikTok Shop with AI bidding and actionable dashboards.',
      buttonLabel: 'Visit Teikametrics'
    },
    showcaseBg: '#0c1624',
    motto: 'Optimize every ad dollar. Expand across marketplaces. Grow profitably.'
  },
  'aisdr-complete-guide': {
    name: 'AiSDR',
    url: 'https://partner.aisdr.com/5fxea2u5m85d',
    displayDomain: 'AiSDR.com',
    category: 'Sales & CRM',
    accessLabel: 'From $900/mo',
    tagline: 'Autonomous AI sales development representative that researches leads, personalizes outreach, and books meetings.',
    primaryCtaLabel: 'Explore AiSDR',
    stats: [
      { label: 'Category', value: 'AI Sales Development' },
      { label: 'Channels', value: 'Email & LinkedIn Outreach' },
      { label: 'Integrations', value: 'HubSpot & CRM Sync' },
      { label: 'Pricing', value: 'From $900/month' }
    ],
    showcaseCta: {
      title: 'Turn Intent Signals Into Booked Sales Meetings Around the Clock.',
      subtitle:
        'Respond to leads in minutes with tailored outreach that integrates directly into your CRM pipeline.',
      buttonLabel: 'Visit AiSDR'
    },
    showcaseBg: '#0b1420',
    motto: 'Faster follow-up. Deeper personalization. Consistent pipeline growth.'
  },
  castmagic: {
    name: 'CastMagic',
    url: 'https://get.castmagic.io/qdu0jfhfcurv',
    displayDomain: 'CastMagic.io',
    category: 'Content Creation & Media',
    accessLabel: 'From $19/mo',
    tagline: 'Transform long-form podcasts, videos, and meetings into 100+ ready-to-publish content assets automatically.',
    primaryCtaLabel: 'Explore CastMagic',
    stats: [
      { label: 'Category', value: 'Content Creation & Media' },
      { label: 'Input', value: 'Audio, Video & Recordings' },
      { label: 'Output', value: '100+ Repurposed Assets' },
      { label: 'Pricing', value: 'From $19/month' }
    ],
    showcaseCta: {
      title: 'Record Once. Publish Everywhere in Your Brand Voice.',
      subtitle:
        'Turn every podcast episode, interview, or webinar into show notes, newsletters, clips, and social threads.',
      buttonLabel: 'Visit CastMagic'
    },
    showcaseBg: '#0d1122',
    motto: 'Multiply every recording. Stay consistent. Save hours every week.'
  },
  anybiz: {
    name: 'AnyBiz',
    url: 'https://anybiz.io/?fpr=ai4n56',
    displayDomain: 'AnyBiz.io',
    category: 'Sales & Lead Generation',
    accessLabel: 'Paid / Custom',
    tagline: 'AI sales agents that book meetings across email, LinkedIn, and automated phone outreach.',
    primaryCtaLabel: 'Explore AnyBiz',
    stats: [
      { label: 'Category', value: 'Sales & Lead Generation' },
      { label: 'Channels', value: 'Email, LinkedIn & Phone' },
      { label: 'Automation', value: 'Autonomous AI Sales Agents' },
      { label: 'Pricing', value: 'Contact Sales / Paid Plans' }
    ],
    showcaseCta: {
      title: 'Multichannel AI Prospecting Built to Keep Your Calendar Full.',
      subtitle:
        'Automate outbound touches across email, LinkedIn, and cold calls with personalized AI sales agents.',
      buttonLabel: 'Visit AnyBiz.io'
    },
    showcaseBg: '#0b1322',
    motto: 'Reach more decision-makers. Automate outreach. Close more pipeline.'
  },
  megahr: {
    name: 'Mega HR',
    url: 'https://try.megahr.com/BAIB',
    displayDomain: 'MegaHR.com',
    category: 'HR & Recruitment',
    accessLabel: '$49-$149/mo',
    tagline: 'Automate job advertising, candidate screening, interviewing, and hiring follow-ups with 78% less busy work.',
    primaryCtaLabel: 'Explore Mega HR',
    stats: [
      { label: 'Category', value: 'HR & Recruitment' },
      { label: 'Time Saved', value: '78% Less Hiring Busy Work' },
      { label: 'Workflow', value: 'Screen, Schedule & Nurture' },
      { label: 'Pricing', value: '$49-$149/month' }
    ],
    showcaseCta: {
      title: 'Hire Top Talent Faster Without Drowning in Resumes.',
      subtitle:
        'Let AI shortlist candidates, coordinate interviews, and keep applicants engaged automatically.',
      buttonLabel: 'Visit Mega HR'
    },
    showcaseBg: '#0b1420',
    motto: 'Screen smarter. Interview faster. Build stronger teams with less friction.'
  },
  bidx: {
    name: 'Bidx',
    url: 'https://try.bidx.io/BAIB',
    displayDomain: 'Bidx.io',
    category: 'Marketing & Advertising',
    accessLabel: 'Paid Plans',
    tagline: 'AI-powered advertising optimization and performance insights for scaling profitable campaigns.',
    primaryCtaLabel: 'Explore Bidx',
    stats: [
      { label: 'Category', value: 'Marketing & Advertising' },
      { label: 'Focus', value: 'Automated Ad Optimization' },
      { label: 'Capabilities', value: 'Budget Pacing & Insights' },
      { label: 'Access', value: 'Paid / Contact Sales' }
    ],
    showcaseCta: {
      title: 'Scale Ad Performance Without Manual Bid-Tweaking.',
      subtitle:
        'Automate bid adjustments, control budget pacing, and surface clear optimization wins across campaigns.',
      buttonLabel: 'Visit Bidx.io'
    },
    showcaseBg: '#0b1522',
    motto: 'Smarter bids. Cleaner insights. Higher return on ad spend.'
  },
  'bitdefender-complete-guide': {
    name: 'Bitdefender',
    url: 'https://get.bitdefender.com/BAIB',
    displayDomain: 'Bitdefender.com',
    category: 'Cybersecurity & Privacy',
    accessLabel: 'From ~$35/yr',
    tagline: 'AI-powered threat prevention, VPN, identity protection, Scamio scam detection, and GravityZone security.',
    primaryCtaLabel: 'Explore Bitdefender',
    stats: [
      { label: 'Category', value: 'Cybersecurity & Privacy' },
      { label: 'Protection', value: 'Home, SMB & Enterprise' },
      { label: 'AI Defense', value: 'Threat Detection + Scamio' },
      { label: 'Pricing', value: 'From ~$35/year (Consumer)' }
    ],
    showcaseCta: {
      title: 'Enterprise-Grade AI Security for Every Device You Rely On.',
      subtitle:
        'Stop ransomware, phishing, and scams before they strike across Windows, Mac, mobile, and business endpoints.',
      buttonLabel: 'Visit Bitdefender'
    },
    showcaseBg: '#0e1118',
    motto: 'Proactive AI defense. Private browsing. Peace of mind across every device.'
  },
  krispcall: {
    name: 'KrispCall',
    url: 'https://try.krispcall.com/BAIB',
    displayDomain: 'KrispCall.com',
    category: 'Sales & Customer Support',
    accessLabel: 'From $15/mo',
    tagline: 'Cloud phone system with global business numbers, smart call routing, AI summaries, and CRM sync.',
    primaryCtaLabel: 'Explore KrispCall',
    stats: [
      { label: 'Category', value: 'Sales & Customer Support' },
      { label: 'Core Feature', value: 'Cloud Phone + AI Summaries' },
      { label: 'Integrations', value: 'CRM & Helpdesk Sync' },
      { label: 'Pricing', value: 'From $15/month' }
    ],
    showcaseCta: {
      title: 'Modernize Global Sales & Support Calls in One Cloud Workspace.',
      subtitle:
        'Get virtual numbers, route calls intelligently, and log AI call summaries straight to your CRM.',
      buttonLabel: 'Visit KrispCall'
    },
    showcaseBg: '#0b1420',
    motto: 'Clearer calls. Automated notes. Faster sales and support teams.'
  },
  rankprompt: {
    name: 'RankPrompt',
    url: 'https://join.rankprompt.com/BAIB',
    displayDomain: 'RankPrompt.com',
    category: 'SEO & Content',
    accessLabel: 'Paid Plans',
    tagline: 'Turn prompts into search-ready SEO content briefs, keyword-driven outlines, and SERP-backed page plans.',
    primaryCtaLabel: 'Explore RankPrompt',
    stats: [
      { label: 'Category', value: 'SEO & Content' },
      { label: 'Workflow', value: 'Prompt-to-Outline Briefs' },
      { label: 'Intelligence', value: 'Keyword & SERP Insights' },
      { label: 'Access', value: 'Paid / Contact Sales' }
    ],
    showcaseCta: {
      title: 'Go From Topic Idea to SERP-Backed Content Brief in Minutes.',
      subtitle:
        'Build structured outlines, uncover keyword gaps, and give writers clear optimization guidance before drafting.',
      buttonLabel: 'Visit RankPrompt'
    },
    showcaseBg: '#0b1520',
    motto: 'Research faster. Brief smarter. Publish content built to rank.'
  },
  'rebolt-complete-guide': {
    name: 'Rebolt',
    url: 'https://join.rebolthq.com/BAIB',
    displayDomain: 'ReboltHQ.com',
    category: 'Marketing & Websites',
    accessLabel: 'From $224/mo',
    tagline: 'AI-powered websites, CRM, reviews, quotes, and Google Business Profile optimization for home-service businesses.',
    primaryCtaLabel: 'Explore Rebolt',
    stats: [
      { label: 'Category', value: 'Marketing & Websites' },
      { label: 'Launch Speed', value: 'AI Website in ~24 Hours' },
      { label: 'Built For', value: 'Home-Service Businesses' },
      { label: 'Pricing', value: 'From $224/mo (Promo)' }
    ],
    showcaseCta: {
      title: 'A Complete Local Growth Engine Without Upfront Agency Fees.',
      subtitle:
        'Launch a ranking website, automate review requests, manage quotes, and optimize your Google Business Profile.',
      buttonLabel: 'Visit Rebolt'
    },
    showcaseBg: '#0b1420',
    motto: 'Rank locally. Capture more leads. Grow your service business effortlessly.'
  },
  'calilio-complete-guide': {
    name: 'Calilio',
    url: 'https://try.calilio.com/BAIB',
    displayDomain: 'Calilio.com',
    category: 'Sales & Customer Support',
    accessLabel: 'From $15/user/mo',
    tagline: 'AI cloud VoIP phone system with virtual numbers in 100+ countries, live transcription, and sentiment analysis.',
    primaryCtaLabel: 'Explore Calilio',
    stats: [
      { label: 'Category', value: 'Cloud VoIP & Support' },
      { label: 'Global Reach', value: '100+ Countries Supported' },
      { label: 'AI Insights', value: 'Transcription & Sentiment' },
      { label: 'Pricing', value: 'From $15/user/month' }
    ],
    showcaseCta: {
      title: 'Every Business Call Transcribed, Summarized & Analyzed Automatically.',
      subtitle:
        'Equip distributed teams with global numbers, power dialers, IVR routing, and AI call intelligence.',
      buttonLabel: 'Visit Calilio'
    },
    showcaseBg: '#0b1420',
    motto: 'Global numbers. Real-time call intelligence. Stronger customer conversations.'
  },
  airia: {
    name: 'Airia',
    url: 'https://try.airia.com/BAIB',
    displayDomain: 'Airia.com',
    category: 'AI & Enterprise Automation',
    accessLabel: 'Enterprise Plans',
    tagline: 'Enterprise AI orchestration platform for rapidly prototyping, deploying, and governing production AI agents.',
    primaryCtaLabel: 'Explore Airia',
    stats: [
      { label: 'Category', value: 'Enterprise AI Orchestration' },
      { label: 'Speed', value: 'Rapid Agent Prototyping' },
      { label: 'Trust Layer', value: 'Built-In Security & Governance' },
      { label: 'Pricing', value: 'Contact Sales' }
    ],
    showcaseCta: {
      title: 'Move Enterprise AI Agents From Prototype to Governed Production.',
      subtitle:
        'Connect enterprise data securely, orchestrate multi-model workflows, and enforce compliance across teams.',
      buttonLabel: 'Visit Airia'
    },
    showcaseBg: '#0b1322',
    motto: 'Build faster. Govern securely. Scale enterprise AI with confidence.'
  },
  plesk: {
    name: 'Plesk',
    url: 'https://try.plesk.com/BAIB',
    displayDomain: 'Plesk.com',
    category: 'Web Hosting & Server Management',
    accessLabel: 'From €6.60/mo',
    tagline: 'All-in-one web hosting control panel and server management platform with WordPress Toolkit and security automation.',
    primaryCtaLabel: 'Explore Plesk',
    stats: [
      { label: 'Category', value: 'Hosting & Server Management' },
      { label: 'Core Tool', value: 'WordPress Toolkit Included' },
      { label: 'Scope', value: 'Multi-Domain & Server Admin' },
      { label: 'Pricing', value: 'From €6.60/month' }
    ],
    showcaseCta: {
      title: 'Simplify Multi-Site Hosting, Security & Server Administration.',
      subtitle:
        'Manage websites, domains, SSL, backups, and WordPress deployments from one clean control panel.',
      buttonLabel: 'Visit Plesk'
    },
    showcaseBg: '#0c1524',
    motto: 'Less server friction. Stronger uptime. Effortless site management.'
  },
  surecam: {
    name: 'SureCam',
    url: 'https://join.surecam.com/BAIB',
    displayDomain: 'SureCam.com',
    category: 'Fleet Management & Safety',
    accessLabel: 'Fleet Plans',
    tagline: 'AI-powered connected fleet dash cams with GPS tracking, live video streaming, and proactive driver coaching.',
    primaryCtaLabel: 'Explore SureCam',
    stats: [
      { label: 'Category', value: 'Fleet Management & Safety' },
      { label: 'Hardware + AI', value: 'Connected AI Dash Cams' },
      { label: 'Visibility', value: 'GPS & Live Video Streaming' },
      { label: 'Pricing', value: 'Contact Sales' }
    ],
    showcaseCta: {
      title: 'Protect Your Drivers, Cut Claims Costs & Gain Instant Fleet Visibility.',
      subtitle:
        'Combine AI-assisted dash cams, real-time incident alerts, and driver safety scores in one dashboard.',
      buttonLabel: 'Visit SureCam'
    },
    showcaseBg: '#0b1420',
    motto: 'Safer drivers. Faster incident resolution. Smarter fleet operations.'
  },
  diginius: {
    name: 'Diginius',
    url: 'https://get.diginius.com/rvao67pwqqux',
    displayDomain: 'Diginius.com',
    category: 'Marketing & PPC Management',
    accessLabel: 'From $75/mo',
    tagline: 'All-in-one PPC management, multi-channel reporting, SEO monitoring, and B2B website lead intelligence.',
    primaryCtaLabel: 'Explore Diginius',
    stats: [
      { label: 'Category', value: 'Marketing & PPC Management' },
      { label: 'Ad Channels', value: 'Google, Microsoft, Meta & LinkedIn' },
      { label: 'Bonus Edge', value: 'B2B Intent Lead Intelligence' },
      { label: 'Pricing', value: 'From $75/month' }
    ],
    showcaseCta: {
      title: 'Consolidate Multi-Channel PPC Reporting & B2B Lead Intelligence.',
      subtitle:
        'Track ad spend, spot high-intent website visitors, and deliver unified performance reports in one platform.',
      buttonLabel: 'Visit Diginius'
    },
    showcaseBg: '#0b1420',
    motto: 'Unified ad visibility. Smarter lead capture. Clearer marketing ROI.'
  },
  'evolve-complete-guide': {
    name: 'Evolve AI',
    url: 'https://go.evolveplatform.ai/9lwvqqq20p28',
    displayDomain: 'EvolvePlatform.ai',
    category: 'Learning & Training',
    accessLabel: 'Enterprise Plans',
    tagline: 'AI-native enterprise training platform uniting course authoring, job-critical simulations, LMS, and assessments.',
    primaryCtaLabel: 'Explore Evolve AI',
    stats: [
      { label: 'Category', value: 'Learning & Training AI' },
      { label: 'Authoring', value: 'AI Courses & Simulations' },
      { label: 'Delivery', value: 'LMS, Assessments & AI SCORM' },
      { label: 'Pricing', value: 'Contact Sales' }
    ],
    showcaseCta: {
      title: 'Build Job-Ready Enterprise Training Faster With AI Simulations.',
      subtitle:
        'Generate interactive courses, assess real skills, and deploy across your LMS or SCORM stack.',
      buttonLabel: 'Visit Evolve AI'
    },
    showcaseBg: '#0b1420',
    motto: 'Create faster. Train deeper. Measure real workforce readiness.'
  },
  'alidrop-complete-guide': {
    name: 'AliDrop',
    url: 'https://get.alidrop.co/a1gll4u5mi12',
    displayDomain: 'AliDrop.co',
    category: 'E-commerce & Dropshipping',
    accessLabel: '7-Day Free Trial / Paid',
    tagline: 'Automate AliExpress, Alibaba, and Temu dropshipping with one-click product imports, US/EU suppliers, and Shopify sync.',
    primaryCtaLabel: 'Explore AliDrop',
    stats: [
      { label: 'Category', value: 'E-commerce & Dropshipping' },
      { label: 'Suppliers', value: 'US/EU + AliExpress & Temu' },
      { label: 'Automation', value: '1-Click Import & Fulfillment' },
      { label: 'Access', value: '7-Day Trial / Paid Plans' }
    ],
    showcaseCta: {
      title: 'Launch & Automate Your Shopify Dropshipping Catalog in Minutes.',
      subtitle:
        'Import trending products from verified US/EU and global suppliers with automated order fulfillment.',
      buttonLabel: 'Visit AliDrop'
    },
    showcaseBg: '#0b1420',
    motto: 'Source smarter. Automate fulfillment. Scale your Shopify store faster.'
  }
};

function stripMarkdownHeading(rawHeading) {
  return rawHeading
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*/g, '')
    .trim();
}

function slugifyHeading(text, fallbackIndex) {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || `section-${fallbackIndex}`;
}

function cleanPreHeadingIntro(rawIntro) {
  if (!rawIntro) return [];
  let text = rawIntro
    .replace(/^\s*#\s+.+$/gm, '')
    .replace(/\*\*Table of Contents\*\*[\s\S]*?(?=\n\n[^\-\s]|\n##|$)/i, '')
    .replace(/^\s*---\s*$/gm, '')
    .trim();

  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => {
      if (!p) return false;
      // Filter out standalone bold CTA links since Hero already renders high-CTR buttons
      if (/^\*\*\[[^\]]+\]\([^)]+\)\*\*$/.test(p)) return false;
      if (/^\*\*<a\s+[^>]+>[^<]+<\/a>\*\*$/i.test(p)) return false;
      if (/^<a\s+[^>]+>[^<]+<\/a>$/i.test(p)) return false;
      return true;
    })
    .map((p) =>
      p
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/<[^>]+>/g, '')
        .replace(/\*\*/g, '')
        .trim()
    )
    .filter(Boolean);

  return paragraphs.slice(0, 3);
}

function stripStandaloneCtaLines(md) {
  return md
    .replace(/^\s*---\s*$/gm, '')
    .replace(/^\s*\*\*Affiliate Disclosure:?\*\*[\s\S]*$/gim, '')
    .trim();
}

function displayDomainFromUrl(url, fallbackName) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return fallbackName;
  }
}

function buildModernGuide(article, meta, nav, extras = {}) {

  const rawContent = article.content || '';
  const parts = rawContent.split(/\n(?=##\s+)/);
  const preHeading = parts[0] && !parts[0].trim().startsWith('## ') ? parts.shift() : '';

  const introParagraphs = cleanPreHeadingIntro(preHeading);
  if (introParagraphs.length === 0 && article.preview) {
    introParagraphs.push(article.preview);
  }

  const markdownSections = [];
  let finalThoughtsParagraphs = [];
  let finalThoughtsTitle = 'Final Thoughts';
  const noticeParagraphs = [];
  let noticeTitle = 'Important Disclaimers';

  parts.forEach((part, idx) => {
    const match = part.match(/^##\s+(.+)\n?([\s\S]*)$/);
    if (!match) return;
    const heading = stripMarkdownHeading(match[1]);
    const body = stripStandaloneCtaLines(match[2] || '');
    if (!body) return;

    const lower = heading.toLowerCase();

    if (lower.includes('affiliate disclosure')) {
      return; // Handled cleanly by site-wide + inline AffiliateDisclosure component
    }

    if (lower.includes('important disclaimer') || lower === 'disclaimers') {
      noticeTitle = heading;
      body
        .split(/\n{2,}/)
        .map((p) =>
          p
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/<[^>]+>/g, '')
            .replace(/\*\*/g, '')
            .trim()
        )
        .filter((p) => p && !/^affiliate disclosure/i.test(p))
        .forEach((p) => noticeParagraphs.push(p));
      return;
    }

    if (
      lower === 'bottom line' ||
      lower.startsWith('conclusion') ||
      lower.startsWith('final thoughts') ||
      lower.startsWith('ready to transform')
    ) {
      finalThoughtsTitle = heading;
      finalThoughtsParagraphs = body
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter((p) => {
          if (!p) return false;
          if (/^\*\*\[[^\]]+\]\([^)]+\)\*\*$/.test(p)) return false;
          if (/^\*\*<a\s+[^>]+>[^<]+<\/a>\*\*$/i.test(p)) return false;
          if (/^<a\s+[^>]+>[^<]+<\/a>$/i.test(p)) return false;
          return true;
        })
        .map((p) =>
          p
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/<[^>]+>/g, '')
            .replace(/\*\*/g, '')
            .trim()
        )
        .filter(Boolean);
      return;
    }

    const id = slugifyHeading(heading, idx + 1);
    markdownSections.push({
      id,
      title: heading,
      markdown: body
    });
  });

  if (finalThoughtsParagraphs.length === 0) {
    finalThoughtsParagraphs = [
      `${meta.name} delivers a focused AI workflow designed to save time and drive measurable outcomes for teams in ${meta.category}.`,
      `Explore current features, plans, and demos directly on ${meta.displayDomain}.`
    ];
  }

  // Choose images intelligently:
  // - Logo always comes from article.cover (guaranteed local asset, never broken remote URL)
  // - If article has a secondary banner/screenshot in images[1], feature it as the Hero Showcase
  // - Otherwise keep the Hero crisp without stretching a square logo, and frame the logo in the Mid-Page Showcase + Bottom CTA
  const secondaryImage =
    Array.isArray(article.images) && article.images.length > 1 ? article.images[1] : null;
  const isBitdefender = article.id === 'bitdefender-complete-guide';

  const toc = markdownSections.slice(0, 7).map((sec) => ({
    id: sec.id,
    label: sec.title.length > 28 ? `${sec.title.slice(0, 26).trim()}…` : sec.title
  }));

  return {
    name: meta.name,
    url: meta.url,
    displayDomain: meta.displayDomain,
    category: meta.category,
    accessLabel: meta.accessLabel,
    backLink: nav.backLink,
    backLabel: nav.backLabel,
    browseMoreLabel: nav.browseMoreLabel,
    date: article.date,
    logo: article.cover,
    heroImage: isBitdefender ? null : secondaryImage,
    heroImageAlt: `${meta.name} platform overview`,
    videoGuide:
      isBitdefender && extras.bitdefenderUserGuideVideo
        ? {
            src: extras.bitdefenderUserGuideVideo,
            ariaLabel: 'Bitdefender user guide video',
            caption: 'Watch the Bitdefender Walkthrough'
          }
        : null,
    wideBanner: article.cover,
    wideBannerAlt: `${meta.name} logo`,
    showcaseBg: meta.showcaseBg || '#0b1420',
    headline: article.title,
    tagline: meta.tagline,
    primaryCtaLabel: meta.primaryCtaLabel,
    introParagraphs,
    stats: meta.stats,
    toc,
    showcaseCta: meta.showcaseCta,
    markdownSections,
    notice:
      noticeParagraphs.length > 0
        ? {
            title: noticeTitle,
            paragraphs: noticeParagraphs
          }
        : null,
    finalThoughts: {
      title: finalThoughtsTitle,
      paragraphs: finalThoughtsParagraphs,
      motto: meta.motto,
      ctaLabel: meta.primaryCtaLabel
    },
    disclaimer: `Pricing, features, and terms may change over time. Verify current details directly on ${meta.displayDomain}.`
  };
}

const PAID_NAV = {
  backLink: '/apps?section=paid',
  backLabel: 'Back to Paid Apps',
  browseMoreLabel: 'Browse More Paid AI Apps'
};

const TRIAL_NAV = {
  backLink: '/apps?section=trial',
  backLabel: 'Back to Free Trial Apps',
  browseMoreLabel: 'Browse More Free Trial AI Apps'
};

export function getPaidAppModernGuide(article, extras = {}) {
  if (!article || !PAID_APP_GUIDE_META[article.id]) return null;
  return buildModernGuide(article, PAID_APP_GUIDE_META[article.id], PAID_NAV, extras);
}

export function getTrialAppModernGuide(article) {
  if (!article?.id) return null;
  const app = trialAppsData.find((item) => item.readMoreLink === `/learn/${article.id}`);
  if (!app) return null;

  const displayDomain = displayDomainFromUrl(app.link, app.name);
  const featureCount = Array.isArray(app.features) ? app.features.length : 0;
  const meta = {
    name: app.name,
    url: app.link,
    displayDomain,
    category: app.category || 'AI Tools',
    accessLabel: app.trialInfo || 'Free Trial',
    tagline: app.description,
    primaryCtaLabel: `Try ${app.name}`,
    stats: [
      { label: 'Category', value: app.category || 'AI Tools' },
      { label: 'Access', value: app.trialInfo || 'Free Trial' },
      { label: 'Highlights', value: featureCount ? `${featureCount} core features` : 'See the guide' },
      { label: 'Official site', value: displayDomain }
    ],
    showcaseCta: {
      title: `See ${app.name} with a free trial.`,
      subtitle: app.description,
      buttonLabel: `Try ${app.name}`
    },
    showcaseBg: '#0b1420',
    motto: app.trialInfo
      ? `${app.trialInfo}. Explore ${app.name} on ${displayDomain}.`
      : `Explore ${app.name} on ${displayDomain}.`
  };

  return buildModernGuide(article, meta, TRIAL_NAV);
}
