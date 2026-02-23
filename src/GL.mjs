import { crossProduct, normalizeVec3, subtractVec3 } from "./Vector3.mjs";


const canvas = document.getElementById("webgl_canvas");
const gl = canvas.getContext("webgl");

/**
 * @param {int} width
 * @param {int} height 
 * @description Resizes canvas
 */
function resizeCanvas(width, height) {
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
}

/**
 * 
 * @param {WebGLRenderingContext} gl 
 * @param {WebGLShader} vertexShader 
 * @param {WebGLShader} fragmentShader 
 * @returns {WebGLProgram}
 */
function createProgram(gl, vertexShader, fragmentShader) {
    const program = gl.createProgram();
    
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    
    return program;
}

/**
 * 
 * @param {WebGLRenderingContext} gl 
 * @param {string} src 
 * @param {number} type Can only be gl.VERTEX_SHADER or gl.FRAGMENT_SHADER
 * @returns {WebGLShader}
 */
function createShader(gl, src, type) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);    
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
    }
    return shader;
}

/**
 * 
 * @param {number} deg 
 * @returns Deg in radians
 */
function degreeToRadians(deg) {
    return deg * Math.PI / 180;
}

/**
 * 
 * @param {number} near Near plane's z in camera space
 * @param {number} far Far plane's z in camera space
 * @param {number} fov Field of View in degrees
 * @param {number} aspectRatio Display's aspect ratio
 * @returns Perspective matrix
 */
function createPerspectiveMatrix(near, far, fov, aspectRatio) {
    const fovRad = degreeToRadians(fov);

    return [
        1 / (aspectRatio * Math.tan(fovRad / 2)), 0, 0, 0,
        0, 1 / (Math.tan(fovRad / 2)), 0, 0,
        0, 0, - (far + near) / (far - near), -1,
        0, 0, - (2 * far * near) / (far - near), 0,
    ];
}

/**
 * 
 * @param {number} tx 
 * @param {number} ty 
 * @param {number} tz 
 * @returns Translate by tx, ty, tz
 */
function createTranslationMatrix(tx, ty, tz) {
    return [
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        tx, ty, tz, 1,
    ];
}

/**
 * 
 * @param {number} roll 
 * @param {number} pitch 
 * @param {number} yaw 
 * @returns {number[]}
 */
function createRotationMatrix(roll, pitch, yaw) {
    const rollRad = degreeToRadians(roll);
    const pitchRad = degreeToRadians(pitch);
    const yawRad = degreeToRadians(yaw);

    // https://en.wikipedia.org/wiki/Rotation_matrix#General_3D_rotations
    const cosGamma = Math.cos(rollRad);
    const sinGamma = Math.sin(rollRad);

    const cosBeta = Math.cos(pitchRad);
    const sinBeta = Math.sin(pitchRad);

    const cosAlpha = Math.cos(yawRad);
    const sinAlpha = Math.sin(yawRad);

    return [
        cosBeta * cosGamma, cosBeta * sinGamma, -sinBeta, 0,
        sinAlpha * sinBeta * cosGamma - cosAlpha * sinGamma, sinAlpha * sinBeta * sinGamma + cosAlpha * cosGamma, sinAlpha * cosBeta, 0,
        cosAlpha * sinBeta * cosGamma + sinAlpha * sinGamma, cosAlpha * sinBeta * sinGamma - sinAlpha * cosGamma, cosAlpha * cosBeta, 0,
        0, 0, 0, 1
    ];
}

/**
 * 
 * @param {number[]} targetPosition A vector representing the target position
 * @param {number[]} cameraPosition A vector representing the camera's position
 * @returns View matrix
 */
function lookAt(targetPosition, cameraPosition) {
    const upDirection = [0, 1, 0];

    // We are working in a right-handed coordinate system
    // which looks down the negative Z axis
    const z = normalizeVec3(subtractVec3(cameraPosition, targetPosition));
    const x = normalizeVec3(crossProduct(upDirection, z));
    const y = normalizeVec3(crossProduct(z, x));

    return [
        x[0], x[1], x[2], 0,
        y[0], y[1], y[2], 0,
        z[0], z[1], z[2], 0,
        cameraPosition[0], cameraPosition[1], cameraPosition[2], 1
    ];
}

/**
 * 
 * @param {number} size Size of the cube
 * @returns {Array}
 */
function createCubeVertices(size) {
    const halfSize = size / 2;

    return [
        // Front face
        -halfSize, -halfSize, -halfSize,    // 0
        halfSize, -halfSize, -halfSize,     // 1
        halfSize, halfSize, -halfSize,      // 2
        -halfSize, halfSize, -halfSize,     // 3
        
        // Left face
        -halfSize, -halfSize, halfSize,     // 4
        -halfSize, -halfSize, -halfSize,    // 5
        -halfSize, halfSize, -halfSize,     // 6
        -halfSize, halfSize, halfSize,      // 7
        
        // Right face
        halfSize, -halfSize, halfSize,      // 8
        halfSize, -halfSize, -halfSize,     // 9
        halfSize, halfSize, -halfSize,      // 10
        halfSize, halfSize, halfSize,       // 11
        
        // Back face
        -halfSize, -halfSize, halfSize,     // 12
        halfSize, -halfSize, halfSize,      // 13
        halfSize, halfSize, halfSize,       // 14
        -halfSize, halfSize, halfSize,       // 15
        
        // Top
        -halfSize, halfSize, -halfSize,     // 16
        halfSize, halfSize, -halfSize,      // 17
        halfSize, halfSize, halfSize,       // 18
        -halfSize, halfSize, halfSize,      // 19

        // Bottom
        -halfSize, -halfSize, -halfSize,    // 20
        halfSize, -halfSize, -halfSize,     // 21
        halfSize, -halfSize, halfSize,      // 22
        -halfSize, -halfSize, halfSize,     // 23
    ];
}

/**
 * 
 * @returns Element array used to draw a cube
 */
function createCubeElementArray() {
    return [
        // Front face
        0, 1, 2,
        0, 2, 3,

        // Left face
        4, 5, 6,
        4, 6, 7,

        // Right face
        8, 9, 10,
        8, 10, 11,

        // Back face
        12, 13, 14,
        12, 14, 15,

        // Top face
        16, 17, 18,
        16, 18, 19,

        // Bottom
        20, 21, 22,
        20, 22, 23
    ];
}

class VertexAttributeBuffer {
    /**
     * 
     * @param {GLuint} position Attribute location index, get this with gl.getAttribLocation
     * @param {number[]} data Vertices data, i.e: positions, normals,...
     * @returns Object packing the GL buffer and position
     */
    static create(position, data) {
        const data_f32 = new Float32Array(data);
        const buffer = gl.createBuffer();

        gl.enableVertexAttribArray(position);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data_f32, gl.STATIC_DRAW);

        const vbo = new Object();
        vbo.buffer = buffer;
        vbo.position = position;

        return vbo;
    }
}

class ElementArrayBuffer {
    /**
     * 
     * @param {number[]} data Element index array
     * @returns Object with the index buffer stored
     */
    static create(data) {
        const data_ui16 = new Uint16Array(data);
        const buffer = gl.createBuffer();

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data_ui16, gl.STATIC_DRAW);

        const eab = new Object();
        eab.buffer = buffer;

        return eab;
    }
}
export { canvas, gl }
export { VertexAttributeBuffer, ElementArrayBuffer}
export { resizeCanvas, createProgram, createShader }
export { createPerspectiveMatrix, createRotationMatrix, createTranslationMatrix, createCubeVertices, createCubeElementArray }
export { lookAt }