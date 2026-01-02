import { gl, resizeCanvas, createProgram, createShader, VertexAttributeBuffer, ElementArrayBuffer } from "./GL.mjs"

const vertexSrc = /*glsl*/`
    precision mediump float;

    attribute vec2 vertexPosition;
    uniform vec2 screenSize;
    varying vec2 uv;

    void main() {
        uv = vertexPosition / screenSize;
        vec2 position = 2.0 * uv - vec2(1.0);
        gl_Position = vec4(position, 0.0, 1.0);
    }
`;

const fragmentSrc = /*glsl*/`
    precision mediump float;

    varying vec2 uv;

    void main() {
        gl_FragColor = vec4(uv, 0.0, 1.0);
    }
`;

const vertexShader = createShader(gl, vertexSrc, gl.VERTEX_SHADER);
const fragmentShader = createShader(gl, fragmentSrc, gl.FRAGMENT_SHADER);
const program = createProgram(gl, vertexShader, fragmentShader);

const vertexPosition = VertexAttributeBuffer.create(
    gl.getAttribLocation(program, "vertexPosition"), 
    [
        0, 0,
        window.innerWidth / 2, window.innerHeight,
        window.innerWidth, 0
    ]
);
gl.enableVertexAttribArray(vertexPosition.position);

const eab = ElementArrayBuffer.create(
    [
        0, 1, 2
    ]
);

gl.useProgram(program);

function renderLoop() {
    resizeCanvas(window.innerWidth, window.innerHeight);

    gl.clearColor(0, 0, 0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexPosition.buffer);
    gl.vertexAttribPointer(vertexPosition.location, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2fv(gl.getUniformLocation(program, "screenSize"), [window.innerWidth, window.innerHeight]);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eab.buffer);

    gl.drawElements(gl.TRIANGLES, 3, gl.UNSIGNED_SHORT, 0);

    requestAnimationFrame(renderLoop);
}

renderLoop();