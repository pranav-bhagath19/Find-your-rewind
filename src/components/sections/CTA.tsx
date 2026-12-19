import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../../sections/final-signup-invitation/style.css';

function LightTrails() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!gl) return;

    const vertex = `attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;
    const fragment = `precision highp float;
    uniform vec2 size;uniform float time;uniform float reveal;
    const vec2 along=vec2(.70710678,-.70710678),across=vec2(.70710678,.70710678);
    float shine(vec2 p,float phase){float cycle=fract(max(0.,time-2.)/8.);float head=mix(-460.,460.,smoothstep(0.,.42,cycle))+sin(phase)*40.;float d=dot(p-vec2(400.,358.),along)-head;return exp(-d*d/7200.)*step(2.,time);}
    vec3 trail(vec2 p,vec2 center,float length,float strength,float phase,bool gray){
      vec2 delta=p-center;float s=dot(delta,along),q=dot(delta,across);
      float t=clamp(abs(s)/length,0.,1.);
      float line=1.-smoothstep(0.,1./min(size.x/853.,size.y/670.),abs(q));
      if(gray)return vec3(strength*(1.-t)*line);
      vec3 color=mix(vec3(.98,.533,.004),vec3(.776,.341,.004),smoothstep(.1,.65,t));
      color=mix(color,vec3(.212,.086,.004),smoothstep(.6,1.,t));
      color*=.9+.1*sin(s*.006-time*.7+phase);
      color+=vec3(1.,.72,.42)*shine(p,phase)*.35;
      return min(color,vec3(1.))*line*(1.-smoothstep(.45,1.,t))*strength;
    }
    void main(){
      float zoom=min(size.x/853.,size.y/670.);vec2 p=(gl_FragCoord.xy-.5*(size-vec2(853.,670.)*zoom))/zoom;p.y=670.-p.y;
      vec3 col=trail(p,vec2(470.53,197.53),278.6,.70,1.7,false)+trail(p,vec2(468.03,364.03),270.8,.62,4.2,false)+trail(p,vec2(249.53,330.53),352.1,.47,5.6,false);
      col+=trail(p,vec2(468.21,456.21),270.8,.063,0.,true)+trail(p,vec2(315.71,177.71),247.5,.0496,0.,true);
      vec2 delta=p-vec2(383.71,373.71);float s=dot(delta,along),q=dot(delta,across);float t=abs(s)/387.5;
      float f=abs(.5+.5*clamp(s/387.5,-1.,1.)-.5337);
      vec3 beam=mix(vec3(1.),vec3(.929,.349,.012),smoothstep(0.,.085,f));beam=mix(beam,vec3(1.,.486,.098),smoothstep(.085,.22,f));beam=mix(beam,vec3(.231,.09,0.),smoothstep(.24,.44,f));
      beam*=.93+.07*sin(time*.55+.8);beam+=vec3(1.,.85,.62)*shine(p,0.)*.35;
      col+=min(beam,vec3(1.))*(1.-smoothstep(0.,1./zoom,abs(q)))*(1.-smoothstep(.5,1.,t));
      col*=clamp((340.-distance(p,vec2(400.,358.)))/221.,0.,1.)*reveal;
      gl_FragColor=vec4(col,clamp(max(col.r,max(col.g,col.b))*1.15,0.,1.));
    }`;

    const compile = (kind: number, source: string) => {
      const shader = gl.createShader(kind)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const sizeLoc = gl.getUniformLocation(program, 'size');
    const timeLoc = gl.getUniformLocation(program, 'time');
    const revealLoc = gl.getUniformLocation(program, 'reveal');

    let frame = 0;
    const start = performance.now();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function draw(now: number) {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 720 * dpr;
      canvas.height = 670 * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      const elapsed = reduced ? 30 : (now - start) / 1000;
      gl.uniform2f(sizeLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform1f(revealLoc, 1 - Math.pow(1 - Math.min(1, Math.max(0, (elapsed - 0.25) / 3.2)), 3));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced) frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} className="light-trails" aria-hidden="true" />;
}

export function CTA() {
  return (
    <div className="final-signup-invitation-root">
      <section className="signup" aria-labelledby="signup-title">
        <LightTrails />
        <div className="invitation">
          <div className="copy">
            <h2 id="signup-title">Missing a Rewind? Submit it.</h2>
            <p>Know a 2026 year-in-review page we don&apos;t have yet? Open a GitHub issue in seconds.</p>
          </div>
          <div className="actions">
            <Link className="button primary" to="/submit">
              Submit a Rewind
              <span className="arrow" aria-hidden="true">
                <span>→</span>
                <span>→</span>
              </span>
            </Link>
            <Link className="button secondary" to="/about">
              About
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
