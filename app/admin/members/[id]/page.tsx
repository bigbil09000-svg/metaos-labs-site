'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { metaosClient, type AdminMemberProfile } from '@/lib/metaos-client';
import { Avatar, Button, Empty, Loading, MemberPills, Notice, Panel, StatusPill, formatDate, formatDateTime, inputClass, useAdminData } from '@/components/admin/ui';

type Feedback = { tone: 'error' | 'success'; text: string } | null;

/** One member: their details, access, password reset, ideas and AI chat usage. */
export default function AdminMemberPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user: me } = useAuth();
  const { data: member, setData: setMember, error } = useAdminData(() => metaosClient.getAdminMember(id));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [tempPassword, setTempPassword] = useState('');

  useEffect(() => {
    if (member) {
      setName(member.name ?? '');
      setEmail(member.email);
    }
  }, [member]);

  if (error) {
    return (
      <>
        <BackLink />
        <Notice tone="error">{error}</Notice>
      </>
    );
  }
  if (!member) return <Loading />;

  const isMe = me?.id === member.id;
  const locked = member.isOwner;

  const run = async (key: string, action: () => Promise<Partial<AdminMemberProfile> | void>, success: string) => {
    setBusy(key);
    setFeedback(null);
    try {
      const changes = await action();
      if (changes) setMember({ ...member, ...changes });
      setFeedback({ tone: 'success', text: success });
    } catch (err: any) {
      setFeedback({ tone: 'error', text: err?.message || 'Something went wrong. Please try again.' });
    } finally {
      setBusy(null);
    }
  };

  const detailsChanged = name.trim() !== (member.name ?? '') || email.trim().toLowerCase() !== member.email.toLowerCase();

  const saveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const patch: { name?: string | null; email?: string } = {};
    if (name.trim() !== (member.name ?? '')) patch.name = name.trim() || null;
    if (email.trim().toLowerCase() !== member.email.toLowerCase()) patch.email = email.trim();
    run('details', () => metaosClient.updateMember(member.id, patch), 'Details saved.');
  };

  const toggleSuspend = () => {
    const suspend = !member.suspended;
    if (suspend && !window.confirm(`Suspend ${member.name || member.email}? They will be signed out and can't sign in until you unsuspend them.`)) return;
    run('suspend', () => metaosClient.updateMember(member.id, { suspended: suspend }), suspend ? 'Member suspended. They have been signed out.' : 'Member unsuspended. They can sign in again.');
  };

  const toggleAdmin = () => {
    const makeAdmin = member.role !== 'admin';
    if (makeAdmin && !window.confirm(`Make ${member.name || member.email} an admin? They will see every member, idea and setting in this panel.`)) return;
    run('role', () => metaosClient.updateMember(member.id, { role: makeAdmin ? 'admin' : 'member' }), makeAdmin ? 'They are now an admin.' : 'Admin access removed.');
  };

  const resetPassword = async () => {
    if (!window.confirm(`Reset the password for ${member.email}? Their current password will stop working.`)) return;
    setTempPassword('');
    await run(
      'password',
      async () => {
        const { temporaryPassword } = await metaosClient.resetMemberPassword(member.id);
        setTempPassword(temporaryPassword);
      },
      'Password reset. Share the temporary password below with the member privately.',
    );
  };

  const remove = async () => {
    if (!window.confirm(`Remove ${member.name || member.email}? This deletes their account, ideas and chat history. It can't be undone.`)) return;
    setBusy('remove');
    try {
      await metaosClient.removeMember(member.id);
      router.push('/admin/members');
    } catch (err: any) {
      setFeedback({ tone: 'error', text: err?.message || 'We could not remove this member.' });
      setBusy(null);
    }
  };

  return (
    <>
      <BackLink />

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <Avatar name={member.name} email={member.email} size={56} />
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold text-white" data-member-name>{member.name || member.email}</h1>
          <p className="mt-0.5 truncate text-sm text-white/55">{member.email}</p>
        </div>
        <div className="sm:ml-auto"><MemberPills m={member} /></div>
      </div>

      {feedback && <Notice tone={feedback.tone} onClose={() => setFeedback(null)}>{feedback.text}</Notice>}

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Fact label="Joined" value={formatDate(member.created_at)} />
        <Fact label="Ideas shared" value={member.ideas} />
        <Fact label="AI chat messages" value={member.chat.messages} />
        <Fact label="Last AI chat" value={member.chat.lastAt ? formatDate(member.chat.lastAt) : 'Never'} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Panel title="Details">
            <form onSubmit={saveDetails} className="space-y-4">
              <label className="block">
                <span className="mb-1 block text-sm text-white/70">Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} className={inputClass} placeholder="No name given" />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-white/70">Email</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} disabled={locked} />
                {locked && <span className="mt-1 block text-xs text-white/45">An owner&apos;s email is set in ADMIN_EMAILS on Render.</span>}
              </label>
              <Button type="submit" variant="primary" disabled={!detailsChanged || busy !== null}>
                {busy === 'details' ? 'Saving…' : 'Save changes'}
              </Button>
            </form>
          </Panel>

          <Panel title={`Ideas (${member.ideaList.length})`} action={member.ideaList.length > 0 && <Link href="/admin/ideas" className="text-sm text-violet-300 hover:text-violet-200">Review in Ideas →</Link>}>
            {member.ideaList.length === 0 ? (
              <Empty>No ideas shared yet.</Empty>
            ) : (
              <ul className="divide-y divide-white/[0.06]">
                {member.ideaList.map((idea) => (
                  <li key={idea.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <p className="min-w-0 break-words text-sm font-medium text-white">{idea.starred && <span className="text-amber-300">★ </span>}{idea.title}</p>
                      <StatusPill status={idea.status} />
                    </div>
                    {idea.details && <p className="mt-1 whitespace-pre-line break-words text-sm text-white/65">{idea.details}</p>}
                    <p className="mt-1 text-xs text-white/40">{formatDate(idea.created_at)}{idea.admin_reply ? ' · Replied' : ''}</p>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <p className="text-xs text-white/40">What members write to the AI stays private: this panel only shows how many messages they sent.</p>
        </div>

        <div className="space-y-6">
          <Panel title="Access">
            {locked ? (
              <p className="text-sm text-white/60">This is an owner account (listed in ADMIN_EMAILS on Render). It always stays an active admin.</p>
            ) : (
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-medium text-white">Admin access</p>
                  <p className="mt-0.5 text-xs text-white/50">{member.role === 'admin' ? 'Can use this admin panel.' : 'A regular member.'}</p>
                  <Button className="mt-2" onClick={toggleAdmin} disabled={busy !== null || (isMe && member.role === 'admin')}>
                    {busy === 'role' ? 'Saving…' : member.role === 'admin' ? 'Remove admin access' : 'Make admin'}
                  </Button>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Account status</p>
                  <p className="mt-0.5 text-xs text-white/50">
                    {member.suspended && member.suspended_at ? `Suspended since ${formatDateTime(member.suspended_at)}.` : 'Active: can sign in.'}
                  </p>
                  <Button className="mt-2" variant={member.suspended ? 'secondary' : 'danger'} onClick={toggleSuspend} disabled={busy !== null || isMe}>
                    {busy === 'suspend' ? 'Saving…' : member.suspended ? 'Unsuspend' : 'Suspend'}
                  </Button>
                </div>
              </div>
            )}
          </Panel>

          {!locked && (
            <Panel title="Password">
              <p className="text-sm text-white/60">Gives the member a new temporary password. Send it to them privately and ask them to keep it safe.</p>
              <Button className="mt-3" onClick={resetPassword} disabled={busy !== null}>
                {busy === 'password' ? 'Resetting…' : 'Reset password'}
              </Button>
              {tempPassword && (
                <div className="mt-4 rounded-lg border border-amber-400/30 bg-amber-500/10 p-3">
                  <p className="text-xs text-amber-100/80">Temporary password (shown only once):</p>
                  <div className="mt-1 flex items-center gap-2">
                    <code className="select-all break-all font-mono text-base text-white" data-temp-password>{tempPassword}</code>
                    <Button variant="ghost" onClick={() => navigator.clipboard?.writeText(tempPassword)}>Copy</Button>
                  </div>
                </div>
              )}
            </Panel>
          )}

          {!locked && member.role !== 'admin' && !isMe && (
            <Panel title="Remove member" className="border-rose-400/20">
              <p className="text-sm text-white/60">Deletes the account with all their ideas and chat history. This can&apos;t be undone.</p>
              <Button className="mt-3" variant="danger" onClick={remove} disabled={busy !== null}>
                {busy === 'remove' ? 'Removing…' : 'Remove member'}
              </Button>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}

function BackLink() {
  return (
    <Link href="/admin/members" className="mb-4 inline-block text-sm text-white/55 hover:text-white">
      ← All members
    </Link>
  );
}

function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#14161f] px-4 py-3">
      <p className="text-xs text-white/50">{label}</p>
      <p className="mt-1 truncate text-lg font-semibold tabular-nums text-white">{value}</p>
    </div>
  );
}
