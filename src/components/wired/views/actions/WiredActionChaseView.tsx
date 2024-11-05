import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";

export const WiredActionChaseView: FC<{}> = props =>
{
    return <UniversalWiredView type={WiredType.ACTION} save={null} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_BY_TYPE_OR_FROM_CONTEXT } advancedSettings={{titles: ['Selecione a fonte do mobi:']}} />;
};
