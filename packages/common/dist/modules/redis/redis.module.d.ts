import { RedisService } from './redis.service';
import Redis from 'ioredis';
export declare class RedisModule {
    static register(options: {
        host: string;
        port: number;
    }): {
        module: typeof RedisModule;
        providers: (typeof RedisService | {
            provide: string;
            useFactory: () => Redis;
        })[];
        exports: (typeof RedisService)[];
    };
}
//# sourceMappingURL=redis.module.d.ts.map