import React, {useEffect, useRef} from 'react';
import data from './footer-data.json';
import './style.css';

// Small reusable source brand marks; the layout and rendering are local React.
function Mark({link}) {return <span className="mark" aria-hidden="true" dangerouslySetInnerHTML={{__html:link.svg}}/>}
function IconLink({link,className=''}) {return <a className={className} href={link.href} aria-label={link.label} target="_blank" rel="noopener noreferrer"><Mark link={link}/></a>}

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
function Flares(){
 const ref=useRef(null);
 useEffect(()=>{
 const canvas=ref.current,gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,depth:false});if(!gl)return;
 function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);return s;}
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}'));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const point=gl.getAttribLocation(program,'point');gl.enableVertexAttribArray(point);gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);
 const size=gl.getUniformLocation(program,'size'),time=gl.getUniformLocation(program,'time');let frame,start=performance.now();const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function draw(now){const ratio=Math.min(devicePixelRatio||1,2);canvas.width=720*ratio;canvas.height=670*ratio;gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(size,canvas.width,canvas.height);gl.uniform1f(time,reduced?30:(now-start)/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!reduced)frame=requestAnimationFrame(draw);}
 frame=requestAnimationFrame(draw);return ()=>{cancelAnimationFrame(frame);gl.deleteBuffer(buffer);gl.deleteProgram(program);};
 },[]);
 return <div className="flares"><canvas ref={ref} width="720" height="670" aria-hidden="true"/></div>;
}
export default function App(){
 const ai=data.links.slice(1,5),social=data.links.slice(-3);
 return <main><footer><Flares/><div className="footer-content">
 <div className="intro-row"><div className="brand"><a href="https://axiom.co/" aria-label="Axiom home"><Mark link={data.links[0]}/></a><p>The modern machine data platform.</p></div><div className="assistants"><p><span className="desktop">Ask more about Axiom on</span><span className="mobile">Ask more on</span></p><div className="ai-links">{ai.map(link=><IconLink key={link.label} link={link} className="ai-button"/>)}</div></div></div>
 <div className="link-grid">{data.groups.map(group=><nav key={group.name} aria-label={group.name}><h3>{group.name}</h3><ul>{group.links.map(link=><li key={link.text}><a href={link.href}>{link.text}</a></li>)}</ul></nav>)}</div>
 <div className="bottom-row"><a className="status" href="https://status.axiom.co" aria-label="Axiom cloud status" target="_blank" rel="noopener noreferrer"><span className="status-dot"><i/></span>All Systems Operational</a><div className="social-links">{social.map(link=><IconLink key={link.label} link={link}/>)}</div></div>
 </div></footer></main>;
}
