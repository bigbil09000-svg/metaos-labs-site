'use client';

import { useEffect, useState } from 'react';
import { metaosClient, type Idea } from '@/lib/metaos-client';

const STATUS_LABEL = { new: 'New', reviewing: 'The team is reviewing it', planned: 'Planned', done: 'Done' } as const;
const STATUS_STYLE = {
  new: 'bg-white/10 text-white/70',
  reviewing: 'bg-amber-500/15 text-amber-200',
  planned: 'bg-purple-500/20 text-purple-200',
  done: 'bg-emerald-500/15 text-emerald-200',
} as const;

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition';

const TITLE_MAX = 120;
const DETAILS_MAX = 2000;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

/**
 * Where members share their ideas for the first full AI mobile OS and see the
 * ones they've already shared. Ideas are private to the member and the team.
 */
export default function IdeaBox({ highlight = false }: { highlight?: boolean }) {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loadingIdeas, setLoadingIdeas] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    metaosClient
      .getMyIdeas()
      .then(setIdeas)
      .catch(() => setLoadError("We couldn't load your ideas right now. Please refresh in a moment."))
      .finally(() => setLoadingIdeas(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setThanks(false);
    setSending(true);

    try {
      const idea = await metaosClient.shareIdea(title.trim(), details.trim() || undefined);
      setIdeas((current) => [idea, ...current]);
      setTitle('');
      setDetails('');
      setThanks(true);
    } catch (err: any) {
      setError(err.message || 'Something went wrong while sending your idea.');
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (idea: Idea) => {
    if (!window.confirm(`Delete your idea "${idea.title}"?`)) return;
    setError('');
    try {
      await metaosClient.deleteIdea(idea.id);
      setIdeas((current) => current.filter((i) => i.id !== idea.id));
    } catch (err: any) {
      setError(err.message || 'We could not delete that idea. Please try again.');
    }
  };

  return (
    <section
      id="ideas"
      className={`glass rounded-3xl p-8 mb-8 scroll-mt-24 ${highlight ? 'ring-2 ring-purple-500/60' : ''}`}
    >
      <h2 className="text-2xl font-bold mb-2">💡 Share your idea</h2>
      <p className="text-white/70 mb-6">
        We&apos;re building the first full AI mobile operating system. How would you help bring it to life?
        Features, design, hardware, safety, partnerships: anything goes. The METAOS LABS team reads every idea.
      </p>

      {thanks && (
        <div role="status" className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
          <p className="text-green-300 text-sm">Thank you! Your idea was sent to the METAOS LABS team.</p>
        </div>
      )}
      {error && (
        <div role="alert" className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="idea-title" className="block text-sm font-medium mb-2">
            Your idea in one line
          </label>
          <input
            id="idea-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            minLength={3}
            maxLength={TITLE_MAX}
            className={inputClass}
            placeholder="e.g. A home screen you talk to instead of tapping apps"
          />
        </div>

        <div>
          <label htmlFor="idea-details" className="block text-sm font-medium mb-2">
            Tell us more <span className="text-white/50 font-normal">(optional)</span>
          </label>
          <textarea
            id="idea-details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={4}
            maxLength={DETAILS_MAX}
            className={`${inputClass} resize-y`}
            placeholder="How would it work? Who would it help? What would make it possible?"
          />
          <p className="text-xs text-white/40 mt-1 text-right">
            {details.length}/{DETAILS_MAX}
          </p>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-white/50">🔒 Only you and the METAOS LABS team can see your ideas.</p>
          <button
            type="submit"
            disabled={sending}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? 'Sending...' : 'Share Idea'}
          </button>
        </div>
      </form>

      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-3">
          Your ideas {ideas.length > 0 && <span className="text-white/50 font-normal">({ideas.length})</span>}
        </h3>

        {loadingIdeas ? (
          <p className="text-sm text-white/50">Loading your ideas...</p>
        ) : loadError ? (
          <p className="text-sm text-white/50">{loadError}</p>
        ) : ideas.length === 0 ? (
          <p className="text-sm text-white/50">
            You haven&apos;t shared an idea yet. Your first one could help shape Meta-OS!
          </p>
        ) : (
          <ul className="space-y-3">
            {ideas.map((idea) => (
              <li key={idea.id} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium break-words">{idea.title}</p>
                    {idea.details && (
                      <p className="text-sm text-white/70 mt-1 whitespace-pre-line break-words">{idea.details}</p>
                    )}
                    <p className="text-xs text-white/40 mt-2">
                      {formatDate(idea.created_at)}
                      {idea.status && idea.status !== 'new' && (
                        <span className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLE[idea.status]}`} data-idea-status>
                          {STATUS_LABEL[idea.status]}
                        </span>
                      )}
                    </p>
                    {idea.admin_reply && (
                      <div className="mt-3 rounded-xl border-l-2 border-purple-400/60 bg-purple-500/10 px-3 py-2" data-team-reply>
                        <p className="text-xs text-purple-200/80">Reply from the METAOS LABS team</p>
                        <p className="text-sm text-white/85 mt-0.5 whitespace-pre-line break-words">{idea.admin_reply}</p>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(idea)}
                    className="text-xs text-white/50 hover:text-red-300 transition shrink-0"
                    aria-label={`Delete idea: ${idea.title}`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
