import { editorialFrame, editorialLooks } from './editorial.mjs';

// CPU-friendly original SVG interpretations of motion design techniques.
export const palettes = {
  vector: ['#f8f3d7','#191f36','#fe6a4c','#1388cc'],
  line: ['#f8f4e7','#192d32','#db6734','#687b55'],
  isometric: ['#e8effb','#223751','#4a98e8','#e6ac4a'],
  material: ['#f5d9cf','#391e30','#e76b82','#8a5ee0'],
  cel: ['#fff0bb','#302922','#ed6759','#249685'],
  collage: ['#f7d694','#272429','#ec416b','#364fc6'],
  liquid: ['#362864','#f3e9ff','#9f70ff','#42e7cf'],
  morph: ['#eee7fb','#2b214d','#835aff','#f79a5e'],
  bauhaus: ['#fbefcd','#241f28','#e74736','#3157a7'],
  synthwave: ['#231642','#ffe9fb','#f876ce','#7bdeff'],
  aurora: ['#1c2952','#f3fbff','#77f0ce','#af97ff'],
  captions: ['#fef0f5','#31152f','#f49dc8','#9d6cf2'],
  sticker: ['#d9f7e9','#173331','#ffbb54','#a186ff'],
  hud: ['#14293b','#e2fbff','#67f2e4','#ffb16e'],
  pixel: ['#292744','#fff3d6','#f99d60','#8cdc99'],
};
export const styleNames = [...Object.keys(palettes), ...Object.keys(editorialLooks)];
export const transitions = ['cut','wipe','iris','slides','veil'];
const clamp = n => Math.max(0,Math.min(1,n));
const ease = n => 1-(1-clamp(n))**3;
const f = n => +n.toFixed(2);
const xml = n => String(n).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const C = (x,y,r,c,o=1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${o}"/>`;
const R = (x,y,w,h,c,r=0,o=1) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${c}" opacity="${o}"/>`;
const P = (d,c,stroke='none',sw=0,extra='') => `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const G = (transform,inside) => `<g transform="${transform}">${inside}</g>`;
const T = (s,x,y,size,c,more='') => `<text x="${f(x)}" y="${f(y)}" font-size="${f(size)}" fill="${c}" font-weight="700" ${more}>${xml(s)}</text>`;
const loop = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const wave = (t,s=1) => Math.sin(t*s*Math.PI*2);
const spark = (x,y,n,c) => G(`translate(${f(x)} ${f(y)}) scale(${n/30})`,P('M0-30Q5-5 30 0Q5 5 0 30Q-5 5-30 0Q-5-5 0-30Z',c));
const ray = (r,angle) => [f(r*Math.cos(angle)),f(r*Math.sin(angle))].join(' ');
const iso = (x,y,z,a,b,c) => G(`translate(${x} ${y})`, P(`M0 ${-z}L60 ${40-z} 0 ${80-z} -60 ${40-z}Z`,a)+P(`M-60 ${40-z}L0 ${80-z} 0 80 -60 40Z`,b)+P(`M0 ${80-z}L60 ${40-z} 60 40 0 80Z`,c));

const draw = {
  vector(t,p,b,i,a,s) {
    return loop(5,n=>G(`rotate(${f(n*72+t*22)})`, R(36,-46,142,92,n%2?a:s,45,.85)))+
      C(0,0,67,i)+spark(0,0,46,b)+C(185,-165,14,a);
  },
  line(t,p,b,i,a,s) {
    const flower='M-205 161C-159 203-65 150-101 95S-200 137-104 65 0 147 0 57 85-109 115-84 50 19 0 57 20-121-10-154-78-18 0 57 84 20 163-1 152 81 0 57 7 162 80 179 175 89 206 110';
    return P(flower,'none',i,6,`stroke-dasharray="1500 1500" stroke-dashoffset="${f(1500*(1-ease(t/3.1)))}"`)+
      C(4,54,6+10*p,a)+loop(5,n=>C(-143+n*68,198+8*wave(t+n),3,s));
  },
  isometric(t,p,b,i,a,s) {
    return loop(4,row=>loop(4,col=>{
      const n=row*4+col; return iso((col-row)*62,(row+col-3)*38,
        f(10+(n%5*17+26*p)*ease((t-n*.045)/.6)),n%3?a:s,b,i);
    }));
  },
  material(t,p,b,i,a,s) {
    return `<defs><radialGradient id="orb" cx="37%" cy="26%"><stop stop-color="#fff5e6"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${s}"/></radialGradient></defs>
    <ellipse cx="0" cy="160" rx="${110-18*p}" ry="19" fill="${i}" opacity=".18"/>`+
    C(-83,-76+16*wave(t,.5),103,'url(#orb)')+C(98,45-20*p,121,'url(#orb)')+C(66,-143-13*p,37,'url(#orb)');
  },
  cel(t,p,b,i,a,s) {
    const jig = Math.floor(t*8);
    return loop(3,n=>{
      const d=wave(jig+n*12,.21)*6;
      return P(`M${-160+d} 38Q-170-121 2-140Q164-130 161 33Q149 151 0 145Q-142 135 ${-160+d} 38Z`,
        n===0?a:'none',i,n===0?5:2,`opacity="${n===0?1:.45}"`);
    })+G(`translate(0 ${f(-17*p)})`, C(-47,-20,11,i)+C(47,-20,11,i)+P('M-34 35Q0 72 34 35','none',i,6))+
      spark(165,-143,27,s)+spark(-189,116,21,b);
  },
  collage(t,p,b,i,a,s) {
    return G(`rotate(${f(-13+8*wave(t,.5))})`, P('M-175-147L140-162 172 138-145 167Z',a)+
      P('M-160-112L158-129 163 98-150 133Z',b)+loop(8,n=>P(`M-117 ${-84+n*23}h${120+(n*67)%120}`,'none',i,5)))+
      G(`translate(85 89) rotate(${f(14+14*p)})`,R(-109,-34,219,65,s,6)+P('M-64 0H64M28-16L64 0 28 16','none',b,8))+
      spark(-173,-125,35,i);
  },
  liquid(t,p,b,i,a,s) {
    return loop(3,n=>P(`M-234 ${-75+n*56}Q-137 ${-222+140*wave(t+n*.14,.34)} 0 ${-74+n*55}
      T234 ${-44+n*55}V185H-234Z`,n%2?a:s,'none',0,`opacity="${.41+n*.13}"`))+
      loop(11,n=>C(-195+(n*109)%390,145-((t*(41+n*3)+n*61)%320),4+(n*9)%22,i,.45));
  },
  morph(t,p,b,i,a,s) {
    const spread=.5+.5*wave(t,.38);
    const angles=loop(12,n=>{
      const radius=125+(n%3===0?63:-28)*spread;
      return (n===0?'M':'L')+ray(radius,n*Math.PI/6);
    });
    return G(`rotate(${f(t*27)})`,P(angles+'Z',a)+P(angles+'Z','none',i,4))+
      G(`rotate(${f(-t*30)})`,P('M-196 2Q0-155 196 2Q0 155-196 2Z','none',s,8))+C(0,0,30,i);
  },
  bauhaus(t,p,b,i,a,s) {
    return G(`rotate(${f(-8+8*wave(t,.25))})`,R(-187,-185,132,317,i)+
      P('M-52 162L-52-148 177 162Z',s)+G(`translate(${f(62*p)} 0)`,C(54,-59,113,a))+
      R(-95,136,277,24,b)+R(-185,171,375,12,i));
  },
  synthwave(t,p,b,i,a,s) {
    const lane=loop(11,n=>P(`M${(n-5)*27} 16L${(n-5)*63} 206`,'none',s,2));
    const stripes=loop(8,n=>R(-230,-44+n*13,460,5,b,0,.68));
    return C(0,-63,143,a)+stripes+P('M-244 51L-163-25-104 14-37-79 51 14 115-37 236 51Z',b,s,3)+lane+
      loop(6,n=>{const y=f(29+(((n*.17+t*.75)%1)**1.9)*175);return P(`M-222 ${y}H222`,'none',s,2);});
  },
  aurora(t,p,b,i,a,s) {
    return loop(5,n=>G(`rotate(${f(n*31+t*13)})`,R(-167,-34,334,69,n%2?a:s,35,.32)))+
      loop(3,n=>G(`translate(${(n-1)*66} ${f((n-1)*48+10*wave(t+n,.7))}) rotate(${(n-1)*17})`,
        R(-91,-69,182,138,i,20,.17)+P('M-70-51H70Q78-51 78-39V39Q78 51 70 51H-70Q-78 51-78 39V-39Q-78-51-70-51Z','none',i,2)+
        P('M-53 14L-17-10 15 3 46-30','none',n%2?a:s,7)));
  },
  captions(t,p,b,i,a,s) {
    return loop(4,n=>G(`translate(${f((n-1.5)*49)} ${f(-150+n*94+17*wave(t+n,.66))}) rotate(${n%2?12:-12})`,
      R(-99,-29,198,61,n%2?a:s,22)+
      loop(5,j=>R(-71+j*29,-7,20,15+j%3*3,i,4))))+
      spark(174,-156,43,i)+spark(-149,166,30,s);
  },
  sticker(t,p,b,i,a,s) {
    return loop(5,n=>G(`rotate(${f(n*72-24+14*wave(t+n,.33))}) translate(146 0) scale(${f(.75+.2*p)})`,
      C(0,0,58,b)+C(0,0,48,n%2?a:s)+spark(0,0,29,i)))+C(0,0,90,b)+
      P('M-44 4L-12 40 51-43','none',i,11);
  },
  hud(t,p,b,i,a,s) {
    return loop(4,n=>G(`rotate(${f(n*35+(n%2?-31:22)*t)})`,
      `<circle r="${68+n*36}" fill="none" stroke="${n%2?a:s}" stroke-width="${n===2?5:2}" stroke-dasharray="${31+n*15} ${12+n*4}"/>`))+
      P('M-225-134V-182H-175M175-182H225V-134M-225 134V182H-175M175 182H225V134','none',a,4)+
      G(`rotate(${f(t*90)})`,P('M0 0 L177-48 A184 184 0 0 1 182 26Z',a,'none',0,'opacity=".27"'))+
      C(0,0,15,s);
  },
  pixel(t,p,b,i,a,s) {
    const frame=Math.floor(t*8);
    let tiles='';
    for(let n=0;n<60;n++) {
      const x=(n%10-5)*37,y=(Math.floor(n/10)-3)*37;
      if((n*73+Math.floor(frame/3)*11)%13<6) tiles+=R(x,y,35,35,n%4===0?i:n%3?a:s);
    }
    return G(`translate(0 ${f(-26*p)})`,tiles)+R(-223,124,446,23,i)+R(-223,124,446*((frame%32)/32),23,s);
  },
};

function entrance(kind,time,w,h,palette) {
  const amount=ease(time/(kind==='veil'?.82:.53));
  if(kind==='cut' || amount>=1) return '';
  const [b,i,a,s]=palette;
  if(kind==='veil') return R(0,0,w,h,b,0,f(1-ease(time/.82)));
  if(kind==='iris') return P(`M0 0H${w}V${h}H0Z M${w/2} ${f(h/2)}m-${f(Math.max(1,amount*Math.hypot(w,h)/2))} 0
    a${f(Math.max(1,amount*Math.hypot(w,h)/2))} ${f(Math.max(1,amount*Math.hypot(w,h)/2))} 0 1 0 ${f(Math.max(2,amount*Math.hypot(w,h)))} 0
    a${f(Math.max(1,amount*Math.hypot(w,h)/2))} ${f(Math.max(1,amount*Math.hypot(w,h)/2))} 0 1 0 -${f(Math.max(2,amount*Math.hypot(w,h)))} 0Z`,i,'none',0,'fill-rule="evenodd"');
  if(kind==='slides') return loop(4,n=>R(-w*ease((time-n*.04)/.38),n*h/4,w,h/4+.5,[i,a,s,b][n]));
  return R(-w*amount,0,w,h,i)+R(-w*amount+w-16,0,16,h,a);
}

export function styleFrame(project,shot,index,t,width,height,photo) {
  if (Object.hasOwn(editorialLooks, shot.style)) {
    return editorialFrame(shot, index, t, width, height, photo, entrance);
  }
  const portrait=height>width;
  const w=portrait?720:1280,h=portrait?1280:720;
  const [bg,ink,a,s]=palettes[shot.style];
  const pulse=Math.exp(-((t+index*project.slots)*(project.bpm??104)/60%1)*6);
  const reveal=ease(t/.6);
  const x=portrait?360:924,y=portrait?677:357;
  const assetScale=photo ? Math.min((portrait?535:530)/photo.width,(portrait?555:534)/photo.height) : 0;
  const photoLayer=photo?(() => {
    const aw=photo.width*assetScale,ah=photo.height*assetScale;
    return G(`rotate(${f(3*wave(t,.45))}) scale(${f(.91+.09*reveal+.025*pulse)})`,
      `<image x="${f(-aw/2)}" y="${f(-ah/2)}" width="${f(aw)}" height="${f(ah)}" href="${photo.uri}"/>`);
  })():'';
  const pad=portrait?58:78;
  const titleY=portrait?220:319;
  const textArea=portrait?590:540;
  const title=shot.title.map((n,i)=> {
    const shown=ease((t-.13-i*.11)/.48);
    const size=Math.min(portrait?87:99,textArea/Math.max(n.length*.69,1));
    return `<g opacity="${f(shown)}">${T(n,pad+(1-shown)*32,titleY+i*(portrait?79:87),size,ink)}</g>`;
  }).join('');
  const caption=shot.caption.split(/(?<=\s)/).reduce((lines,word)=>{
    if((lines.at(-1)+word).length>(portrait?38:34) && lines.at(-1)) lines.push(word);
    else lines[lines.length-1]+=word; return lines;
  },['']);
  const art=G(`translate(${x} ${f(y+16*(1-reveal))}) scale(${f(.87+reveal*.18+.045*pulse)})`,
    photo?G('scale(1.12)',`<g opacity=".45">${draw[shot.style](t,pulse,bg,ink,a,s)}</g>`)+photoLayer:
    draw[shot.style](t,pulse,bg,ink,a,s));
  const transition=entrance(shot.transition??'cut',t,w,h,palettes[shot.style]);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${w} ${h}" font-family="DejaVu Sans">
    ${R(0,0,w,h,bg)}${P(`M${w*.64} 0H${w}V${h}H${w*.19}Z`,a,'none',0,'opacity=".09"')}
    ${loop(15,i=>C(pad+(i*151)%w,(i*103)%h,2+(i%3),ink,.16))}
    ${art}${T(shot.tag,pad,portrait?100:122,portrait?22:25,ink,'letter-spacing="2.4"')}
    ${R(pad,portrait?125:147,34+68*reveal,5,ink,2)}${title}
    ${caption.map((line,i)=>T(line.trim(),pad,(portrait?(photo?1055:1000):530)+i*34,portrait?25:27,ink)).join('')}
    ${transition}</svg>`;
}
