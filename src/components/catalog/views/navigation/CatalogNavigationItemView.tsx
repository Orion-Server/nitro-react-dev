import { FC } from 'react';
import { FaCaretDown, FaCaretUp } from 'react-icons/fa';
import { ICatalogNode } from '../../../../api';
import { Base, LayoutGridItem, Text } from '../../../../common';
import { useCatalog } from '../../../../hooks';
import { CatalogIconView } from '../catalog-icon/CatalogIconView';
import { CatalogNavigationSetView } from './CatalogNavigationSetView';
import {FaCaretRight} from "react-icons/fa";
import {classNames} from "../../../../common";

export interface CatalogNavigationItemViewProps
{
    node: ICatalogNode;
    child?: boolean;
}

export const CatalogNavigationItemView: FC<CatalogNavigationItemViewProps> = props =>
{
    const { node = null, child = false } = props;
    const { activateNode = null } = useCatalog();

    const isSubItem = node.depth > 2;

    return (
        <Base className="nitro-catalog-navigation-section">
            <LayoutGridItem gap={ 2 } column={ false } itemActive={ node.isActive } onClick={ event => activateNode(node) } className={ child ? 'inset' : '' }>
                <CatalogIconView icon={ node.iconId } />
                <Text grow truncate variant={node.isActive? "white" : (isSubItem? "primary" : "dark")} italics={isSubItem} style={{
                    fontWeight: (node.isActive? 700 : 500), fontSize: '0.9em'
                }}>{ node.localization }</Text>
                { node.isBranch &&
                    <>
                        { node.isOpen && <FaCaretRight color={"gray"} className="fa-icon" /> }
                        { !node.isOpen && <FaCaretDown color={"gray"} className="fa-icon" /> }
                    </> }
            </LayoutGridItem>
            { node.isOpen && node.isBranch &&
                <CatalogNavigationSetView node={ node } child={ true } /> }
        </Base>
    );
};
