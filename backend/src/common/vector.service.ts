import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

/**
 * Vector Embeddings Service
 * Provides semantic search capabilities using pgvector extension
 */
@Injectable()
export class VectorService {
  constructor(private prisma: PrismaService) {}

  /**
   * Generate text embeddings using external API
   * (Currently placeholder - integrate with OpenAI or similar)
   */
  async generateEmbedding(text: string): Promise<number[]> {
    // TODO: Integrate with OpenAI text-embedding-3-small or text-embedding-3-large
    // For now, return mock embedding (1536 dimensions for compatibility)
    // In production, call: await openai.embeddings.create({ model: "text-embedding-3-large", input: text })
    
    // Mock implementation - returns random vector for development
    return Array(1536).fill(0).map(() => Math.random() * 0.1);
  }

  /**
   * Store agent with semantic embedding for search
   */
  async indexAgent(agentId: string, manifest: any): Promise<void> {
    // Generate embedding from agent name + description
    const searchableText = `${manifest.name} ${manifest.description || ''} ${manifest.capabilities?.join(' ') || ''}`;
    const embedding = await this.generateEmbedding(searchableText);

    // Store using raw SQL since Prisma doesn't fully support vector type yet
    await this.prisma.$executeRawUnsafe(
      `UPDATE agents SET embedding = $1::vector WHERE id = $2`,
      `[${embedding.join(',')}]`,
      agentId
    );
  }

  /**
   * Search agents by semantic similarity
   */
  async searchAgents(query: string, limit: number = 10): Promise<any[]> {
    const queryEmbedding = await this.generateEmbedding(query);
    
    // Use cosine distance for similarity search
    const results = await this.prisma.$queryRawUnsafe<any[]>(`
      SELECT 
        id,
        manifest,
        version,
        1 - (embedding <=> $1::vector) as similarity
      FROM agents
      WHERE embedding IS NOT NULL
      ORDER BY embedding <=> $1::vector
      LIMIT $2
    `, `[${queryEmbedding.join(',')}]`, limit);

    return results;
  }

  /**
   * Store chat message with embedding for context search
   */
  async indexChatMessage(messageId: string, message: string): Promise<void> {
    const embedding = await this.generateEmbedding(message);

    await this.prisma.$executeRawUnsafe(
      `UPDATE chat_messages SET embedding = $1::vector WHERE id = $2`,
      `[${embedding.join(',')}]`,
      messageId
    );
  }

  /**
   * Find similar conversations for context
   */
  async findSimilarMessages(query: string, sessionId: string, limit: number = 5): Promise<any[]> {
    const queryEmbedding = await this.generateEmbedding(query);
    
    const results = await this.prisma.$queryRawUnsafe<any[]>(`
      SELECT 
        id,
        message,
        response,
        timestamp,
        1 - (embedding <=> $1::vector) as similarity
      FROM chat_messages
      WHERE session_id = $2 AND embedding IS NOT NULL
      ORDER BY embedding <=> $1::vector
      LIMIT $3
    `, `[${queryEmbedding.join(',')}]`, sessionId, limit);

    return results;
  }

  /**
   * Batch index multiple items efficiently
   */
  async batchIndexAgents(agents: Array<{ id: string; manifest: any }>): Promise<void> {
    for (const agent of agents) {
      await this.indexAgent(agent.id, agent.manifest);
    }
  }
}
