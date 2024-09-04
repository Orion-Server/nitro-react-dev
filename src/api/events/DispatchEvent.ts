import { IEventDispatcher, NitroEvent } from '@orion/nitro-renderer';

export const DispatchEvent = (eventDispatcher: IEventDispatcher, event: NitroEvent) => eventDispatcher.dispatchEvent(event);
