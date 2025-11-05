import { OnModuleDestroy } from '@nestjs/common';
import { RedisClientType } from 'redis';
export declare class RedisService implements OnModuleDestroy {
    private readonly redis;
    private readonly logger;
    private readonly subscribers;
    constructor(redis: RedisClientType);
    onModuleDestroy(): Promise<void>;
    publish(channel: string, message: any): Promise<void>;
    subscribe(channel: string, callback: (message: any) => void): Promise<void>;
    unsubscribe(channel: string, callback?: Function): Promise<void>;
    set(key: string, value: any, ttl?: number): Promise<void>;
    get<T>(key: string): Promise<T | null>;
    del(key: string): Promise<void>;
}
//# sourceMappingURL=redis.service.d.ts.map