(function(root){
const W=760,H=380,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function makeGame(players){let counts={blue:0,yellow:0};return {winner:null,remaining:180,players:players.map(p=>{let i=counts[p.team]++;return {name:p.name,team:p.team,x:p.team==='blue'?65+(Math.floor(i/4)%5)*52:695-(Math.floor(i/4)%5)*52,y:155+(i%4)*55,hp:100,face:p.team==='blue'?1:-1,attack:0,cool:0,walk:false,flash:0};})};}
function step(g,inputs,dt){if(g.winner!==null)return;dt=clamp(Number(dt)||0,0,.1);const ps=g.players;g.remaining=Math.max(0,(g.remaining??180)-dt);dt*=g.speed??1;
for(let i=0;i<ps.length;i++){const p=ps[i],k=inputs[i]||{};p.cool=Math.max(0,p.cool-dt);p.attack=Math.max(0,p.attack-dt);p.flash=Math.max(0,(p.flash||0)-dt);if(!p.hp){p.walk=false;continue;}let dx=Number(!!k.right)-Number(!!k.left),dy=Number(!!k.down)-Number(!!k.up);if(dx)p.face=Math.sign(dx);p.walk=!!(dx||dy);let norm=Math.hypot(dx,dy)||1;p.x=clamp(p.x+dx/norm*205*dt,35,W-35);p.y=clamp(p.y+dy/norm*175*dt,145,H-36);}
const damage=ps.map(()=>0),knock=ps.map(()=>0);
for(let i=0;i<ps.length;i++){const p=ps[i],k=inputs[i]||{};if(!p.hp||!k.hit||p.cool>0)continue;p.attack=.27;p.cool=p.hitCooldown??.48;let target=-1,dist=Infinity;for(let j=0;j<ps.length;j++){const q=ps[j];if(!q.hp||q.team===p.team||Math.abs(q.x-p.x)>=82||Math.abs(q.y-p.y)>=52)continue;const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<dist){dist=d;target=j;}}if(target>=0){p.face=Math.sign(ps[target].x-p.x)||p.face;damage[target]+=p.hitDamage??10;knock[target]+=p.face*18;}}
for(let i=0;i<ps.length;i++)if(damage[i]){const p=ps[i];p.hp=Math.max(0,p.hp-damage[i]);p.x=clamp(p.x+clamp(knock[i],-36,36),35,W-35);p.flash=.18;if(!p.hp)p.walk=false;}
const b=ps.some(p=>p.hp&&p.team==='blue'),y=ps.some(p=>p.hp&&p.team==='yellow');if(!b||!y)g.winner=b?'blue':y?'yellow':'draw';else if(g.remaining<=0){const avg=t=>{const a=ps.filter(p=>p.team===t);return a.reduce((s,p)=>s+p.hp,0)/Math.max(1,a.length);};const x=avg('blue'),z=avg('yellow');g.winner=x===z?'draw':x>z?'blue':'yellow';}}
const api={W,H,makeGame,step};if(typeof module!=='undefined')module.exports=api;else root.BattleEngine=api;
})(typeof window!=='undefined'?window:globalThis);
