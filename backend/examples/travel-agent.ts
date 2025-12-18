/**
 * Example: Travel Agent Manifest
 * 
 * This is what an agent developer would publish
 * to the METAOS agent registry
 */

export const TravelAgentManifest = {
  // Unique identifier (reverse domain notation)
  id: "com.metaoslabs.agent.travel",
  
  // Human-readable name
  name: "Travel Agent",
  
  // Semantic versioning
  version: "0.1.0",
  
  // Description
  description: "AI-powered travel planning assistant that helps you book flights, hotels, and activities",
  
  // Required OS capabilities
  capabilities: [
    "calendar.read",      // Read calendar to check availability
    "calendar.write",     // Create calendar events
    "messages.send",      // Send confirmation messages
    "files.read",         // Read travel documents
    "contacts.read",      // Access contacts for travel companions
  ],
  
  // Optional metadata
  author: "METAOS LABS",
  homepage: "https://metaoslabs.com/agents/travel",
  repository: "https://github.com/metaoslabs/travel-agent",
  license: "MIT",
  
  // Agent icon (base64 or URL)
  icon: "https://metaoslabs.com/icons/travel-agent.png",
  
  // Privacy policy
  privacy: {
    dataCollection: [
      "Calendar events",
      "Travel preferences",
      "Contact information"
    ],
    dataRetention: "30 days",
    dataSharing: "Never shared with third parties"
  }
};

/**
 * Example: How the Travel Agent would use the METAOS API
 */

class TravelAgentClient {
  constructor(private apiUrl: string, private token: string) {}

  /**
   * Plan a trip by creating calendar events
   */
  async planTrip(destination: string, dates: { start: string; end: string }) {
    // Call the METAOS Tool Gateway
    const response = await fetch(`${this.apiUrl}/v1/tools/call`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        agent_id: 'com.metaoslabs.agent.travel',
        capability: 'calendar.write',
        tool: 'calendar.createEvent',
        args: {
          title: `Trip to ${destination}`,
          start: dates.start,
          end: dates.end,
          description: 'Planned by Travel Agent',
        },
      }),
    });

    const result = await response.json();

    if (result.status === 'approval_required') {
      console.log('⏳ Waiting for user approval...');
      console.log('Approval ID:', result.approval_id);
      console.log('Preview:', result.preview);
      
      // In a real agent, you would:
      // 1. Notify the user about pending approval
      // 2. Poll or use webhooks to detect approval
      // 3. Execute the approved action
      
      return {
        status: 'pending_approval',
        approvalId: result.approval_id,
      };
    }

    if (result.status === 'ok') {
      console.log('✅ Calendar event created:', result.result);
      return {
        status: 'success',
        eventId: result.result.event_id,
      };
    }

    if (result.status === 'denied') {
      console.log('❌ Action denied:', result.reason);
      return {
        status: 'denied',
        reason: result.reason,
      };
    }
  }

  /**
   * Send a message to the user
   */
  async sendConfirmation(message: string) {
    const response = await fetch(`${this.apiUrl}/v1/tools/call`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        agent_id: 'com.metaoslabs.agent.travel',
        capability: 'messages.send',
        tool: 'messages.send',
        args: {
          to: 'user',
          content: message,
        },
      }),
    });

    return response.json();
  }
}

/**
 * Example Usage
 */

async function exampleUsage() {
  const agent = new TravelAgentClient(
    'http://localhost:3001',
    'user-jwt-token-here'
  );

  // 1. Plan a trip
  const trip = await agent.planTrip('London', {
    start: '2026-01-05T10:00:00Z',
    end: '2026-01-10T18:00:00Z',
  });

  if (trip.status === 'pending_approval') {
    console.log('User needs to approve this action');
    console.log('Approval ID:', trip.approvalId);
    
    // User would approve via the UI or API
    // POST /v1/approvals/{approvalId}/approve
  }

  // 2. Send confirmation
  if (trip.status === 'success') {
    await agent.sendConfirmation(
      `Your trip to London is confirmed! Event ID: ${trip.eventId}`
    );
  }
}
