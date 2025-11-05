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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseEventHandler = void 0;
const common_1 = require("@nestjs/common");
const redis_service_1 = require("./redis.service");
const uuid_1 = require("uuid");
let BaseEventHandler = class BaseEventHandler {
    constructor(redisService, serviceName) {
        this.redisService = redisService;
        this.serviceName = serviceName;
        this.logger = new common_1.Logger(this.constructor.name);
        this.subscriptions = [];
    }
    async onModuleInit() {
        await this.subscribeToChannels();
    }
    async onModuleDestroy() {
        await this.unsubscribeFromChannels();
    }
    async subscribe(channel, handler) {
        await this.redisService.subscribe(channel, async (message) => {
            try {
                await handler(message);
            }
            catch (error) {
                this.logger.error(`Error handling message from ${channel}:`, error);
            }
        });
        this.subscriptions.push(channel);
    }
    async unsubscribeFromChannels() {
        for (const channel of this.subscriptions) {
            await this.redisService.unsubscribe(channel);
        }
    }
    async publish(channel, payload) {
        const event = {
            ...payload,
            timestamp: Date.now(),
            correlationId: (0, uuid_1.v4)(),
            source: this.serviceName,
        };
        await this.redisService.publish(channel, event);
    }
    logEvent(channel, message) {
        this.logger.debug(`Received event on ${channel} from ${message.source} (${message.correlationId})`);
    }
};
exports.BaseEventHandler = BaseEventHandler;
exports.BaseEventHandler = BaseEventHandler = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_service_1.RedisService, String])
], BaseEventHandler);
//# sourceMappingURL=base-event.handler.js.map