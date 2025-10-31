const productService = require('../src/services/productService');

describe('Product service', () => {
    beforeEach(() => {
        productService._reset();
    });

    test('should update product stock directly', () => {
        const id = 1;
        const newStock = 5;
        const res = productService.updateStock(id, newStock);
        expect(res.success).toBe(true);
        expect(res.data).toBeDefined();
        expect(res.data.stock).toBe(newStock);

        const fetched = productService.getById(id);
        expect(fetched.stock).toBe(newStock);
    });

    test('should reject negative stocks quantity', () => {
        const payload = { name: 'Test Product', price: 10, stock: -3 };
        const res = productService.createProduct(payload);
        expect(res.success).toBe(false);
        expect(res.error).toMatch(/cannot be negative/i);
    });

    test('should identify low stock products', () => {
        // After reset, product with id 2 has stock 3 and minStock 10 (low)
        const low = productService.getLowStockProducts();
        expect(Array.isArray(low)).toBe(true);
        expect(low.length).toBeGreaterThanOrEqual(1);
        const ids = low.map(p => p.id);
        expect(ids).toContain(2);
    });
});
