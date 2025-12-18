import { z } from 'zod';

// Agent Manifest Schema
export const AgentManifestSchema = z.object({
  id: z.string().regex(/^[a-z0-9.-]+$/),
  name: z.string().min(1).max(100),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  description: z.string().optional(),
  capabilities: z.array(z.string()),
  author: z.string().optional(),
  homepage: z.string().url().optional(),
});

export type AgentManifest = z.infer<typeof AgentManifestSchema>;

// Tool Call Schema
export const ToolCallSchema = z.object({
  agent_id: z.string(),
  capability: z.string(),
  tool: z.string(),
  args: z.record(z.any()),
});

export type ToolCall = z.infer<typeof ToolCallSchema>;

// Login Schema
export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export type LoginDto = z.infer<typeof LoginSchema>;

// Signup Schema
export const SignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().optional(),
});

export type SignupDto = z.infer<typeof SignupSchema>;
