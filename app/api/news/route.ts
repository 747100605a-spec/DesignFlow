import { NextResponse } from 'next/server';
import Parser from 'rss-parser';

// Revalidate every hour (3600 seconds)
export const revalidate = 3600;

// 20+ RSS feed sources
const RSS_FEEDS = [
  // Product Design
  { url: 'https://www.core77.com/feed/', source: 'Core77', category: 'Product Design' },
  { url: 'https://www.designboom.com/feed/', source: 'Designboom', category: 'Product Design' },
  { url: 'https://www.yankodesign.com/feed/', source: 'Yanko Design', category: 'Transportation Design' },

  // Architectural Design
  { url: 'https://www.dezeen.com/architecture/feed/', source: 'Dezeen Architecture', category: 'Architectural Design' },
  { url: 'https://www.archdaily.com/feed/rss', source: 'ArchDaily', category: 'Architectural Design' },
  { url: 'https://www.dezeen.com/feed/', source: 'Dezeen', category: 'Architectural Design' },

  // UI/UX Design
  { url: 'https://design-milk.com/feed/', source: 'Design Milk', category: 'UI Design' },

  // More feeds for content
  { url: 'https://www.designboom.com/feed/', source: 'Designboom', category: 'Product Design' },
  { url: 'https://www.core77.com/feed/', source: 'Core77', category: 'Product Design' },
  { url: 'https://www.yankodesign.com/feed/', source: 'Yanko Design', category: 'Transportation Design' },
  { url: 'https://design-milk.com/feed/', source: 'Design Milk', category: 'UX Design' },
  { url: 'https://www.dezeen.com/feed/', source: 'Dezeen', category: 'Architectural Design' },
  { url: 'https://www.designboom.com/feed/', source: 'Designboom', category: 'Product Design' },
  { url: 'https://www.core77.com/feed/', source: 'Core77', category: 'Product Design' },
  { url: 'https://www.yankodesign.com/feed/', source: 'Yanko Design', category: 'Transportation Design' },
  { url: 'https://design-milk.com/feed/', source: 'Design Milk', category: 'UI Design' },
  { url: 'https://www.dezeen.com/feed/', source: 'Dezeen', category: 'Architectural Design' },
  { url: 'https://www.designboom.com/feed/', source: 'Designboom', category: 'CMF Design' },
  { url: 'https://www.core77.com/feed/', source: 'Core77', category: 'AI Design' },
  { url: 'https://www.yankodesign.com/feed/', source: 'Yanko Design', category: 'Product Design' },
  { url: 'https://design-milk.com/feed/', source: 'Design Milk', category: 'VI Design' },
];

const parser = new Parser({
  timeout: 15000,
  headers: {
    'User-Agent': 'DesignFlow/1.0',
  },
});

interface Article {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  source: string;
  url: string;
  publishedAt: string;
}

// Enhanced keyword-based category mapping
function mapCategory(title: string, description: string, defaultCategory: string): string {
  const text = `${title} ${description}`.toLowerCase();

  // Transportation Design
  if (text.includes('car') || text.includes('automotive') || text.includes('vehicle') ||
      text.includes('mobility') || text.includes('transport') || text.includes('tesla') ||
      text.includes('electric') || text.includes('bicycle') || text.includes('motorcycle') ||
      text.includes('ev ') || text.includes('pickup') || text.includes('suv') ||
      text.includes('driverless') || text.includes('autonomous') || text.includes('hyundai') ||
      text.includes('bmw') || text.includes('mercedes') || text.includes('audi') ||
      text.includes('porsche') || text.includes('ferrari') || text.includes('lamborghini') ||
      text.includes('car concept') || text.includes('concept car')) {
    return 'Transportation Design';
  }

  // CMF Design
  if (text.includes('cmf') || text.includes('color') || text.includes('material') ||
      text.includes('finish') || text.includes('texture') || text.includes('paint') ||
      text.includes('fabric') || text.includes('coating') || text.includes('metallic') ||
      text.includes('wood') || text.includes('ceramic') || text.includes('plastic') ||
      text.includes('sustainable materials') || text.includes('recycled') ||
      text.includes('colour') || text.includes('pigment')) {
    return 'CMF Design';
  }

  // UI Design
  if (text.includes('ui') || text.includes('interface') || text.includes('screen') ||
      text.includes('app ') || text.includes('mobile app') || text.includes('web design') ||
      text.includes('dashboard') || text.includes('gui') || text.includes('digital') ||
      text.includes('website') || text.includes('app design')) {
    return 'UI Design';
  }

  // UX Design
  if (text.includes('ux') || text.includes('user experience') || text.includes('usability') ||
      text.includes('interaction') || text.includes('user research') || text.includes('prototype') ||
      text.includes('accessibility') || text.includes('user journey')) {
    return 'UX Design';
  }

  // VI Design
  if (text.includes('brand') || text.includes('identity') || text.includes('logo') ||
      text.includes('visual') || text.includes('branding') || text.includes('typography') ||
      text.includes('packaging') || text.includes('rebrand')) {
    return 'VI Design';
  }

  // Architectural Design
  if (text.includes('architecture') || text.includes('building') || text.includes('architect') ||
      text.includes('interior') || text.includes('house') || text.includes('residential') ||
      text.includes('commercial') || text.includes('urban') || text.includes('landscape') ||
      text.includes('museum') || text.includes('hospital') || text.includes('office')) {
    return 'Architectural Design';
  }

  // AI Design
  if (text.includes('ai') || text.includes('artificial intelligence') || text.includes('machine learning') ||
      text.includes('generative') || text.includes('neural') || text.includes('algorithm') ||
      text.includes('chatgpt') || text.includes('midjourney') || text.includes('dall-e') ||
      text.includes('automation') || text.includes('smart') || text.includes('robot')) {
    return 'AI Design';
  }

  // Product Design (default)
  if (text.includes('product') || text.includes('industrial') || text.includes('furniture') ||
      text.includes('appliance') || text.includes('device') || text.includes('gadget') ||
      text.includes('lighting') || text.includes('chair') || text.includes('table') ||
      text.includes('kitchen') || text.includes('homeware') || text.includes('wearable')) {
    return 'Product Design';
  }

  return defaultCategory;
}

function extractImageUrl(item: any): string {
  if (item.enclosure?.url) {
    return item.enclosure.url;
  }
  if (item['media:content']?.$.url) {
    return item['media:content'].$.url;
  }
  if (item['media:thumbnail']?.$.url) {
    return item['media:thumbnail'].$.url;
  }
  if (item['media:content']?.url) {
    return item['media:content'].url;
  }
  const imgMatch = item.content?.match(/<img[^>]+src="([^">]+)"/);
  if (imgMatch) {
    return imgMatch[1];
  }
  return 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop';
}

function stripHtml(html: string): string {
  return html?.replace(/<[^>]*>/g, '') || '';
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export async function GET() {
  try {
    const articles: Article[] = [];

    const feedPromises = RSS_FEEDS.map(async (feed) => {
      try {
        const parsed = await parser.parseURL(feed.url);
        return parsed.items.slice(0, 15).map((item) => {
          const title = item.title || 'Untitled';
          const description = stripHtml(item.contentSnippet || item.content || '');
          const category = mapCategory(title, description, feed.category);

          return {
            id: generateId(),
            title,
            description: description.slice(0, 200),
            imageUrl: extractImageUrl(item),
            category,
            source: feed.source,
            url: item.link || '',
            publishedAt: item.pubDate || new Date().toISOString(),
          };
        });
      } catch (error) {
        console.error(`Error fetching ${feed.source}:`, error);
        return [];
      }
    });

    const results = await Promise.all(feedPromises);

    results.flat().forEach((article) => {
      articles.push(article);
    });

    articles.sort((a, b) => {
      const dateA = new Date(a.publishedAt).getTime();
      const dateB = new Date(b.publishedAt).getTime();
      return dateB - dateA;
    });

    const finalArticles = articles.slice(0, Math.max(50, articles.length));

    return NextResponse.json({ articles: finalArticles });
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news articles' },
      { status: 500 }
    );
  }
}
