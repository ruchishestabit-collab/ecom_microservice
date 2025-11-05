"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisService = void 0;
const common_1 = require("@nestjs/common");
let RedisService = (() => {
    let _classDecorators = [(0, common_1.Injectable)()];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var RedisService = _classThis = class {
        constructor(redisClient) {
            this.redisClient = redisClient;
            this.logger = new common_1.Logger(RedisService.name);
            this.subscribers = new Map();
            this.redis = redisClient;
        }
        async onModuleDestroy() {
            await this.redis.quit();
        }
        async publish(channel, message) {
            try {
                const serializedMessage = JSON.stringify(message);
                await this.redis.publish(channel, serializedMessage);
                this.logger.debug(`Published message to ${channel}: ${serializedMessage}`);
            }
            catch (error) {
                this.logger.error(`Error publishing to ${channel}:`, error);
                throw error;
            }
        }
        async subscribe(channel, callback) {
            try {
                const subscriber = this.redis.duplicate();
                await subscriber.connect();
                if (!this.subscribers.has(channel)) {
                    this.subscribers.set(channel, new Set());
                }
                this.subscribers.get(channel)?.add(callback);
                // Subscribe to the Redis channel
                this.redis.on('message', async (ch, message) => {
                    if (ch === channel) {
                        try {
                            const parsedMessage = JSON.parse(message);
                            const callbacks = this.subscribers.get(channel);
                            if (callbacks) {
                                for (const cb of callbacks) {
                                    await cb(parsedMessage);
                                }
                            }
                        }
                        catch (err) {
                            this.logger.error(`Failed to process message from channel ${channel}:`, err);
                        }
                    }
                });
                await this.redis.subscribe(channel);
                this.logger.log(`Subscribed to channel: ${channel}`);
            }
            catch (error) {
                this.logger.error(`Error subscribing to ${channel}:`, error);
                throw error;
            }
        }
        async unsubscribe(channel, callback) {
            try {
                if (callback) {
                    this.subscribers.get(channel)?.delete(callback);
                }
                else {
                    this.subscribers.delete(channel);
                }
                await this.redis.unsubscribe(channel);
                this.logger.log(`Unsubscribed from channel: ${channel}`);
            }
            catch (error) {
                this.logger.error(`Error unsubscribing from ${channel}:`, error);
                throw error;
            }
        }
        async set(key, value, ttl) {
            try {
                const serializedValue = JSON.stringify(value);
                if (ttl) {
                    await this.redis.setex(key, ttl, serializedValue);
                }
                else {
                    await this.redis.set(key, serializedValue);
                }
                this.logger.debug(`Set key ${key} with value: ${serializedValue}`);
            }
            catch (error) {
                this.logger.error(`Error setting key ${key}:`, error);
                throw error;
            }
        }
        async get(key) {
            try {
                const value = await this.redis.get(key);
                if (!value)
                    return null;
                return JSON.parse(value);
            }
            catch (error) {
                this.logger.error(`Error getting key ${key}:`, error);
                throw error;
            }
        }
        async del(key) {
            try {
                await this.redis.del(key);
                this.logger.debug(`Deleted key: ${key}`);
            }
            catch (error) {
                this.logger.error(`Error deleting key ${key}:`, error);
                throw error;
            }
        }
    };
    __setFunctionName(_classThis, "RedisService");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        RedisService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return RedisService = _classThis;
})();
exports.RedisService = RedisService;
//# sourceMappingURL=redis.service.js.map