 import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Block URL-parameter variants (duplicate content) and internal routes.
        // Standard robots.txt Disallow pattern: /*?param= (no non-standard *? combo)
        disallow: [
          '/api/',
          '/studio/',
          '/studio',
          '/*?course=',
          '/*?category=',
        ],
      },
      // Explicitly allow Chinese, US, and open-source AI/LLM & search crawlers (GEO / AEO)
      {
        userAgent: [
          // Chinese AI / LLM & Search Crawlers
          'DeepSeekBot',       // DeepSeek
          'KimiBot',           // Moonshot AI (Kimi) - training
          'Kimi-SearchBot',    // Moonshot AI (Kimi) - search
          'Kimi-User',         // Moonshot AI (Kimi) - live fetch
          'QwenBot',           // Alibaba Qwen
          'TongyiBot',         // Alibaba Tongyi Qianwen
          'AliyunBot',         // Alibaba Cloud
          'ChatGLM-Spider',    // Zhipu AI (GLM / ChatGLM)
          'MiniMaxAgent',      // MiniMax
          'Bytespider',        // ByteDance (Doubao / TikTok)
          'DoubaoBot',         // ByteDance Doubao
          'HunyuanBot',        // Tencent Hunyuan
          'Baiduspider',       // Baidu Search & Ernie Bot
          'Baiduspider-render',
          'Sogou web spider',  // Sogou / Tencent search
          'PetalBot',          // Huawei Petal Search

          // US & Global AI / LLM Crawlers
          'GPTBot',            // OpenAI training
          'OAI-SearchBot',     // OpenAI ChatGPT Search
          'ChatGPT-User',      // OpenAI live user fetch
          'ClaudeBot',         // Anthropic Claude training
          'Claude-SearchBot',  // Anthropic Claude Search
          'Claude-User',       // Anthropic live user fetch
          'anthropic-ai',      // Anthropic legacy
          'PerplexityBot',     // Perplexity Search
          'Perplexity-User',   // Perplexity live fetch
          'Googlebot',         // Google Search & AI Overviews
          'Google-Extended',   // Google Gemini
          'GoogleOther',       // Google research/AI
          'Bingbot',           // Microsoft Bing & Copilot (also powers DeepSeek/ChatGPT search)
          'GrokBot',           // xAI Grok
          'xAI-Bot',           // xAI Grok
          'meta-externalagent',// Meta AI / Llama training
          'Meta-ExternalFetcher',
          'Meta-WebIndexer',   // Meta AI Search
          'FacebookBot',       // Meta
          'Applebot',          // Apple Search
          'Applebot-Extended', // Apple Intelligence
          'Amazonbot',         // Amazon Alexa / Nova
          'DuckAssistBot',     // DuckDuckGo AI
          'YouBot',            // You.com AI Search
          'YandexBot',         // Yandex Search & Alice

          // Open-Source & Research AI Crawlers
          'CCBot',             // Common Crawl (used by DeepSeek, Qwen, Llama, Mistral, GLM, etc.)
          'mistralai',         // Mistral AI
          'MistralAI-User',    // Mistral AI live fetch
          'cohere-ai',         // Cohere
          'Cohere-WebCrawler', // Cohere Search
          'Diffbot',           // Diffbot Knowledge Graph
          'Omgili',            // Webz.io / AI datasets
          'Omgilibot',
          'Timpibot',          // Timpi decentralized search
          'Webzio-Extended',   // Webz.io AI
        ],
        allow: '/',
        disallow: ['/api/', '/studio/', '/studio'],
      },
    ],
    sitemap: 'https://netbots.io/sitemap.xml',
  }
}
