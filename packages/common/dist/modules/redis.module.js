"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REDIS_CHANNELS = exports.RedisModule = void 0;
const cache_manager_1 = require("@nestjs/cache-manager");
const cache_manager_redis_store_1 = require("cache-manager-redis-store");
class RedisModule {
    static register(options) {
        return cache_manager_1.CacheModule.registerAsync({
            useFactory: () => ({
                store: cache_manager_redis_store_1.redisStore,
                host: options.host || 'localhost',
                port: options.port || 6379,
                ttl: options.ttl || 5000,
                max: 1000,
            }),
        });
    }
}
exports.RedisModule = RedisModule;
// Redis event channels
exports.REDIS_CHANNELS = {
    ORDER_CREATED: 'order.created',
    ORDER_UPDATED: 'order.updated',
    PRODUCT_UPDATED: 'product.updated',
    PAYMENT_PROCESSED: 'payment.processed',
    INVENTORY_UPDATED: 'inventory.updated',
};
//# sourceMappingURL=redis.module.js.map