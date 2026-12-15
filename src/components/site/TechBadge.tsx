import {
  BarChart3,
  Bot,
  Boxes,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  PenTool,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Search,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function getTechIcon(name: string): { icon: LucideIcon; topRated: boolean } {
  const n = name.toLowerCase();
  if (n.includes('next.js')) return { icon: Zap, topRated: true };
  if (n.includes('react')) return { icon: Code2, topRated: true };
  if (n.includes('typescript')) return { icon: FileCode2, topRated: true };
  if (n.includes('node.js') || n.includes('express')) return { icon: Server, topRated: true };
  if (n.includes('mongo') || n.includes('postgres') || n.includes('prisma') || n.includes('redis') || n.includes('vector'))
    return { icon: Database, topRated: true };
  if (n.includes('tailwind')) return { icon: Layers, topRated: true };
  if (n.includes('python') || n.includes('fastapi') || n.includes('pytorch') || n.includes('tensorflow'))
    return { icon: Cpu, topRated: true };
  if (n.includes('openai') || n.includes('claude') || n.includes('gemini') || n.includes('llm') || n.includes('rag') || n.includes('hugging'))
    return { icon: Sparkles, topRated: true };
  if (n.includes('langgraph') || n.includes('langchain') || n.includes('agent') || n.includes('n8n') || n.includes('ollama'))
    return { icon: Bot, topRated: true };
  if (n.includes('docker')) return { icon: Container, topRated: true };
  if (n.includes('kubernetes') || n.includes('terraform')) return { icon: Boxes, topRated: true };
  if (n.includes('aws') || n.includes('azure') || n.includes('cloud') || n.includes('digitalocean'))
    return { icon: Cloud, topRated: true };
  if (n.includes('cloudflare') || n.includes('linux') || n.includes('wcag') || n.includes('security'))
    return { icon: Shield, topRated: true };
  if (n.includes('nginx') || n.includes('ssl')) return { icon: Lock, topRated: true };
  if (n.includes('ci/cd') || n.includes('github')) return { icon: GitBranch, topRated: true };
  if (n.includes('figma')) return { icon: PenTool, topRated: true };
  if (n.includes('framer') || n.includes('prototyp') || n.includes('storybook') || n.includes('design system'))
    return { icon: Workflow, topRated: true };
  if (n.includes('seo') || n.includes('aeo') || n.includes('geo') || n.includes('semrush') || n.includes('search'))
    return { icon: Search, topRated: true };
  if (n.includes('analytics') || n.includes('clarity') || n.includes('cro') || n.includes('ads') || n.includes('ppc'))
    return { icon: BarChart3, topRated: true };
  if (n.includes('graphql') || n.includes('rust') || n.includes('go')) return { icon: Terminal, topRated: true };
  if (n.includes('wordpress') || n.includes('shopify')) return { icon: Globe, topRated: true };
  return { icon: Flame, topRated: false };
}

export function TechBadge({
  name,
  variant = 'light',
}: {
  name: string;
  variant?: 'light' | 'dark';
}) {
  const { icon: Icon } = getTechIcon(name);

  if (variant === 'dark') {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-raised/80 px-3.5 py-1.5 text-sm font-medium text-ink-foreground transition-colors hover:border-brand/60">
        <Icon className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
        <span>{name}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-brand-strong/40 hover:bg-brand-soft/60">
      <Icon className="size-3.5 shrink-0 text-brand-strong" aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}
