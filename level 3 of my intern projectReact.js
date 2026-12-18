import { useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

type Status = 'loading' | 'error' | 'empty' | 'success';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [retryCount, setRetryCount] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setStatus('loading');
      setErrorMessage('');

      try {
        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: User[] = await response.json();

        // Guard against setting state if the component unmounted mid-request
        if (controller.signal.aborted) return;

        if (!Array.isArray(data) || data.length === 0) {
          setUsers([]);
          setStatus('empty');
          return;
        }

        setUsers(data);
        setStatus('success');
      } catch (err) {
        if (controller.signal.aborted) return;

        const message =
          err instanceof Error ? err.message : 'Something went wrong while fetching data.';
        setErrorMessage(message);
        setStatus('error');
      }
    }

    loadUsers();

    // Cleanup: abort the in-flight request on unmount or retry
    return () => {
      controller.abort();
    };
  }, [retryCount]);

  function handleRetry() {
    setRetryCount((prev) => prev + 1);
  }

  return (
    <div
      style={{
        maxWidth: '720px',
        margin: '2.5rem auto',
        padding: '0 1rem',
        fontFamily: 'sans-serif',
      }}
    >
      <header
        style={{
          marginBottom: '1.5rem',
          borderBottom: '1px solid #e5e7eb',
          paddingBottom: '1rem',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '1.6rem' }}>Users Directory</h1>
        <p style={{ margin: '0.4rem 0 0', color: '#4b5563', fontSize: '0.95rem' }}>
          Level 3 React build: public API fetch with loading, error, empty, cleanup, and retry states.
        </p>
      </header>

      <main>
        {status === 'loading' && (
          <div
            role="status"
            style={{
              padding: '2rem',
              textAlign: 'center',
              border: '1px dashed #cbd5e1',
              borderRadius: '8px',
              color: '#334155',
            }}
          >
            Loading users...
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            style={{
              padding: '1.5rem',
              border: '1px solid #ef4444',
              borderRadius: '8px',
              backgroundColor: '#fef2f2',
              color: '#991b1b',
            }}
          >
            <p style={{ margin: '0 0 0.75rem', fontWeight: 600 }}>Could not load users</p>
            <p style={{ margin: '0 0 1rem', fontSize: '0.9rem' }}>{errorMessage}</p>
            <button
              type="button"
              onClick={handleRetry}
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Retry
            </button>
          </div>
        )}

        {status === 'empty' && (
          <div
            style={{
              padding: '2rem',
              textAlign: 'center',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              color: '#4b5563',
            }}
          >
            <p style={{ margin: '0 0 1rem' }}>No users were returned by the API.</p>
            <button
              type="button"
              onClick={handleRetry}
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
          </div>
        )}

        {status === 'success' && (
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {users.map((user) => (
              <article
                key={user.id}
                style={{
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  padding: '1rem',
                  backgroundColor: '#ffffff',
                }}
              >
                <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>{user.name}</h2>
                <p style={{ margin: '0 0 0.2rem', color: '#374151', fontSize: '0.92rem' }}>
                  {user.email}
                </p>
                <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>
                  Company: {user.company.name}
                </span>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
