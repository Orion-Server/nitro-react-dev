import { AddonDefinition, ConditionDefinition, TriggerDefinition, WiredActionDefinition, SelectorDefinition } from '@orion/nitro-renderer';
import { FC } from 'react';
import { useWired } from '../../hooks';
import { WiredActionLayoutView } from './views/actions/WiredActionLayoutView';
import { WiredAddonLayoutView } from './views/addons/WiredAddonLayoutView';
import { WiredConditionLayoutView } from './views/conditions/WiredConditionLayoutView';
import { WiredTriggerLayoutView } from './views/triggers/WiredTriggerLayoutView';
import { WiredSelectorLayoutView } from './views/selectors/WiredSelectorLayoutView';

export const WiredView: FC<{}> = props =>
{
    const { trigger = null } = useWired();

    if(!trigger) {
        console.debug('WiredView: No trigger found');
        return null;
    }

    console.debug({trigger});

    if(trigger instanceof WiredActionDefinition) return WiredActionLayoutView(trigger.code);

    if(trigger instanceof TriggerDefinition) return WiredTriggerLayoutView(trigger.code);

    if(trigger instanceof ConditionDefinition) return WiredConditionLayoutView(trigger.code);

    if(trigger instanceof AddonDefinition) return WiredAddonLayoutView(trigger.code);

    if(trigger instanceof SelectorDefinition) return WiredSelectorLayoutView(trigger.code);

    return null;
};
