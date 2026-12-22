/* eslint-disable @eslint-react/no-array-index-key */
import type { OutputLine, OutputSegment } from '@modules/terminal';
import type { CSSProperties, ReactNode } from 'react';

import { AsciiMark } from './AsciiMark';
import { useRunCommand } from './RunCommandContext';

interface Props {
  lines: OutputLine[];
}

const MAX_STAGGER = 24;

function Segments({ segments }: { segments: OutputSegment[] }) {
  const { run } = useRunCommand();

  return segments.map((seg, si) => {
    const className = seg.tone ? `tone-${seg.tone}` : undefined;
    const { cmd } = seg;

    if (cmd) {
      return (
        <button
          type="button"
          key={si}
          className={`out-link ${className ?? ''}`}
          onClick={() => run(cmd)}
        >
          {seg.text}
        </button>
      );
    }

    return (
      <span key={si} className={className}>
        {seg.text}
      </span>
    );
  });
}

function renderLine(
  line: OutputLine,
  run: (cmd: string) => void,
  copy: (value: string) => void
): ReactNode {
  switch (line.kind) {
    case 'mark':
      return <AsciiMark />;

    case 'cmd':
      return (
        <div className="out-line out-line--cmd">
          <span className="out-dollar">$</span>
          <span>{line.text}</span>
        </div>
      );

    case 'badge':
      return (
        <div className="out-badge">
          <span className="out-badge__dot" aria-hidden="true" />
          <span>{line.text}</span>
        </div>
      );

    case 'key-value':
      return (
        <div className="out-kv">
          <span className="out-kv__k">{line.key}</span>
          <span className="out-kv__v">
            {line.href ? (
              <a
                className="out-kv__link"
                href={line.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {line.value}
              </a>
            ) : (
              line.value
            )}
            {line.copy && (
              <button
                type="button"
                className="out-copy"
                onClick={() => copy(line.value)}
                aria-label={`Copy ${line.value}`}
              >
                copy
              </button>
            )}
          </span>
        </div>
      );

    case 'tip':
      return <div className="out-tip">TIP: {line.text}</div>;

    case 'actions':
      return (
        <div className="out-actions">
          {line.items.map((item) => (
            <button
              type="button"
              key={item.cmd}
              className="out-action"
              onClick={() => run(item.cmd)}
            >
              <span className="out-action__prompt" aria-hidden="true">
                $
              </span>
              {item.label}
            </button>
          ))}
        </div>
      );

    case 'tags':
      return (
        <ul className="out-tags">
          {line.items.map((item) => (
            <li className="out-tag" key={item}>
              {item}
            </li>
          ))}
        </ul>
      );

    case 'entry':
      return (
        <button
          type="button"
          className={`out-entry${line.current ? ' is-current' : ''}`}
          onClick={() => run(line.cmd)}
        >
          <span className="out-entry__dot" aria-hidden="true" />
          <span className="out-entry__body">
            <span className="out-entry__head">
              <span className="tone-dim">
                {String(line.index).padStart(2, '0')}
              </span>
              <span className="out-entry__title">{line.title}</span>
              {line.current && <span className="out-entry__now">NOW</span>}
            </span>
            <span className="out-entry__subtitle">{line.subtitle}</span>
            <span className="out-entry__meta">{line.meta}</span>
          </span>
          <span className="out-entry__arrow" aria-hidden="true">
            →
          </span>
        </button>
      );

    case 'text':
      return (
        <div
          className={line.gap === 'lg' ? 'out-line out-line--gap' : 'out-line'}
        >
          <Segments segments={line.segments} />
        </div>
      );

    case 'heading':
      return (
        <div className="out-heading">
          <Segments segments={line.segments} />
        </div>
      );

    case 'p':
      return (
        <p className="out-p">
          <Segments segments={line.segments} />
        </p>
      );

    default:
      return null;
  }
}

export function OutputBlock({ lines }: Props) {
  const { run, copy } = useRunCommand();

  return (
    <div className="out-block">
      {lines.map((line, i) => (
        <div
          className="out-reveal"
          key={i}
          style={{ '--i': Math.min(i, MAX_STAGGER) } as CSSProperties}
        >
          {renderLine(line, run, copy)}
        </div>
      ))}
    </div>
  );
}
