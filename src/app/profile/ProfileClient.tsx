'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface IdeaItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  createdAt: Date;
  author: { name: string };
  likes: any[];
  comments: any[];
}

interface ProfileClientProps {
  user: {
    name: string;
    email: string;
    createdAt: Date;
  };
  myIdeas: IdeaItem[];
  likedIdeas: IdeaItem[];
  stats: {
    sparksShared: number;
    likesReceived: number;
    commentsWritten: number;
  };
}

export default function ProfileClient({
  user,
  myIdeas,
  likedIdeas,
  stats,
}: ProfileClientProps) {
  const [activeTab, setActiveTab] = useState<'my-sparks' | 'liked-sparks'>('my-sparks');

  const renderIdeaList = (ideas: IdeaItem[]) => {
    if (ideas.length === 0) {
      return (
        <div className="glass-panel" style={{
          padding: '40px',
          textAlign: 'center',
          border: '1px dashed var(--border-color)',
          borderRadius: '16px',
        }}>
          <p style={{ color: 'var(--text-muted)' }}>
            No Sparks in this category.
          </p>
        </div>
      );
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {ideas.map((idea) => (
          <div key={idea.id} className="glass-panel" style={{
            padding: '24px',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{
                  padding: '2px 8px',
                  borderRadius: '8px',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  background: 'rgba(139, 92, 246, 0.1)',
                  color: 'var(--text-secondary)',
                  border: '1px solid rgba(139, 92, 246, 0.15)',
                }}>
                  {idea.category}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  By {idea.author.name}
                </span>
              </div>
              <Link href={`/ideas/${idea.id}`}>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '6px',
                }}>
                  {idea.title}
                </h3>
              </Link>
              <p style={{
                color: 'var(--text-muted)',
                fontSize: '0.85rem',
                lineHeight: '1.4',
                maxWidth: '550px',
              }}>
                {idea.summary}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span>❤️ {idea.likes.length}</span>
                <span>💬 {idea.comments.length}</span>
              </div>
              <Link href={`/ideas/${idea.id}`} className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                View Spark
              </Link>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ maxWidth: '880px', margin: '40px auto' }}>
      {/* Profile Info Header */}
      <div className="glass-panel" style={{
        padding: '40px',
        border: '1px solid var(--border-color)',
        borderRadius: '24px',
        marginBottom: '32px',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '30px',
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'var(--accent-gradient)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.5rem',
          fontWeight: 700,
          color: '#ffffff',
          boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
        }}>
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 style={{
            fontSize: '2.25rem',
            fontWeight: 800,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)',
            marginBottom: '4px',
          }}>
            {user.name}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '8px' }}>
            ✉️ {user.email}
          </p>
          <span style={{
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            padding: '4px 10px',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-color)',
          }}>
            Joined {new Date(user.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Stats Counter Module */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '40px',
      }}>
        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-purple)', marginBottom: '4px' }}>
            {stats.sparksShared}
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            Sparks Shared
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#f43f5e', marginBottom: '4px' }}>
            {stats.likesReceived}
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            Likes Received
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#3b82f6', marginBottom: '4px' }}>
            {stats.commentsWritten}
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            Comments Written
          </div>
        </div>
      </div>

      {/* Tab Interface */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '24px',
        gap: '8px',
      }}>
        <button
          onClick={() => setActiveTab('my-sparks')}
          className="btn"
          style={{
            padding: '12px 20px',
            fontSize: '0.95rem',
            borderRadius: '10px 10px 0 0',
            border: 'none',
            background: activeTab === 'my-sparks' ? 'rgba(255,255,255,0.03)' : 'transparent',
            color: activeTab === 'my-sparks' ? 'var(--text-secondary)' : 'var(--text-muted)',
            borderBottom: `2px solid ${activeTab === 'my-sparks' ? 'var(--accent-purple)' : 'transparent'}`,
            cursor: 'pointer',
          }}
        >
          My Sparks ({myIdeas.length})
        </button>

        <button
          onClick={() => setActiveTab('liked-sparks')}
          className="btn"
          style={{
            padding: '12px 20px',
            fontSize: '0.95rem',
            borderRadius: '10px 10px 0 0',
            border: 'none',
            background: activeTab === 'liked-sparks' ? 'rgba(255,255,255,0.03)' : 'transparent',
            color: activeTab === 'liked-sparks' ? 'var(--text-secondary)' : 'var(--text-muted)',
            borderBottom: `2px solid ${activeTab === 'liked-sparks' ? 'var(--accent-purple)' : 'transparent'}`,
            cursor: 'pointer',
          }}
        >
          Liked Sparks ({likedIdeas.length})
        </button>
      </div>

      {/* Sparks lists */}
      <div>
        {activeTab === 'my-sparks' ? renderIdeaList(myIdeas) : renderIdeaList(likedIdeas)}
      </div>
    </div>
  );
}
