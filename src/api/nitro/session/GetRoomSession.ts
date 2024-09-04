import { GetRoomSessionManager } from '@orion/nitro-renderer';

export const GetRoomSession = () => GetRoomSessionManager().getSession(-1);
