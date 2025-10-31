const productService = require('./productService');

const _initialOrders = [];

let orders = JSON.parse(JSON.stringify(_initialOrders));

function _reset() {
	orders = JSON.parse(JSON.stringify(_initialOrders));
}

function createOrder({ userId, productId, quantity } = {}) {
	if (userId === undefined || productId === undefined || quantity === undefined) {
		return { success: false, error: 'userId, productId and quantity are required' };
	}

	const q = Number(quantity);
	if (isNaN(q) || q <= 0) {
		return { success: false, error: 'Quantity must be a positive number' };
	}

	const product = productService.getById(productId);
	if (!product) {
		return { success: false, error: 'Product not found' };
	}

	if (q > product.stock) {
		return { success: false, error: 'Insufficient stock' };
	}

	// deduct stock
	const newStock = product.stock - q;
	const updateRes = productService.updateStock(productId, newStock);
	if (!updateRes.success) {
		return { success: false, error: 'Failed to update stock' };
	}

	const newOrder = {
		id: orders.length + 1,
		userId: Number(userId),
		productId: Number(productId),
		quantity: q,
		createdAt: new Date().toISOString()
	};

	orders.push(newOrder);

	return { success: true, data: newOrder };
}

function getOrdersByUser(userId) {
	const uid = Number(userId);
	if (isNaN(uid)) return [];
	return orders.filter(o => o.userId === uid);
}

module.exports = {
	_reset,
	createOrder,
	getOrdersByUser
};
