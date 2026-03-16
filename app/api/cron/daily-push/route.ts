import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { sendServerChanNotification, formatDailyArticlesPush } from '@/lib/push';

// Vercel Cron Job authentication
const CRON_SECRET = process.env.CRON_SECRET || 'designflow_secure_trigger_2026';

export async function GET(request: NextRequest) {
  // Verify cron job authorization - check both Authorization header AND query parameter
  const authHeader = request.headers.get('authorization');
  const querySecret = request.nextUrl.searchParams.get('secret');

  const isAuthorized =
    authHeader === `Bearer ${CRON_SECRET}` ||
    querySecret === CRON_SECRET;

  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const serverChanKey = process.env.SERVERCHAN_SENDKEY;

  if (!serverChanKey) {
    return NextResponse.json(
      { error: 'ServerChan key not configured' },
      { status: 500 }
    );
  }

  try {
    // Fetch users with push_enabled = true (if table exists)
    let users: any[] = [];

    try {
      const result = await supabase!
        .from('profiles')
        .select('id, push_key, push_enabled')
        .eq('push_enabled', true);
      users = result.data || [];
    } catch (e) {
      // Table might not exist yet
      console.log('Profiles table not available, using fallback');
    }

    // Fetch latest articles from RSS API
    let articles: any[] = [];
    try {
      const rssResponse = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/news?category=Product%20Design&limit=5`,
        {
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
          },
        }
      );
      if (rssResponse.ok) {
        const data = await rssResponse.json();
        articles = data.articles?.slice(0, 5) || [];
      }
    } catch (e) {
      console.log('RSS API not available, using fallback');
    }

    // Fallback articles if no API data
    if (articles.length === 0) {
      articles = [
        {
          title: 'Revolutionary Sustainable Packaging Design',
          source: 'Dezeen',
          imageUrl: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=400',
          url: 'https://www.dezeen.com',
        },
        {
          title: 'Future of Electric Vehicle Interior Design',
          source: 'Yanko Design',
          imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400',
          url: 'https://www.yankodesign.com',
        },
        {
          title: 'AI-Powered UI/UX Design Tools Revolution',
          source: 'Designboom',
          imageUrl: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400',
          url: 'https://www.designboom.com',
        },
      ];
    }

    const { title, content } = formatDailyArticlesPush(articles.slice(0, 3));

    // If no users found, send notification using main ServerChan key
    if (!users || users.length === 0) {
      const result = await sendServerChanNotification(title, content, serverChanKey);
      return NextResponse.json({
        success: result.code === 0,
        message: result.code === 0
          ? 'Notification sent successfully!'
          : 'Failed to send notification',
        pushResult: result,
        note: 'No users with push enabled. Sent to main channel.'
      });
    }

    // Send push to each user
    let sentCount = 0;
    for (const user of users) {
      if (user.push_key) {
        const result = await sendServerChanNotification(
          title,
          content,
          user.push_key
        );
        if (result.code === 0) {
          sentCount++;
        }
      }
    }

    return NextResponse.json({
      success: true,
      usersFound: users.length,
      sent: sentCount,
      message: `Notifications sent to ${sentCount} users`,
    });
  } catch (error) {
    console.error('Daily push error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Also allow POST for manual triggering
export async function POST(request: NextRequest) {
  // For POST, also check body secret if query param not provided
  const querySecret = request.nextUrl.searchParams.get('secret');
  if (querySecret !== CRON_SECRET) {
    try {
      const body = await request.json();
      if (body?.secret !== CRON_SECRET) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    } catch {
      // If no body, check query param
      if (!querySecret) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }
  }
  return GET(request);
}
