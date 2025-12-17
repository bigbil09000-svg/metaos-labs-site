import { NextResponse } from 'next/server';

// Simple in-memory storage for demo purposes
let messageHistory: Array<{
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}> = [
  {
    id: 'welcome-1',
    role: 'assistant',
    content: "Hello! I'm your Meta-OS assistant. I can help you with anything on your phone — just ask naturally.",
    timestamp: Date.now() - 10000,
  },
];

export async function GET() {
  try {
    return NextResponse.json({
      messages: messageHistory,
      total: messageHistory.length,
    });
  } catch (error) {
    console.error('History API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { role, content } = await request.json();

    if (!role || !content) {
      return NextResponse.json(
        { error: 'Role and content are required' },
        { status: 400 }
      );
    }

    const newMessage = {
      id: `msg-${Date.now()}`,
      role: role as 'user' | 'assistant',
      content,
      timestamp: Date.now(),
    };

    messageHistory.push(newMessage);

    // Keep only last 50 messages
    if (messageHistory.length > 50) {
      messageHistory = messageHistory.slice(-50);
    }

    return NextResponse.json({
      message: newMessage,
      total: messageHistory.length,
    });
  } catch (error) {
    console.error('History API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    messageHistory = [
      {
        id: 'welcome-1',
        role: 'assistant',
        content: "Hello! I'm your Meta-OS assistant. I can help you with anything on your phone — just ask naturally.",
        timestamp: Date.now(),
      },
    ];

    return NextResponse.json({
      message: 'History cleared',
      total: messageHistory.length,
    });
  } catch (error) {
    console.error('History API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
