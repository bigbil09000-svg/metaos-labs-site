/**
 * METAOS Backend API Client
 * Central client for all backend communication
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/v1';

/** Error thrown for failed API calls; `status` is 0 when the server could not be reached. */
export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

/** An idea a member shared for building the first full AI mobile OS. */
export type IdeaStatus = 'new' | 'reviewing' | 'planned' | 'done';

export interface Idea {
  id: string;
  title: string;
  details: string | null;
  created_at: string;
  /** Where the team is with it (older backends leave these out). */
  status?: IdeaStatus;
  /** The team's reply to the member. */
  admin_reply?: string | null;
  replied_at?: string | null;
}

/** An idea as the admin sees it, with who shared it. */
export interface AdminIdea extends Idea {
  status: IdeaStatus;
  starred: boolean;
  author: { id?: string; name: string | null; email: string | null };
}

/** Site numbers for the admin overview: totals and the last 30 days. */
export interface AdminStats {
  totals: { members: number; ideas: number; chatMessages: number; suspended: number; newIdeas: number };
  today: { members: number; ideas: number };
  last7Days: { members: number; ideas: number };
  daily: { date: string; members: number; ideas: number }[];
}

/** A member as the admin sees them. */
export interface AdminMember {
  id: string;
  name: string | null;
  email: string;
  created_at: string;
  ideas: number;
  role: 'member' | 'admin';
  /** Owners or members given the admin role. */
  isAdmin: boolean;
  /** Listed in ADMIN_EMAILS on the backend: can't be demoted, suspended or removed here. */
  isOwner: boolean;
  suspended: boolean;
  suspended_at: string | null;
}

/** One member's profile in the admin panel. */
export interface AdminMemberProfile extends AdminMember {
  ideaList: Omit<AdminIdea, 'author'>[];
  /** Usage counts only: the admin never sees what anyone wrote to the AI. */
  chat: { messages: number; lastAt: string | null };
}

export interface AdminMemberUpdate {
  name?: string | null;
  email?: string;
  role?: 'member' | 'admin';
  suspended?: boolean;
}

/** AI chat activity: counts only, never message content. */
export interface AdminChatActivity {
  totals: { messages: number; last30Days: number; activeMembers7d: number };
  daily: { date: string; messages: number; members: number }[];
  topMembers: { id: string; name: string | null; email: string | null; messages: number }[];
  deepseek: { configured: boolean; available: boolean | null; balances: { currency: string; total: string }[]; error?: string };
}

export type AnnouncementTone = 'info' | 'success' | 'warning';

export interface SiteSettings {
  announcement: { text: string; active: boolean; tone: AnnouncementTone };
  signupsOpen: boolean;
}

/** What every visitor's browser reads: the banner (if one is on) and whether sign-ups are open. */
export interface PublicSiteInfo {
  announcement: SiteSettings['announcement'] | null;
  signupsOpen: boolean;
}

export interface AdminHealth {
  database: 'connected' | 'error';
  databaseResponseMs: number;
  uptimeSeconds: number;
  node: string;
  environment: string;
  aiConfigured: boolean;
  owners: number;
  checkedAt: string;
}

class MetaOSClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
    
    // Load token from localStorage on client side
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('metaos_token');
    }
  }

  setToken(token: string | null) {
    this.token = token;
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('metaos_token', token);
      } else {
        localStorage.removeItem('metaos_token');
      }
    }
  }

  getToken(): string | null {
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: Record<string, string> = {
      // The backend (Fastify) rejects a JSON content type with an empty body,
      // so only declare JSON when there is a body to send.
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      });
    } catch {
      throw new ApiError(
        "We couldn't reach the MetaOS servers. Please check your connection and try again in a moment.",
        0,
      );
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      const message = Array.isArray(error.message)
        ? error.message.join('. ')
        : error.message;
      throw new ApiError(message || `Request failed (HTTP ${response.status})`, response.status);
    }

    return response.json();
  }

  // ==================== AUTH ====================

  async signup(email: string, password: string, name?: string) {
    const response = await this.request<{
      user: any;
      token: string;
    }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });

    this.setToken(response.token);
    return response;
  }

  async login(email: string, password: string) {
    const response = await this.request<{
      user: any;
      token: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    this.setToken(response.token);
    return response;
  }

  async logout() {
    try {
      await this.request('/auth/logout', {
        method: 'POST',
        body: JSON.stringify({})
      });
    } catch {
      // Tokens are stateless; signing out locally is enough even if the server is unreachable.
    } finally {
      this.setToken(null);
    }
  }

  async getCurrentUser() {
    return this.request<any>('/auth/me');
  }

  // ==================== OS KERNEL ====================

  async executeOS(input: string, context?: Record<string, any>) {
    return this.request<{
      success: boolean;
      output: string;
      actions?: Array<{
        type: string;
        target: string;
        result: any;
      }>;
      metadata?: Record<string, any>;
    }>('/os/execute', {
      method: 'POST',
      body: JSON.stringify({ input, context }),
    });
  }

  // ==================== AGENTS ====================

  async publishAgent(manifest: any) {
    return this.request('/agents', {
      method: 'POST',
      body: JSON.stringify(manifest),
    });
  }

  async listAgents() {
    return this.request<any[]>('/agents');
  }

  async getAgent(agentId: string) {
    return this.request<any>(`/agents/${agentId}`);
  }

  async installAgent(agentId: string) {
    return this.request(`/agents/${agentId}/install`, {
      method: 'POST',
    });
  }

  async grantCapability(agentId: string, capability: string) {
    return this.request(
      `/agents/${agentId}/capabilities/${capability}/grant`,
      { method: 'POST' }
    );
  }

  async revokeCapability(agentId: string, capability: string) {
    return this.request(
      `/agents/${agentId}/capabilities/${capability}/revoke`,
      { method: 'POST' }
    );
  }

  async getInstalledAgents() {
    return this.request<any[]>('/agents/installed');
  }

  // ==================== TOOLS ====================

  async callTool(request: {
    agent_id: string;
    capability: string;
    tool: string;
    args: Record<string, any>;
  }) {
    return this.request<{
      status: 'ok' | 'approval_required' | 'denied';
      result?: any;
      approval_id?: string;
      preview?: {
        action: string;
        details: string;
      };
      reason?: string;
    }>('/tools/call', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async executeApprovedTool(approvalId: string) {
    return this.request(`/tools/execute-approved/${approvalId}`, {
      method: 'POST',
      body: JSON.stringify({ approvalId }),
    });
  }

  // ==================== APPROVALS ====================

  async getPendingApprovals() {
    return this.request<any[]>('/approvals/pending');
  }

  async getApproval(approvalId: string) {
    return this.request<any>(`/approvals/${approvalId}`);
  }

  async approveAction(approvalId: string) {
    return this.request(`/approvals/${approvalId}/approve`, {
      method: 'POST',
    });
  }

  async denyAction(approvalId: string) {
    return this.request(`/approvals/${approvalId}/deny`, {
      method: 'POST',
    });
  }

  // ==================== CHAT ====================

  async sendChatMessage(message: string, sessionId: string = 'default', messageType: string = 'text') {
    return this.request<any>('/chat', {
      method: 'POST',
      body: JSON.stringify({ 
        message, 
        session_id: sessionId,
        message_type: messageType 
      }),
    });
  }

  async getChatHistory(sessionId: string, limit?: number) {
    const params = limit ? `?limit=${limit}` : '';
    return this.request<any[]>(`/chat/history/${sessionId}${params}`);
  }

  async clearChatHistory(sessionId: string) {
    return this.request(`/chat/history/${sessionId}`, {
      method: 'DELETE',
    });
  }

  // ==================== IDEAS ====================

  async shareIdea(title: string, details?: string) {
    return this.request<Idea>('/ideas', {
      method: 'POST',
      body: JSON.stringify({ title, details }),
    });
  }

  async getMyIdeas() {
    return this.request<Idea[]>('/ideas/mine');
  }

  async deleteIdea(id: string) {
    return this.request<{ message: string }>(`/ideas/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  }

  /** Every member's ideas with who shared them (admin only; 403 for everyone else). */
  async getAllIdeas() {
    return this.request<AdminIdea[]>('/ideas');
  }

  // ==================== SITE (public) ====================

  async getSiteInfo() {
    return this.request<PublicSiteInfo>('/site');
  }

  // ==================== ADMIN (admins only; 403 for everyone else) ====================

  async getAdminStats() {
    return this.request<AdminStats>('/admin/stats');
  }

  async getAdminMembers() {
    return this.request<AdminMember[]>('/admin/members');
  }

  async getAdminMember(id: string) {
    return this.request<AdminMemberProfile>(`/admin/members/${encodeURIComponent(id)}`);
  }

  async updateMember(id: string, patch: AdminMemberUpdate) {
    return this.request<AdminMember>(`/admin/members/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
  }

  /** Sets a new temporary password and returns it once. */
  async resetMemberPassword(id: string) {
    return this.request<{ temporaryPassword: string }>(
      `/admin/members/${encodeURIComponent(id)}/reset-password`,
      { method: 'POST' },
    );
  }

  /** Removes a member's account and all of their data. */
  async removeMember(id: string) {
    return this.request<{ message: string; removed: Record<string, number> }>(
      `/admin/members/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    );
  }

  async getAdminIdeas() {
    return this.request<AdminIdea[]>('/admin/ideas');
  }

  async updateIdea(id: string, patch: { status?: IdeaStatus; starred?: boolean; reply?: string | null }) {
    return this.request<AdminIdea>(`/admin/ideas/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
  }

  async adminDeleteIdea(id: string) {
    return this.request<{ message: string }>(`/admin/ideas/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }

  async getChatActivity() {
    return this.request<AdminChatActivity>('/admin/chats');
  }

  async getAdminSettings() {
    return this.request<SiteSettings>('/admin/settings');
  }

  async saveAdminSettings(patch: { announcement?: Partial<SiteSettings['announcement']>; signupsOpen?: boolean }) {
    return this.request<SiteSettings>('/admin/settings', { method: 'PUT', body: JSON.stringify(patch) });
  }

  async getAdminHealth() {
    return this.request<AdminHealth>('/admin/health');
  }

  // ==================== SYSTEM ====================

  async executeSystemCommand(command: string, parameters?: Record<string, any>) {
    return this.request<any>('/system/command', {
      method: 'POST',
      body: JSON.stringify({ command, parameters }),
    });
  }

  async getSystemStatus() {
    return this.request<any>('/system/status');
  }
}

// Export singleton instance
export const metaosClient = new MetaOSClient();

// Export class for custom instances
export default MetaOSClient;
