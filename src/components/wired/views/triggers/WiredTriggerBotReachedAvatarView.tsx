import { FC, useEffect, useState } from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggerBotReachedAvatarView: FC<{}> = props =>
{
    return (
        <WiredTriggerBaseView inputs={[
            {
                type: 'stack',
                label: LocalizeText('wiredfurni.params.bot.name'),
                inputs: [
                    {
                        type: 'string',
                        placeholder: 'Nome do bot'
                    }
                ]
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } advancedSettings={{titles: ['Selecione bot fonte:']}} />
    );
};
