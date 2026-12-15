import React from 'react';
import Image from 'next/image';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import { YouTubeEmbed } from './YouTubeEmbed';
import { LinkEmbed } from './LinkEmbed';
import { urlForImage } from '@/lib/sanity/image';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function extractText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return '';
}

function extractStandaloneUrl(value: any): string | null {
  if (!value || !Array.isArray(value.children) || value.children.length !== 1) return null;
  const child = value.children[0];
  const text = typeof child?.text === 'string' ? child.text.trim() : '';
  if (/^https?:\/\/\S+$/i.test(text)) {
    return text;
  }
  if (Array.isArray(value.markDefs) && value.markDefs.length === 1 && child?.marks?.length === 1) {
    const def = value.markDefs.find((m: any) => m._key === child.marks[0] && m._type === 'link');
    if (def?.href && /^https?:\/\/\S+$/i.test(def.href) && text === def.href) {
      return def.href;
    }
  }
  return null;
}

export const portableTextComponents: PortableTextComponents = {
  types: {
    youtube: ({ value }) => (
      <YouTubeEmbed url={value?.url} title={value?.title} caption={value?.caption} />
    ),
    embed: ({ value }) => (
      <LinkEmbed url={value?.url || value?.href} title={value?.title} caption={value?.caption} />
    ),
    linkEmbed: ({ value }) => (
      <LinkEmbed url={value?.url || value?.href} title={value?.title} caption={value?.caption} />
    ),
    video: ({ value }) => (
      <LinkEmbed url={value?.url} title={value?.title} caption={value?.caption} />
    ),
    code: ({ value }) => {
      if (!value?.code) return null;
      return (
        <div
          style={{
            margin: '2rem 0',
            borderRadius: '14px',
            overflow: 'hidden',
            background: '#0b132b',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 10px 28px rgba(11, 19, 43, 0.14)',
          }}
        >
          {value.language && (
            <div
              style={{
                padding: '0.55rem 1rem',
                background: '#111d3d',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#94a3b8',
                fontFamily: 'var(--font-mono), monospace',
              }}
            >
              {value.language}
            </div>
          )}
          <pre
            style={{
              margin: 0,
              padding: '1.15rem 1.25rem',
              overflowX: 'auto',
              fontSize: '0.9rem',
              lineHeight: 1.65,
              color: '#f8fafc',
              fontFamily: 'var(--font-mono), monospace',
            }}
          >
            <code>{value.code}</code>
          </pre>
        </div>
      );
    },
    image: ({ value }) => {
      const imgUrl = value?.url || urlForImage(value);
      if (!imgUrl) return null;

      return (
        <figure style={{ margin: '2.25rem 0', width: '100%' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 'auto',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 8px 30px rgba(11, 19, 43, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
            }}
          >
            <Image
              src={typeof imgUrl === 'string' ? imgUrl : imgUrl.url()}
              alt={value?.alt || 'NetBots Architecture Article Illustration'}
              width={1000}
              height={560}
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
          {value?.caption && (
            <figcaption
              style={{
                marginTop: '0.75rem',
                textAlign: 'center',
                fontSize: '0.85rem',
                color: '#64748b',
                fontStyle: 'italic',
              }}
            >
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }) => {
      const id = slugify(extractText(children));
      return (
        <h2
          id={id}
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: 'clamp(1.5rem, 2.8vw, 1.95rem)',
            fontWeight: 700,
            color: '#0b132b',
            letterSpacing: '-0.025em',
            margin: '2.5rem 0 1rem 0',
            lineHeight: 1.25,
            scrollMarginTop: '108px',
          }}
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }) => {
      const id = slugify(extractText(children));
      return (
        <h3
          id={id}
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: 'clamp(1.25rem, 2.2vw, 1.45rem)',
            fontWeight: 700,
            color: '#0b132b',
            letterSpacing: '-0.02em',
            margin: '2rem 0 0.75rem 0',
            lineHeight: 1.3,
            scrollMarginTop: '108px',
          }}
        >
          {children}
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4
        style={{
          fontFamily: 'var(--font-display), sans-serif',
          fontSize: '1.12rem',
          fontWeight: 700,
          color: '#0b132b',
          margin: '1.75rem 0 0.5rem 0',
        }}
      >
        {children}
      </h4>
    ),
    normal: ({ children, value }) => {
      const standaloneUrl = extractStandaloneUrl(value);
      if (standaloneUrl) {
        return <LinkEmbed url={standaloneUrl} />;
      }
      return (
        <p
          style={{
            fontSize: '1.0625rem',
            color: '#334155',
            lineHeight: 1.8,
            marginBottom: '1.45rem',
            overflowWrap: 'anywhere',
          }}
        >
          {children}
        </p>
      );
    },
    blockquote: ({ children }) => (
      <blockquote
        style={{
          margin: '2rem 0',
          padding: '1.25rem 1.5rem',
          background: 'rgba(0, 54, 171, 0.04)',
          borderLeft: '4px solid #0036AB',
          borderRadius: '0 12px 12px 0',
          fontSize: '1.1rem',
          fontStyle: 'italic',
          color: '#0b132b',
          lineHeight: 1.7,
        }}
      >
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul
        style={{
          margin: '0 0 1.65rem 1.5rem',
          paddingLeft: '1rem',
          color: '#334155',
          fontSize: '1.05rem',
          lineHeight: 1.75,
          listStyleType: 'disc',
        }}
      >
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol
        style={{
          margin: '0 0 1.65rem 1.5rem',
          paddingLeft: '1rem',
          color: '#334155',
          fontSize: '1.05rem',
          lineHeight: 1.75,
          listStyleType: 'decimal',
        }}
      >
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li style={{ marginBottom: '0.55rem' }}>{children}</li>,
    number: ({ children }) => <li style={{ marginBottom: '0.55rem' }}>{children}</li>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || '#';
      const isExternal = /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          style={{
            color: '#0036AB',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
            fontWeight: 600,
            overflowWrap: 'anywhere',
          }}
        >
          {children}
        </a>
      );
    },
    code: ({ children }) => (
      <code
        style={{
          background: '#f1f5f9',
          color: '#0b132b',
          padding: '0.18rem 0.45rem',
          borderRadius: '6px',
          fontSize: '0.88em',
          fontFamily: 'var(--font-mono), monospace',
        }}
      >
        {children}
      </code>
    ),
  },
};

interface PortableTextRendererProps {
  value: any;
}

export function PortableTextRenderer({ value }: PortableTextRendererProps) {
  if (!value) return null;
  return <PortableText value={value} components={portableTextComponents} />;
}
