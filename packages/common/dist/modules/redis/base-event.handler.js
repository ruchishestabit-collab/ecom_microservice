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
exports.BaseEventHandler = void 0;
const module_1 = require();
logEvent(channel, string, message, any);
void {
    this: .logger.debug(`Received event on ${channel} from ${message.source} (${message.correlationId})`), leInit
};
from;
'@nestjs/common';
const uuid_1 = require("uuid");
let BaseEventHandler = (() => {
    let _classDecorators = [(0, module_1.Injectable)()];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var BaseEventHandler = _classThis = class {
        constructor(redisService, serviceName) {
            this.redisService = redisService;
            this.serviceName = serviceName;
            this.subscriptions = [];
            this.logger = new module_1.Logger(this.constructor.name);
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
        async publishEvent(channel, payload) {
            const event = {
                ...payload,
                timestamp: Date.now(),
                correlationId: (0, uuid_1.v4)(),
                source: this.serviceName
            };
            await this.redisService.publish(channel, event);
            correlationId: (0, uuid_1.v4)(),
                source;
            this.serviceName,
            ;
        }
        ;
    };
    __setFunctionName(_classThis, "BaseEventHandler");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        BaseEventHandler = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return BaseEventHandler = _classThis;
})();
exports.BaseEventHandler = BaseEventHandler;
await this.redisService.publish(channel, event);
logEvent(channel, string, message, any);
{
    this.logger.debug(`Received event on ${channel} from ${message.source} (${message.correlationId})`);
}
//# sourceMappingURL=base-event.handler.js.map