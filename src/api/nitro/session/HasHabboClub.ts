import { GetSessionDataManager, HabboClubLevelEnum } from '@orion/nitro-renderer';

export function HasHabboClub(): boolean
{
    return (GetSessionDataManager().clubLevel >= HabboClubLevelEnum.CLUB);
}
