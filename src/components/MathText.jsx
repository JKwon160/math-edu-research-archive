import React from 'react';
import katex from 'katex';

/**
 * LaTeX 문자열을 KaTeX HTML로 안전하게 변환합니다.
 */
function renderLatexToHtml(latex, displayMode) {
  try {
    return katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
    });
  } catch {
    return null;
  }
}

/**
 * 텍스트 속 $$...$$ (블록 수식) 및 $...$ (인라인 수식)를 분리해 렌더링합니다.
 */
function tokenizeMath(text) {
  if (!text) return [];
  const pattern = /(\$\$[\s\S]+?\$\$|\$(?!\s)[^$\n]+?(?<!\s)\$)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      parts.push({ type: 'display-math', value: raw.slice(2, -2) });
    } else {
      parts.push({ type: 'inline-math', value: raw.slice(1, -1) });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return parts;
}

export function MathText({ text, className = '' }) {
  const tokens = tokenizeMath(text);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.type === 'text') {
          return <React.Fragment key={idx}>{token.value}</React.Fragment>;
        }
        const isDisplay = token.type === 'display-math';
        const html = renderLatexToHtml(token.value, isDisplay);
        if (!html) {
          return (
            <code key={idx} className="rounded bg-slate-100 px-1 text-xs text-slate-700">
              {isDisplay ? `$$${token.value}$$` : `$${token.value}$`}
            </code>
          );
        }
        if (isDisplay) {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}

/**
 * 마크다운 인라인 서식(굵게, 기울임, 코드)과 수식을 충돌 없이 함께 렌더링합니다.
 */
function renderInlineWithMath(line) {
  const mathTokens = tokenizeMath(line);

  return mathTokens.map((token, tIdx) => {
    if (token.type !== 'text') {
      const isDisplay = token.type === 'display-math';
      const html = renderLatexToHtml(token.value, isDisplay);
      if (!html) {
        return <code key={tIdx}>{token.value}</code>;
      }
      return (
        <span
          key={tIdx}
          className={isDisplay ? 'block my-2 overflow-x-auto' : 'inline-block'}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    // 일반 텍스트 구간만 **굵게**, *기울임*, `코드` 처리
    const inlineParts = token.value.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
    return (
      <React.Fragment key={tIdx}>
        {inlineParts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
              <strong key={pIdx} className="font-semibold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
            return (
              <code
                key={pIdx}
                className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-indigo-700"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return (
              <em key={pIdx} className="italic text-slate-700">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        })}
      </React.Fragment>
    );
  });
}

/**
 * 초고 작성기에서 사용하는 마크다운 + KaTeX 수식 미리보기 컴포넌트
 */
export function MarkdownPreview({ content }) {
  if (!content || !content.trim()) {
    return (
      <p className="text-sm text-slate-400 italic">
        미리보기할 내용이 없습니다. 왼쪽 입력창에 마크다운이나 수식($...$, $$...$$)을 입력해 보세요.
      </p>
    );
  }

  // 여러 줄에 걸친 $$ ... $$ 블록을 먼저 분리
  const blocks = content.split(/(\$\$[\s\S]+?\$\$)/g);

  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-700">
      {blocks.map((block, bIdx) => {
        const trimmedBlock = block.trim();
        if (!trimmedBlock) return null;

        if (trimmedBlock.startsWith('$$') && trimmedBlock.endsWith('$$')) {
          const latex = trimmedBlock.slice(2, -2);
          const html = renderLatexToHtml(latex, true);
          return html ? (
            <div
              key={bIdx}
              className="my-3 overflow-x-auto rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <pre key={bIdx} className="rounded bg-slate-100 p-2 text-xs">
              {trimmedBlock}
            </pre>
          );
        }

        const lines = block.split('\n');
        return (
          <React.Fragment key={bIdx}>
            {lines.map((line, lIdx) => {
              const trim = line.trim();
              if (!trim) {
                return <div key={lIdx} className="h-1" />;
              }
              if (trim === '---' || trim === '***') {
                return <hr key={lIdx} className="my-3 border-slate-200" />;
              }
              if (trim.startsWith('### ')) {
                return (
                  <h3 key={lIdx} className="pt-2 text-base font-bold text-slate-900">
                    {renderInlineWithMath(trim.slice(4))}
                  </h3>
                );
              }
              if (trim.startsWith('## ')) {
                return (
                  <h2
                    key={lIdx}
                    className="pt-3 text-lg font-bold text-slate-900 border-b border-slate-100 pb-1"
                  >
                    {renderInlineWithMath(trim.slice(3))}
                  </h2>
                );
              }
              if (trim.startsWith('# ')) {
                return (
                  <h1 key={lIdx} className="pt-1 text-xl font-extrabold text-slate-950">
                    {renderInlineWithMath(trim.slice(2))}
                  </h1>
                );
              }
              if (trim.startsWith('> ')) {
                return (
                  <blockquote
                    key={lIdx}
                    className="border-l-4 border-indigo-400 bg-indigo-50/60 px-3 py-2 text-slate-700 rounded-r-lg"
                  >
                    {renderInlineWithMath(trim.slice(2))}
                  </blockquote>
                );
              }
              if (trim.startsWith('- ') || trim.startsWith('* ')) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <div>{renderInlineWithMath(trim.slice(2))}</div>
                  </div>
                );
              }
              const orderedMatch = trim.match(/^(\d+)\.\s+(.*)$/);
              if (orderedMatch) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-2">
                    <span className="font-semibold text-indigo-700 shrink-0">
                      {orderedMatch[1]}.
                    </span>
                    <div>{renderInlineWithMath(orderedMatch[2])}</div>
                  </div>
                );
              }

              return (
                <p key={lIdx} className="leading-7">
                  {renderInlineWithMath(line)}
                </p>
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
}
