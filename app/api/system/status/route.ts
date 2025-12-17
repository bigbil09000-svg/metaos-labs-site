import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Simulate device status
    const status = {
      battery: {
        level: Math.floor(Math.random() * 30) + 70, // 70-100%
        charging: Math.random() > 0.5,
      },
      network: {
        type: 'WiFi',
        name: 'Home-WiFi',
        strength: Math.floor(Math.random() * 2) + 3, // 3-4 bars
      },
      storage: {
        used: Math.floor(Math.random() * 30) + 40, // 40-70 GB
        total: 128,
        available: 0,
      },
      notifications: {
        count: Math.floor(Math.random() * 10),
        unread: Math.floor(Math.random() * 5),
      },
      system: {
        online: true,
        version: '1.0.0-beta',
        uptime: Math.floor(Math.random() * 86400), // Random uptime in seconds
      },
      activeApps: [
        'Meta Assistant',
        'Messages',
        'Camera',
      ],
    };

    // Calculate available storage
    status.storage.available = status.storage.total - status.storage.used;

    return NextResponse.json({
      status,
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('Status API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { component } = await request.json();

    // Return specific component status
    const componentStatus: Record<string, any> = {
      battery: {
        level: 78,
        charging: false,
        health: 'good',
        timeRemaining: '6 hours',
      },
      network: {
        type: 'WiFi',
        name: 'Home-WiFi',
        strength: 4,
        speed: '150 Mbps',
      },
      storage: {
        used: 45,
        total: 128,
        available: 83,
        breakdown: {
          apps: 12,
          photos: 18,
          videos: 8,
          other: 7,
        },
      },
    };

    if (component && componentStatus[component]) {
      return NextResponse.json({
        component,
        data: componentStatus[component],
        timestamp: Date.now(),
      });
    }

    return NextResponse.json(
      { error: 'Invalid component' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Status API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
