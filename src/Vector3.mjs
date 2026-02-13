/**
 * 
 * @param {number[]}
 * @param {number[]} 
 * @returns {number[]}
 */
function addVec3(v1, v2) {
    return [
        v1[0] + v2[0],
        v1[1] + v2[1],
        v1[2] + v2[2]
    ];
}

/**
 * 
 * @param {number[]} v 
 * @param {number} scalar 
 * @returns 
 */
function scaleVec3(v, scalar) {
    return [
        scalar * v[0],
        scalar * v[1],
        scalar * v[2],
    ];
}

/**
 * 
 * @param {number[]} v1 
 * @param {number[]} v2 
 * @returns {number[]}
 */
function subtractVec3(v1, v2) {
    return addVec3(v1, scaleVec3(v2, -1));
}

/**
 * 
 * @param {number[]} v 
 * @returns {number}
 */
function lengthVec3(v) {
    return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}

/**
 * 
 * @param {number[]} v 
 * @returns {number[]}
 */
function normalizeVec3(v) {
    return scaleVec3(v, 1 / lengthVec3(v));
}

/**
 * 
 * @param {number[]} v1 
 * @param {number[]} v2 
 * @returns {number[]}
 */
function crossProduct(v1, v2) {
    return [
        v1[1] * v2[2] - v1[2] * v2[1],
        v1[2] * v2[0] - v1[0] * v2[2],
        v1[0] * v2[1] - v1[1] * v2[0]
    ];
}

/**
 * 
 * @param {number[]} v1 
 * @param {number[]} v2 
 * @returns {number}
 */
function dotProduct(v1, v2) {
    return v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2] + v1[3] * v2[3];
}

export { addVec3, subtractVec3, scaleVec3, lengthVec3, normalizeVec3, crossProduct, dotProduct }