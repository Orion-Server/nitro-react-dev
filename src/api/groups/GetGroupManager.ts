import { CreateLinkEvent } from '@orion/nitro-renderer';

export function GetGroupManager(groupId: number): void
{
    CreateLinkEvent(`groups/manage/${ groupId }`);
}
