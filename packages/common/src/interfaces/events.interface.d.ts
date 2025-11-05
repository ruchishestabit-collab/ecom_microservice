export interface BaseEventPayload {
    timestamp: number;
    correlationId: string;
    source: string;
}
export interface UserCreatedEvent extends BaseEventPayload {
    userId: string;
    email: string;
    roles: string[];
}
export interface UserUpdatedEvent extends BaseEventPayload {
    userId: string;
    changes: Record<string, any>;
}
export interface UserVerifiedEvent extends BaseEventPayload {
    userId: string;
    email: string;
    verificationType: 'email' | 'phone';
}
export interface ProductCreatedEvent extends BaseEventPayload {
    productId: string;
    name: string;
    price: number;
    categoryId: string;
}
export interface ProductUpdatedEvent extends BaseEventPayload {
    productId: string;
    changes: Record<string, any>;
}
export interface ProductPriceChangedEvent extends BaseEventPayload {
    productId: string;
    oldPrice: number;
    newPrice: number;
}
export interface InventoryUpdatedEvent extends BaseEventPayload {
    productId: string;
    quantity: number;
    warehouseId: string;
}
export interface InventoryLowEvent extends BaseEventPayload {
    productId: string;
    currentQuantity: number;
    threshold: number;
    warehouseId: string;
}
export interface OrderCreatedEvent extends BaseEventPayload {
    orderId: string;
    userId: string;
    items: Array<{
        productId: string;
        quantity: number;
        price: number;
    }>;
    total: number;
}
export interface OrderStatusUpdatedEvent extends BaseEventPayload {
    orderId: string;
    oldStatus: string;
    newStatus: string;
    reason?: string;
}
export interface OrderPaymentEvent extends BaseEventPayload {
    orderId: string;
    amount: number;
    status: 'pending' | 'completed' | 'failed';
    paymentMethod: string;
    transactionId?: string;
}
export interface UserAuthEvent extends BaseEventPayload {
    userId: string;
    deviceInfo: {
        ip: string;
        userAgent: string;
        location?: string;
    };
    action: 'login' | 'logout' | 'password_change' | 'token_revoke';
}
//# sourceMappingURL=events.interface.d.ts.map