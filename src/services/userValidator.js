// Simple user validation utility used by unit tests
function validateUser(user) {
    const errors = [];

    if (!user || typeof user !== 'object') {
        errors.push('Invalid user object');
        return { valid: false, errors };
    }

    // Email validation: must exist and be a simple valid string containing '@'
    if (!user.email || typeof user.email !== 'string' || !user.email.includes('@')) {
        errors.push('Invalid or missing email');
    }

    // Age validation: must be a number and at least 18
    const ageNum = user.age === undefined || user.age === null ? NaN : Number(user.age);
    if (isNaN(ageNum)) {
        errors.push('Invalid or missing age');
    } else if (ageNum < 18) {
        errors.push('User must be at least 18 years old');
    }

    return { valid: errors.length === 0, errors };
}

module.exports = { validateUser };
