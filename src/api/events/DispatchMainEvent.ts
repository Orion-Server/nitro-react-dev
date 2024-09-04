import { GetEventDispatcher, NitroEvent } from '@orion/nitro-renderer';
import { DispatchEvent } from './DispatchEvent';

export const DispatchMainEvent = (event: NitroEvent) => DispatchEvent(GetEventDispatcher(), event);
