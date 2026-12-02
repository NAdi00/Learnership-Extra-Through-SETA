
const argon2 = require("argon2");

// Hash password
async function hashPassword(password) {
    return await argon2.hash(password, {
        type: argon2.argon2id,
        memoryCost: 19456,
        timeCost: 2,
        parallelism: 1
    });
}

// Verify password
async function verifyPassword(password, hashedPassword) {
    return await argon2.verify(hashedPassword, password);
}

module.exports = {
    hashPassword,
    verifyPassword
};
