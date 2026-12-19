import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { config } from '../../config';
import { CATEGORIES, type Category } from '../../types';
import '../../sections/footer/style.css';

const CATEGORY_LIST = Object.entries(CATEGORIES) as [Category, string][];

const fragment = `precision highp float;
uniform vec2 size;
uniform float time;
const vec2 direction=vec2(.70710678,-.70710678);
const vec2 normal=vec2(.70710678,.70710678);
const vec2 center=vec2(400.,358.);
float smooth(float a,float b,float x){return smoothstep(a,b,x);}
float shine(vec2 p,float phase){float cycle=fract(max(0.,time-2.)/8.);float position=mix(-460.,460.,smooth(0.,.42,cycle))+sin(phase)*40.;float distance=dot(p-center,direction)-position;return exp(-distance*distance/7200.)*step(2.,time);}
vec3 orange(float t){return mix(mix(vec3(.980,.533,.004),vec3(.776,.341,.004),smooth(.1,.65,t)),vec3(.212,.086,.004),smooth(.6,1.,t));}
vec3 streak(vec2 p,vec2 origin,float length,float strength,float phase,bool primary){
 vec2 delta=p-origin;float along=dot(delta,direction), across=dot(delta,normal);
 float scale=min(size.x/853.,size.y/670.);float coverage=1.-smooth(0.,1./scale,abs(across));
 float t=clamp(abs(along)/length,0.,1.);float fade=1.-smooth(primary?.5:.45,1.,t);
 vec3 color;
 if(primary){float distance=abs(.5+.5*clamp(along/length,-1.,1.)-.5337);
 color=mix(vec3(1.),vec3(.929,.349,.012),smooth(0.,.085,distance));
 color=mix(color,vec3(1.,.486,.098),smooth(.085,.22,distance));
 color=mix(color,vec3(.231,.09,0.),smooth(.24,.44,distance));
 color*=.93+.07*sin(time*.55+.8);
 }else{color=orange(t)*(.9+.1*sin(along*.006-time*.7+phase));}
 color+=vec3(1.,primary?.85:.72,primary?.62:.42)*shine(p,phase)*.35;
 vec3 result=min(color,vec3(1.))*coverage*fade*strength;
 if(primary)result+=vec3(.8,.34,.01)*exp(-across*across/8.)*.0192*fade;
 return result;
}
vec3 gray(vec2 p,vec2 origin,float length,float intensity){vec2 delta=p-origin;float s=dot(delta,direction),q=dot(delta,normal);float scale=min(size.x/853.,size.y/670.);return vec3(intensity)*max(0.,1.-abs(s)/length)*(1.-smooth(0.,1./scale,abs(q)));}
void main(){
 float scale=min(size.x/853.,size.y/670.);vec2 p=(gl_FragCoord.xy-(size-vec2(853.,670.)*scale)*.5)/scale;p.y=670.-p.y;
 vec3 color=streak(p,vec2(383.71,373.71),387.5,1.,0.,true);
 color+=streak(p,vec2(470.53,197.53),278.6,.70,1.7,false);
 color+=streak(p,vec2(468.03,364.03),270.8,.62,4.2,false);
 color+=streak(p,vec2(249.53,330.53),352.1,.47,5.6,false);
 color+=gray(p,vec2(468.21,456.21),270.8,.063)+gray(p,vec2(315.71,177.71),247.5,.0496);
 vec2 delta=p-center;float a=dot(delta,direction),b=dot(delta,normal);
 float glow=exp(-1.1*(a*a/3600.+b*b/1156.))*.34+exp(-1.4*(a*a/6084.+b*b/169.))*.32;
 color+=vec3(.95,.52,.15)*glow*.12*(1.+.05*sin(time*.7)+.03*sin(time*1.9+1.7))*(1.+.3*shine(center,0.));
 color*=clamp((340.-distance(p,center))/221.,0.,1.);
 float intro=1.-pow(1.-clamp((time-.25)/3.2,0.,1.),3.);color*=intro;
 float alpha=clamp(max(color.r,max(color.g,color.b))*1.15,0.,1.);gl_FragColor=vec4(color,alpha);
}`;

function Flares() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false });
    if (!gl) return;

    function shader(type: number, source: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, source);
      gl!.compileShader(s);
      return s;
    }

    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, 'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}'));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);

    const size = gl.getUniformLocation(program, 'size');
    const time = gl.getUniformLocation(program, 'time');
    let frame = 0;
    const start = performance.now();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function draw(now: number) {
      if (!canvas || !gl) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 720 * ratio;
      canvas.height = 670 * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(time, reduced ? 30 : (now - start) / 1000);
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

  return (
    <div className="flares">
      <canvas ref={ref} width="720" height="670" aria-hidden="true" />
    </div>
  );
}

export function Footer() {
  return (
    <div className="footer-root">
      <footer role="contentinfo" style={{ paddingBottom: '88px' }}>
        <Flares />
        <div className="footer-content">
          <div className="intro-row">
            <div className="brand">
              <Link to="/" aria-label="All Rewinds home" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
                  <rect width="32" height="32" rx="7" fill="var(--color-accent)" />
                  <path
                    d="M16 8a8 8 0 1 0 7.45 10.9M16 8l-3 3m3-3 3 3"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span style={{ fontWeight: 600, fontSize: '15px' }}>All Rewinds</span>
              </Link>
              <p>Every Rewind 2026, in one place.</p>
            </div>
          </div>

          <div className="link-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(140px, 220px))' }}>
            <nav aria-label="Browse">
              <h3>Browse</h3>
              <ul>
                {CATEGORY_LIST.map(([cat, label]) => (
                  <li key={cat}>
                    <Link to={`/c/${cat}`}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Project">
              <h3>Project</h3>
              <ul>
                <li>
                  <Link to="/submit">Submit a Rewind</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <a href={config.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub (opens in new tab)
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="bottom-row">
            <span className="status">
              <span className="status-dot">
                <i />
              </span>
              Not affiliated with the companies listed.
            </span>
            <div className="social-links">
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository (opens in new tab)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
