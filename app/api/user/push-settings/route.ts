import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { pushEnabled, pushKey } = body;

    // For now, use a default user ID since we don't have auth
    // In production, this would come from the session
    const userId = 'default-user';

    // Check if profile exists
    const { data: existingProfile } = await supabase!
      .from('profiles')
      .select('id')
      .eq('id', userId)
      .single();

    if (existingProfile) {
      // Update existing profile
      const { error } = await supabase!
        .from('profiles')
        .update({
          push_enabled: pushEnabled,
          push_key: pushKey || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    } else {
      // Create new profile
      const { error } = await supabase!.from('profiles').insert({
        id: userId,
        push_enabled: pushEnabled,
        push_key: pushKey,
        created_at: new Date().toISOString(),
      });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({
      success: true,
      pushEnabled,
      message: pushEnabled ? 'Push notifications enabled' : 'Push notifications disabled',
    });
  } catch (error) {
    console.error('Error updating push settings:', error);
    return NextResponse.json(
      { error: 'Failed to update push settings' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const userId = 'default-user';

    const { data, error } = await supabase!
      .from('profiles')
      .select('push_enabled, push_key')
      .eq('id', userId)
      .single();

    if (error) {
      return NextResponse.json({ pushEnabled: false, pushKey: null });
    }

    return NextResponse.json({
      pushEnabled: data?.push_enabled || false,
      pushKey: data?.push_key || null,
    });
  } catch (error) {
    console.error('Error fetching push settings:', error);
    return NextResponse.json({ pushEnabled: false, pushKey: null });
  }
}
