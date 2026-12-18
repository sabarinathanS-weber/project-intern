import type { ReactNode } from 'react';

// 1. Data & Types
interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  status: 'Completed' | 'In Progress' | 'Planned';
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Solar Panel Cleaning Robot',
    description: 'Autonomous unit using sensors and rotating brushes with IoT monitoring.',
    category: 'IoT / Clean-Tech',
    status: 'In Progress',
  },
  {
    id: 2,
    title: 'Smart Cold Room',
    description: 'Modular solar-assisted cold storage with tri-hybrid energy storage.',
    category: 'Hardware / IoT',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'ElevateIQ',
    description: 'Digital twin concept for predictive elevator diagnostics.',
    category: 'Software / AI',
    status: 'Planned',
  },
];

// 2. Header Component
interface HeaderProps {
  title: string;
  subtitle: string;
}

function Header({ title, subtitle }: HeaderProps) {
  return (
    <header style={{ padding: '2rem 1rem', borderBottom: '1px solid #e5e7eb' }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      <p style={{ margin: '0.5rem 0 0', color: '#4b5563' }}>{subtitle}</p>
    </header>
  );
}

// 3. Section Component
interface SectionProps {
  title: string;
  children: ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <section style={{ padding: '2rem 1rem' }}>
      <h2 style={{ marginBottom: '1rem' }}>{title}</h2>
      {children}
    </section>
  );
}

// 4. ProjectCard Component (Reused with different data)
interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  status: 'Completed' | 'In Progress' | 'Planned';
}

function ProjectCard({
  title,
  description,
  category,
  status,
}: ProjectCardProps) {
  return (
    <article
      style={{
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        padding: '1rem',
        backgroundColor: '#ffffff',
      }}
    >
      <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>{category}</span>
      <h3 style={{ margin: '0.25rem 0 0.5rem' }}>{title}</h3>
      <p style={{ margin: '0 0 0.75rem', color: '#374151' }}>{description}</p>
      <strong style={{ fontSize: '0.85rem' }}>Status: {status}</strong>
    </article>
  );
}

// 5. Footer Component
interface FooterProps {
  author: string;
  year: number;
}

function Footer({ author, year }: FooterProps) {
  return (
    <footer
      style={{
        padding: '1.5rem 1rem',
        borderTop: '1px solid #e5e7eb',
        color: '#6b7280',
        fontSize: '0.9rem',
      }}
    >
      © {year} {author}
    </footer>
  );
}

// Main App Component
export default function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <Header
        title="Project Showcase"
        subtitle="Level 1 React warm-up built with reusable, typed components."
      />

      <main>
        <Section title="Featured Projects">
          <div style={{ display: 'grid', gap: '1rem' }}>
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                category={project.category}
                status={project.status}
              />
            ))}
          </div>
        </Section>
      </main>

      <Footer author="Sabarinathan S" year={2026} />
    </div>
  );
}
