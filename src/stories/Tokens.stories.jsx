import React from 'react';
import {
  ColorSwatch,
  SpacingSwatch,
  RadiusSwatch,
  TypographySwatch,
  Section,
  Group,
  ThemeWrapper,
} from './token-doc/TokenSwatch';

export default {
  title: 'Design Tokens',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Design tokens exported from Figma DS. 4 levels: **Primitives → Typography → Semantic → Component**. Source: `src/tokens/tokens.css` + `src/tokens/tokens.json` (W3C DTCG).',
      },
    },
  },
};

/* ─────────────────────────────────────────────
   PRIMITIVES — Colors
───────────────────────────────────────────── */
export const PrimitiveColors = {
  name: 'Primitives / Colors',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Section title="Primitive Colors" description="Raw palette. Never use directly in components — reference via semantic tokens.">
        <Group title="Blue">
          {[50,100,200,300,400,500,600,700,800,900].map(n => (
            <ColorSwatch key={n} cssVar={`--primitive-color-blue-${n}`} label={`blue-${n}`} />
          ))}
        </Group>
        <Group title="Gray">
          {[0,50,100,200,300,400,500,600,700,800,900,950].map(n => (
            <ColorSwatch key={n} cssVar={`--primitive-color-gray-${n}`} label={`gray-${n}`} />
          ))}
        </Group>
        <Group title="Accent">
          <ColorSwatch cssVar="--primitive-color-red-500"    label="red-500" />
          <ColorSwatch cssVar="--primitive-color-green-500"  label="green-500" />
          <ColorSwatch cssVar="--primitive-color-yellow-500" label="yellow-500" />
        </Group>
      </Section>
    </div>
  ),
};

/* ─────────────────────────────────────────────
   PRIMITIVES — Spacing
───────────────────────────────────────────── */
export const PrimitiveSpacing = {
  name: 'Primitives / Spacing',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Section title="Spacing Scale" description="4px base grid. Use spacing tokens for margin, padding, and gap.">
        {[
          ['1', 4], ['2', 8], ['3', 12], ['4', 16], ['5', 20],
          ['6', 24], ['8', 32], ['10', 40], ['12', 48], ['16', 64],
        ].map(([n, px]) => (
          <SpacingSwatch key={n} cssVar={`--primitive-spacing-${n}`} label={`spacing-${n}`} px={px} />
        ))}
      </Section>
    </div>
  ),
};

/* ─────────────────────────────────────────────
   PRIMITIVES — Radius
───────────────────────────────────────────── */
export const PrimitiveRadius = {
  name: 'Primitives / Radius',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Section title="Border Radius" description="Use radius tokens for consistent corner rounding.">
        {[
          ['sm', 4], ['md', 8], ['lg', 12], ['xl', 16], ['full', 9999],
        ].map(([n, px]) => (
          <RadiusSwatch key={n} cssVar={`--primitive-radius-${n}`} label={`radius-${n}`} px={px} />
        ))}
      </Section>
    </div>
  ),
};

/* ─────────────────────────────────────────────
   TYPOGRAPHY — Font Families
───────────────────────────────────────────── */
export const TypographyFontFamilies = {
  name: 'Typography / Font Families',
  render: () => (
    <div style={{ maxWidth: 640 }}>
      <Section title="Font Families" description="Font family tokens. font-sans is the primary UI font.">
        <TypographySwatch cssVar="--type-font-sans" label="Inter, sans-serif" style={{ fontFamily: 'var(--type-font-sans)', fontSize: 20 }}>
          The quick brown fox jumps over the lazy dog
        </TypographySwatch>
        <TypographySwatch cssVar="--type-font-serif" label="Newsreader, serif" style={{ fontFamily: 'var(--type-font-serif)', fontSize: 20 }}>
          The quick brown fox jumps over the lazy dog
        </TypographySwatch>
        <TypographySwatch cssVar="--type-font-code" label="SF Mono, monospace" style={{ fontFamily: 'var(--type-font-code)', fontSize: 18 }}>
          const token = {'{"$value": "#2563eb"}'};
        </TypographySwatch>
      </Section>
    </div>
  ),
};

/* ─────────────────────────────────────────────
   TYPOGRAPHY — Scale
───────────────────────────────────────────── */
export const TypographyScale = {
  name: 'Typography / Scale',
  render: () => (
    <div style={{ maxWidth: 700 }}>
      <Section title="Font Size Scale" description="Responsive scale: Large (default) → Middle (≤1280px) → Small (≤768px). Resize viewport to see changes.">
        {[
          ['100', '14/12/11px'],
          ['200', '16/14/13px'],
          ['300', '18/16/14px'],
          ['400', '24/18/16px'],
          ['500', '28/24/20px'],
          ['600', '36/32/24px'],
          ['700', '48/40/32px'],
          ['800', '64/48/40px'],
          ['900', '80/64/56px'],
        ].map(([n, sizes]) => (
          <TypographySwatch
            key={n}
            cssVar={`--type-size-${n}`}
            label={`L/M/S: ${sizes}`}
            style={{
              fontSize: `var(--type-size-${n})`,
              lineHeight: `var(--type-lh-${n})`,
              fontFamily: 'var(--type-font-sans)',
            }}
          >
            Size {n}
          </TypographySwatch>
        ))}
      </Section>
    </div>
  ),
};

/* ─────────────────────────────────────────────
   TYPOGRAPHY — Font Weights
───────────────────────────────────────────── */
export const TypographyWeights = {
  name: 'Typography / Weights',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Section title="Font Weights">
        {[100,200,300,400,500,600,700,800,900].map(n => (
          <TypographySwatch
            key={n}
            cssVar={`--type-weight-${n}`}
            label={`weight-${n}`}
            style={{
              fontFamily: 'var(--type-font-sans)',
              fontSize: 20,
              fontWeight: `var(--type-weight-${n})`,
            }}
          >
            Weight {n} — Inter
          </TypographySwatch>
        ))}
      </Section>
    </div>
  ),
};

/* ─────────────────────────────────────────────
   SEMANTIC — Light & Dark
───────────────────────────────────────────── */
export const SemanticColors = {
  name: 'Semantic / Light & Dark',
  render: () => {
    const semanticTokens = [
      ['--color-bg-primary',          'Background primary'],
      ['--color-bg-secondary',        'Background secondary'],
      ['--color-bg-tertiary',         'Background tertiary'],
      ['--color-bg-inverse',          'Background inverse'],
      ['--color-text-primary',        'Text primary'],
      ['--color-text-secondary',      'Text secondary'],
      ['--color-text-disabled',       'Text disabled'],
      ['--color-text-inverse',        'Text inverse'],
      ['--color-interactive-primary', 'Interactive primary'],
      ['--color-interactive-hover',   'Interactive hover'],
      ['--color-error',               'Error'],
      ['--color-success',             'Success'],
      ['--color-warning',             'Warning'],
      ['--color-border-default',      'Border default'],
      ['--color-border-strong',       'Border strong'],
    ];

    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 880 }}>
        <ThemeWrapper theme="light">
          {semanticTokens.map(([cssVar, label]) => (
            <ColorSwatch key={cssVar} cssVar={cssVar} label={label} />
          ))}
        </ThemeWrapper>
        <ThemeWrapper theme="dark">
          {semanticTokens.map(([cssVar, label]) => (
            <ColorSwatch key={cssVar} cssVar={cssVar} label={label} />
          ))}
        </ThemeWrapper>
      </div>
    );
  },
};

/* ─────────────────────────────────────────────
   COMPONENT TOKENS
───────────────────────────────────────────── */
export const ComponentTokens = {
  name: 'Component / All',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Section title="Component Tokens" description="Scoped to each component. Reference semantic layer — auto-switch with theme.">
        <Group title="Button">
          <ColorSwatch cssVar="--button-bg-default" label="bg-default → --color-interactive-primary" />
          <ColorSwatch cssVar="--button-bg-hover"   label="bg-hover → --color-interactive-hover" />
          <ColorSwatch cssVar="--button-text"        label="text → --color-text-inverse" />
        </Group>
        <Group title="Input">
          <ColorSwatch cssVar="--input-bg"             label="bg → --color-bg-primary" />
          <ColorSwatch cssVar="--input-border-default" label="border-default → --color-border-default" />
          <ColorSwatch cssVar="--input-border-error"   label="border-error → --color-error" />
          <ColorSwatch cssVar="--input-text"           label="text → --color-text-primary" />
          <ColorSwatch cssVar="--input-placeholder"    label="placeholder → --color-text-secondary" />
        </Group>
        <Group title="Card">
          <ColorSwatch cssVar="--card-bg"     label="bg → --color-bg-primary" />
          <ColorSwatch cssVar="--card-border" label="border → --color-border-default" />
        </Group>
      </Section>
    </div>
  ),
};
