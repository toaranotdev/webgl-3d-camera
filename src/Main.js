import { gl, resizeCanvas, createProgram, createShader, VertexAttributeBuffer, ElementArrayBuffer, lookAt } from "./GL.mjs"
import { createPerspectiveMatrix, createTranslationMatrix, createCubeVertices, createCubeElementArray } from "./GL.mjs"
import { inverseMat4, multiplyMat3, multiplyMat4 } from "./Matrix.mjs"

const vertexSrc = /*glsl*/`
    precision mediump float;

    attribute vec3 vertexPosition;
    attribute vec3 vertexColor;

    uniform mat4 viewProjectionMatrix;

    varying vec3 color;

    void main() {
        color = vertexColor;
        gl_Position = viewProjectionMatrix * vec4(vertexPosition, 1.0);
    }
`;

const fragmentSrc = /*glsl*/`
    precision mediump float;

    varying vec3 color;

    void main() {
        gl_FragColor = vec4(color, 1.0);
    }
`;

const vertexShader = createShader(gl, vertexSrc, gl.VERTEX_SHADER);
const fragmentShader = createShader(gl, fragmentSrc, gl.FRAGMENT_SHADER);
const program = createProgram(gl, vertexShader, fragmentShader);

const vertexPosition = VertexAttributeBuffer.create(
    gl.getAttribLocation(program, "vertexPosition"), 
    createCubeVertices(5)
);

const vertexColor = VertexAttributeBuffer.create(
    gl.getAttribLocation(program, "vertexColor"),
    [
        1, 0.64, 0.64,
        1, 0.64, 0.64,
        1, 0.64, 0.64,
        1, 0.64, 0.64,

        1, 0.89, 0.64,
        1, 0.89, 0.64,
        1, 0.89, 0.64,
        1, 0.89, 0.64,

        0.67, 1, 0.64,
        0.67, 1, 0.64,
        0.67, 1, 0.64,
        0.67, 1, 0.64,

        0.64, 0.91, 1,
        0.64, 0.91, 1,
        0.64, 0.91, 1,
        0.64, 0.91, 1,

        0.77, 0.56, 1,
        0.77, 0.56, 1,
        0.77, 0.56, 1,
        0.77, 0.56, 1,

        1, 0.64, 0.89,
        1, 0.64, 0.89,
        1, 0.64, 0.89,
        1, 0.64, 0.89,
    ]
);

const elementArrayBuffer = ElementArrayBuffer.create(createCubeElementArray());

gl.enable(gl.DEPTH_TEST);
gl.useProgram(program);

/**
 * 
 * @param {number} aspectRatio 
 * @returns {number[]} View projection matrix
 */
function calculateViewProjectionMatrix(targetPosition, cameraPosition, aspectRatio) { 
    const viewMat = inverseMat4(lookAt(targetPosition, cameraPosition));
    const perspectiveMat = createPerspectiveMatrix(1, 1000, 60, aspectRatio);

    return multiplyMat4(perspectiveMat, viewMat);
}

const targetPosition = [0, 0, 0];
const cameraPosition = [0, 0, 15];
const cubePosition = [0, 0, 0];

const canvasHeight = 600;
resizeCanvas(window.innerWidth, canvasHeight);

let viewProjectionMat = calculateViewProjectionMatrix(targetPosition, cameraPosition, window.innerWidth / canvasHeight);

function renderLoop() {
    gl.clearColor(0, 0, 0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexColor.buffer);
    gl.vertexAttribPointer(vertexColor.position, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexPosition.buffer);
    gl.vertexAttribPointer(vertexPosition.position, 3, gl.FLOAT, false, 0, 0);

    gl.uniformMatrix4fv(gl.getUniformLocation(program, "viewProjectionMatrix"), false, viewProjectionMat);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elementArrayBuffer.buffer);

    gl.drawElements(gl.TRIANGLES, 36, gl.UNSIGNED_SHORT, 0);

    requestAnimationFrame(renderLoop);
}

function onResize() {
    const height = window.innerHeight < canvasHeight ? window.innerHeight : canvasHeight;

    viewProjectionMat = calculateViewProjectionMatrix(targetPosition, cameraPosition, window.innerWidth / height);
    resizeCanvas(window.innerWidth, height);
}

window.addEventListener("resize", onResize);

onResize();
renderLoop();