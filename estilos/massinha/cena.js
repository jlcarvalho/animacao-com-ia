// Massinha: um shader que esculpe com bolas que grudam umas nas outras (smin), em 12 desenhos por segundo.
// O que vende a massa não é a forma, é o defeito: marca de dedo, luz macia e um tremor a cada foto.
import { el, vai, curva, emDois, limita } from 'kit/palco.js';

export const duracao = 8;
let gl, u, titulo, sub;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 R; uniform float T, foto, rabo, solta, moeda, gira, pulo, anda, olho, amassa;
out vec4 cor;
float h1(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float no(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+1.),f.x),f.y),f.z); }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float eli(vec3 p,vec3 r){ float a=length(p/r),b=length(p/(r*r)); return a*(a-1.)/b; }
float cap(vec3 p,vec3 a,vec3 b,float r){ vec3 q=p-a,c=b-a; return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-r; }
mat2 rot(float a){ float s=sin(a),c=cos(a); return mat2(c,-s,s,c); }
vec2 junta(vec2 a,vec2 b){ return a.x<b.x?a:b; }

vec3 noRato(vec3 p){ p.y-=pulo; p.y/= (1.-amassa*.16); p.xz/=(1.+amassa*.08); return p; }

vec2 cena(vec3 p0){
  vec2 d=vec2(p0.y+.02*no(p0*2.5),1.);
  vec3 p=noRato(p0);
  // corpo: traseira, meio, peito, cabeça e focinho, tudo grudado
  float b=eli(p-vec3(-.55,.62,0),vec3(.68,.6,.56));
  b=smin(b,eli(p-vec3(.15,.56,0),vec3(.55,.48,.46)),.35);
  b=smin(b,eli(p-vec3(.78,.78,0),vec3(.42,.38,.37)),.28);
  b=smin(b,eli(p-vec3(1.16,.68,0),vec3(.27,.19,.2)),.22);
  for(int s=-1;s<=1;s+=2){ float z=float(s);
    b=smin(b,eli(p-vec3(.62,1.18,z*.31),vec3(.11,.3,.28)),.08);
    float g=sin(anda+z*1.57);
    b=smin(b,eli(p-vec3(.42+g*.14,.1+max(0.,cos(anda+z*1.57))*.1,z*.33),vec3(.2,.1,.13)),.1);
    b=smin(b,eli(p-vec3(-.7-g*.14,.1+max(0.,-cos(anda+z*1.57))*.1,z*.42),vec3(.26,.11,.15)),.1);
  }
  b+=(no(p*7.+foto*3.1)-.5)*.035+(no(p*23.+foto)-.5)*.008;
  d=junta(d,vec2(b,2.));
  for(int s=-1;s<=1;s+=2){ float z=float(s);
    d=junta(d,vec2(eli(p-vec3(.71,1.2,z*.33),vec3(.07,.2,.18)),3.));
    d=junta(d,vec2(length(p-vec3(1.0,.93,z*.24))-.09*olho,4.));
    d=junta(d,vec2(length(p-vec3(1.065,.97,z*.265))-.026,6.));
  }
  d=junta(d,vec2(length(p-vec3(1.43,.71,0))-.095,3.));
  // rabo: cordinha de massa. Quando solta, vira um objeto à parte no chão.
  if(rabo>.01){
    vec3 q=mix(p,p0,solta); q-=vec3(-1.12,.42,0)*(1.-solta)+vec3(-.55,.1,1.25)*solta; q.xy*=rot(-.25*(1.-solta));
    float r=9.; vec3 a=vec3(0);
    for(int i=1;i<=7;i++){ float k=float(i)/7.; vec3 c=vec3(-k*1.25,sin(k*4.+foto*.25)*.22*k*(1.-solta*.8),sin(k*5.)*.18*solta); r=smin(r,cap(q,a,c,.1-.055*k),.04); a=c; }
    d=junta(d,vec2(r+(no(q*14.+foto)-.5)*.02,3.));
  }
  if(solta>.5){ d=junta(d,vec2(eli(p-vec3(-1.2,.5,0),vec3(.09,.13,.13)),6.)); }
  // moeda amassada
  if(moeda<8.){ vec3 q=p0-vec3(1.72,moeda+.3,.75); q.yz*=rot(gira-1.12); q.xy*=rot(.12);
    float m=max(length(q.xz)-.42,abs(q.y)-.07); m=max(m,-(max(abs(q.x),abs(q.z))-.11)); m=m-.035+(no(q*9.+foto)-.5)*.03; d=junta(d,vec2(m,5.)); }
  return d;
}
vec3 normal(vec3 p){ vec2 e=vec2(.0016,0.); return normalize(vec3(cena(p+e.xyy).x-cena(p-e.xyy).x,cena(p+e.yxy).x-cena(p-e.yxy).x,cena(p+e.yyx).x-cena(p-e.yyx).x)); }
float sombra(vec3 o,vec3 d){ float r=1.,t=.03; for(int i=0;i<34;i++){ float h=cena(o+d*t).x; r=min(r,7.*h/t); t+=clamp(h,.03,.3); if(r<.02||t>6.)break; } return smoothstep(0.,1.,clamp(r,0.,1.)); }
float oclui(vec3 p,vec3 n){ float o=0.,s=1.; for(int i=0;i<5;i++){ float h=.02+.11*float(i); o+=(h-cena(p+n*h).x)*s; s*=.8; } return clamp(1.-1.5*o,0.,1.); }
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.x;
  vec3 ro=vec3(.35+sin(T*.25)*.35,1.75,6.9), al=vec3(.05,.95,0), f=normalize(al-ro), r=normalize(cross(f,vec3(0,1,0))), up=cross(r,f);
  vec3 rd=normalize(uv.x*r+uv.y*up+1.36*f);
  float t=0.; vec2 h; bool bateu=false;
  for(int i=0;i<120;i++){ h=cena(ro+rd*t); if(h.x<.0012*t){bateu=true;break;} t+=h.x*.82; if(t>22.)break; }
  vec3 fundo=mix(vec3(.98,.72,.42),vec3(.93,.47,.36),clamp(uv.y*.75+.35,0.,1.));
  vec3 col=fundo;
  if(bateu){
    vec3 p=ro+rd*t,n=normal(p); float m=h.y;
    vec3 a= m<1.5?vec3(.96,.62,.38): m<2.5?vec3(.50,.60,.70): m<3.5?vec3(.94,.50,.50): m<4.5?vec3(.05,.05,.07): m<5.5?vec3(.98,.76,.20): vec3(.98,.97,.94);
    a*=.93+.14*no(p*5.);
    vec3 L=normalize(vec3(-.55,.95,.65)); float di=clamp(dot(n,L),0.,1.)*sombra(p+n*.02,L), o=oclui(p,n);
    float so=.5+.5*dot(n,L); // luz que vaza, como em massa de verdade
    col=a*(di*1.05*vec3(1.,.96,.88)+.42*o*vec3(.74,.80,1.)+.22*so*so*a);
    float e=pow(clamp(dot(reflect(rd,n),L),0.,1.),m>3.5&&m<4.5?60.:16.); col+=e*(m>3.5&&m<4.5?.9:.13)*di;
    col+=a*pow(1.-clamp(dot(n,-rd),0.,1.),3.)*.22*o;
    col=mix(col,fundo,smoothstep(9.,19.,t));
  }
  col=pow(col/(col+.62)*1.5,vec3(.92));
  cor=vec4(clamp(col,0.,1.),1.);
}`;

export function montar(raiz, { w, h }) {
  const tela = el(raiz, { tag: 'canvas', estilo: { position: 'absolute', inset: '0' } });
  tela.width = w; tela.height = h;
  gl = tela.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
  if (!gl) throw new Error('Este estilo precisa de WebGL2.');
  const compila = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, compila(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }'));
  gl.attachShader(p, compila(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(p); gl.useProgram(p);
  u = new Proxy({}, { get: (o, k) => (o[k] ??= gl.getUniformLocation(p, k)) });
  gl.uniform2f(u.R, w, h);
  const letra = { position: 'absolute', left: '0', width: w + 'px', textAlign: 'center', color: '#FFF6E6', textShadow: '0 3px 0 #C9502F, 0 6px 0 #B84527, 0 16px 26px rgba(80,20,10,.4)' };
  titulo = el(raiz, { estilo: { ...letra, top: '300px', font: '800 130px Shantell' } });
  sub = el(raiz, { estilo: { ...letra, top: '470px', font: '700 78px Shantell' } });
}

export function quadro(tempo) {
  const t = emDois(tempo, 12), foto = Math.floor(tempo * 12 + 1e-6);
  const cai = vai(t, 1.4, 0.75, curva.quica);
  const puxa = t > 2.7 && t < 3.2 ? Math.sin((t - 2.7) * 12) : 0;
  const solta = t >= 3.2 ? 1 : 0;
  const pulo = solta ? Math.abs(Math.sin(limita((t - 3.2) / 0.55) * Math.PI)) * 0.75 : 0;
  const feliz = t > 4.6 ? Math.abs(Math.sin((t - 4.6) * 5.2)) * 0.32 : 0;
  const v = {
    T: t, foto, rabo: 1, solta, moeda: t < 1.4 ? 9 : 5.2 - cai * 5.07, gira: (1 - cai) * 5, pulo: pulo + feliz,
    anda: t > 4.6 ? t * 10 : 0, olho: t > 3.15 && t < 4.4 ? 1.5 : (t % 2.3) < 0.1 ? 0.25 : 1,
    amassa: Math.max(0, puxa) * 0.8 + (solta && pulo + feliz < 0.06 ? 0.9 : 0),
  };
  for (const k in v) gl.uniform1f(u[k], v[k]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.finish();
  titulo.textContent = t < 4.4 ? 'Hanói, 1902' : 'O rabo valia.';
  sub.textContent = t < 1.2 ? '' : t < 4.4 ? 'um rabo, uma moeda' : t > 5.4 ? 'O rato foi embora.' : '';
}
