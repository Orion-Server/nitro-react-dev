import { FC, useEffect } from 'react';
import { WiredFurniType } from '../../../../api';
import {WiredType} from "common/UniversalWiredView";
import {UniversalWiredView} from "common/UniversalWiredView";

export const WiredActionItemToUser: FC<{}> = props =>
{
    const save = () => {}

    return (
        <UniversalWiredView
            type={WiredType.ACTION}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID}
            save={save}
            advancedSettings={{
                alwaysShow: true,
                titles: [ 'Os itens em movimento:', 'O usuário alvo:' ],
            }}
        />
    );
};
