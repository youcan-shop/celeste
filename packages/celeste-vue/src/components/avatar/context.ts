import type { Ref } from 'vue';
import { createContext } from 'reka-ui';

export type AvatarSize = 20 | 24 | 32 | 40 | 48 | 56 | 64 | 72 | 80;

export const [injectAvatarGroupContext, provideAvatarGroupContext] = createContext<{ size: Ref<AvatarSize> }>('AvatarGroup');
