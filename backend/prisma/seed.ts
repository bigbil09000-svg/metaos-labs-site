import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const demoAgents = [
  {
    id: 'com.metaoslabs.travel-assistant',
    version: '1.0.0',
    manifest: {
      id: 'com.metaoslabs.travel-assistant',
      name: 'Travel Assistant',
      version: '1.0.0',
      description: 'Your personal travel planner - schedules flights, books hotels, and manages your itinerary',
      author: 'METAOS LABS',
      capabilities: ['calendar.read', 'calendar.write', 'messages.send', 'web.search'],
      icon: '✈️',
    },
  },
  {
    id: 'com.metaoslabs.note-taker',
    version: '1.0.0',
    manifest: {
      id: 'com.metaoslabs.note-taker',
      name: 'Note Taker',
      version: '1.0.0',
      description: 'Capture and organize your thoughts with intelligent note-taking and search',
      author: 'METAOS LABS',
      capabilities: ['storage.write', 'storage.read', 'storage.search'],
      icon: '📝',
    },
  },
  {
    id: 'com.metaoslabs.research-agent',
    version: '1.0.0',
    manifest: {
      id: 'com.metaoslabs.research-agent',
      name: 'Research Agent',
      version: '1.0.0',
      description: 'Deep web research with intelligent summarization and fact-checking',
      author: 'METAOS LABS',
      capabilities: ['web.search', 'web.fetch', 'storage.write'],
      icon: '🔍',
    },
  },
  {
    id: 'com.metaoslabs.email-manager',
    version: '1.0.0',
    manifest: {
      id: 'com.metaoslabs.email-manager',
      name: 'Email Manager',
      version: '1.0.0',
      description: 'Smart email organization, auto-replies, and priority inbox management',
      author: 'METAOS LABS',
      capabilities: ['messages.read', 'messages.send', 'contacts.read'],
      icon: '📧',
    },
  },
  {
    id: 'com.metaoslabs.calendar-bot',
    version: '1.0.0',
    manifest: {
      id: 'com.metaoslabs.calendar-bot',
      name: 'Calendar Bot',
      version: '1.0.0',
      description: 'Intelligent meeting scheduler that finds optimal times and sends invites',
      author: 'METAOS LABS',
      capabilities: ['calendar.read', 'calendar.write', 'contacts.read', 'messages.send'],
      icon: '📅',
    },
  },
];

async function main() {
  console.log('🌱 Seeding demo agents...\n');

  for (const agent of demoAgents) {
    try {
      // Check if agent already exists
      const existing = await prisma.agents.findFirst({
        where: {
          id: agent.id,
          version: agent.version,
        },
      });

      if (existing) {
        console.log(`⏭️  Skipping ${agent.manifest.name} (already exists)`);
        continue;
      }

      // Create agent
      await prisma.agents.create({
        data: {
          id: agent.id,
          version: agent.version,
          manifest: agent.manifest as any,
        },
      });

      console.log(`✅ Created ${agent.manifest.name}`);
    } catch (error) {
      console.error(`❌ Failed to create ${agent.manifest.name}:`, error);
    }
  }

  console.log('\n🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
