"use client";

import { useEffect, useRef } from "react";

// A tube swept around a trefoil. Work in the curve's normal plane so the
// highlights stay attached to the surface as the viewer turns it.
const vertex = `
attribute vec2 uv;
uniform vec2 turn;
varying vec3 normal;
varying vec3 point;
varying float groove;
vec3 curve(float t){
  float r=.53+.17*cos(3.*t);
  return vec3(r*cos(2.*t),r*sin(2.*t),.28*sin(3.*t));
}
mat2 rot(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec3 spin(vec3 a){
  a.xz=rot(turn.x)*a.xz;
  a.yz=rot(turn.y)*a.yz;
  a.xy=rot(.36+turn.x*.55)*a.xy;
  return a;
}
void main(){
  float t=uv.x;
  vec3 tangent=normalize(curve(t+.001)-curve(t-.001));
  vec3 binormal=normalize(cross(tangent,vec3(0.,0.,1.)));
  vec3 radial=binormal*cos(uv.y)+cross(tangent,binormal)*sin(uv.y);
  normal=spin(radial);
  point=spin(curve(t)+.184*radial);
  groove=uv.y+3.*t;
  gl_Position=vec4(point.xy,-point.z,1.-point.z*.18);
}`;

const fragment = `
precision mediump float;
varying vec3 normal;
varying vec3 point;
varying float groove;
uniform vec3 ink, cream, lime, violet;
void main(){
  vec3 n=normalize(normal);
  vec3 v=normalize(vec3(0.,0.,4.)-point);
  vec3 r=reflect(-v,n);
  float k=r.y+.27*sin(4.*r.x+point.z*3.)+.19*r.z;
  vec3 metal=mix(ink,violet,smoothstep(-.65,.32,k));
  metal=mix(metal,cream,smoothstep(.31,.39,k));
  metal=mix(metal,ink,smoothstep(.48,.51,k));
  metal+=cream*.86*pow(max(0.,k*.67+.12),4.);
  metal=mix(metal,lime,smoothstep(.46,.54,-k)*smoothstep(-.55,.1,r.x));
  metal=mix(metal,ink,smoothstep(.7,.76,-k));
  float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
  metal=mix(metal,cream,rim*.9);
  metal*=.76+.24*point.z+.12*n.y;
  float stripe=smoothstep(.991,.999,cos(groove));
  gl_FragColor=vec4(mix(metal,lime,stripe),1.);
}`;

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const styles = getComputedStyle(canvas);
  for (const [name, token] of Object.entries({ ink: "ink", cream: "cream", lime: "lime", violet: "purple" })) {
    const rgb = parseInt(
      styles
        .getPropertyValue("--studio-" + token)
        .trim()
        .slice(1),
      16
    );
    gl.uniform3f(
      gl.getUniformLocation(program, name),
      (rgb >> 16) / 255,
      ((rgb >> 8) & 255) / 255,
      (rgb & 255) / 255
    );
  }
  const angles = gl.getUniformLocation(program, "turn");
  const segments = 240,
    sides = 48;
  const vertices = [];
  // Join consecutive rings with degenerate triangles at the seam.
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j <= sides; j++) {
      const a = (i * 2 * Math.PI) / segments,
        b = (j * 2 * Math.PI) / sides;
      if (!j) vertices.push(a, b);
      vertices.push(a, b, a + (2 * Math.PI) / segments, b);
      if (j === sides) vertices.push(a + (2 * Math.PI) / segments, b);
    }
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(program, "uv");
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(uv);
  gl.enable(gl.DEPTH_TEST);
  return {
    draw(x: number, y: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(angles, x, y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertices.length / 2);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export function Sculpture() {
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const root = scene.current!,
      surface = canvas.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let gpu: ReturnType<typeof renderer>;
    let visible = false,
      frame = 0,
      px = 0,
      py = 0,
      x = 0,
      y = 0,
      last = 0;
    function paint(now: number) {
      frame = 0;
      if (!visible) return;
      const box = root.getBoundingClientRect();
      const progress = media.matches
        ? 0.5
        : Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight + box.height)));
      const tx = (progress - 0.5) * 5 + px,
        ty = (progress - 0.5) * 2 + py;
      const follow = last && !media.matches ? 1 - Math.exp(-(now - last) / 92) : 1;
      x += (tx - x) * follow;
      y += (ty - y) * follow;
      last = now;
      if (gpu) {
        gpu.draw(x, y);
        if (!surface.dataset.ready) surface.dataset.ready = "true";
      } else {
        root.style.setProperty("--angle", (x + y) * 32 + "deg");
      }
      root.style.setProperty("--pull", (progress - 0.5) * 14 + "vw");
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.001) schedule();
    }
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }
    function state() {
      const resting = media.matches;
      root.classList.toggle("is-rest", resting);
      root.classList.toggle("is-live", !resting);
    }
    function reset() {
      state();
      px = py = 0;
      schedule();
    }
    function move(e: PointerEvent) {
      if (media.matches || e.pointerType === "touch") return;
      const box = root.getBoundingClientRect();
      px = ((e.clientX - box.left) / box.width - 0.5) * 1.5;
      py = (e.clientY / innerHeight - 0.5) * 1.2;
      schedule();
    }
    function resize() {
      const size = Math.min(1400, Math.round(surface.clientWidth * devicePixelRatio));
      surface.width = surface.height = size;
      schedule();
    }
    function lost(e: Event) {
      e.preventDefault();
      gpu = undefined;
      delete surface.dataset.ready;
      schedule();
    }
    function restore() {
      gpu = renderer(surface);
      state();
      schedule();
    }
    state();
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !gpu) restore();
      if (visible) {
        window.addEventListener("scroll", schedule, { passive: true });
        schedule();
      } else window.removeEventListener("scroll", schedule);
    });
    const ro = new ResizeObserver(resize);
    ro.observe(surface);
    io.observe(root);
    media.addEventListener("change", reset);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", reset);
    surface.addEventListener("webglcontextlost", lost);
    surface.addEventListener("webglcontextrestored", restore);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      media.removeEventListener("change", reset);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", reset);
      surface.removeEventListener("webglcontextlost", lost);
      surface.removeEventListener("webglcontextrestored", restore);
      gpu?.dispose();
    };
  }, []);
  return (
    <div className="ds-sculpture" ref={scene}>
      <div className="ds-exhibit studio-frame">
        <h2 id="design-work-title">
          <span>Made to</span> <span>stand out.</span>
        </h2>
        <div className="ds-metal" aria-hidden="true">
          <canvas ref={canvas} />
          <svg viewBox="0 0 200 200" fill="none">
            {[0, 120, 240].map((a) => (
              <ellipse
                key={a}
                cx="100"
                cy="69"
                rx="44"
                ry="57"
                transform={`rotate(${a} 100 100)`}
                stroke="currentColor"
                strokeWidth="19"
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
