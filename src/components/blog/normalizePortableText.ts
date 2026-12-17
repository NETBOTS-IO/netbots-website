/**
 * Normalizes Sanity PortableText arrays so articles pasted or generated with
 * raw Markdown syntax (multi-block ```code``` fences, multi-block | tables |,
 * `- **bold:** text`, inline `code`, [links](url), `### Subheads`, and `—`
 * em-dashes) render cleanly with proper structured blocks and typography.
 */

type Span = {
  _key: string;
  _type: "span";
  text: string;
  marks?: string[];
};

type MarkDef = {
  _key: string;
  _type: string;
  href?: string;
};

let uidCounter = 1;
const nextKey = (prefix: string) => `${prefix}-${uidCounter++}`;

export function cleanEmDashes(text: string): string {
  return text.replace(/\s*—\s*/g, ", ");
}

function getBlockPlainText(block: any): string {
  if (!block || block._type !== "block" || !Array.isArray(block.children)) return "";
  return block.children.map((c: any) => (typeof c?.text === "string" ? c.text : "")).join("");
}

function isPlainNormalBlock(block: any): boolean {
  return (
    Boolean(block) &&
    block._type === "block" &&
    (!block.style || block.style === "normal") &&
    !block.listItem
  );
}

function isTableRowLine(line: string): boolean {
  const t = line.trim();
  return t.startsWith("|") && t.endsWith("|") && t.split("|").length >= 3;
}

function isTableSeparatorLine(line: string): boolean {
  const t = line.trim();
  if (!t.startsWith("|")) return false;
  const cells = t
    .slice(1, -1)
    .split("|")
    .map((c) => c.trim());
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function parseTableRowCells(line: string): string[] {
  const t = line.trim();
  const inner = t.startsWith("|") && t.endsWith("|") ? t.slice(1, -1) : t;
  return inner.split("|").map((c) => cleanEmDashes(c.trim()));
}

/**
 * Parses inline markdown tokens (`**bold**`, `*italic*`, `` `code` ``, `[label](url)`)
 * into PortableText spans + markDefs.
 */
export function parseInlineMarkdown(
  rawText: string,
  existingMarkDefs: MarkDef[] = [],
): { children: Span[]; markDefs: MarkDef[] } {
  const text = cleanEmDashes(rawText);
  const markDefs: MarkDef[] = [...existingMarkDefs];
  const children: Span[] = [];

  // Matches: [text](url) | **bold** | `code` | *italic*
  const tokenRegex =
    /(\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      children.push({
        _key: nextKey("sp"),
        _type: "span",
        text: text.slice(lastIndex, match.index),
      });
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const linkKey = nextKey("lnk");
      markDefs.push({ _key: linkKey, _type: "link", href: match[3] });
      children.push({
        _key: nextKey("sp"),
        _type: "span",
        text: match[2],
        marks: [linkKey],
      });
    } else if (match[4] !== undefined) {
      children.push({
        _key: nextKey("sp"),
        _type: "span",
        text: match[4],
        marks: ["strong"],
      });
    } else if (match[5] !== undefined) {
      children.push({
        _key: nextKey("sp"),
        _type: "span",
        text: match[5],
        marks: ["code"],
      });
    } else if (match[6] !== undefined) {
      children.push({
        _key: nextKey("sp"),
        _type: "span",
        text: match[6],
        marks: ["em"],
      });
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    children.push({
      _key: nextKey("sp"),
      _type: "span",
      text: text.slice(lastIndex),
    });
  }

  if (children.length === 0) {
    children.push({ _key: nextKey("sp"), _type: "span", text });
  }

  return { children, markDefs };
}

function normalizeTextSpansInBlock(block: any): any {
  if (!block || block._type !== "block" || !Array.isArray(block.children)) return block;

  const markDefs: MarkDef[] = Array.isArray(block.markDefs) ? [...block.markDefs] : [];
  const nextChildren: any[] = [];

  for (const child of block.children) {
    if (child?._type !== "span" || typeof child.text !== "string") {
      nextChildren.push(child);
      continue;
    }

    const existingMarks: string[] = Array.isArray(child.marks) ? child.marks : [];
    const hasMarkdownTokens = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/.test(
      child.text,
    );

    if (existingMarks.length === 0 && hasMarkdownTokens) {
      const parsed = parseInlineMarkdown(child.text, markDefs);
      markDefs.length = 0;
      markDefs.push(...parsed.markDefs);
      nextChildren.push(...parsed.children);
    } else {
      nextChildren.push({
        ...child,
        text: cleanEmDashes(child.text),
      });
    }
  }

  return {
    ...block,
    markDefs,
    children: nextChildren,
  };
}

export function normalizePortableText(blocks: any[]): any[] {
  if (!Array.isArray(blocks)) return [];
  uidCounter = 1;

  const result: any[] = [];
  let i = 0;

  while (i < blocks.length) {
    const block = blocks[i];
    if (!block) {
      i++;
      continue;
    }

    // 1. Handle fenced code blocks (` ```lang ... ``` `) inside one or across multiple normal blocks
    if (isPlainNormalBlock(block) && !block.markDefs?.length) {
      const text = getBlockPlainText(block).trim();

      // Case A: Single block containing complete ```lang\n...\n```
      const singleFence = text.match(/^```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)\r?\n?```$/);
      if (singleFence) {
        result.push({
          _key: block._key || nextKey("code"),
          _type: "code",
          language: singleFence[1] || "text",
          code: singleFence[2],
        });
        i++;
        continue;
      }

      // Case B: Opening ```lang fence spanning consecutive blocks until closing ```
      const openFence = text.match(/^```([a-zA-Z0-9_-]*)\s*([\s\S]*)$/);
      if (openFence) {
        const language = openFence[1] || "text";
        const codeChunks: string[] = [];
        if (openFence[2]) codeChunks.push(openFence[2]);

        let j = i + 1;
        let closed = false;
        while (j < blocks.length) {
          const nextBlock = blocks[j];
          const nextText = getBlockPlainText(nextBlock);
          const trimmedEnd = nextText.trimEnd();

          if (trimmedEnd === "```" || trimmedEnd.endsWith("\n```") || trimmedEnd.endsWith("```")) {
            const beforeClose = trimmedEnd.replace(/```$/, "").trimEnd();
            if (beforeClose) codeChunks.push(beforeClose);
            closed = true;
            j++;
            break;
          }

          if (nextText) codeChunks.push(nextText);
          j++;
        }

        if (closed) {
          result.push({
            _key: block._key || nextKey("code"),
            _type: "code",
            language,
            code: codeChunks.join("\n\n"),
          });
          i = j;
          continue;
        }
      }
    }

    // 2. Handle Markdown tables (`| col1 | col2 |`) across consecutive blocks or within a single block
    if (isPlainNormalBlock(block)) {
      const firstText = getBlockPlainText(block).trim();
      const firstLines = firstText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

      if (firstLines.length > 0 && firstLines.every(isTableRowLine)) {
        const tableLines: string[] = [...firstLines];
        let j = i + 1;
        while (j < blocks.length && isPlainNormalBlock(blocks[j])) {
          const nextLines = getBlockPlainText(blocks[j])
            .trim()
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean);
          if (nextLines.length > 0 && nextLines.every(isTableRowLine)) {
            tableLines.push(...nextLines);
            j++;
          } else {
            break;
          }
        }

        if (tableLines.length >= 2) {
          const rows = tableLines
            .filter((line) => !isTableSeparatorLine(line))
            .map((line) => ({
              _key: nextKey("row"),
              cells: parseTableRowCells(line),
            }));

          if (rows.length >= 1) {
            result.push({
              _key: block._key || nextKey("tbl"),
              _type: "table",
              rows,
            });
            i = j;
            continue;
          }
        }
      }
    }

    // 3. Handle Markdown prefixes inside normal blocks (`###`, `##`, `####`, `> `, `- `, `* `, `1. `, `---`)
    if (isPlainNormalBlock(block) && !block.markDefs?.length) {
      const rawText = getBlockPlainText(block);
      const trimmed = rawText.trim();

      if (/^---+$|^\*\*\*+$/.test(trimmed)) {
        result.push({ _key: block._key || nextKey("hr"), _type: "hr" });
        i++;
        continue;
      }

      if (trimmed.startsWith("#### ")) {
        const parsed = parseInlineMarkdown(trimmed.slice(5).trim());
        result.push({
          ...block,
          style: "h4",
          markDefs: parsed.markDefs,
          children: parsed.children,
        });
        i++;
        continue;
      }

      if (trimmed.startsWith("### ")) {
        const parsed = parseInlineMarkdown(trimmed.slice(4).trim());
        result.push({
          ...block,
          style: "h3",
          markDefs: parsed.markDefs,
          children: parsed.children,
        });
        i++;
        continue;
      }

      if (trimmed.startsWith("## ")) {
        const parsed = parseInlineMarkdown(trimmed.slice(3).trim());
        result.push({
          ...block,
          style: "h2",
          markDefs: parsed.markDefs,
          children: parsed.children,
        });
        i++;
        continue;
      }

      if (trimmed.startsWith("> ")) {
        const parsed = parseInlineMarkdown(trimmed.replace(/^>\s*/, ""));
        result.push({
          ...block,
          style: "blockquote",
          markDefs: parsed.markDefs,
          children: parsed.children,
        });
        i++;
        continue;
      }

      // Multi-line or single-line bullet list items (`- ...`, `* ...`, `• ...`)
      const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (lines.length >= 1 && lines.every((l) => /^[-*•]\s+/.test(l))) {
        for (const line of lines) {
          const itemText = line.replace(/^[-*•]\s+/, "").trim();
          const parsed = parseInlineMarkdown(itemText);
          result.push({
            _key: nextKey("li"),
            _type: "block",
            style: "normal",
            listItem: "bullet",
            level: 1,
            markDefs: parsed.markDefs,
            children: parsed.children,
          });
        }
        i++;
        continue;
      }

      // Multi-line or single-line numbered list items (`1. ...`)
      if (lines.length >= 1 && lines.every((l) => /^\d+\.\s+/.test(l))) {
        for (const line of lines) {
          const itemText = line.replace(/^\d+\.\s+/, "").trim();
          const parsed = parseInlineMarkdown(itemText);
          result.push({
            _key: nextKey("li"),
            _type: "block",
            style: "normal",
            listItem: "number",
            level: 1,
            markDefs: parsed.markDefs,
            children: parsed.children,
          });
        }
        i++;
        continue;
      }
    }

    // 4. Normalize inline markdown tokens and em-dashes on any remaining block
    if (block._type === "block") {
      result.push(normalizeTextSpansInBlock(block));
    } else {
      result.push(block);
    }
    i++;
  }

  return result;
}
