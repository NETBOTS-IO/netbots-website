import React from 'react';
import { ExternalLink, Globe, PlayCircle } from 'lucide-react';
import { YouTubeEmbed, getYouTubeId } from './YouTubeEmbed';

interface LinkEmbedProps {
  url: string;
  title?: string;
  caption?: string;
}

function getEmbedTarget(rawUrl: string): { kind: 'youtube' | 'iframe' | 'card'; embedUrl?: string; provider?: string } {
  if (!rawUrl) return { kind: 'card' };
  const url = rawUrl.trim();

  if (getYouTubeId(url)) {
    return { kind: 'youtube' };
  }

  // Vimeo: https://vimeo.com/123456789
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch) {
    return {
      kind: 'iframe',
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      provider: 'Vimeo',
    };
  }

  // Loom: https://www.loom.com/share/<id>
  const loomMatch = url.match(/loom\.com\/share\/([a-zA-Z0-9]+)/i);
  if (loomMatch) {
    return {
      kind: 'iframe',
      embedUrl: `https://www.loom.com/embed/${loomMatch[1]}`,
      provider: 'Loom',
    };
  }

  // CodePen: https://codepen.io/<user>/pen/<id>
  const codepenMatch = url.match(/codepen\.io\/([^/]+)\/pen\/([a-zA-Z0-9]+)/i);
  if (codepenMatch) {
    return {
      kind: 'iframe',
      embedUrl: `https://codepen.io/${codepenMatch[1]}/embed/${codepenMatch[2]}?default-tab=result`,
      provider: 'CodePen',
    };
  }

  // Figma: https://www.figma.com/file/... or /design/...
  if (/figma\.com\/(file|design|proto)\//i.test(url)) {
    return {
      kind: 'iframe',
      embedUrl: `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`,
      provider: 'Figma',
    };
  }

  // Google Maps embed URL
  if (/google\.com\/maps\/embed/i.test(url)) {
    return {
      kind: 'iframe',
      embedUrl: url,
      provider: 'Google Maps',
    };
  }

  return { kind: 'card' };
}

export function LinkEmbed({ url, title, caption }: LinkEmbedProps) {
  if (!url) return null;
  const target = getEmbedTarget(url);

  if (target.kind === 'youtube') {
    return <YouTubeEmbed url={url} title={title} caption={caption} />;
  }

  if (target.kind === 'iframe' && target.embedUrl) {
    return (
      <figure style={{ margin: '2.25rem 0', width: '100%' }}>
        <div
          style={{
            position: 'relative',
            paddingBottom: '56.25%',
            height: 0,
            overflow: 'hidden',
            borderRadius: '16px',
            backgroundColor: '#0b132b',
            boxShadow: '0 12px 36px rgba(0, 54, 171, 0.08), 0 4px 12px rgba(0,0,0,0.06)',
            border: '1px solid rgba(0, 54, 171, 0.16)',
          }}
        >
          <iframe
            src={target.embedUrl}
            title={title || `${target.provider} Embed`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 0,
            }}
          />
        </div>
        {(caption || title) && (
          <figcaption
            style={{
              marginTop: '0.75rem',
              textAlign: 'center',
              fontSize: '0.85rem',
              color: '#64748b',
              fontStyle: 'italic',
            }}
          >
            {caption || title}
          </figcaption>
        )}
      </figure>
    );
  }

  let hostname = url;
  try {
    hostname = new URL(url).hostname.replace(/^www\./, '');
  } catch {}

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        margin: '1.75rem 0',
        padding: '1.1rem 1.35rem',
        borderRadius: '14px',
        background: '#f8fafc',
        border: '1px solid rgba(0, 54, 171, 0.16)',
        textDecoration: 'none',
        color: '#0b132b',
        boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', minWidth: 0 }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'rgba(0, 54, 171, 0.08)',
            color: '#0036AB',
            flexShrink: 0,
          }}
        >
          {/youtube|youtu\.be|vimeo|loom/i.test(url) ? <PlayCircle size={20} /> : <Globe size={20} />}
        </span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0036AB' }}>
            {hostname}
          </div>
          <div
            style={{
              fontSize: '0.98rem',
              fontWeight: 700,
              color: '#0b132b',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {title || caption || url}
          </div>
        </div>
      </div>
      <ExternalLink size={18} style={{ color: '#0036AB', flexShrink: 0 }} aria-hidden="true" />
    </a>
  );
}
