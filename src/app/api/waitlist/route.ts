import { NextRequest, NextResponse } from 'next/server';
import { insertWaitlist } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    try {
      const result = await insertWaitlist(email, 'website');

      if (result && 'alreadyExists' in result) {
        // Email already on waitlist - still return success to user
        console.log('Waitlist signup (already exists):', email);
        return NextResponse.json(
          { message: 'Successfully added to waitlist', email },
          { status: 200 }
        );
      }

      console.log('Waitlist signup saved:', result?.id || email);

      return NextResponse.json(
        {
          message: 'Successfully added to waitlist',
          email: email
        },
        { status: 200 }
      );
    } catch (supabaseError) {
      console.error('Supabase error:', supabaseError);
      return NextResponse.json(
        { error: 'Failed to save to waitlist' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Waitlist API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
