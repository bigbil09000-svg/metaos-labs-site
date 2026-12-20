export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  /** True when the email is listed in ADMIN_EMAILS. */
  isAdmin?: boolean;
}

export interface Agent {
  id: string;
  manifest: any;
  version: string;
  createdAt: Date;
}

export interface AgentInstall {
  userId: string;
  agentId: string;
  installedAt: Date;
}

export interface CapabilityGrant {
  userId: string;
  agentId: string;
  capability: string;
  granted: boolean;
}

export interface Approval {
  id: string;
  userId: string;
  agentId: string;
  action: string;
  details: any;
  status: 'pending' | 'approved' | 'denied';
  createdAt: Date;
  resolvedAt?: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  agentId?: string;
  tool?: string;
  action: string;
  outcome: string;
  metadata?: any;
  timestamp: Date;
}

export enum ApprovalStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  DENIED = 'denied',
}

export enum PolicyDecision {
  ALLOW = 'allow',
  DENY = 'deny',
  REQUIRE_APPROVAL = 'require_approval',
}
