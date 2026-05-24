'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createIdea } from '@/app/actions/ideaActions';

export default function CreateIdeaFormClient() {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [category, setCategory] = useState('Tech');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title || !summary || !description || !category) {
      setError('Please fill in all required fields.');
      return;
    }

    startTransition(async () => {
      const res = await createIdea({
        title,
        summary,
        description,
        tags,
        category,
      });

      if (res.error) {
        setError(res.error);
      } else if (res.success && res.ideaId) {
        router.push(`/ideas/${res.ideaId}`);
        router.refresh();
      }
    });
  };

  const categories = ['Tech', 'Business', 'Design', 'Social', 'Art'];

  return (
    <div style={{ maxWidth: '680px', margin: '40px auto' }}>
      <div className="glass-panel" style={{
        padding: '40px',
        border: '1px solid var(--border-color)',
        borderRadius: '20px',
      }}>
        <h1 style={{
          fontSize: '2.25rem',
          fontWeight: 800,
          marginBottom: '8px',
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontFamily: 'var(--font-heading)',
        }}>
          Launch a New Spark
        </h1>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
          marginBottom: '32px',
        }}>
          Introduce your idea to the world and invite comments and collaborations
        </p>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#f87171',
            padding: '12px 16px',
            borderRadius: '10px',
            fontSize: '0.9rem',
            marginBottom: '24px',
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="form-group">
            <label className="form-label">Spark Title *</label>
            <input
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Decentralized Freelance Network"
              disabled={isPending}
              required
            />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                className="form-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ backgroundColor: 'rgba(15, 12, 25, 0.95)', cursor: 'pointer' }}
                disabled={isPending}
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Tags (comma separated)</label>
              <input
                type="text"
                className="form-input"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g. web3, solana, platform"
                disabled={isPending}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Short Summary *</label>
            <input
              type="text"
              className="form-input"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Provide a concise one-line description of the spark"
              maxLength={150}
              disabled={isPending}
              required
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', alignSelf: 'flex-end' }}>
              {summary.length}/150 characters
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Description *</label>
            <textarea
              className="form-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem, solution, target audience, and technology details here..."
              rows={8}
              style={{ resize: 'vertical' }}
              disabled={isPending}
              required
            />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '12px',
            marginTop: '10px',
          }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => router.push('/')}
              disabled={isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isPending}
            >
              {isPending ? 'Launching Spark...' : '🚀 Launch Spark'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
