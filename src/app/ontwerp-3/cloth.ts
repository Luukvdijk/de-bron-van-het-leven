// The cloth: one silk ribbon through the page. Its path comes from the [data-cloth] markers in the DOM.

type Point = { x: number; y: number; w: number; deep: number };

const ACROSS = 14;
const STEP = 14;

const VERT = `#version 300 es
in vec2 aPos; in vec2 aNormal; in vec4 aData; // u, half width, length, deep
uniform vec2 uView; uniform float uScroll, uTime, uWind, uHead, uShadow;
out float vU, vW, vS, vDeep, vFlip;
void main() {
  float u = aData.x, w = aData.y, s = aData.z;
  float narrow = 1.0 - smoothstep(110.0, 260.0, w);
  float tail = smoothstep(-20.0, 300.0, uHead - s);
  float turn = cos(s * 0.0042 - uTime * 0.22);
  w *= mix(1.0, 0.42 + 0.58 * abs(turn), narrow * 0.8);
  w *= mix(mix(0.5, 1.0, tail), 1.0, smoothstep(200.0, 500.0, aData.y)) * (1.0 + 0.06 * sin(s * 0.011 - uTime * 0.9 + u));
  float amp = min(w * 0.2, 24.0) * (1.0 + uWind * 1.6) * smoothstep(0.0, 260.0, s);
  float wave = sin(s * 0.0062 - uTime * 1.0) * amp + sin(s * 0.0137 - uTime * 1.5 + u * 1.4) * amp * 0.45;
  vec2 p = aPos + aNormal * (u * (w + uShadow * 16.0) + wave);
  p += uShadow * vec2(5.0, 14.0);
  p.y -= uScroll;
  vU = u; vW = w; vS = s; vDeep = aData.w; vFlip = narrow * smoothstep(0.1, -0.1, turn);
  gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
in float vU, vW, vS, vDeep, vFlip;
uniform float uTime, uWind, uHead, uShadow, uPhoto;
out vec4 color;
float folds(float p, float s, float f) {
  float t = uTime;
  float q = p + f * 0.9 * sin(s / 210.0 - t * 0.35) + f * 0.55 * sin(s / 97.0 + p / (f * 2.2) - t * 0.2);
  float soft = pow(0.5 + 0.5 * sin(q / f), 1.6) * 0.95;
  float crease = (1.0 - abs(sin(q / (f * 1.24) + s / 420.0))) * 0.42;
  float ripple = sin(s / 74.0 + q / (f * 0.8) - t * 0.9) * 0.10 + sin(s / 160.0 + p / (f * 1.7) - t * 0.7) * 0.24;
  return soft + crease + ripple;
}
void main() {
  float edge = 1.0 - abs(vU);
  float end = uHead - vS + 26.0 * sin(vU * 3.0 + uTime) + 900.0 * smoothstep(330.0, 420.0, vW);
  float a = smoothstep(0.0, 1.5, edge / max(fwidth(vU), 1e-5)) * smoothstep(0.0, 3.0, end) * smoothstep(75.0, 205.0, vS / uPhoto - abs(vU + 0.25) * 85.0); // the real cloth stays visible first, longest at the sides
  if (uShadow > 0.5) {
    a *= smoothstep(0.0, 0.45, edge) * 0.13 * (1.0 - smoothstep(300.0, 600.0, vW));
    color = vec4(0.0, 0.0, 0.0, a);
    return;
  }
  float p = vU * vW;
  float f = mix(19.0, 74.0, smoothstep(60.0, 700.0, vW));
  float h = folds(p, vS, f);
  float slope = (folds(p + 2.0, vS, f) - h) / 2.0 * f;
  float light = clamp(0.24 + slope * 0.34 + h * 0.34, 0.0, 1.0);

  vec3 shade = vec3(0.60, 0.17, 0.03), flame = vec3(0.90, 0.33, 0.08), warm = vec3(0.97, 0.52, 0.14), gold = vec3(1.0, 0.80, 0.44);
  vec3 bright = mix(shade, flame, smoothstep(0.0, 0.42, light));
  bright = mix(bright, warm, smoothstep(0.4, 0.76, light));
  bright = mix(bright, gold, smoothstep(0.78, 1.0, light));
  vec3 calm = mix(vec3(0.53, 0.135, 0.03), vec3(0.765, 0.25, 0.05), light); // white text stays readable
  vec3 c = mix(bright, calm, vDeep);
  c = mix(c, c * vec3(1.04, 0.80, 0.62), vFlip * 0.7);

  // woven lines and hem, like the cloth in the photo
  float thread = 1.0 - smoothstep(0.4, 1.3, abs(mod(vS + h * 9.0, 13.0) - 6.5));
  c += thread * mix(vec3(0.055, 0.045, 0.02), vec3(-0.012, -0.005, 0.0), vDeep);
  float weave = fract(sin(dot(floor(vec2(p, vS)), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  c += weave * 0.03;
  float hem = 1.0 - smoothstep(4.0, 6.0, edge * vW);
  c = mix(c, vec3(0.72, 0.16, 0.06), hem * 0.55);
  // Close to the photo the silk takes over the photo's softer light.
  float near = 1.0 - smoothstep(200.0, 620.0, vS / uPhoto);
  c = mix(c, mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.86) * vec3(0.93, 0.94, 0.96), near);
  color = vec4(c * a, a);
}`;

const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** How large the hero photo is shown, next to its own 1280 x 854. */
const photoScale = (img: HTMLElement) => Math.max(img.offsetWidth / 1280, img.offsetHeight / 854);

/** Where the dancer's cloth sits on screen, given how object-fit: cover crops the photo. */
function clothInPhoto(img: HTMLElement): Point[] {
  const r = img.getBoundingClientRect();
  const [iw, ih] = [1280, 854];
  const scale = photoScale(img);
  const [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
  const at = (x: number, y: number, w: number): Point => ({
    x: r.left + (r.width - iw * scale) * px + x * scale,
    y: r.top + window.scrollY + (r.height - ih * scale) * py + y * scale,
    w: (w * scale) / 2,
    deep: 0,
  });
  return [at(375, 480, 190), at(425, 680, 290)];
}

function readPath(root: HTMLElement): Point[] {
  const photo = root.querySelector<HTMLElement>("[data-cloth-photo]");
  const markers = [...root.querySelectorAll<HTMLElement>("[data-cloth]")].map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + window.scrollY, w: r.width / 2, deep: Number(el.dataset.cloth) || 0 };
  });
  return [...(photo ? clothInPhoto(photo) : []), ...markers];
}

function buildMesh(points: Point[]) {
  const rows: { x: number; y: number; w: number; deep: number }[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
    const length = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const n = Math.max(2, Math.round(length / STEP));
    // Tangents scaled to this span, so a short span next to a long one never loops.
    const tangent = (a: Point, b: Point) => {
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      return [((b.x - a.x) / d) * length, ((b.y - a.y) / d) * length];
    };
    const [m1x, m1y] = tangent(p0, p2), [m2x, m2y] = tangent(p1, p3);
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const h1 = 2 * t3 - 3 * t2 + 1, h2 = t3 - 2 * t2 + t, h3 = -2 * t3 + 3 * t2, h4 = t3 - t2;
      // Opening and closing follow a bell curve, the way cloth falls open from a hand.
      const big = Math.max(p1.w, p2.w) > 400 && Math.min(p1.w, p2.w) < 300;
      const e = !big ? smooth(t) : p2.w > p1.w ? t ** 3 : 1 - (1 - t) ** 3;
      rows.push({
        x: h1 * p1.x + h2 * m1x + h3 * p2.x + h4 * m2x,
        y: h1 * p1.y + h2 * m1y + h3 * p2.y + h4 * m2y,
        w: lerp(p1.w, p2.w, e),
        deep: lerp(p1.deep, p2.deep, e),
      });
    }
  }
  rows.push(points[points.length - 1]);

  const vertices = new Float32Array(rows.length * (ACROSS + 1) * 8);
  const depth: { s: number; y: number }[] = [];
  let s = 0, maxY = -Infinity, o = 0;
  rows.forEach((row, i) => {
    const a = rows[Math.max(0, i - 1)], b = rows[Math.min(rows.length - 1, i + 1)];
    if (i) s += Math.hypot(row.x - a.x, row.y - a.y);
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    let nx = (b.y - a.y) / d, ny = -(b.x - a.x) / d;
    // A wide cloth hangs straight, whatever way its centre line bends.
    const wide = smooth(Math.min(1, Math.max(0, (row.w - 130) / 300)));
    nx = lerp(nx, 1, wide);
    ny = lerp(ny, 0, wide);
    maxY = Math.max(maxY, row.y);
    depth.push({ s, y: maxY });
    for (let k = 0; k <= ACROSS; k++) {
      vertices.set([row.x, row.y, nx, ny, (k / ACROSS) * 2 - 1, row.w, s, row.deep], o);
      o += 8;
    }
  });
  const indices: number[] = [];
  for (let i = 0; i < rows.length - 1; i++)
    for (let k = 0; k < ACROSS; k++) {
      const v = i * (ACROSS + 1) + k, below = v + ACROSS + 1;
      indices.push(v, v + 1, below, v + 1, below + 1, below);
    }
  return { vertices, indices: new Uint32Array(indices), depth, length: s };
}

export type Cloth = {
  measure: () => void;
  /** Length of cloth that hangs above this height on the page. */
  lengthAt: (y: number) => number;
  render: (state: { time: number; wind: number; head: number }) => void;
  destroy: () => void;
};

export function createCloth(canvas: HTMLCanvasElement, root: HTMLElement): Cloth | null {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (!gl.isContextLost()) console.warn("Cloth shader:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  const vao = gl.createVertexArray(), vbo = gl.createBuffer(), ibo = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  [["aPos", 2, 0], ["aNormal", 2, 8], ["aData", 4, 16]].forEach(([name, size, offset]) => {
    const loc = gl.getAttribLocation(program, name as string);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size as number, gl.FLOAT, false, 32, offset as number);
  });
  const uniform = Object.fromEntries(
    ["uView", "uScroll", "uTime", "uWind", "uHead", "uShadow", "uPhoto"].map((n) => [n, gl.getUniformLocation(program, n)]),
  );
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let count = 0, length = 0, width = 1, height = 1, photo = 1;
  let depth: { s: number; y: number }[] = [];

  function measure() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 1.5);
    const w = Math.round(width * dpr), h = Math.round(height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl!.viewport(0, 0, w, h);
    const img = root.querySelector<HTMLElement>("[data-cloth-photo]");
    photo = (img && photoScale(img)) || 1;
    const mesh = buildMesh(readPath(root));
    depth = mesh.depth;
    length = mesh.length;
    count = mesh.indices.length;
    gl!.bufferData(gl!.ARRAY_BUFFER, mesh.vertices, gl!.STATIC_DRAW);
    gl!.bufferData(gl!.ELEMENT_ARRAY_BUFFER, mesh.indices, gl!.STATIC_DRAW);
  }

  function lengthAt(y: number) {
    let lo = 0, hi = depth.length - 1;
    if (hi < 0 || y >= depth[hi].y) return length + 400;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (depth[mid].y < y) lo = mid + 1;
      else hi = mid;
    }
    return depth[lo].s;
  }

  return {
    measure,
    lengthAt,
    render({ time, wind, head }) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniform.uView, width, height);
      gl.uniform1f(uniform.uScroll, window.scrollY);
      gl.uniform1f(uniform.uTime, time);
      gl.uniform1f(uniform.uWind, wind);
      gl.uniform1f(uniform.uHead, head);
      gl.uniform1f(uniform.uPhoto, photo);
      for (const shadow of [1, 0]) {
        gl.uniform1f(uniform.uShadow, shadow);
        gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
      }
    },
    destroy() {
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    },
  };
}
