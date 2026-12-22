import { useRunCommand } from './RunCommandContext';

const QUICK_COMMANDS = ['whoami', 'exp', 'skills', 'contact', 'copy', 'help'];

export function QuickBar() {
  const { run } = useRunCommand();

  return (
    <div className="quick-bar" aria-label="Quick commands">
      <span className="quick-bar__label">QUICK</span>
      {QUICK_COMMANDS.map((cmd) => (
        <button
          type="button"
          key={cmd}
          className="quick-bar__item"
          onClick={() => run(cmd)}
        >
          {cmd}
        </button>
      ))}
    </div>
  );
}
