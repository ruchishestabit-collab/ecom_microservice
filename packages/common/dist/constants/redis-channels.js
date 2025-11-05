"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisChannels = void 0;
var RedisChannels;
(function (RedisChannels) {
    // User Service Events
    RedisChannels["USER_CREATED"] = "user:created";
    RedisChannels["USER_UPDATED"] = "user:updated";
    RedisChannels["USER_DELETED"] = "user:deleted";
    RedisChannels["USER_VERIFIED"] = "user:verified";
    // Product Service Events
    RedisChannels["PRODUCT_CREATED"] = "product:created";
    RedisChannels["PRODUCT_UPDATED"] = "product:updated";
    RedisChannels["PRODUCT_DELETED"] = "product:deleted";
    RedisChannels["PRODUCT_PRICE_CHANGED"] = "product:price:changed";
    // Inventory Service Events
    RedisChannels["INVENTORY_UPDATED"] = "inventory:updated";
    RedisChannels["INVENTORY_LOW"] = "inventory:low";
    RedisChannels["INVENTORY_OUT_OF_STOCK"] = "inventory:out_of_stock";
    RedisChannels["INVENTORY_RESTOCKED"] = "inventory:restocked";
    // Order Service Events
    RedisChannels["ORDER_CREATED"] = "order:created";
    RedisChannels["ORDER_UPDATED"] = "order:updated";
    RedisChannels["ORDER_CANCELLED"] = "order:cancelled";
    RedisChannels["ORDER_COMPLETED"] = "order:completed";
    RedisChannels["ORDER_PAYMENT_PENDING"] = "order:payment:pending";
    RedisChannels["ORDER_PAYMENT_COMPLETED"] = "order:payment:completed";
    RedisChannels["ORDER_PAYMENT_FAILED"] = "order:payment:failed";
    RedisChannels["ORDER_SHIPPING_UPDATED"] = "order:shipping:updated";
    RedisChannels["ORDER_READY_FOR_FULFILLMENT"] = "order:ready_for_fulfillment";
    // Auth Service Events
    RedisChannels["USER_LOGGED_IN"] = "auth:user:logged_in";
    RedisChannels["USER_LOGGED_OUT"] = "auth:user:logged_out";
    RedisChannels["USER_PASSWORD_CHANGED"] = "auth:user:password:changed";
    RedisChannels["USER_TOKEN_REVOKED"] = "auth:user:token:revoked";
})(RedisChannels || (exports.RedisChannels = RedisChannels = {}));
//# sourceMappingURL=redis-channels.js.map