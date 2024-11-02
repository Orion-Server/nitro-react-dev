import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";

export const WiredActionItemToItem: FC<{}> = props => {
    const save = () => {
    }

    return (
        <UniversalWiredView
            type={WiredType.ACTION}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID}
            save={save}
            advancedSettings={{
                alwaysShow: true,
                titles: [ 'Os itens em movimento:', 'O item alvo:' ],
            }}
        />
    );
};
