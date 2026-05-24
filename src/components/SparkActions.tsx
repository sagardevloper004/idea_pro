'use client';

import React, { useState, useTransition } from 'react';
import { toggleLike } from '@/app/actions/ideaActions';
import { useRouter } from 'next/navigation';

interface SparkActionsProps {
  ideaId: string;
  initialLikesCount: number;
  initialLiked: boolean;
  isAuthenticated: boolean;
}

export default function SparkActions({
  ideaId,
  initialLikesCount,
  initialLiked,
  isAuthenticated,
}: SparkActionsProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLike = () => {
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=/ideas/${ideaId}`);
      return;
    }

    // Optimistic UI updates
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);

    startTransition(async () => {
      const res = await toggleLike(ideaId);
      if (res?.error) {
        // Revert on error
        setLiked(liked);
        setLikesCount(likesCount);
      } else {
        router.refresh();
      }
    });
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTwitterShare = () => {
    if (typeof window !== 'undefined') {
      const text = encodeURIComponent(`Check out this incredible Spark on MindSparks! 🚀`);
      const url = encodeURIComponent(window.location.href);
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    }
  };

  const handleLinkedInShare = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      position: 'relative',
      margin: '24px 0',
      padding: '16px 0',
      borderTop: '1px solid var(--border-color)',
      borderBottom: '1px solid var(--border-color)',
    }}>
      {/* Like Button */}
      <button
        onClick={handleLike}
        className="btn"
        style={{
          padding: '10px 20px',
          fontSize: '0.95rem',
          borderRadius: '10px',
          background: liked ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255, 255, 255, 0.03)',
          color: liked ? '#ef4444' : 'var(--text-muted)',
          border: `1px solid ${liked ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-color)'}`,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
        }}
        disabled={isPending}
      >
        <span>{liked ? '❤️' : '🤍'}</span>
        <strong style={{ color: liked ? '#ef4444' : 'var(--text-primary)' }}>{likesCount}</strong>
        <span>{liked ? 'Liked' : 'Like'}</span>
      </button>

      {/* Share Button */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShareOpen(!shareOpen)}
          className="btn btn-secondary"
          style={{
            padding: '10px 20px',
            fontSize: '0.95rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>📤</span> Share
        </button>

        {shareOpen && (
          <div className="glass-panel" style={{
            position: 'absolute',
            left: 0,
            top: '48px',
            width: '220px',
            padding: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            backgroundColor: 'rgba(15, 12, 25, 0.95)',
            zIndex: 10,
          }}>
            <button
              onClick={handleCopyLink}
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                textAlign: 'left',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                transition: 'background 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                width: '100%',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <span>{copied ? '✅' : '🔗'}</span>
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>

            <button
              onClick={handleTwitterShare}
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                textAlign: 'left',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                transition: 'background 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                width: '100%',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <span>🐦</span> Share on X
            </button>

            <button
              onClick={handleLinkedInShare}
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                textAlign: 'left',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                transition: 'background 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                width: '100%',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <span>💼</span> Share on LinkedIn
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
