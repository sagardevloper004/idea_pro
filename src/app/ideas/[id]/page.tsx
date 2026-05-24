import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import SparkActions from '@/components/SparkActions';
import CommentForm from '@/components/CommentForm';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function IdeaDetailPage({ params }: PageProps) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  // Retrieve Idea details
  const idea = await prisma.idea.findUnique({
    where: { id },
    include: {
      author: {
        select: { id: true, name: true, email: true }
      },
      likes: true,
      comments: {
        include: {
          user: {
            select: { name: true }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      }
    }
  });

  if (!idea) {
    notFound();
  }

  // Determine if the current logged-in user has liked this spark
  let hasLiked = false;
  let loggedInUserId = '';

  if (session && session.user) {
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { id: true }
    });
    
    if (dbUser) {
      loggedInUserId = dbUser.id;
      hasLiked = idea.likes.some((like) => like.userId === dbUser.id);
    }
  }

  const parsedTags = idea.tags
    ? idea.tags.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 16px' }}>
      {/* Back Button */}
      <Link href="/" style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        color: 'var(--text-muted)',
        fontSize: '0.95rem',
        marginBottom: '24px',
        transition: 'color 0.2s',
      }}>
        ← Back to Sparks Feed
      </Link>

      {/* Main Spark Panel */}
      <div className="glass-panel" style={{
        padding: '40px',
        border: '1px solid var(--border-color)',
        borderRadius: '24px',
        marginBottom: '40px',
      }}>
        {/* Category & Date Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
        }}>
          <span style={{
            padding: '6px 14px',
            borderRadius: '16px',
            fontSize: '0.8rem',
            fontWeight: 600,
            background: 'rgba(139, 92, 246, 0.1)',
            color: 'var(--text-secondary)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
          }}>
            {idea.category}
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Launched {new Date(idea.createdAt).toLocaleDateString(undefined, {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </span>
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 800,
          lineHeight: '1.25',
          marginBottom: '16px',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-heading)',
        }}>
          {idea.title}
        </h1>

        {/* Author Credit */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '32px',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            fontWeight: 700,
            color: '#ffffff',
          }}>
            {idea.author.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {idea.author.name}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Creator & Builder
            </div>
          </div>
        </div>

        {/* Summary (Preview) */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.02)',
          borderLeft: '4px solid var(--accent-purple)',
          padding: '16px 20px',
          borderRadius: '0 8px 8px 0',
          fontSize: '1.05rem',
          lineHeight: '1.6',
          marginBottom: '32px',
          color: 'var(--text-primary)',
        }}>
          <strong>Summary:</strong> {idea.summary}
        </div>

        {/* Main Detailed Description */}
        <div style={{
          fontSize: '1.1rem',
          lineHeight: '1.7',
          color: 'var(--text-primary)',
          whiteSpace: 'pre-wrap',
          marginBottom: '32px',
        }}>
          {idea.description}
        </div>

        {/* Tag pills */}
        {parsedTags.length > 0 && (
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '32px',
          }}>
            {parsedTags.map((tag, idx) => (
              <span key={idx} style={{
                padding: '4px 12px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                color: '#60a5fa',
                background: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.15)',
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Like & Share Action bar */}
        <SparkActions
          ideaId={idea.id}
          initialLikesCount={idea.likes.length}
          initialLiked={hasLiked}
          isAuthenticated={!!session}
        />
      </div>

      {/* Discussion / Comments Section */}
      <div className="glass-panel" style={{
        padding: '40px',
        border: '1px solid var(--border-color)',
        borderRadius: '24px',
      }}>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          fontFamily: 'var(--font-heading)',
          color: 'var(--text-primary)',
          marginBottom: '28px',
        }}>
          Feedback & Suggestions ({idea.comments.length})
        </h2>

        {/* Add comment Form */}
        {session ? (
          <CommentForm ideaId={idea.id} />
        ) : (
          <div className="glass-panel" style={{
            padding: '24px',
            textAlign: 'center',
            marginBottom: '32px',
            border: '1px dashed var(--border-color)',
            borderRadius: '12px',
          }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Have some feedback?{' '}
              <Link href={`/login?callbackUrl=/ideas/${idea.id}`} style={{
                color: 'var(--text-secondary)',
                fontWeight: 600,
              }}>
                Sign In
              </Link>{' '}
              to share your thoughts on this Spark.
            </p>
          </div>
        )}

        {/* List of comments */}
        {idea.comments.length === 0 ? (
          <p style={{
            color: 'var(--text-muted)',
            textAlign: 'center',
            fontSize: '0.95rem',
            padding: '30px 0',
          }}>
            No comments yet. Be the first to share your constructive thoughts!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {idea.comments.map((comment) => (
              <div key={comment.id} style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '20px',
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'rgba(139, 92, 246, 0.2)',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}>
                      {comment.user.name.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {comment.user.name}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {new Date(comment.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: '1.5',
                  color: 'var(--text-primary)',
                  whiteSpace: 'pre-wrap',
                }}>
                  {comment.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
