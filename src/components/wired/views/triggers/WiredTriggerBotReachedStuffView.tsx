import { FC, useEffect, useState } from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggerBotReachedStuffView: FC<{}> = props =>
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
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE } hasSpecialInput={ true } advancedSettings={{titles: ['Selecione a fonte do mobi:', 'Selecione bot fonte:']}} />
    );
};
