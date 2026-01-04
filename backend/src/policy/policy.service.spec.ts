import { Test, TestingModule } from '@nestjs/testing';
import { PolicyService } from './policy.service';
import { PolicyDecision } from '../common/types';

describe('PolicyService', () => {
  let service: PolicyService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PolicyService],
    }).compile();

    service = module.get<PolicyService>(PolicyService);
  });

  describe('evaluatePolicy', () => {
    const baseContext = {
      userId: 'user-1',
      agentId: 'com.example.agent',
      capability: 'calendar.read',
      tool: 'calendar.listEvents',
      args: {},
    };

    it('should allow read-only capabilities', async () => {
      const result = await service.evaluatePolicy(baseContext);

      expect(result).toBe(PolicyDecision.ALLOW);
    });

    it('should require approval for write capabilities', async () => {
      const context = {
        ...baseContext,
        capability: 'calendar.write',
        tool: 'calendar.createEvent',
      };

      const result = await service.evaluatePolicy(context);

      expect(result).toBe(PolicyDecision.REQUIRE_APPROVAL);
    });

    it('should require approval for sensitive capabilities', async () => {
      const sensitiveCapabilities = [
        'messages.send',
        'files.write',
        'payments.execute',
        'system.execute',
      ];

      for (const capability of sensitiveCapabilities) {
        const context = { ...baseContext, capability };
        const result = await service.evaluatePolicy(context);
        expect(result).toBe(PolicyDecision.REQUIRE_APPROVAL);
      }
    });

    it('should require approval for dangerous patterns', async () => {
      const context = {
        ...baseContext,
        capability: 'system.execute', // This is a sensitive capability
        args: { query: 'DROP TABLE users' },
      };

      const result = await service.evaluatePolicy(context);

      expect(result).toBe(PolicyDecision.REQUIRE_APPROVAL);
    });

    it('should handle multiple capability checks', async () => {
      const readContext = { ...baseContext, capability: 'messages.read' };
      const writeContext = { ...baseContext, capability: 'messages.send' };

      const readResult = await service.evaluatePolicy(readContext);
      const writeResult = await service.evaluatePolicy(writeContext);

      expect(readResult).toBe(PolicyDecision.ALLOW);
      expect(writeResult).toBe(PolicyDecision.REQUIRE_APPROVAL);
    });
  });
});
