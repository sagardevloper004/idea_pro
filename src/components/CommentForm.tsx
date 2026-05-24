'use client';

import React, { useState, useTransition } from 'react';
import { addComment } from '@/app/actions/ideaActions';
import { useRouter } from 'next/navigation';

interface CommentFormProps {
  ideaId: string;
}

export default function CommentForm({ ideaId }: CommentFormProps) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!content.trim()) {
      setError('Comment content cannot be empty.');
      return;
    }

    startTransition(async () => {
      const res = await addComment(ideaId, content);
      if (res?.error) {
        setError(res.error);
      } else {
        setContent('');
        router.refresh();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: 600,
        fontFamily: 'var(--font-heading)',
        color: 'var(--text-primary)',
      }}>
        Join the Discussion
      </h3>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          color: '#f87171',
          padding: '10px 14px',
          borderRadius: '8px',
          fontSize: '0.85rem',
        }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <textarea
          className="form-input"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your thoughts, suggestions, or potential collaboration ideas..."
          rows={4}
          style={{ resize: 'vertical' }}
          disabled={isPending}
          required
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        style={{ alignSelf: 'flex-end', padding: '10px 24px', fontSize: '0.9rem' }}
        disabled={isPending}
      >
        {isPending ? 'Posting Comment...' : 'Post Comment'}
      </button>
    </form>
  );
}
