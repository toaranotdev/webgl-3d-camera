import { createRotationMatrix, lookAt } from "./GL.mjs";
import { inverseMat3, inverseMat4, multiplyMat4, multiplyMat3 } from "./Matrix.mjs";

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
const separator = "/**************************************************/";
const mat1 = [
    0.5000000000000001, 0.8660254037844386, -0, 0,
    -0.8660254037844386, 0.5000000000000001, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
];

console.log(separator);
console.log(mat1);
console.log(inverseMat4(mat1));
console.log(multiplyMat4(mat1, inverseMat4(mat1)));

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

/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
/*-------------------------------------------------------------------*/
const mat2 = createRotationMatrix(60, 0, 0);

console.log(separator);
console.log(mat2);
console.log(inverseMat3(mat2));
console.log(multiplyMat3(mat2, inverseMat3(mat2)));

console.log(separator);