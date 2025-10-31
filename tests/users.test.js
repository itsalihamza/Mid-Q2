const { validateUser } = require('../src/services/userValidator');

describe('User validation service', () => {
    test('should validate correct user object', () => {
        const user = { name: 'Alice', email: 'alice@example.com', age: 25 };
        const result = validateUser(user);
        expect(result.valid).toBe(true);
        expect(result.errors).toHaveLength(0);
    });

    test('should reject user with missing email', () => {
        const user = { name: 'Bob', age: 30 };
        const result = validateUser(user);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Invalid or missing email');
    });

    test('should reject user under 18 years', () => {
        const user = { name: 'Charlie', email: 'charlie@example.com', age: 16 };
        const result = validateUser(user);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('User must be at least 18 years old');
    });
});
