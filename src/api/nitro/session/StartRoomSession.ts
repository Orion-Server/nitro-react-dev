import { GetRoomSessionManager, IRoomSession } from '@orion/nitro-renderer';

export function StartRoomSession(session: IRoomSession): void
{
    GetRoomSessionManager().startSession(session);
}
