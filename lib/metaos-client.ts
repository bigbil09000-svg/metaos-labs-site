/**
 * METAOS Backend API Client
 * Central client for all backend communication
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/v1';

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
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'An error occurred',
      }));
      throw new Error(error.message || `HTTP ${response.status}`);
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
