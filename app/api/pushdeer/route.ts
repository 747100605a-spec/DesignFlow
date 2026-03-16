import { NextResponse } from 'next/server';

// PushDeer API configuration
// Add your PushKey to .env.local: NEXT_PUBLIC_PUSHDEER_KEY
const PUSHDEER_API_URL = 'https://api2.pushdeer.com/message/push';

interface PushPayload {
  title: string;
  url?: string;
  description?: string;
}

export async function POST(request: Request) {
  try {
    const body: PushPayload = await request.json();
    const { title, url, description } = body;

    const pushKey = process.env.NEXT_PUBLIC_PUSHDEER_KEY;

    if (!pushKey) {
      // Return placeholder response if no key configured
      return NextResponse.json({
        success: false,
        message: 'PushDeer key not configured',
        placeholder: true,
        payload: {
          title: title || 'DesignVibe Featured',
          description: description || 'New design stories available',
          url: url || 'https://designvibe.app',
        },
      });
    }

    // Construct PushDeer payload
    const pushText = `${title}${url ? `\n${url}` : ''}`;

    const response = await fetch(PUSHDEER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        pushkey: pushKey,
        text: pushText,
        type: 'markdown',
      }),
    });

    const result = await response.json();

    return NextResponse.json({
      success: result.success === 1,
      message: result.success === 1 ? 'Notification sent' : 'Failed to send',
      result,
    });
  } catch (error) {
    console.error('PushDeer error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send notification' },
      { status: 500 }
    );
  }
}

// GET endpoint to trigger featured story notification
export async function GET() {
  // This would be called by a cron job or manually
  return NextResponse.json({
    message: 'PushDeer endpoint ready',
    usage: 'POST with { title, url, description } to send notification',
  });
}
