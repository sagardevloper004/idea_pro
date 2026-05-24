'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navigation() {
  const { data: session, status } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="glass-panel" style={{
      margin: '20px auto',
      padding: '16px 32px',
      maxWidth: '1200px',
      width: 'calc(100% - 40px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: '20px',
      zIndex: 100,
    }}>
      <Link href="/" style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '1.5rem',
        fontWeight: 800,
        background: 'var(--accent-gradient)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        ✨ MindSparks
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link href="/" style={{
          fontSize: '0.95rem',
          fontWeight: 500,
          opacity: 0.8,
          transition: 'opacity 0.2s',
        }}>
          Feed
        </Link>

        {status === 'authenticated' && session?.user ? (
          <>
            <Link href="/ideas/new" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              + New Spark
            </Link>
            <div style={{ position: 'relative' }}>
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="btn btn-secondary" 
                style={{ 
                  padding: '8px 16px', 
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                👤 {session.user.name || 'User'}
              </button>
              {dropdownOpen && (
                <div className="glass-panel" style={{
                  position: 'absolute',
                  right: 0,
                  top: '45px',
                  width: '180px',
                  padding: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(15, 12, 25, 0.95)',
                }}>
                  <Link 
                    href="/profile" 
                    onClick={() => setDropdownOpen(false)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      textAlign: 'left',
                      display: 'block',
                      transition: 'background 0.2s',
                    }}
                  >
                    My Profile
                  </Link>
                  <button 
                    onClick={() => {
                      setDropdownOpen(false);
                      signOut({ callbackUrl: '/' });
                    }}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      textAlign: 'left',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#ef4444',
                      width: '100%',
                      display: 'block',
                      transition: 'background 0.2s',
                    }}
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          status !== 'loading' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link href="/login" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                Sign In
              </Link>
              <Link href="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                Sign Up
              </Link>
            </div>
          )
        )}
      </div>
    </nav>
  );
}
