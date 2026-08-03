import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const pixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
    const accessToken = process.env.FACEBOOK_ACCESS_API_TOKEN;

    const response = await fetch(`https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: [
          {
            event_name: body.eventName || 'PageView',
            event_time: Math.floor(Date.now() / 1000),
            action_source: 'website',
            user_data: {
              // ইউজারের আইপি বা ব্রাউজার ইনফো এখানে দিতে পারেন
              client_ip_address: request.headers.get('x-forwarded-for') || '',
              client_user_agent: request.headers.get('user-agent') || '',
            },
          },
        ],
      }),
    });

    const result = await response.json();
    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error('CAPI Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to send event' }, { status: 500 });
  }
}