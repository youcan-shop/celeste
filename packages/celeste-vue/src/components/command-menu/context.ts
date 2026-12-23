import { createContext } from 'reka-ui';

export const [injectCommandMenuContext, provideCommandMenuContext] = createContext<{ matches: (label: string) => boolean }>('CommandMenu');
