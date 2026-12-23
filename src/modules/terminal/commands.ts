import { experience, profile, skillGroups } from '@data';

import type { OutputLine } from './outputLine';
import type { Directory } from './system';

import { normalizePath } from '../../utils/normalizePath';
import { actions, heading, mixed, para, tags, text } from './outputLine';
import { directories, fileSystem } from './system';

export interface CommandResult {
  lines: OutputLine[];
  openUrl?: string;
  clear?: boolean;
  directory?: Directory;
  shutdown?: boolean;
  copy?: string;
}

export const COMMANDS = [
  'help',
  'home',
  'work',
  'about',
  'contact',
  'whoami',
  'experience',
  'exp',
  'skills',
  'github',
  'linkedin',
  'fetch',
  'ls',
  'clear',
  'cls',
  'history',
  'status',
  'cd',
  'cat',
  'copy',
  'info',
  'shutdown',
].toSorted();

function historyCmd(history: string[]): CommandResult {
  return {
    lines:
      history.length === 0
        ? [text('(empty)', 'dim')]
        : history.map((h, i) => text(`  ${i + 1}  ${h}`)),
  };
}

const fileCommandResultMap: Record<string, CommandResult> = {
  'status.txt': statusCmd(),
  'ETE.md': experienceCmd(['ete']),
  'LINKDENT.md': experienceCmd(['linkdent']),
  'PERSA.md': experienceCmd(['persa']),
  'DROPP.md': experienceCmd(['dropp']),
  'STARTDONE.md': experienceCmd(['startdone']),
  'about.txt': aboutCmd(),
  'skills.json': skillsCmd([]),
  'contact.md': contactCmd(),
};

function helpRow(cmd: string, alias: string, desc: string): OutputLine {
  const pad = 23 - cmd.length - alias.length;
  return mixed(
    { text: '  ' },
    { text: cmd, tone: 'accent', cmd },
    { text: `${alias}${' '.repeat(Math.max(1, pad))}${desc}` }
  );
}

function helpCmd(): CommandResult {
  return {
    lines: [
      text('Available commands — click any to run', 'dim'),
      helpRow('help', '', 'Show this list'),
      helpRow('whoami', '', 'Bio'),
      helpRow('exp', ' | experience', 'Work history (exp <company>)'),
      helpRow('skills', ' | skill', 'Tech inventory'),
      helpRow('status', '', 'Live status block'),
      helpRow('contact', '', 'Email / GitHub / LinkedIn'),
      helpRow('copy', '', 'Copy email to clipboard'),
      helpRow('github', ' | gh', 'Open GitHub'),
      helpRow('linkedin', ' | li', 'Open LinkedIn'),
      helpRow('info', '', 'System summary'),
      helpRow('ls', '', 'Virtual filesystem'),
      helpRow('clear', '', 'Clear scrollback'),
      mixed(
        { text: '  ' },
        { text: 'shutdown', tone: 'accent', cmd: 'shutdown' },
        { text: '               ' },
        { text: 'Probably not a good idea', tone: 'error' }
      ),
      {
        kind: 'tip',
        text: '← → directories when input empty · Tab autocomplete · / focus · Ctrl+L clear',
      },
    ],
  };
}

export function aboutCmd(): CommandResult {
  return {
    lines: [para(profile.summary)],
  };
}

export function whoamiCmd(): CommandResult {
  return {
    lines: [
      mixed(
        { text: '  Software engineer who ships. ' },
        { text: profile.name, tone: 'accent' },
        { text: ' — React, Next.js & TypeScript for 4+ years.' }
      ),
      text(
        '  Frontend-focused, at home owning a product from first conversation to release, and working directly with the people who use it.'
      ),
      text(
        '  Currently at ETE — cross-border e-commerce across API, storefront, WMS, seller desk, and crawler.'
      ),
      actions(
        { label: 'experience', cmd: 'exp' },
        { label: 'skills', cmd: 'skills' },
        { label: 'contact', cmd: 'contact' },
        { label: 'help', cmd: 'help' }
      ),
    ],
  };
}

export function statusCmd(): CommandResult {
  return {
    lines: [
      {
        kind: 'key-value',
        key: 'LOCATION',
        value: 'Remote · IR / open worldwide',
      },
      {
        kind: 'key-value',
        key: 'FOCUS',
        value: 'React · Next.js · TypeScript',
      },
      {
        kind: 'key-value',
        key: 'CONTACT',
        value: profile.contact.email,
        href: `mailto:${profile.contact.email}`,
        copy: true,
      },
      {
        kind: 'badge',
        text: 'OPEN TO WORK — FREELANCE + FULL-TIME',
      },
    ],
  };
}

function jobSlug(company: string) {
  return company.split(' ')[0]!.toLowerCase();
}

export function experienceCmd(args: string[]): CommandResult {
  const query = args.join(' ').trim().toLowerCase();

  if (!query) {
    const lines: OutputLine[] = [
      text(
        `${experience.length} entries — click one, or type: exp <company>`,
        'dim'
      ),
    ];
    experience.forEach((job, i) => {
      lines.push({
        kind: 'entry',
        index: i + 1,
        title: job.company.toUpperCase(),
        subtitle: job.role,
        meta: `${job.location} · ${job.period}`,
        cmd: `exp ${jobSlug(job.company)}`,
        current: job.period.includes('Present'),
      });
    });
    return { lines };
  }

  const jobIndex = experience.findIndex(
    (j) =>
      j.company.toLowerCase().includes(query) ||
      j.location.toLowerCase().includes(query)
  );
  const job = experience[jobIndex];

  if (!job) {
    return {
      lines: [
        text(`No match for "${args.join(' ')}"`, 'error'),
        text(`Known: ${experience.map((j) => j.company).join(', ')}`, 'dim'),
      ],
    };
  }

  const prev = experience[jobIndex - 1];
  const next = experience[jobIndex + 1];

  return {
    lines: [
      text(job.company.toUpperCase(), 'accent'),
      text(`${job.role} · ${job.location}`),
      heading(job.period, 'dim'),
      text(job.summary),
      heading('TECH', 'dim'),
      tags(job.tech),
      heading('HIGHLIGHTS', 'dim'),
      ...job.highlights.map((h) => para(`› ${h}`)),
      actions(
        ...(prev
          ? [
              {
                label: `← ${prev.company}`,
                cmd: `exp ${jobSlug(prev.company)}`,
              },
            ]
          : []),
        { label: 'all roles', cmd: 'exp' },
        ...(next
          ? [
              {
                label: `${next.company} →`,
                cmd: `exp ${jobSlug(next.company)}`,
              },
            ]
          : [])
      ),
    ],
  };
}

export function skillsCmd(args: string[]): CommandResult {
  const query = args.join(' ').trim().toLowerCase();
  const lines: OutputLine[] = [];

  const groups = query
    ? skillGroups.filter((g) => g.label.toLowerCase().includes(query))
    : [...skillGroups];

  if (groups.length === 0) {
    return {
      lines: [
        text(`No group matching "${args.join(' ')}"`, 'error'),
        text(`Groups: ${skillGroups.map((g) => g.label).join(', ')}`, 'dim'),
      ],
    };
  }

  for (const group of groups) {
    lines.push(heading(group.label.toUpperCase(), 'accent'));
    lines.push(tags(group.items));
  }

  return { lines };
}

export function contactCmd(): CommandResult {
  const { contact } = profile;
  return {
    lines: [
      {
        kind: 'key-value',
        key: 'EMAIL',
        value: contact.email,
        href: `mailto:${contact.email}`,
        copy: true,
      },
      {
        kind: 'key-value',
        key: 'GITHUB',
        value: contact.github,
        href: contact.githubUrl,
      },
      {
        kind: 'key-value',
        key: 'LINKEDIN',
        value: contact.linkedin,
        href: contact.linkedinUrl,
      },
    ],
  };
}

function copyCmd(): CommandResult {
  return {
    lines: [text(`${profile.contact.email} → clipboard`, 'dim')],
    copy: profile.contact.email,
  };
}

function linkedinCmd(): CommandResult {
  return {
    lines: [text(`Opening ${profile.contact.linkedinUrl} …`, 'dim')],
    openUrl: profile.contact.linkedinUrl,
  };
}

function githubCmd(): CommandResult {
  return {
    lines: [text(`Opening ${profile.contact.githubUrl} …`, 'dim')],
    openUrl: profile.contact.githubUrl,
  };
}

function infoCmd(): CommandResult {
  return {
    lines: [
      text(`${profile.name.toLowerCase().replace(/\s+/g, '')}@aj`, 'accent'),
      text('------------------------------', 'dim'),
      { kind: 'key-value', key: 'ROLE', value: profile.title },
      { kind: 'key-value', key: 'YEARS', value: '4+' },
      { kind: 'key-value', key: 'STACK', value: 'React, Next.js, TypeScript' },
      { kind: 'key-value', key: 'SHELL', value: 'ajsh 1.0' },
      {
        kind: 'key-value',
        key: 'STATUS',
        value: 'open to freelance & full-time',
      },
    ],
  };
}

function catCmd(arg: string, curDir: string): CommandResult {
  const paths = normalizePath(arg)
    .split('/')
    .filter((p) => p !== '');

  if (paths.length === 0) return { lines: [text('file not found')] };

  const fileName = paths.length === 1 ? paths[0]! : paths[1];
  const dir = paths.length === 1 ? curDir : paths[0]!;
  const dirFiles = fileSystem[dir as keyof typeof fileSystem] as
    readonly string[] | undefined;
  const file = dirFiles?.find((f) => f === fileName);
  const content = file ? fileCommandResultMap[file] : null;
  return content ?? { lines: [text('file not found')] };
}

function lsCmd(currDir: string): CommandResult {
  const dirFiles = fileSystem[currDir as keyof typeof fileSystem];

  return {
    lines: [
      { kind: 'cmd', text: 'ls -la' },
      ...dirFiles.map((f) =>
        mixed({ text: '-rw-  ', tone: 'dim' }, { text: f, cmd: `cat ${f}` })
      ),
      text(`cd <module> or click the nav below`, 'dim'),
    ],
  };
}

function shutdownCmd(): CommandResult {
  return {
    lines: [text('shutting down... ')],
    shutdown: true,
  };
}

function cdCmd(args: string[]): CommandResult {
  const target = (args[0] ?? '').replace(/^\//, '').replace(/\/$/, '');
  const dir = directories.find((d) => d.toLowerCase() === target.toLowerCase());

  if (!dir) {
    return {
      lines: [
        text(`cd: no such module: ${args[0] ?? ''}`, 'error'),
        text(`directories: ${directories.join(', ')}`, 'dim'),
      ],
    };
  }

  return { lines: [], directory: dir, clear: true };
}

interface RunCommandOptions {
  input: string;
  history: string[];
  currDir: string;
}

export function runCommand({
  input,
  history,
  currDir,
}: RunCommandOptions): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) return { lines: [] };
  const [rawName, ...args] = trimmed.split(/\s+/);

  const name = rawName!.toLowerCase();

  switch (name) {
    case 'shutdown':
      return shutdownCmd();

    case 'help':
      return helpCmd();

    case 'experience':

    case 'exp':
      return experienceCmd(args);

    case 'contact':
      return contactCmd();

    case 'whoami':
      return whoamiCmd();

    case 'skills':

    case 'skill':
      return skillsCmd(args);

    case 'status':
      return statusCmd();

    case 'github':

    case 'gh':
      return githubCmd();

    case 'linkedin':

    case 'li':
      return linkedinCmd();

    case 'info':
      return infoCmd();

    case 'ls':
      return args.length > 0
        ? { lines: [text("ls doesn't work with arguments")] }
        : lsCmd(currDir);

    case 'cd':
      return cdCmd(args);

    case 'clear':

    case 'cls':
      return { lines: [], clear: true };

    case 'history':
      return historyCmd(history);

    case 'cat':
      return args.length === 0
        ? { lines: [text('usage: cat <file>  (try: ls)', 'dim')] }
        : catCmd(args[0]!, currDir);

    case 'about':
      return aboutCmd();

    case 'copy':
      return copyCmd();

    default:
      return {
        lines: [
          text(`command not found: ${rawName!}`, 'error'),
          text("Type 'help' for available commands.", 'dim'),
        ],
      };
  }
}
