import { NextResponse } from 'next/server';

// Simple in-memory storage for demo purposes
let conversationHistory: Array<{ role: string; content: string; timestamp: number }> = [];

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Store user message
    const userMessage = {
      role: 'user',
      content: message,
      timestamp: Date.now(),
    };
    conversationHistory.push(userMessage);

    // Generate AI response based on keywords
    const response = generateResponse(message.toLowerCase());

    // Store assistant response
    const assistantMessage = {
      role: 'assistant',
      content: response,
      timestamp: Date.now(),
    };
    conversationHistory.push(assistantMessage);

    return NextResponse.json({
      response,
      conversationId: 'demo-conversation',
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateResponse(message: string): string {
  // Text/messaging
  if (message.includes('text') || message.includes('message') || message.includes('send')) {
    const contact = extractContact(message);
    return `I'll send that message to ${contact}. Message sent successfully! ✓`;
  }

  // Calendar
  if (message.includes('calendar') || message.includes('schedule') || message.includes('meeting')) {
    return `You have 3 events today:\n• 9:00 AM - Team standup\n• 2:00 PM - Product review\n• 4:30 PM - Client call with Acme Corp`;
  }

  // Photo/Camera
  if (message.includes('photo') || message.includes('picture') || message.includes('camera')) {
    return `Opening camera... Photo captured! Would you like to share it?`;
  }

  // Location/Restaurant
  if (message.includes('restaurant') || message.includes('food') || message.includes('eat')) {
    return `I found 5 highly-rated Italian restaurants nearby:\n• Bella Vista (4.8★) - 0.3 miles\n• Trattoria Roma (4.7★) - 0.5 miles\n• Il Primo (4.6★) - 0.8 miles`;
  }

  // Weather
  if (message.includes('weather')) {
    return `Current weather: Partly cloudy, 72°F. High of 78°F today with 10% chance of rain.`;
  }

  // Reminders
  if (message.includes('remind')) {
    return `Reminder set! I'll notify you at the specified time.`;
  }

  // Navigation
  if (message.includes('navigate') || message.includes('directions')) {
    return `Starting navigation... ETA: 15 minutes via I-280. Traffic is light.`;
  }

  // Music/Spotify
  if (message.includes('play') || message.includes('music')) {
    return `Playing your Discover Weekly playlist on Spotify 🎵`;
  }

  // Calls
  if (message.includes('call')) {
    const contact = extractContact(message);
    return `Calling ${contact}... ☎️`;
  }

  // Default response
  return `I understand you want help with "${message}". I can assist with:\n• Sending messages\n• Checking your calendar\n• Taking photos\n• Finding restaurants\n• Making calls\n• Playing music\n\nWhat would you like to do?`;
}

function extractContact(message: string): string {
  // Simple name extraction
  const words = message.split(' ');
  const nameIndicators = ['text', 'message', 'send', 'call'];
  
  for (let i = 0; i < words.length; i++) {
    if (nameIndicators.includes(words[i].toLowerCase()) && words[i + 1]) {
      return words[i + 1].charAt(0).toUpperCase() + words[i + 1].slice(1);
    }
  }
  
  return 'your contact';
}
