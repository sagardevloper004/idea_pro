import React, { Suspense } from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import FeedFilters from '@/components/FeedFilters';

export const dynamic = 'force-dynamic';

interface PageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
  }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;
  const { q, category, sort } = resolvedSearchParams;

  // Query parameters parsing
  const searchFilter = q ? q.trim() : undefined;
  const categoryFilter = category && category !== 'All' ? category : undefined;

  // Retrieve ideas
  const ideas = await prisma.idea.findMany({
    where: {
      AND: [
        categoryFilter ? { category: { equals: categoryFilter } } : {},
        searchFilter ? {
          OR: [
            { title: { contains: searchFilter } },
            { summary: { contains: searchFilter } },
            { tags: { contains: searchFilter } },
          ]
        } : {},
      ]
    },
    include: {
      author: {
        select: { name: true }
      },
      likes: true,
      comments: {
        select: { id: true }
      }
    },
    orderBy: sort === 'trending'
      ? { likes: { _count: 'desc' } }
      : { createdAt: 'desc' }
  });

  return (
    <div style={{ padding: '20px 0' }}>
      {/* Welcome Banner */}
      <div className="glass-panel" style={{
        padding: '60px 40px',
        marginBottom: '40px',
        textAlign: 'center',
        border: '1px solid var(--border-color)',
        borderRadius: '24px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: 800,
          marginBottom: '16px',
          fontFamily: 'var(--font-heading)',
          background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Fuel Your Imagination
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: 'var(--text-muted)',
          maxWidth: '600px',
          margin: '0 auto 30px',
          lineHeight: '1.6',
        }}>
          Post your sparks, get constructive comments, track likes, and collaborate on the next big concept.
        </p>
        <Link href="/ideas/new" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
          🚀 Launch a Spark
        </Link>
      </div>

      {/* Dynamic Filters */}
      <Suspense fallback={<div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading filters...</div>}>
        <FeedFilters />
      </Suspense>

      {/* Ideas Feed */}
      <h2 style={{
        fontSize: '1.75rem',
        fontWeight: 700,
        marginBottom: '24px',
        fontFamily: 'var(--font-heading)',
        color: 'var(--text-primary)',
      }}>
        {ideas.length === 0 ? 'No Sparks Found' : `Recent Sparks (${ideas.length})`}
      </h2>

      {ideas.length === 0 ? (
        <div className="glass-panel" style={{
          padding: '60px 20px',
          textAlign: 'center',
          border: '1px dashed var(--border-color)',
          borderRadius: '16px',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '16px' }}>
            No ideas match your current filter selection. Be the first to share one!
          </p>
          <Link href="/ideas/new" className="btn btn-secondary">
            + Share the First Spark
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '24px',
        }}>
          {ideas.map((idea) => {
            const parsedTags = idea.tags
              ? idea.tags.split(',').map((t) => t.trim()).filter(Boolean)
              : [];
            
            return (
              <div key={idea.id} className="glass-panel" style={{
                padding: '28px',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
              }}>
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: 'rgba(139, 92, 246, 0.1)',
                      color: 'var(--text-secondary)',
                      border: '1px solid rgba(139, 92, 246, 0.2)',
                    }}>
                      {idea.category}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {new Date(idea.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  <Link href={`/ideas/${idea.id}`} style={{ display: 'block' }}>
                    <h3 style={{
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      marginBottom: '8px',
                      lineHeight: '1.3',
                      color: 'var(--text-primary)',
                      transition: 'color 0.2s',
                    }}>
                      {idea.title}
                    </h3>
                  </Link>

                  <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    lineHeight: '1.5',
                    marginBottom: '20px',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>
                    {idea.summary}
                  </p>
                </div>

                <div>
                  {parsedTags.length > 0 && (
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                      marginBottom: '20px',
                    }}>
                      {parsedTags.map((tag, idx) => (
                        <span key={idx} style={{
                          fontSize: '0.75rem',
                          color: '#60a5fa',
                        }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '16px',
                    borderTop: '1px solid var(--border-color)',
                  }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      By <strong style={{ color: 'var(--text-primary)' }}>{idea.author.name}</strong>
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                      }}>
                        ❤️ {idea.likes.length}
                      </span>
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                      }}>
                        💬 {idea.comments.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
