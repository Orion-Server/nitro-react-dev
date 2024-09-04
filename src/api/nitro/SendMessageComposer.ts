import { GetCommunication, IMessageComposer } from '@orion/nitro-renderer';

export const SendMessageComposer = (event: IMessageComposer<unknown[]>) => GetCommunication().connection.send(event);
