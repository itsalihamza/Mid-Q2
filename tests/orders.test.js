const orderService = require('../src/services/orderService');

describe('Order service', () => {
    beforeEach(() => {
        orderService._reset();
    });

    test('should create order with valid data', () => {
        const payload = { userId: 1, productId: 1, quantity: 2 };
        const res = orderService.createOrder(payload);
        expect(res.success).toBe(true);
        expect(res.data).toBeDefined();
        expect(res.data.userId).toBe(1);
        expect(res.data.productId).toBe(1);
        expect(res.data.quantity).toBe(2);

        const orders = orderService.getOrdersByUser(1);
        expect(orders.length).toBe(1);
    });

    test('should reject order with insufficient stock', () => {
        
        const payload = { userId: 2, productId: 2, quantity: 5 };
        const res = orderService.createOrder(payload);
        expect(res.success).toBe(false);
        expect(res.error).toMatch(/insufficient stock/i);
    });

    test('should reject order with invalid quantity', () => {
        const payload = { userId: 3, productId: 1, quantity: 0 };
        const res = orderService.createOrder(payload);
        expect(res.success).toBe(false);
        expect(res.error).toMatch(/positive/i);
    });
});
