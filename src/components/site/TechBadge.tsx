import {
  BarChart3,
  Bot,
  Code2,
  Search,
  Shield,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type DeviconSpec = {
  icon: string;
  /** Pure monochrome dark SVG (uses brightness-0 invert on dark surfaces) */
  monoDark?: boolean;
  /** Dark container SVG with white inner glyphs (uses invert on dark surfaces) */
  invertDark?: boolean;
};

const DEVICON_MAP: Array<[RegExp, DeviconSpec]> = [
  // Frontend, Mobile & CMS
  [/next\.js/i, { icon: "nextjs", invertDark: true }],
  [/react native/i, { icon: "reactnative" }],
  [/react/i, { icon: "react" }],
  [/typescript/i, { icon: "typescript" }],
  [/javascript/i, { icon: "javascript" }],
  [/tailwind/i, { icon: "tailwindcss" }],
  [/shadcn/i, { icon: "shadcn", monoDark: true }],
  [/framer|motion/i, { icon: "motion", monoDark: true }],
  [/html5/i, { icon: "html5" }],
  [/css3/i, { icon: "css3" }],
  [/nuxt/i, { icon: "nuxtjs" }],
  [/vue/i, { icon: "vuejs" }],
  [/astro/i, { icon: "astro" }],
  [/svelte/i, { icon: "svelte" }],
  [/redux/i, { icon: "redux" }],
  [/vite/i, { icon: "vitejs" }],
  [/turbo/i, { icon: "turbo" }],
  [/three\.js/i, { icon: "threejs", monoDark: true }],
  [/flutter/i, { icon: "flutter" }],
  [/electron/i, { icon: "electron" }],
  [/wordpress/i, { icon: "wordpress" }],
  [/woocommerce/i, { icon: "woocommerce" }],
  [/sanity/i, { icon: "sanity", invertDark: true }],
  [/payload/i, { icon: "payloadcms", monoDark: true }],
  [/webflow/i, { icon: "webflow" }],

  // Backend & APIs
  [/node\.js/i, { icon: "nodejs" }],
  [/express/i, { icon: "express", monoDark: true }],
  [/nestjs/i, { icon: "nestjs" }],
  [/fastapi/i, { icon: "fastapi" }],
  [/django/i, { icon: "django" }],
  [/flask/i, { icon: "flask", monoDark: true }],
  [/python/i, { icon: "python" }],
  [/\bgo\b|golang/i, { icon: "go" }],
  [/rust/i, { icon: "rust", monoDark: true }],
  [/\bbun\b/i, { icon: "bun" }],
  [/graphql/i, { icon: "graphql" }],
  [/trpc/i, { icon: "trpc" }],
  [/prisma/i, { icon: "prisma", monoDark: true }],
  [/mongoose/i, { icon: "mongoose" }],
  [/socket\.io/i, { icon: "socketio" }],
  [/laravel/i, { icon: "laravel" }],
  [/\bphp\b/i, { icon: "php" }],
  [/\.net/i, { icon: "dotnetcore" }],
  [/swagger/i, { icon: "swagger" }],
  [/openapi/i, { icon: "openapi" }],
  [/\bjwt\b/i, { icon: "jwt" }],
  [/oauth/i, { icon: "oauth", monoDark: true }],

  // AI, Agents & Data Science
  [/claude|anthropic|openai/i, { icon: "claude" }],
  [/ollama/i, { icon: "ollama", monoDark: true }],
  [/pytorch/i, { icon: "pytorch" }],
  [/tensorflow/i, { icon: "tensorflow" }],
  [/hugging\s?face/i, { icon: "huggingface" }],
  [/jupyter/i, { icon: "jupyter" }],
  [/pandas/i, { icon: "pandas" }],
  [/numpy/i, { icon: "numpy" }],
  [/scikit/i, { icon: "scikitlearn" }],
  [/opencv/i, { icon: "opencv" }],
  [/streamlit/i, { icon: "streamlit" }],
  [/n8n/i, { icon: "n8n" }],
  [/langgraph|langchain|rag|mcp|agent/i, { icon: "aiassistant" }],

  // Databases & Storage
  [/postgres/i, { icon: "postgresql" }],
  [/mongo/i, { icon: "mongodb" }],
  [/redis/i, { icon: "redis" }],
  [/mysql/i, { icon: "mysql" }],
  [/sqlite/i, { icon: "sqlite" }],
  [/supabase/i, { icon: "supabase" }],
  [/firebase/i, { icon: "firebase" }],
  [/elasticsearch/i, { icon: "elasticsearch" }],
  [/dynamodb/i, { icon: "dynamodb" }],
  [/duckdb/i, { icon: "duckdb", monoDark: true }],

  // Cloud, DevOps & Observability
  [/docker/i, { icon: "docker" }],
  [/kubernetes/i, { icon: "kubernetes" }],
  [/nginx/i, { icon: "nginx" }],
  [/ubuntu/i, { icon: "ubuntu" }],
  [/linux/i, { icon: "linux" }],
  [/github actions|ci\/cd/i, { icon: "githubactions" }],
  [/cloudflare workers/i, { icon: "cloudflareworkers" }],
  [/cloudflare/i, { icon: "cloudflare" }],
  [/aws/i, { icon: "amazonwebservices" }],
  [/azure/i, { icon: "azure" }],
  [/google cloud|\bgcp\b/i, { icon: "googlecloud" }],
  [/digitalocean/i, { icon: "digitalocean" }],
  [/terraform/i, { icon: "terraform" }],
  [/vercel/i, { icon: "vercel", monoDark: true }],
  [/ansible/i, { icon: "ansible", invertDark: true }],
  [/grafana/i, { icon: "grafana" }],
  [/prometheus/i, { icon: "prometheus" }],
  [/sentry/i, { icon: "sentry" }],
  [/kafka/i, { icon: "apachekafka", monoDark: true }],
  [/rabbitmq/i, { icon: "rabbitmq" }],

  // UI/UX, Design & Growth Analytics
  [/figma/i, { icon: "figma" }],
  [/storybook/i, { icon: "storybook" }],
  [/canva/i, { icon: "canva" }],
  [/photoshop/i, { icon: "photoshop" }],
  [/illustrator/i, { icon: "illustrator" }],
  [/clarity/i, { icon: "clarity" }],
  [/meta ads/i, { icon: "facebook" }],
  [/google/i, { icon: "google" }],

  // Testing, Tooling & Engineering Ops
  [/jest/i, { icon: "jest" }],
  [/vitest/i, { icon: "vitest" }],
  [/playwright/i, { icon: "playwright" }],
  [/cypress/i, { icon: "cypressio" }],
  [/github/i, { icon: "github", monoDark: true }],
  [/gitlab/i, { icon: "gitlab" }],
  [/\bgit\b/i, { icon: "git" }],
  [/vs code/i, { icon: "vscode" }],
  [/postman/i, { icon: "postman" }],
  [/eslint/i, { icon: "eslint" }],
  [/pnpm/i, { icon: "pnpm" }],
  [/jira/i, { icon: "jira" }],
  [/linear/i, { icon: "linear", monoDark: true }],
  [/notion/i, { icon: "notion", monoDark: true }],
  [/slack/i, { icon: "slack" }],
];

function getDeviconSpec(name: string): DeviconSpec | null {
  for (const [pattern, spec] of DEVICON_MAP) {
    if (pattern.test(name)) return spec;
  }
  return null;
}

function getFallbackIcon(name: string): LucideIcon {
  const n = name.toLowerCase();
  if (n.includes("seo") || n.includes("aeo") || n.includes("geo") || n.includes("semrush")) return Search;
  if (n.includes("cro") || n.includes("heatmap") || n.includes("analytics")) return BarChart3;
  if (n.includes("wcag") || n.includes("security")) return Shield;
  if (n.includes("prototyp") || n.includes("design system")) return Workflow;
  if (n.includes("ai") || n.includes("llm")) return Sparkles;
  if (n.includes("bot")) return Bot;
  return Code2;
}

export function TechIcon({
  name,
  variant = "light",
  size = "sm",
}: {
  name: string;
  variant?: "light" | "dark";
  size?: "sm" | "md";
}) {
  const spec = getDeviconSpec(name);
  const sizeClass = size === "md" ? "size-6" : "size-4";

  if (spec) {
    return (
      <img
        src={`/icons/devicon/${spec.icon}.svg`}
        alt=""
        width={size === "md" ? 24 : 16}
        height={size === "md" ? 24 : 16}
        loading="lazy"
        aria-hidden="true"
        className={cn(
          "shrink-0 object-contain",
          sizeClass,
          variant === "dark" && spec.monoDark && "brightness-0 invert",
          variant === "dark" && spec.invertDark && "invert",
        )}
      />
    );
  }

  const Fallback = getFallbackIcon(name);
  return (
    <Fallback
      className={cn("shrink-0", sizeClass, variant === "dark" ? "text-brand" : "text-brand-strong")}
      aria-hidden="true"
    />
  );
}

export function TechBadge({
  name,
  variant = "light",
}: {
  name: string;
  variant?: "light" | "dark";
}) {
  if (variant === "dark") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-raised/80 px-3.5 py-1.5 text-sm font-medium text-ink-foreground transition-colors hover:border-brand/60">
        <TechIcon name={name} variant="dark" size="sm" />
        <span>{name}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-brand-strong/40 hover:bg-brand-soft/60">
      <TechIcon name={name} variant="light" size="sm" />
      <span>{name}</span>
    </span>
  );
}

export function TechLogoTile({
  name,
  note,
}: {
  name: string;
  note?: string;
}) {
  return (
    <div
      title={note ? `${name}: ${note}` : name}
      className="group flex items-center gap-3 rounded-xl border border-ink-border/80 bg-ink/50 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-ink-raised/90"
    >
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink-raised/90 ring-1 ring-ink-border/60 transition-transform duration-200 group-hover:scale-105">
        <TechIcon name={name} variant="dark" size="md" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink-foreground">{name}</p>
        {note ? <p className="truncate text-xs text-ink-muted">{note}</p> : null}
      </div>
    </div>
  );
}
