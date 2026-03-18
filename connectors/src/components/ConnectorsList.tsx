import React, { useState } from 'react';

const connectors = [
  { id: 1, name: 'Salesforce', status: 'Active', type: 'CRM' },
  { id: 2, name: 'Slack', status: 'Active', type: 'Messaging' },
  { id: 3, name: 'Google Workspace', status: 'Inactive', type: 'Productivity' },
  { id: 4, name: 'Jira', status: 'Active', type: 'Project Management' },
  { id: 5, name: 'GitHub', status: 'Pending', type: 'DevOps' },
];

const styles: Record<string, React.CSSProperties> = {
  container: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    maxWidth: 720,
    margin: '0 auto',
    padding: 32,
  },
  heading: {
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 8,
    color: '#1a1a2e',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 24,
  },
  badge: {
    display: 'inline-block',
    padding: '2px 10px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
  },
  card: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
    borderRadius: 12,
    border: '1px solid #e5e7eb',
    marginBottom: 12,
    background: '#fff',
    transition: 'box-shadow 0.2s',
    cursor: 'pointer',
  },
  cardLeft: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: 600,
    color: '#111827',
  },
  type: {
    fontSize: 13,
    color: '#9ca3af',
  },
};

const statusColors: Record<string, { bg: string; color: string }> = {
  Active: { bg: '#dcfce7', color: '#15803d' },
  Inactive: { bg: '#fee2e2', color: '#b91c1c' },
  Pending: { bg: '#fef9c3', color: '#a16207' },
};

export default function ConnectorsList() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Connectors</h2>
      <p style={styles.subtitle}>
        This component is served from the <strong>connectors</strong> remote app
        via Module Federation.
      </p>
      {connectors.map(c => {
        const colors = statusColors[c.status] ?? statusColors.Pending;
        const isSelected = selected === c.id;
        return (
          <div
            key={c.id}
            style={{
              ...styles.card,
              boxShadow: isSelected
                ? '0 0 0 2px #6366f1'
                : '0 1px 3px rgba(0,0,0,0.04)',
            }}
            onClick={() => setSelected(isSelected ? null : c.id)}
          >
            <div style={styles.cardLeft}>
              <span style={styles.name}>{c.name}</span>
              <span style={styles.type}>{c.type}</span>
            </div>
            <span
              style={{
                ...styles.badge,
                background: colors.bg,
                color: colors.color,
              }}
            >
              {c.status}
            </span>
          </div>
        );
      })}
    </div>
  );
}
