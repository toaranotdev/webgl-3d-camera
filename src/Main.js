import { gl, resizeCanvas, createProgram, createShader, VertexAttributeBuffer, ElementArrayBuffer, lookAt, createRotationMatrix } from "./GL.mjs"
import { createPerspectiveMatrix, createTranslationMatrix, createCubeVertices, createCubeElementArray } from "./GL.mjs"
import { inverseMat4, multiplyMat3, multiplyMat4 } from "./Matrix.mjs"

const cubeYawSlider = document.getElementById("cube_yaw");
const cubePitchSlider = document.getElementById("cube_pitch");
const cubeRollSlider = document.getElementById("cube_roll");

let cubeYawAnimate = false;
let cubePitchAnimate = false;
let cubeRollAnimate = false;

const vertexSrc = /*glsl*/`
    precision mediump float;

    attribute vec3 vertexPosition;
    attribute vec3 vertexColor;

    uniform mat4 viewModelMat;
    uniform mat4 projectionMat;

    varying vec3 color;

    void main() {
        color = vertexColor;
        gl_Position = projectionMat * viewModelMat * vec4(vertexPosition, 1.0);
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
 * @param {number[]} targetPosition 
 * @param {number[]} cameraPosition 
 * @returns View matrix constructed from those parameters
 */
function calculateViewMatrix(targetPosition, cameraPosition) {
    return inverseMat4(lookAt(targetPosition, cameraPosition));
}

const targetPosition = [0, 0, 0];
const cameraPosition = [0, 0, 15];
const cubeRotation = [0, 0, 0];

const canvasHeight = 600;
resizeCanvas(window.innerWidth, canvasHeight);

let viewMat = calculateViewMatrix(targetPosition, cameraPosition);
let modelMat = createRotationMatrix(cubeRotation[0], cubeRotation[1], cubeRotation[2]);
let viewModelMat = multiplyMat4(viewMat, modelMat);

let projectionMat = createPerspectiveMatrix(1, 1000, 60, window.innerWidth / canvasHeight);

/**
 * Resizes canvas and recalculate the projection matrix
 */
function onResize() {
    const height = window.innerHeight < canvasHeight ? window.innerHeight : canvasHeight;

    projectionMat = createPerspectiveMatrix(1, 1000, 60, window.innerWidth / height);
    resizeCanvas(window.innerWidth, height);
}

/**
 * 
 * @param {number} value 
 * @param {number} min 
 * @param {number} max 
 * @returns {number}
 */
function warp(value, min, max) {
    if (value > max) {
        return min;
    }

    if (value < min) {
        return max;
    }

    return value;
}

/**
 * Updates the model matrix
 */
function updateModelMat() {
    modelMat = createRotationMatrix(cubeRotation[0], cubeRotation[1], cubeRotation[2]);
}

/**
 * Updates the view model matrix
 */
function updateViewModelMat() {
    viewModelMat = multiplyMat4(viewMat, modelMat);
}

cubeYawSlider.addEventListener("input", (e) => {
    let yaw = warp(parseInt(e.target.value), 0, 360);
    
    e.target.value = `${yaw}`;
    cubeRotation[2] = yaw;

    updateModelMat();
    updateViewModelMat();
});
cubePitchSlider.addEventListener("input", (e) => {
    let pitch = warp(parseInt(e.target.value), 0, 360);
    
    e.target.value = `${pitch}`;
    cubeRotation[1] = pitch;
    updateModelMat();
    updateViewModelMat();
});
cubeRollSlider.addEventListener("input", (e) => {
    let roll = warp(parseInt(e.target.value), 0, 360);
    
    e.target.value = `${roll}`;
    cubeRotation[0] = roll;

    updateModelMat();
    updateViewModelMat();
});

/**
 * Updates the view matrix
 * Note that after calling this, updateViewModelMat() has to be called
 */
function updateViewMat() {
    viewMat = calculateViewMatrix(targetPosition, cameraPosition);
}

/**
 * 
 * @param {number} tx 
 * @param {number} ty 
 * @param {number} tz
 * 
 * Translates camera position by tx, ty, tz
 * Note that after calling this, updateViewModelMat() has to be called 
 */
function updateCameraPosition(tx, ty, tz) {
    cameraPosition[0] += tx;
    cameraPosition[1] += ty;
    cameraPosition[2] += tz;
}

/**
 * 
 * @param {string} keycode
 * Handles keyboard inputs 
 */
function handleKey(keycode) {
    const unit = 0.5;
    
    switch(keycode) {
        case "w":
            updateCameraPosition(0, 0, -unit);
            updateViewMat();
            updateViewModelMat();
            break;
        case "a":
            updateCameraPosition(-unit, 0, 0);
            updateViewMat();
            updateViewModelMat();
            break;
        case "s":
            updateCameraPosition(0, 0, unit);
            updateViewMat();
            updateViewModelMat();
            break;
        case "d":
            updateCameraPosition(unit, 0, 0);
            updateViewMat();
            updateViewModelMat();
            break;
        default:
            break;
    }
}

window.addEventListener("keydown", (e) => { handleKey(e.key); });
window.addEventListener("resize", onResize);
document.getElementById("cube_rotation_reset").addEventListener("click", () => {
    cubeRotation[2] = 0;
    cubeRotation[1] = 0;
    cubeRotation[0] = 0;
    
    cubePitchSlider.value = "0";
    cubeYawSlider.value = "0";
    cubeRollSlider.value = "0";

    updateModelMat();
    updateViewModelMat();
});
document.getElementById("camera_position_reset").addEventListener("click", () => {
    cameraPosition[0] = 0;
    cameraPosition[1] = 0;
    cameraPosition[2] = 15;

    updateViewMat();
    updateViewModelMat();
});
document.getElementById("cube_yaw_animate").addEventListener("click", (e) => {
    cubeYawAnimate = e.target.checked;
});
document.getElementById("cube_pitch_animate").addEventListener("click", (e) => {
    cubePitchAnimate = e.target.checked;
});
document.getElementById("cube_roll_animate").addEventListener("click", (e) => {
    cubeRollAnimate = e.target.checked;
});

function renderLoop() {
    let yaw = cubeRotation[2];
    let pitch = cubeRotation[1];
    let roll = cubeRotation[0];

    let modelUpdate = false;

    if (cubePitchAnimate) {
        pitch = warp(pitch + 1, 0, 360);
        modelUpdate = true;
    }
    if (cubeYawAnimate) {
        yaw = warp(yaw + 1, 0, 360);
        modelUpdate = true;
    }


    if (cubeRollAnimate) {
        roll = warp(roll + 1, 0, 360);
        modelUpdate = true;
    }

    if (modelUpdate) {
        cubeRotation[2] = yaw;
        cubeRotation[1] = pitch;
        cubeRotation[0] = roll;

        cubeYawSlider.value = `${yaw}`;
        cubePitchSlider.value = `${pitch}`;
        cubeRollSlider.value = `${roll}`;

        updateModelMat();
        updateViewModelMat();
    }

    gl.clearColor(0.16, 0.16, 0.16, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexColor.buffer);
    gl.vertexAttribPointer(vertexColor.position, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexPosition.buffer);
    gl.vertexAttribPointer(vertexPosition.position, 3, gl.FLOAT, false, 0, 0);

    gl.uniformMatrix4fv(gl.getUniformLocation(program, "viewModelMat"), false, viewModelMat);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, "projectionMat"), false, projectionMat);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elementArrayBuffer.buffer);

    gl.drawElements(gl.TRIANGLES, 36, gl.UNSIGNED_SHORT, 0);

    requestAnimationFrame(renderLoop);
}


onResize();
renderLoop();