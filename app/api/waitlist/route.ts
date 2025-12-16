import { NextResponse } from 'next/server';

// In-memory storage (for development - replace with database in production)
const waitlist: { email: string; timestamp: string }[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const exists = waitlist.find(entry => entry.email === email);
    if (exists) {
      return NextResponse.json(
        { error: 'This email is already on the waitlist' },
        { status: 409 }
      );
    }

    // Add to waitlist
    waitlist.push({
      email,
      timestamp: new Date().toISOString()
    });

    // Log for development
    console.log('New waitlist signup:', email);
    console.log('Total waitlist count:', waitlist.length);

    return NextResponse.json(
      { 
        message: 'Successfully joined the waitlist!',
        position: waitlist.length 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Waitlist API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to retrieve waitlist (admin only in production)
export async function GET() {
  return NextResponse.json({
    count: waitlist.length,
    // Only return in development - remove or protect in production
    entries: process.env.NODE_ENV === 'development' ? waitlist : undefined
  });
}
