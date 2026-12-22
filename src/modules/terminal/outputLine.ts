export type OutputTone = 'accent' | 'dim' | 'error' | 'label' | 'warn';

export interface OutputSegment {
  text: string;
  tone?: OutputTone;
  /** Makes the segment clickable — runs this command */
  cmd?: string;
}

export interface OutputAction {
  label: string;
  cmd: string;
}

export type OutputLine =
  | { kind: 'actions'; items: OutputAction[] }
  | { kind: 'badge'; text: string }
  | { kind: 'cmd'; text: string }
  | {
      kind: 'entry';
      index: number;
      title: string;
      subtitle: string;
      meta: string;
      cmd: string;
      current?: boolean;
    }
  | { kind: 'heading'; segments: OutputSegment[] }
  | {
      kind: 'key-value';
      key: string;
      value: string;
      href?: string;
      copy?: boolean;
    }
  | { kind: 'mark' }
  | { kind: 'p'; segments: OutputSegment[] }
  | { kind: 'tags'; items: readonly string[] }
  | { kind: 'text'; segments: OutputSegment[]; gap?: 'lg' }
  | { kind: 'tip'; text: string };

export function text(raw: string, tone?: OutputTone, gap?: 'lg'): OutputLine {
  return { kind: 'text', segments: [{ text: raw, tone }], gap };
}

export function heading(raw: string, tone?: OutputTone): OutputLine {
  return { kind: 'heading', segments: [{ text: raw, tone }] };
}

export function para(raw: string, tone?: OutputTone): OutputLine {
  return { kind: 'p', segments: [{ text: raw, tone }] };
}

export function mixed(...segments: OutputSegment[]): OutputLine {
  return { kind: 'text', segments };
}

export function actions(...items: OutputAction[]): OutputLine {
  return { kind: 'actions', items };
}

export function tags(items: readonly string[]): OutputLine {
  return { kind: 'tags', items };
}
