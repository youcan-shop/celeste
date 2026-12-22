import type { Ref } from 'vue';
import type { AvatarProps } from './avatar.vue';
import { createContext } from 'reka-ui';

export const [injectAvatarGroupContext, provideAvatarGroupContext] = createContext<{ size: Ref<AvatarProps['size']> }>('AvatarGroup');
