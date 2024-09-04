import { DesktopViewComposer } from '@orion/nitro-renderer';
import { SendMessageComposer } from '../SendMessageComposer';

export function GoToDesktop(): void
{
    SendMessageComposer(new DesktopViewComposer());
}
