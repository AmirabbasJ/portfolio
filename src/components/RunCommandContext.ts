import { createContext, use } from 'react';

interface RunCommandValue {
  run: (cmd: string) => void;
  copy: (value: string) => void;
}

export const RunCommandContext = createContext<RunCommandValue>({
  run: () => undefined,
  copy: () => undefined,
});

RunCommandContext.displayName = 'RunCommandContext';

export const useRunCommand = () => use(RunCommandContext);
