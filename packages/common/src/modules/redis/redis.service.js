"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var RedisService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisService = void 0;
const common_1 = require("@nestjs/common");
let RedisService = RedisService_1 = class RedisService {
    constructor(redis) {
        this.redis = redis;
        this.logger = new common_1.Logger(RedisService_1.name);
        this.subscribers = new Map();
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
            await subscriber.subscribe(channel, (message) => {
                try {
                    const parsedMessage = JSON.parse(message);
                    callback(parsedMessage);
                    this.logger.debug(`Received message from ${channel}: ${message}`);
                }
                catch (error) {
                    this.logger.error(`Error processing message from ${channel}:`, error);
                }
            });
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
                await this.redis.setEx(key, ttl, serializedValue);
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
exports.RedisService = RedisService;
exports.RedisService = RedisService = RedisService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('REDIS_CLIENT')),
    __metadata("design:paramtypes", [Object])
], RedisService);
//# sourceMappingURL=redis.service.js.map