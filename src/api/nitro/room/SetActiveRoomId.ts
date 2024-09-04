import { GetRoomEngine } from '@orion/nitro-renderer';

export function SetActiveRoomId(roomId: number): void
{
    GetRoomEngine().setActiveRoomId(roomId);
}
