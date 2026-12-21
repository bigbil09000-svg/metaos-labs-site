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

// Emails are compared case-insensitively, so they are stored trimmed and lowercased.
const EmailSchema = z
  .string({ required_error: 'Email is required' })
  .trim()
  .toLowerCase()
  .email('Please enter a valid email address');

// Login Schema
export const LoginSchema = z.object({
  email: EmailSchema,
  // Length rules are enforced at signup; any wrong password is just "invalid credentials".
  password: z.string({ required_error: 'Password is required' }).min(1, 'Password is required'),
});

export type LoginDto = z.infer<typeof LoginSchema>;

// Signup Schema
export const SignupSchema = z.object({
  email: EmailSchema,
  password: z
    .string({ required_error: 'Password is required' })
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must be at most 128 characters'),
  name: z
    .string()
    .trim()
    .max(100, 'Name must be at most 100 characters')
    .optional()
    .transform((name) => name || undefined),
});

export type SignupDto = z.infer<typeof SignupSchema>;

// Idea a member shares for building the first full AI mobile OS
export const IdeaSchema = z.object({
  title: z
    .string({ required_error: 'Please give your idea a short title' })
    .trim()
    .min(3, 'Please give your idea a short title (at least 3 characters)')
    .max(120, 'The title can be at most 120 characters'),
  details: z
    .string()
    .trim()
    .max(2000, 'The details can be at most 2000 characters')
    .optional()
    .transform((details) => details || undefined),
});

export type IdeaDto = z.infer<typeof IdeaSchema>;

// ---------- Admin panel ----------

export const IDEA_STATUSES = ['new', 'reviewing', 'planned', 'done'] as const;

export const AdminMemberUpdateSchema = z
  .object({
    name: z.string().trim().max(80, 'The name can be at most 80 characters').nullable().optional(),
    email: EmailSchema.optional(),
    role: z.enum(['member', 'admin'], { invalid_type_error: 'Role must be member or admin' }).optional(),
    suspended: z.boolean().optional(),
  })
  .strict();

export type AdminMemberUpdate = z.infer<typeof AdminMemberUpdateSchema>;

export const AdminIdeaUpdateSchema = z
  .object({
    status: z.enum(IDEA_STATUSES, { errorMap: () => ({ message: 'Status must be new, reviewing, planned or done' }) }).optional(),
    starred: z.boolean().optional(),
    reply: z
      .string()
      .trim()
      .max(2000, 'The reply can be at most 2000 characters')
      .nullable()
      .optional()
      .transform((v) => (v === '' ? null : v)),
  })
  .strict();

export type AdminIdeaUpdate = z.infer<typeof AdminIdeaUpdateSchema>;

export const SiteSettingsUpdateSchema = z
  .object({
    announcement: z
      .object({
        text: z.string().trim().max(280, 'The announcement can be at most 280 characters').optional(),
        active: z.boolean().optional(),
        tone: z.enum(['info', 'success', 'warning']).optional(),
      })
      .strict()
      .optional(),
    signupsOpen: z.boolean().optional(),
  })
  .strict();
