import { IFigurePartSet } from '@orion/nitro-renderer';

export interface IAvatarEditorCategoryPartItem
{
    id?: number;
    partSet?: IFigurePartSet;
    usesColor?: boolean;
    maxPaletteCount?: number;
    isClear?: boolean;
}
