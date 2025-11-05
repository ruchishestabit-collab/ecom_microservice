import { DynamicModule } from '@nestjs/common';
export declare class RedisModule {
    static register(options: {
        host?: string;
        port?: number;
        ttl?: number;
    }): DynamicModule;
}
export declare const REDIS_CHANNELS: {
    readonly ORDER_CREATED: "order.created";
    readonly ORDER_UPDATED: "order.updated";
    readonly PRODUCT_UPDATED: "product.updated";
    readonly PAYMENT_PROCESSED: "payment.processed";
    readonly INVENTORY_UPDATED: "inventory.updated";
};
//# sourceMappingURL=redis.module.d.ts.map