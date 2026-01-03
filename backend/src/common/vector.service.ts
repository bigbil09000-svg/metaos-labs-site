import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HfInference } from '@huggingface/inference';
import { prisma } from '../common/db';

/**
 * Vector Embeddings Service
 * Provides semantic search capabilities using pgvector extension
 */
@Injectable()
export class VectorService {
  private readonly logger = new Logger(VectorService.name);
  private hf: HfInference;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('HUGGINGFACE_API_KEY');
    if (!apiKey) {
      this.logger.warn('HUGGINGFACE_API_KEY not configured - using mock embeddings');
    }
    this.hf = new HfInference(apiKey);
  }

  /**
   * Generate text embeddings using Hugging Face Inference API
   * Uses sentence-transformers/all-MiniLM-L6-v2 (384 dimensions) by default
   */
  async generateEmbedding(text: string): Promise<number[]> {
    const apiKey = this.configService.get<string>('HUGGINGFACE_API_KEY');
    
    // Fallback to mock if no API key
    if (!apiKey) {
      this.logger.debug('Using mock embedding (no API key)');
      return Array(1536).fill(0).map(() => Math.random() * 0.1);
    }

    try {
      // Using sentence-transformers/all-MiniLM-L6-v2 (384 dims, fast, free tier friendly)
      const result = await this.hf.featureExtraction({
        model: 'sentence-transformers/all-MiniLM-L6-v2',
        inputs: text,
      });

      // Convert to number array and pad to 1536 dimensions
      let embedding: number[];
      
      if (Array.isArray(result)) {
        embedding = result.flat() as number[];
      } else {
        embedding = [result as number];
      }
      
      // Pad with zeros to match 1536 dimension schema
      while (embedding.length < 1536) {
        embedding.push(0);
      }
      
      // Truncate if longer
      embedding = embedding.slice(0, 1536);
      
      return embedding;
    } catch (error) {
      this.logger.error(`Hugging Face API error: ${error.message}`);
      // Fallback to mock on error
      return Array(1536).fill(0).map(() => Math.random() * 0.1);
    }
  }

  /**
   * Store agent with semantic embedding for search
   */
  async indexAgent(agentId: string, manifest: any): Promise<void> {
    // Generate embedding from agent name + description
    const searchableText = `${manifest.name} ${manifest.description || ''} ${manifest.capabilities?.join(' ') || ''}`;
    const embedding = await this.generateEmbedding(searchableText);

    // Store using raw SQL since Prisma doesn't fully support vector type yet
    await prisma.$executeRawUnsafe(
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
    const results = await prisma.$queryRawUnsafe<any[]>(`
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

    await prisma.$executeRawUnsafe(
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
    
    const results = await prisma.$queryRawUnsafe<any[]>(`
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
