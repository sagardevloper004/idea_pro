'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function FeedFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('q', search.trim());
    if (category !== 'All') params.set('category', category);
    if (sort !== 'newest') params.set('sort', sort);
    
    const queryString = params.toString();
    router.push(queryString ? `/?${queryString}` : '/');
  }, [search, category, sort, router]);

  const categories = ['All', 'Tech', 'Business', 'Design', 'Social', 'Art'];

  return (
    <div className="glass-panel" style={{
      padding: '24px',
      marginBottom: '32px',
      border: '1px solid var(--border-color)',
      borderRadius: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        {/* Search Input */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="form-label">Search Sparks</label>
          <input
            type="text"
            className="form-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, tags, description..."
          />
        </div>

        {/* Sorting Dropdown */}
        <div style={{ width: '180px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="form-label">Sort By</label>
          <select
            className="form-input"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              backgroundColor: 'rgba(15, 12, 25, 0.95)',
              cursor: 'pointer',
            }}
          >
            <option value="newest">Newest Sparks</option>
            <option value="trending">Trending (Most Likes)</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span className="form-label">Filter by Category</span>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="btn"
              style={{
                padding: '6px 16px',
                fontSize: '0.85rem',
                borderRadius: '20px',
                background: category === cat ? 'var(--accent-gradient)' : 'rgba(255, 255, 255, 0.03)',
                color: '#ffffff',
                border: `1px solid ${category === cat ? 'transparent' : 'var(--border-color)'}`,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
