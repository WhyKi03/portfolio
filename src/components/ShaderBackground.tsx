"use client";

import { useEffect, useRef } from "react";

// Fond liquide en WebGL (bruit fractal déformé), qui réagit à la souris.
// Se met en pause hors écran ; image fixe si l'utilisateur réduit les animations.
const FRAGMENT = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec3 u_bg, u_c1, u_c2, u_c3, u_c4;
uniform float u_intensity;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);
  float t = u_time * 0.045;
  float md = distance(p, m);
  vec2 pull = (m - p) * 0.5 * exp(-md * 2.2);

  vec2 q = vec2(fbm(p * 1.5 + t), fbm(p * 1.5 - t + 4.2));
  vec2 r = vec2(fbm(p * 1.3 + 3.0 * q + vec2(1.7, 9.2) + t * 1.3 + pull),
                fbm(p * 1.3 + 3.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.2 + 2.5 * r);

  vec3 col = mix(u_c1, u_c2, clamp(f * 1.7, 0.0, 1.0));
  col = mix(col, u_c3, clamp(length(q) * 0.95 - 0.3, 0.0, 1.0));
  col = mix(col, u_c4, clamp(r.x * r.x * 1.5 - 0.25, 0.0, 1.0));
  col += exp(-md * 3.5) * 0.25 * u_c2;

  float vignette = smoothstep(1.35, 0.15, length(uv - vec2(0.62, 0.6)));
  gl_FragColor = vec4(mix(u_bg, col, u_intensity * vignette), 1.0);
}`;

const VERTEX = `attribute vec2 a_pos; void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`;

type Theme = { bg: number[]; c: number[][]; intensity: number };
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const THEMES: Record<"light" | "dark", Theme> = {
  light: { bg: hex("#f5f6f8"), c: ["#dfeef1", "#367d8a", "#8b5cf6", "#f59e0b"].map(hex), intensity: 0.6 },
  dark: { bg: hex("#111214"), c: ["#12272b", "#5eacba", "#a78bfa", "#fbbf24"].map(hex), intensity: 0.85 },
};

export default function ShaderBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!canvas || !gl) return; // pas de WebGL : le dégradé CSS derrière reste visible

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const applyTheme = () => {
      const th = THEMES[dark.matches ? "dark" : "light"];
      gl.uniform3fv(u("u_bg"), th.bg);
      ["u_c1", "u_c2", "u_c3", "u_c4"].forEach((n, i) => gl.uniform3fv(u(n), th.c[i]));
      gl.uniform1f(u("u_intensity"), th.intensity);
    };
    applyTheme();

    // Rendu à résolution réduite : le flou du shader le rend invisible, et c'est bien plus léger
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5) * 0.5;
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u("u_res"), canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let visible = true;
    const start = performance.now();
    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform2f(u("u_mouse"), mouse.x, mouse.y);
      gl.uniform1f(u("u_time"), reduce ? 20 : (performance.now() - start) / 1000 + 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const onTheme = () => {
      applyTheme();
      if (reduce) draw();
    };
    dark.addEventListener("change", onTheme);
    canvas.style.opacity = "1";
    draw();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      dark.removeEventListener("change", onTheme);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`h-full w-full opacity-0 transition-opacity duration-1000 ${className}`}
    />
  );
}
