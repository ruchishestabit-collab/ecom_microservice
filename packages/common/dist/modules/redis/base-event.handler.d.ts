import { Logger, OnModuleDestroy } from <T extends BaseEventPayload>(channel: RedisChannels, payload: Omit<T, keyof BaseEventPayload>): Promise<void> => {
    const event: T = {
        ...(payload as T),
        timestamp: Date.now(),
        correlationId: uuidv4(),
        source: this.serviceName
    } as T;
    await this.redisService.publish(channel, event);
};
import { RedisService } from './redis.service';
import { RedisChannels } from '../../constants/redis-channels';
import { BaseEventPayload } from '../../interfaces/events.interface';
export declare abstract class BaseEventHandler implements OnModuleInit, OnModuleDestroy {
    protected readonly redisService: RedisService;
    protected readonly serviceName: string;
    protected readonly logger: Logger;
    private readonly subscriptions;
    constructor(redisService: RedisService, serviceName: string);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    protected abstract subscribeToChannels(): Promise<void>;
    protected subscribe(channel: string, handler: (message: any) => Promise<void>): Promise<void>;
    protected unsubscribeFromChannels(): Promise<void>;
    protected publishEvent<T extends BaseEventPayload>(channel: RedisChannels, payload: Omit<T, keyof BaseEventPayload>): Promise<void>;
}
//# sourceMappingURL=base-event.handler.d.ts.map