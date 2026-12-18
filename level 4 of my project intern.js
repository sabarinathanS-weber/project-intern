import {
  createContext,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';

// ---------- Types & Shared Context ----------
type ProjectStatus = 'Planned' | 'In Progress' | 'Completed';

interface Project {
  id: number;
  title: string;
  category: string;
  status: ProjectStatus;
}

interface DashboardContextValue {
  ownerName: string;
  setOwnerName: (name: string) => void;
  projects: Project[];
  addProject: (title: string, category: string) => void;
  cycleStatus: (id: number) => void;
  isLoading: boolean;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return ctx;
}

const INITIAL_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Solar Panel Cleaning Robot',
    category: 'IoT / Clean-Tech',
    status: 'In Progress',
  },
  {
    id: 2,
    title: 'Smart Cold Room',
    category: 'Hardware / IoT',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'ElevateIQ',
    category: 'Software / AI',
    status: 'Planned',
  },
];

function DashboardProvider({ children }: { children: ReactNode }) {
  const [ownerName, setOwnerName] = useState('Sabarinathan S');
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProjects(INITIAL_PROJECTS);
      setIsLoading(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  function addProject(title: string, category: string) {
    const trimmedTitle = title.trim();
    const trimmedCategory = category.trim() || 'General';
    if (!trimmedTitle) return;

    setProjects((prev) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        category: trimmedCategory,
        status: 'Planned',
      },
      ...prev,
    ]);
  }

  function cycleStatus(id: number) {
    const order: ProjectStatus[] = ['Planned', 'In Progress', 'Completed'];
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextIndex = (order.indexOf(p.status) + 1) % order.length;
        return { ...p, status: order[nextIndex] };
      })
    );
  }

  return (
    <DashboardContext.Provider
      value={{ ownerName, setOwnerName, projects, addProject, cycleStatus, isLoading }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

// ---------- Loading Skeleton ----------
function LoadingSkeleton() {
  const barStyle = {
    backgroundColor: '#e5e7eb',
    borderRadius: '6px',
    marginBottom: '0.75rem',
  };

  return (
    <div role="status" aria-label="Loading dashboard data">
      <div style={{ ...barStyle, height: '24px', width: '40%' }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ ...barStyle, height: '90px', marginBottom: 0 }} />
        <div style={{ ...barStyle, height: '90px', marginBottom: 0 }} />
        <div style={{ ...barStyle, height: '90px', marginBottom: 0 }} />
      </div>
      <div style={{ ...barStyle, height: '64px' }} />
      <div style={{ ...barStyle, height: '64px' }} />
      <div style={{ ...barStyle, height: '64px' }} />
      <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>Loading dashboard...</p>
    </div>
  );
}

// ---------- Navigation Layout ----------
function Layout({ children }: { children: ReactNode }) {
  const { ownerName, projects } = useDashboard();
  const location = useLocation();

  const navLinkStyle = (path: string) => ({
    textDecoration: 'none',
    padding: '0.45rem 0.85rem',
    borderRadius: '6px',
    fontWeight: 600,
    fontSize: '0.9rem',
    color: location.pathname === path ? '#ffffff' : '#374151',
    backgroundColor: location.pathname === path ? '#2563eb' : 'transparent',
  });

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '1.5rem 1rem', fontFamily: 'sans-serif' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          paddingBottom: '1rem',
          marginBottom: '1.5rem',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '1.4rem' }}>Project Dashboard</h1>
          <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>
            Owner: <strong>{ownerName}</strong> · {projects.length} projects
          </span>
        </div>

        <nav style={{ display: 'flex', gap: '0.4rem' }}>
          <Link to="/" style={navLinkStyle('/')}>Overview</Link>
          <Link to="/projects" style={navLinkStyle('/projects')}>Projects</Link>
          <Link to="/settings" style={navLinkStyle('/settings')}>Settings</Link>
        </nav>
      </header>

      <main>{children}</main>
    </div>
  );
}

// ---------- Route 1: Overview (/) ----------
function OverviewPage() {
  const { projects, ownerName, isLoading } = useDashboard();

  if (isLoading) return <LoadingSkeleton />;

  const completed = projects.filter((p) => p.status === 'Completed').length;
  const inProgress = projects.filter((p) => p.status === 'In Progress').length;
  const planned = projects.filter((p) => p.status === 'Planned').length;

  const cardStyle = {
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    padding: '1rem',
    backgroundColor: '#ffffff',
  };

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Welcome back, {ownerName}</h2>
      <p style={{ color: '#4b5563', marginBottom: '1.25rem' }}>
        This summary updates automatically whenever you add projects or change statuses on other routes.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={cardStyle}>
          <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>Completed</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#059669' }}>{completed}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>In Progress</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#2563eb' }}>{inProgress}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>Planned</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#6b7280' }}>{planned}</div>
        </div>
      </div>

      <Link
        to="/projects"
        style={{
          display: 'inline-block',
          padding: '0.6rem 1rem',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          textDecoration: 'none',
          borderRadius: '6px',
          fontWeight: 600,
          fontSize: '0.9rem',
        }}
      >
        Manage Projects →
      </Link>
    </div>
  );
}

// ---------- Route 2: Projects (/projects) ----------
function ProjectsPage() {
  const { projects, addProject, cycleStatus, isLoading } = useDashboard();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');

  if (isLoading) return <LoadingSkeleton />;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    addProject(title, category);
    setTitle('');
    setCategory('');
  }

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Projects</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.6rem',
          marginBottom: '1.5rem',
        }}
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New project title"
          style={{
            flex: '2 1 200px',
            padding: '0.55rem 0.75rem',
            borderRadius: '6px',
            border: '1px solid #9ca3af',
          }}
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category (e.g., AI, IoT)"
          style={{
            flex: '1 1 160px',
            padding: '0.55rem 0.75rem',
            borderRadius: '6px',
            border: '1px solid #9ca3af',
          }}
        />
        <button
          type="submit"
          disabled={!title.trim()}
          style={{
            padding: '0.55rem 1rem',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: title.trim() ? '#2563eb' : '#9ca3af',
            color: '#ffffff',
            fontWeight: 600,
            cursor: title.trim() ? 'pointer' : 'not-allowed',
          }}
        >
          Add Project
        </button>
      </form>

      <div style={{ display: 'grid', gap: '0.85rem' }}>
        {projects.map((project) => (
          <article
            key={project.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              padding: '0.9rem 1rem',
              backgroundColor: '#ffffff',
            }}
          >
            <div>
              <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>{project.category}</div>
              <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{project.title}</div>
            </div>

            <button
              type="button"
              onClick={() => cycleStatus(project.id)}
              title="Click to cycle status"
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                backgroundColor: '#f3f4f6',
                fontWeight: 600,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              {project.status}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

// ---------- Route 3: Settings (/settings) ----------
function SettingsPage() {
  const { ownerName, setOwnerName } = useDashboard();

  return (
    <div style={{ maxWidth: '420px' }}>
      <h2 style={{ marginTop: 0 }}>Settings</h2>
      <p style={{ color: '#4b5563', fontSize: '0.92rem' }}>
        Changes here are stored in shared Context and update the header and Overview page immediately.
      </p>

      <label htmlFor="ownerName" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
        Dashboard Owner Name
      </label>
      <input
        id="ownerName"
        type="text"
        value={ownerName}
        onChange={(e) => setOwnerName(e.target.value)}
        style={{
          width: '100%',
          padding: '0.6rem 0.75rem',
          borderRadius: '6px',
          border: '1px solid #9ca3af',
          fontSize: '0.95rem',
        }}
      />
    </div>
  );
}

// ---------- 404 Route (*) ----------
function NotFoundPage() {
  return (
    <div
      style={{
        padding: '2.5rem 1rem',
        textAlign: 'center',
        border: '1px dashed #d1d5db',
        borderRadius: '8px',
      }}
    >
      <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.8rem' }}>404 — Page Not Found</h2>
      <p style={{ color: '#6b7280', marginBottom: '1.25rem' }}>
        The route you visited does not exist.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          padding: '0.55rem 1rem',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          textDecoration: 'none',
          borderRadius: '6px',
          fontWeight: 600,
        }}
      >
        Back to Overview
      </Link>
    </div>
  );
}

// ---------- Root App ----------
export default function App() {
  return (
    <DashboardProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </DashboardProvider>
  );
}
