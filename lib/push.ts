// ServerChan notification utility

interface ServerChanResponse {
  code: number;
  msg: string;
  data?: {
    pushid: string;
    readkey: string;
  };
}

export async function sendServerChanNotification(
  title: string,
  content: string,
  sendKey: string
): Promise<ServerChanResponse> {
  try {
    const formData = new URLSearchParams();
    formData.append('title', title);
    formData.append('desp', content);

    const response = await fetch(`https://sctapi.ftqq.com/${sendKey}.send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    return await response.json();
  } catch (error) {
    console.error('ServerChan notification failed:', error);
    return { code: -1, msg: 'Failed to send notification' };
  }
}

// Format articles for push notification
export function formatDailyArticlesPush(
  articles: Array<{
    title: string;
    source: string;
    imageUrl: string;
    url: string;
  }>
): { title: string; content: string } {
  const title = '📰 DesignFlow Daily - Trending Design News';

  const articlesText = articles
    .map(
      (article, index) =>
        `### ${index + 1}. ${article.title}

**Source:** ${article.source}

![Image](${article.imageUrl})

[Read More](${article.url})

---
`
    )
    .join('');

  const content = `${articlesText}

---
*Sent via DesignFlow | Daily Design News*`;

  return { title, content };
}
