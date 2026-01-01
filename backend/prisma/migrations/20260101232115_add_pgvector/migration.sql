-- Enable pgvector extension for semantic search
CREATE EXTENSION IF NOT EXISTS vector;

-- Add vector embedding column to agents table for semantic search
ALTER TABLE agents ADD COLUMN IF NOT EXISTS embedding vector(1536);

-- Create index for fast vector similarity search on agents
CREATE INDEX IF NOT EXISTS agents_embedding_idx ON agents USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Add vector embedding column to chat_messages for context search
ALTER TABLE chat_messages ADD COLUMN IF NOT EXISTS embedding vector(1536);

-- Create index for chat message semantic search
CREATE INDEX IF NOT EXISTS chat_messages_embedding_idx ON chat_messages USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
