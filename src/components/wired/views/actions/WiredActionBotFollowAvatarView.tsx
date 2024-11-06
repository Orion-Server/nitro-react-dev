import { FC } from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { WiredActionBaseView } from './WiredActionBaseView';

export const WiredActionBotFollowAvatarView: FC<{}> = props =>
{
    return (
        <WiredActionBaseView inputs={[
            {
              type: 'string', label: LocalizeText('wiredfurni.params.bot.name')
            },
            {
                type: 'radio',
                options: [
                    LocalizeText('wiredfurni.params.start.following'),
                    LocalizeText('wiredfurni.params.stop.following')
                ],
                intParamIndex: 0
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } advancedSettings={{titles: ['Selecione a fonte do bot:', 'Selecione a fonte do usuário:']}} />
    );
};
