import { Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { RedisService } from './redis.service';
import { RedisChannels } from '../constants/redis-channels';
import { BaseEventPayload } from '../interfaces/events.interface';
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
    protected publish<T extends BaseEventPayload>(channel: RedisChannels, payload: Omit<T, keyof BaseEventPayload>): Promise<void>;
    protected logEvent(channel: string, message: any): void;
}
//# sourceMappingURL=base-event.handler.d.ts.map