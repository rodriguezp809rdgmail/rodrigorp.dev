import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { prefersReducedMotion } from './fx';

// Fragment shader: domain-warped noise "aurora" that bends toward the cursor.
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r; vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
 vec2 mm=(m-.5*r)/r.y; float d=length(p-mm);
 vec2 q=vec2(fbm(p*1.6+t*.05),fbm(p*1.6-t*.04+3.1));
 float f=fbm(p*2.+q*1.8+vec2(t*.03,-t*.02))+.25*exp(-d*3.);
 vec3 a=vec3(.02,.03,.06), b=vec3(.13,.55,.85), c=vec3(.55,.36,.95), e=vec3(.95,.35,.6);
 vec3 col=mix(a,b,smoothstep(.35,.8,f));
 col=mix(col,c,smoothstep(.55,.95,f+q.x*.3));
 col=mix(col,e,smoothstep(.75,1.1,f+q.y*.35)*.6);
 col*=smoothstep(1.15,.2,uv.y+.15)*.9+.1;
 gl_FragColor=vec4(col*.85,1.);
}`;
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

/**
 * Full-bleed animated WebGL background. Renders at reduced resolution for speed,
 * pauses when off-screen or the tab is hidden, and is skipped with reduced motion
 * (the CSS gradient underneath stays as the fallback).
 */
@Component({
  selector: 'app-aurora',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #c class="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1500ms]" aria-hidden="true"></canvas>`,
  host: { class: 'pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(ellipse_at_top,#0c2a4a_0%,#05070d_65%)]' },
})
export class Aurora {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('c');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      const cv = this.canvas().nativeElement;
      const gl = cv.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
      if (!gl) return;
      const prog = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
      }
      gl.linkProgram(prog); gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uR = gl.getUniformLocation(prog, 'r'), uT = gl.getUniformLocation(prog, 't'), uM = gl.getUniformLocation(prog, 'm');

      const scale = 0.5; // render at half resolution; the blur hides it and it's 4x cheaper
      let w = 0, h = 0, mx = 0, my = 0, tx = 0, ty = 0, raf = 0, visible = true;
      const resize = () => {
        w = cv.width = Math.max(1, Math.floor(cv.clientWidth * scale));
        h = cv.height = Math.max(1, Math.floor(cv.clientHeight * scale));
        gl.viewport(0, 0, w, h); tx = mx = w * 0.7; ty = my = h * 0.6;
      };
      const onMove = (e: PointerEvent) => {
        const b = cv.getBoundingClientRect();
        tx = (e.clientX - b.left) * scale; ty = (b.bottom - e.clientY) * scale;
      };
      const start = performance.now();
      const frame = (now: number) => {
        mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
        gl.uniform2f(uR, w, h); gl.uniform1f(uT, (now - start) / 1000); gl.uniform2f(uM, mx, my);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        raf = requestAnimationFrame(frame);
      };
      const play = () => { cancelAnimationFrame(raf); if (visible && !document.hidden) raf = requestAnimationFrame(frame); };

      const ro = new ResizeObserver(resize); ro.observe(cv);
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }); io.observe(cv);
      document.addEventListener('visibilitychange', play);
      window.addEventListener('pointermove', onMove, { passive: true });
      resize(); play(); cv.style.opacity = '1';

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        document.removeEventListener('visibilitychange', play);
        window.removeEventListener('pointermove', onMove);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      });
    });
  }
}
