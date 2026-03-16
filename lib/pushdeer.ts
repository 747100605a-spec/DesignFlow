// PushDeer notification utility

interface PushDeerResponse {
  code: number;
  msg: string;
  data?: {
    id: number;
    uid: string;
  };
}

export async function sendPushDeerNotification(
  title: string,
  content: string,
  pushKey: string
): Promise<PushDeerResponse> {
  try {
    const response = await fetch('https://api.pushdeer.com/message/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        pushkey: pushKey,
        text: title,
        desp: content,
        type: 'markdown',
      }),
    });

    return await response.json();
  } catch (error) {
    console.error('PushDeer notification failed:', error);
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
