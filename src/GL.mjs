const canvas = document.getElementById("webgl_canvas");
const gl = canvas.getContext("webgl");

/**
 * @param {int} width
 * @param {height} height 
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

class VertexAttributeBuffer {
    position;
    buffer;

    static create(position, data) {
        const data_f32 = new Float32Array(data);
        const buffer = gl.createBuffer();

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data_f32, gl.STATIC_DRAW);

        const vbo = new VertexAttributeBuffer();
        vbo.buffer = buffer;
        vbo.position = position;

        return vbo;
    }
}

class ElementArrayBuffer {
    buffer;

    static create(data) {
        const data_ui16 = new Uint16Array(data);
        const buffer = gl.createBuffer();

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data_ui16, gl.STATIC_DRAW);

        const eab = new ElementArrayBuffer();
        eab.buffer = buffer;

        return eab;
    }
}

export { gl, resizeCanvas, createProgram, createShader, VertexAttributeBuffer, ElementArrayBuffer }