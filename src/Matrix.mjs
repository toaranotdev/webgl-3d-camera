/**
 * 
 * @param {number[]} mat1 A 3x3 matrix 
 * @param {number[]} mat2 A 3x3 matrix
 * @returns {number[]} Resulting matrix of mat1 * mat2
 */
function multiplyMat3(mat1, mat2) {
    const result = new Array(9);

    //    Mental indices map:
    //    0 3 6 | 0 3 6 
    //    1 4 7 | 1 4 7
    //    2 5 8 | 2 5 8

    result[0] = mat2[0] * mat1[0] + mat2[1] * mat1[3] + mat2[2] * mat1[6];
    result[1] = mat2[0] * mat1[1] + mat2[1] * mat1[4] + mat2[2] * mat1[7];
    result[2] = mat2[0] * mat1[2] + mat2[1] * mat1[5] + mat2[2] * mat1[8];

    result[3] = mat2[3] * mat1[0] + mat2[4] * mat1[3] + mat2[5] * mat1[6];
    result[4] = mat2[3] * mat1[1] + mat2[4] * mat1[4] + mat2[5] * mat1[7];
    result[5] = mat2[3] * mat1[2] + mat2[4] * mat1[5] + mat2[5] * mat1[8];

    result[6] = mat2[6] * mat1[0] + mat2[7] * mat1[3] + mat2[8] * mat1[6];
    result[7] = mat2[6] * mat1[1] + mat2[7] * mat1[4] + mat2[8] * mat1[7];
    result[8] = mat2[6] * mat1[2] + mat2[7] * mat1[5] + mat2[8] * mat1[8];

    return result;
}

/**
 * 
 * @param {number[]} mat1 A 4x4 matrix 
 * @param {number[]} mat2 A 4x4 matrix
 * @returns {number[]} Resulting matrix of mat1 * mat2
 */

function multiplyMat4(mat1, mat2) {
    const result = new Array(16);

    //    Mental indices map:
    
    //    0  4   8  12 | 0  4   8  12
    //    1  5   9  13 | 1  5   9  13
    //    2  6  10  14 | 2  6  10  14
    //    3  7  11  15 | 3  7  11  15

    result[0]  = mat2[0]  * mat1[0] + mat2[1]  * mat1[4] + mat2[2]  * mat1[8]  + mat2[3]  * mat1[12];
    result[1]  = mat2[0]  * mat1[1] + mat2[1]  * mat1[5] + mat2[2]  * mat1[9]  + mat2[3]  * mat1[13];
    result[2]  = mat2[0]  * mat1[2] + mat2[1]  * mat1[6] + mat2[2]  * mat1[10] + mat2[3]  * mat1[14];
    result[3]  = mat2[0]  * mat1[3] + mat2[1]  * mat1[7] + mat2[2]  * mat1[11] + mat2[3]  * mat1[15];

    result[4]  = mat2[4]  * mat1[0] + mat2[5]  * mat1[4] + mat2[6]  * mat1[8]  + mat2[7]  * mat1[12];
    result[5]  = mat2[4]  * mat1[1] + mat2[5]  * mat1[5] + mat2[6]  * mat1[9]  + mat2[7]  * mat1[13];
    result[6]  = mat2[4]  * mat1[2] + mat2[5]  * mat1[6] + mat2[6]  * mat1[10] + mat2[7]  * mat1[14];
    result[7]  = mat2[4]  * mat1[3] + mat2[5]  * mat1[7] + mat2[6]  * mat1[11] + mat2[7]  * mat1[15];

    result[8]  = mat2[8]  * mat1[0] + mat2[9]  * mat1[4] + mat2[10]  * mat1[8]  + mat2[11]  * mat1[12];
    result[9]  = mat2[8]  * mat1[1] + mat2[9]  * mat1[5] + mat2[10]  * mat1[9]  + mat2[11]  * mat1[13];
    result[10] = mat2[8]  * mat1[2] + mat2[9]  * mat1[6] + mat2[10]  * mat1[10] + mat2[11]  * mat1[14];
    result[11] = mat2[8]  * mat1[3] + mat2[9]  * mat1[7] + mat2[10]  * mat1[11] + mat2[11]  * mat1[15];

    result[12] = mat2[12]  * mat1[0] + mat2[13]  * mat1[4] + mat2[14]  * mat1[8]  + mat2[15]  * mat1[12];
    result[13] = mat2[12]  * mat1[1] + mat2[13]  * mat1[5] + mat2[14]  * mat1[9]  + mat2[15]  * mat1[13];
    result[14] = mat2[12]  * mat1[2] + mat2[13]  * mat1[6] + mat2[14]  * mat1[10] + mat2[15]  * mat1[14];
    result[15] = mat2[12]  * mat1[3] + mat2[13]  * mat1[7] + mat2[14]  * mat1[11] + mat2[15]  * mat1[15];
    
    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @param {number} scalar 
 * @returns {number[]}
 */
function scalarMultiplyMat3(mat, scalar) {
    const result = new Array(9);

    for (let i = 0; i < 9; i ++) {
        result[i] = mat[i] * scalar;
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @param {number} scalar 
 * @returns {number[]}
 */
function scalarMultiplyMat4(mat, scalar) {
    const result = new Array(16);

    for (let i = 0; i < 16; i ++) {
        result[i] = mat[i] * scalar;
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number}
 */
function determinantMat2(mat) {
    return mat[0] * mat[4] - mat[1] * mat[3];
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number}
 */
function determinantMat3(mat) {
    // Sarrus' rule for 3x3 matrix determinant. Here is a mental indices
    // map

    //  1   4   7   1   4
    //  2   5   8   2   5
    //  3   6   9   3   6
    return  mat[0] * mat[4] * mat[8] + 
            mat[3] * mat[7] * mat[2] + 
            mat[6] * mat[1] * mat[5] -
            mat[6] * mat[4] * mat[2] -
            mat[0] * mat[7] * mat[5] -
            mat[3] * mat[1] * mat[8];
}
/**
 * 
 * @param {number[]} mat 
 * @param {number} row 
 * @param {number} column 
 * 
 * @returns {number[]}
 */
function subMat3(mat, row, column) {
    const result = new Array(4);
    let writeIndex = 0;

    for (let columnIndex = 0; columnIndex < 3; columnIndex ++) {
        if (columnIndex == column) {
            continue;
        }
        for (let rowIndex = 0; rowIndex < 3; rowIndex ++) {
            if (rowIndex == row) {
                continue;
            }

            let readIndex = columnIndex * 3 + rowIndex;
            
            result[writeIndex] = mat[readIndex];
            writeIndex ++;
        }
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number[]}
 */
function cofactorMat3(mat) {
    const result = new Array(9);

    for (let columnIndex = 0; columnIndex < 3; columnIndex ++) {
        for (let rowIndex = 0; rowIndex < 3; rowIndex ++) {
            
            // We need to add two because rowIndex and columnIndex starts from zero
            // instead of one
            const s = ((rowIndex + columnIndex + 2) % 2 == 0) ? 1 : -1;
            const det = determinantMat2(subMat3(mat, rowIndex, columnIndex));

            const index = columnIndex * 3 + rowIndex;
            result[index] = s * det;
        }
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number}
 */
function transposeMat3(mat) {
    const result = new Array(9);
    let writeIndex = 0;

    for (let rowIndex = 0; rowIndex < 3; rowIndex ++) {
        for (let columnIndex = 0; columnIndex < 3; columnIndex ++) {
            const readIndex = rowIndex * 3 + columnIndex;
            result[writeIndex] = mat[readIndex];

            writeIndex ++;
        }
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number[]}
 */
function inverseMat3(mat) {
    return scalarMultiplyMat3(transposeMat3(cofactorMat3(mat)), 1 / determinantMat3(mat));
}

/**
 * 
 * @param {number[]} mat 
 * @param {number} row 
 * @param {number} column 
 * @returns {number[]}
 */
function subMat4(mat, row, column) {
    const result = new Array(9);
    let writeIndex = 0;

    for (let columnIndex = 0; columnIndex < 4; columnIndex ++) {
        if (columnIndex == column) {
            continue;
        }

        for (let rowIndex = 0; rowIndex < 4; rowIndex ++) {
            if (rowIndex == row) {
                continue;
            }

            const index = columnIndex * 4 + rowIndex;
            result[writeIndex] = mat[index];
            writeIndex ++;
        }
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number}
 */
function determinantMat4(mat) {
    let det = 0;
    
    for (let i = 0; i < 4; i ++) {
        const s = ((i + 2) % 2) == 0 ? 1 : -1;
        const a = mat[i];
        const detMinorMat = determinantMat3(subMat4(mat, i, 0));
        
        det += a * s * detMinorMat;
    }

    return det;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number}
 */
function cofactorMat4(mat) {
    const result = new Array(16);

    for (let columnIndex = 0; columnIndex < 4; columnIndex ++) {
        for (let rowIndex = 0; rowIndex < 4; rowIndex ++) {
            
            // We need to add two because rowIndex and columnIndex starts from zero
            // instead of one
            const s = ((rowIndex + columnIndex + 2) % 2 == 0) ? 1 : -1;
            const det = determinantMat3(subMat4(mat, rowIndex, columnIndex));

            const index = columnIndex * 4 + rowIndex;
            result[index] = s * det;
        }
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number[]}
 */
function transposeMat4(mat) {
    const result = new Array(16);
    let writeIndex = 0;

    for (let columnIndex = 0; columnIndex < 4; columnIndex ++) {
        for (let rowIndex = 0; rowIndex < 4; rowIndex ++) {
            const readIndex = rowIndex * 4 + columnIndex;
            result[writeIndex] = mat[readIndex];
            writeIndex ++;
        }
    }

    return result;
}

/**
 * 
 * @param {number[]} mat 
 * @returns {number[]}
 */
function inverseMat4(mat) {
    return scalarMultiplyMat4(transposeMat4(cofactorMat4(mat)), 1 / determinantMat4(mat));
}

export { determinantMat2 }
export { multiplyMat3, scalarMultiplyMat3, subMat3, cofactorMat3, inverseMat3, transposeMat3, determinantMat3 }
export { multiplyMat4, scalarMultiplyMat4, subMat4, cofactorMat4, inverseMat4, transposeMat4, determinantMat4 }