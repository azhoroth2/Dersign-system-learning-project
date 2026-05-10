import React, { useEffect, useRef, useState } from 'react';

export function ColorSwatch({ cssVar, label, value }) {
  const ref = useRef(null);
  const [resolved, setResolved] = useState(value || '');

  useEffect(() => {
    if (ref.current) {
      const computed = getComputedStyle(ref.current).backgroundColor;
      if (computed) setResolved(computed);
    }
  }, []);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0' }}>
      <div
        ref={ref}
        style={{
          width: 44,
          height: 44,
          borderRadius: 8,
          background: `var(${cssVar})`,
          border: '1px solid rgba(0,0,0,0.08)',
          flexShrink: 0,
        }}
      />
      <div>
        <code style={{ fontSize: 12, display: 'block', fontWeight: 600 }}>{cssVar}</code>
        <span style={{ fontSize: 11, color: '#888' }}>{label}</span>
      </div>
    </div>
  );
}

export function SpacingSwatch({ cssVar, label, px }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '6px 0' }}>
      <div
        style={{
          height: 20,
          width: `var(${cssVar})`,
          minWidth: 4,
          background: '#3b82f6',
          borderRadius: 2,
          flexShrink: 0,
        }}
      />
      <div>
        <code style={{ fontSize: 12, display: 'block', fontWeight: 600 }}>{cssVar}</code>
        <span style={{ fontSize: 11, color: '#888' }}>{label} · {px}px</span>
      </div>
    </div>
  );
}

export function RadiusSwatch({ cssVar, label, px }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '6px 0' }}>
      <div
        style={{
          width: 48,
          height: 48,
          background: '#e5e7eb',
          border: '2px solid #3b82f6',
          borderRadius: `var(${cssVar})`,
          flexShrink: 0,
        }}
      />
      <div>
        <code style={{ fontSize: 12, display: 'block', fontWeight: 600 }}>{cssVar}</code>
        <span style={{ fontSize: 11, color: '#888' }}>{label} · {px}px</span>
      </div>
    </div>
  );
}

export function TypographySwatch({ cssVar, label, children, style = {} }) {
  return (
    <div style={{ padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 4 }}>
        <code style={{ fontSize: 11, color: '#888', flexShrink: 0 }}>{cssVar}</code>
        <span style={{ fontSize: 11, color: '#bbb' }}>{label}</span>
      </div>
      <div style={{ fontFamily: 'var(--type-font-sans)', ...style }}>
        {children}
      </div>
    </div>
  );
}

export function Section({ title, description, children }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{
        fontFamily: 'var(--type-font-sans, sans-serif)',
        fontSize: 20,
        fontWeight: 700,
        margin: '0 0 4px',
        color: '#111827',
      }}>
        {title}
      </h2>
      {description && (
        <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 20px' }}>{description}</p>
      )}
      <div>{children}</div>
    </div>
  );
}

export function Group({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      {title && (
        <h3 style={{
          fontSize: 11,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#9ca3af',
          margin: '0 0 8px',
        }}>
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

export function ThemeWrapper({ theme, children }) {
  return (
    <div
      data-theme={theme}
      style={{
        padding: 24,
        borderRadius: 12,
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border-default)',
      }}
    >
      <span style={{
        fontSize: 11,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: 'var(--color-text-secondary)',
        display: 'block',
        marginBottom: 16,
      }}>
        {theme} mode
      </span>
      {children}
    </div>
  );
}
