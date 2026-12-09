import {World,nameOf} from './engine.mjs';
const el=id=>document.getElementById(id);
const canvas=el('world'),ctx=canvas.getContext('2d');
const w=new World({seed:42,initPop:100,maxPop:300,maxPlants:2200});
let running=true,selected=0,following=false,view={x:0,y:0,size:w.opts.W};
const W=w.opts.W,H=w.opts.H,screen=canvas.width;
const wrap=(v,n)=>(v%n+n)%n;
function relative(v,start,period){return wrap(v-start,period)}
function point(x,y){return [relative(x,view.x,W)/view.size*screen,relative(y,view.y,H)/view.size*screen]}
function circle(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
function draw(){
  const k=w.indexOfId(selected);
  if(following&&k>=0){view.size=800;view.x=wrap(w.x[k]-400,W);view.y=wrap(w.y[k]-400,H)}
  else {view={x:0,y:0,size:W};if(k<0)following=false}
  ctx.fillStyle='#182e26';ctx.fillRect(0,0,screen,screen);
  const cell=80,scale=screen/view.size;
  for(let y=0;y<view.size;y+=cell)for(let x=0;x<view.size;x+=cell){
    const f=w.fertAt(wrap(view.x+x,W),wrap(view.y+y,H));
    ctx.fillStyle=f<.16?'#203c3f':`rgb(${22+Math.round(f*14)},${39+Math.round(f*28)},${29+Math.round(f*20)})`;
    ctx.fillRect(x*scale,y*scale,cell*scale+.5,cell*scale+.5);
  }
  for(let p=0;p<w.phi;p++)if(w.palive[p]){
    const [x,y]=point(w.px[p],w.py[p]);if(x>screen||y>screen)continue;
    circle(x,y,Math.max(1.1,3*scale),w.ptype[p]?'#b07e63':'#9dc66c');
  }
  for(let i=0;i<w.hi;i++)if(w.alive[i]){
    const [x,y]=point(w.x[i],w.y[i]);if(x>screen||y>screen)continue;
    const r=Math.max(4,w.radius(i)*scale*1.3),hue=Math.round(w.T(i,8)*360);
    ctx.save();ctx.translate(x,y);ctx.rotate(w.ang[i]+Math.PI/2);
    ctx.beginPath();ctx.ellipse(0,1,r*.96,r*.83,0,0,Math.PI*2);
    ctx.fillStyle=`hsl(${hue} 48% 66%)`;ctx.fill();
    if(w.id[i]===selected){ctx.strokeStyle='#fff3be';ctx.lineWidth=2;ctx.stroke()}
    circle(-r*.31,-r*.15,Math.max(.8,r*.13),'#243e37');circle(r*.31,-r*.15,Math.max(.8,r*.13),'#243e37');
    ctx.restore();
  }
}
function update(){
  el('tick').textContent=w.tick.toLocaleString();el('pop').textContent=w.pop;
  el('generation').textContent=w.records.maxGen;el('plants').textContent=w.nplants;
  const i=w.indexOfId(selected),rec=w.lineage.get(selected);
  if(i>=0)el('inspect').textContent=[nameOf(selected),'Generation '+w.gen[i],'Age '+w.age[i]+' ticks','Energy '+w.energy[i].toFixed(1)+' / '+w.maxEnergy(i).toFixed(1),'Offspring '+w.kids[i],'Food energy acquired '+w.eaten[i].toFixed(1),'Parent '+(w.parent[i]||'Founder'),'Lineage '+w.root[i]].join('\n');
  else if(rec)el('inspect').textContent=[nameOf(selected),'Deceased · tick '+rec.died,'Generation '+rec.gen,'Offspring '+rec.nk,'Cause '+(rec.deathCause||'unrecorded'),'Lineage '+rec.root].join('\n');
  if(!w.pop){running=false;el('play').textContent='Resume';el('notice').textContent='This world has gone extinct. No automatic reseed.'}
}
function loop(){if(running){const n=Number(el('speed').value),start=performance.now();for(let i=0;i<n&&w.pop;i++){w.step();if(performance.now()-start>14)break}}draw();update();requestAnimationFrame(loop)}
el('play').onclick=()=>{running=!running;el('play').textContent=running?'Pause':'Resume'};
el('step').onclick=()=>{running=false;el('play').textContent='Resume';if(w.pop)w.step();draw();update()};
el('follow').onclick=()=>{if(w.indexOfId(selected)>=0){following=!following;el('follow').textContent=following?'Whole world':'Follow selected'}};
canvas.addEventListener('click',e=>{const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*screen,y=(e.clientY-b.top)/b.height*screen;let best=24**2;for(let i=0;i<w.hi;i++)if(w.alive[i]){const p=point(w.x[i],w.y[i]),d=(p[0]-x)**2+(p[1]-y)**2;if(d<best){best=d;selected=w.id[i]}}update()});
el('save').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(w.serialize())],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='blobs-seed42-tick'+w.tick+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
requestAnimationFrame(loop);
