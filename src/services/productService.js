// Simple product service used by unit tests
const _initialProducts = [
    { id: 1, name: 'Laptop', price: 999.99, stock: 10, minStock: 5 },
    { id: 2, name: 'Mouse', price: 29.99, stock: 3, minStock: 10 },
    { id: 3, name: 'Keyboard', price: 79.99, stock: 15, minStock: 8 }
];

let products = JSON.parse(JSON.stringify(_initialProducts));

function _reset() {
    products = JSON.parse(JSON.stringify(_initialProducts));
}

function getAll() {
    return products;
}

function getById(id) {
    const pid = Number(id);
    if (isNaN(pid)) return null;
    return products.find(p => p.id === pid) || null;
}

function createProduct({ name, price, stock, minStock }) {
    if (!name || price === undefined || stock === undefined) {
        return { success: false, error: 'Name, price, and stock are required' };
    }

    if (Number(price) < 0 || Number(stock) < 0) {
        return { success: false, error: 'Price and stock cannot be negative' };
    }

    const newProduct = {
        id: products.length + 1,
        name,
        price: Number(price),
        stock: Number(stock),
        minStock: minStock === undefined ? 5 : Number(minStock)
    };

    products.push(newProduct);

    return { success: true, data: newProduct, message: 'Product created successfully' };
}

function updateStock(id, newStock) {
    const pid = Number(id);
    if (isNaN(pid)) return { success: false, error: 'Invalid product id' };

    const product = products.find(p => p.id === pid);
    if (!product) return { success: false, error: 'Product not found' };

    const stockNum = Number(newStock);
    if (isNaN(stockNum)) return { success: false, error: 'Invalid stock value' };
    if (stockNum < 0) return { success: false, error: 'Stock cannot be negative' };

    product.stock = stockNum;
    return { success: true, data: product };
}

function getLowStockProducts() {
    return products.filter(p => p.stock < p.minStock);
}

module.exports = {
    getAll,
    getById,
    createProduct,
    updateStock,
    getLowStockProducts,
    _reset
};
