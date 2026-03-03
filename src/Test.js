import { createRotationMatrix, lookAt } from "./GL.mjs";
import { inverseMat4, multiplyMat4, determinantMat4, cofactorMat4, transposeMat4, subMat4 } from "./Matrix.mjs";

const identity4 = [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
];

const identity3 = [
    1, 0, 0,
    0, 1, 0,
    0, 0, 1,
];

const separator = "/**************************************************/";
/**
 * 
 * @param {number[]} mat1 
 * @param {number[]} mat2 
 * @returns {boolean}
 */
function isEqualMat4(mat1, mat2) {
    return mat1.every((value, index) => value === mat2[index]);
}

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
// 0.5000000000000001   -0.8660254037844386     0       0
// 0.8660254037844386   0.5000000000000001      0       0
// -0                   0                       1       0
// 0                    0                       0       1
const mat1 = [
    0.5000000000000001, 0.8660254037844386, -0, 0,
    -0.8660254037844386, 0.5000000000000001, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
];

const mat1_adjoint = [
    0.5000000000000001, -0.8660254037844386, 0, 0,
    0.8660254037844386, 0.5000000000000001, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
];


console.log(separator);
console.log(mat1);
console.log(inverseMat4(mat1));
console.log(determinantMat4(mat1));
console.log(cofactorMat4(mat1));
console.log(transposeMat4(cofactorMat4(mat1)));
console.log(multiplyMat4(mat1, inverseMat4(mat1)));

console.assert(isEqualMat4(mat1_adjoint, transposeMat4(cofactorMat4(mat1))), "Case 1: Adjoint matrix failed.");
console.assert(determinantMat4(mat1) === 1, "Case 1: Determinant failed.");
console.assert(isEqualMat4(multiplyMat4(mat1, inverseMat4(mat1)), identity4), "Case 1: Inverse multiplication failed.");

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/

const cameraPosition = [0, 0, 15];
const targetPosition = [0, 0, 0];

const viewMat = lookAt(targetPosition, cameraPosition);
const inverseViewMat = inverseMat4(viewMat);

console.log(separator);
console.log(viewMat);
console.log(inverseViewMat);
console.log(multiplyMat4(viewMat, inverseViewMat));
console.log(determinantMat4(inverseViewMat));
console.assert(multiplyMat4(viewMat, inverseViewMat).every((value, index) => value === identity4[index]), "Case 2");

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
const mat2 = createRotationMatrix(60, 0, 0);

console.log(separator);
console.log(mat2);
console.log(inverseMat4(mat2));
console.log(multiplyMat4(mat2, inverseMat4(mat2)));
console.log(determinantMat4(mat2));
console.assert(multiplyMat4(mat2, inverseMat4(mat2)).every((value, index) => value === identity4[index]), "Case 3");

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
const mat3 = [
    0.7071067811865476, 0, -0.7071067811865476, 0,
    0, 1, 0, 0,
    0.7071067811865476, 0, 0.7071067811865476, 0,
    15, 0, 15, 1
];

const result = [
    0.7071067811865475, 0, 0.7071067811865475, 0,
    0, 1, 0, 0,
    -0.7071067811865475, 0, 0.7071067811865475, 0,
    0, 0, -21.213203435596423, 1,
];

console.log(separator);
console.log(mat3);
console.log(cofactorMat4(mat3));
console.log(transposeMat4(cofactorMat4(mat3)));
console.log(determinantMat4(mat3));
console.log(inverseMat4(mat3));
console.assert((inverseMat4(mat3).every((value, index) => value === result[index])), "Case 4");

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
console.log(separator);
// 0.5000000000000001   -0.8660254037844386     0       0
// 0.8660254037844386   0.5000000000000001      0       0
// -0                   0                       1       0
// 0                    0                       0       1
const mat1_11 = [
    0.5000000000000001, 0, 0,
    0, 1, 0,
    0, 0, 1
];

const mat1_12 = [
    0.8660254037844386, -0, 0,
    0, 1, 0,
    0, 0, 1
];

const mat1_13 = [
    0.8660254037844386, -0, 0,
    0.5000000000000001, 0, 0,
    0, 0, 1
];

const mat1_14 = [
    0.8660254037844386, -0, 0,
    0.5000000000000001, 0, 0,
    0, 1, 0,
];

console.assert(isEqualMat4(mat1_11, subMat4(mat1, 0, 0)), "Test 2: Case 11 failed.");
console.assert(isEqualMat4(mat1_12, subMat4(mat1, 0, 1)), "Test 2: Case 12 failed.");
console.assert(isEqualMat4(mat1_13, subMat4(mat1, 0, 2)), "Test 2: Case 13 failed.");
console.assert(isEqualMat4(mat1_14, subMat4(mat1, 0, 3)), "Test 2: Case 14 failed.");

const mat1_21 = [
    -0.8660254037844386, 0, 0,
    0, 1, 0,
    0, 0, 1
];

const mat1_31 = [
    -0.8660254037844386, 0.5000000000000001, 0,
    0, 0, 0,
    0, 0, 1
];

const mat1_41 = [
    -0.8660254037844386, 0.5000000000000001, 0,
    0, 0, 1,
    0, 0, 0
];

console.assert(isEqualMat4(mat1_21, subMat4(mat1, 1, 0)), "Test 2: Case 21 failed.");
console.assert(isEqualMat4(mat1_31, subMat4(mat1, 2, 0)), "Test 2: Case 31 failed.");
console.assert(isEqualMat4(mat1_41, subMat4(mat1, 3, 0)), "Test 2: Case 41 failed.");

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
console.log(separator);
const mat1_transposed = [
    0.5000000000000001, -0.8660254037844386, 0, 0,
    0.8660254037844386, 0.5000000000000001, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
];

console.log(transposeMat4(mat1));
console.assert(isEqualMat4(mat1_transposed, transposeMat4(mat1)), "Test 3: Transposition failed.");

console.log(separator);