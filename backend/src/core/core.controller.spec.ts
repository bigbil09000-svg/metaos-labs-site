import { CoreController } from './core.controller';

describe('CoreController', () => {
  it('runs OS commands as the signed-in member', async () => {
    const executeCommand = jest.fn(async () => ({ ok: true }));
    const controller = new CoreController({ executeCommand } as any);

    // req.user is what JwtStrategy.validate returns: { id, email, name, createdAt }
    await controller.execute(
      { user: { id: 'user-42', email: 'ada@example.com' } },
      { input: 'install the notes agent' },
    );

    expect(executeCommand).toHaveBeenCalledWith(
      expect.objectContaining({ user_id: 'user-42', input: 'install the notes agent' }),
    );
  });
});
