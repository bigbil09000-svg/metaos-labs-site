export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  /** True for owners (ADMIN_EMAILS) and members given the admin role. */
  isAdmin?: boolean;
  /** True when the email is listed in ADMIN_EMAILS. */
  isOwner?: boolean;
  role?: string;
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
