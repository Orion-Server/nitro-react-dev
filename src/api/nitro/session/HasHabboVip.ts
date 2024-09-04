import { GetSessionDataManager, HabboClubLevelEnum } from '@orion/nitro-renderer';

export function HasHabboVip(): boolean
{
    return (GetSessionDataManager().clubLevel >= HabboClubLevelEnum.VIP);
}
