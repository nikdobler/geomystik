'use client';

import KaTeXRenderer from './KaTeXRenderer';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders text with inline LaTeX ($...$) and display LaTeX ($$...$$).
 * Also handles basic markdown: **bold**, *italic*, \n as linebreaks.
 */
export default function RichText({ text, className = '' }: RichTextProps) {
  const parts = parseTextWithMath(text);

  return (
    <div className={className}>
      {parts.map((part, i) => {
        if (part.type === 'display-math') {
          return <KaTeXRenderer key={i} math={part.content} display className="my-3 block" />;
        }
        if (part.type === 'inline-math') {
          return <KaTeXRenderer key={i} math={part.content} className="mx-0.5" />;
        }
        return <span key={i} dangerouslySetInnerHTML={{ __html: formatMarkdown(part.content) }} />;
      })}
    </div>
  );
}

interface TextPart {
  type: 'text' | 'inline-math' | 'display-math';
  content: string;
}

function parseTextWithMath(text: string): TextPart[] {
  const parts: TextPart[] = [];
  // Match $$...$$ (display) and $...$ (inline)
  const regex = /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$')) {
      parts.push({ type: 'display-math', content: raw.slice(2, -2).trim() });
    } else {
      parts.push({ type: 'inline-math', content: raw.slice(1, -1).trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', content: text.slice(lastIndex) });
  }

  return parts;
}

function formatMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}
