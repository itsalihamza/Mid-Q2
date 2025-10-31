function validateUser(user) {
    const errors = [];

    if (!user || typeof user !== 'object') {
        errors.push('Invalid user object');
        return { valid: false, errors };
    }

    
    if (!user.email || typeof user.email !== 'string' || !user.email.includes('@')) {
        errors.push('Invalid or missing email');
    }

    
    const ageNum = user.age === undefined || user.age === null ? NaN : Number(user.age);
    if (isNaN(ageNum)) {
        errors.push('Invalid or missing age');
    } else if (ageNum < 18) {
        errors.push('User must be at least 18 years old');
    }

    return { valid: errors.length === 0, errors };
}

module.exports = { validateUser };
