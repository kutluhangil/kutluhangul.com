import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const VERTEX = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";

// A dark disc with light bent over it: a halo of streaked gas, thick above and thin below, and the disc's
// near side crossing in front as a soft horizontal flare.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main(){
  vec2 p = (gl_FragCoord.xy - .5 * size) / size.y;
  float d = length(p);
  float a = atan(p.x, p.y);
  float R = .165;
  float up = smoothstep(-.9, .7, p.y / max(d, .001));
  float w = mix(.02, .052, up);
  float x = (d - R - w) / w;
  float streaks = .72 + .4 * noise(vec2(d * 150., cos(a + time * .12) * 2.)) * noise(vec2(d * 60. - time * .25, sin(a - time * .2) * 3.));
  float halo = exp(-x * x) * streaks * mix(.55, 1.25, up);
  float rim = exp(-pow((d - R * .98) / .007, 2.)) * .7;
  float glow = exp(-max(d - R, 0.) * 8.5) * .62;
  float inside = 1. - smoothstep(R * .8, R * 1.02, d);
  float ax = abs(p.x);
  float thick = .012 + .03 * exp(-ax * 5.);
  float ripple = .8 + .3 * noise(vec2(p.x * 9. - time * .35, p.y * 90.));
  float flare = exp(-pow((p.y + .012) / thick, 2.)) * exp(-pow(ax / .42, 2.)) * ripple;
  vec3 violet = vec3(.36, .14, 1.), pink = vec3(.88, .52, 1.), white = vec3(1., .95, 1.);
  vec3 c = violet * glow + violet * inside * .22;
  c += mix(violet, pink, clamp(halo, 0., 1.)) * halo + white * pow(halo, 2.5) * .55;
  c += pink * rim + mix(violet, white, clamp(flare * 1.1, 0., 1.)) * flare * 1.05;
  c *= 1. - smoothstep(.34, .5, abs(p.y));
  c *= 1. - smoothstep(.6, .88, ax);
  c = 1. - exp(-c * 1.5);
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}`;

const WIDTH = 960;
const HEIGHT = 540;
const FRAME_MS = 1000 / 30;

/** Draws only while it is on screen, at a fixed small size: the shape is soft, so scaling it up costs nothing. */
export function BlackHole() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return; // the CSS glow underneath stays

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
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
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(program, "size"), WIDTH, HEIGHT);
    const time = gl.getUniformLocation(program, "time");

    const draw = (now: number) => {
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    canvas.dataset.ready = "";
    draw(4000);
    if (reduce) return;

    let frame = 0;
    let last = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now);
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    watch.observe(canvas);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <div className="black-hole">
      <canvas ref={ref} width={WIDTH} height={HEIGHT} />
      <Stars />
    </div>
  );
}

const fraction = (n: number) => n - Math.floor(n);
const STARS = Array.from({ length: 60 }, (_, i) => ({
  left: `${fraction(Math.sin(i * 127.1) * 43758.5) * 100}%`,
  top: `${fraction(Math.sin(i * 311.7) * 13758.5) * 100}%`,
  animationDelay: `${-fraction(Math.sin(i * 74.7) * 9758.5) * 6}s`,
}));

function Stars() {
  return (
    <div className="black-hole-stars">
      {STARS.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}
