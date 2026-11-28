// Orthographic ball-and-stick projection of the selected molecular conformer.
function mountMolecule(canvas) {
  const { atoms, bonds } = JSON.parse(canvas.dataset.model);
  const palette = {
    6:['C','#455059'], 7:['N','#315d9a'], 8:['O','#a93e47'],
    15:['P','#975414'], 16:['S','#83701a']
  };
  const ctx = canvas.getContext('2d');
  const centre = [1,2,3].map(k=>atoms.reduce((sum,a)=>sum+a[k],0)/atoms.length);
  const points = atoms.map(([el,x,y,z])=>({el,x:x-centre[0],y:y-centre[1],z:z-centre[2]}));
  const radius = Math.max(...points.map(p=>Math.hypot(p.x,p.y,p.z)));
  const scale = 140/(radius+0.65);
  let yaw = 0.4, pitch = -0.25, drag;

  function draw() {
    const sy = Math.sin(yaw), cy = Math.cos(yaw), sx = Math.sin(pitch), cx = Math.cos(pitch);
    const view = points.map(p=>{
      const x = p.x*cy+p.z*sy, z = p.z*cy-p.x*sy;
      return {el:p.el, x:300+x*scale, y:165-(p.y*cx-z*sx)*scale, z:p.y*sx+z*cx};
    });
    const shapes = view.map(p=>({z:p.z, atom:p}));
    for (const [a,b,order] of bonds) {
      const from=view[a], to=view[b];
      shapes.push({z:(from.z+to.z)/2, from,to,order});
    }
    shapes.sort((a,b)=>a.z-b.z);
    ctx.clearRect(0,0,600,330);
    const size = Math.min(17,Math.max(6,scale*0.32));
    for (const item of shapes) {
      if (item.atom) {
        const {x,y,el}=item.atom;
        const [symbol,colour]=palette[el];
        ctx.fillStyle=colour; ctx.beginPath(); ctx.arc(x,y,size,0,2*Math.PI); ctx.fill();
        ctx.fillStyle='white'; ctx.font='bold '+Math.round(size*1.15)+'px sans-serif';
        ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(symbol,x,y);
      } else {
        const {from,to,order}=item;
        const dx=to.x-from.x, dy=to.y-from.y, length=Math.hypot(dx,dy)||1;
        const offset=order>1 ? 2.2 : 0;
        const inset=Math.min(size*0.9,length/2);
        for (const k of offset ? [-offset,offset] : [0]) {
          const ox=-dy*k/length, oy=dx*k/length;
          ctx.strokeStyle='#718079'; ctx.lineWidth=2.5; ctx.beginPath();
          ctx.setLineDash(order===1.5 && k>0 ? [3,2] : []);
          ctx.moveTo(from.x+ox+dx*inset/length,from.y+oy+dy*inset/length);
          ctx.lineTo(to.x+ox-dx*inset/length,to.y+oy-dy*inset/length); ctx.stroke();
        }
      }
    }
  }
  canvas.addEventListener('pointerdown',e=>{
    if (drag || e.button!==0) return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}; canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if (drag?.id!==e.pointerId) return;
    yaw+=(e.clientX-drag.x)*0.015; pitch+=(e.clientY-drag.y)*0.015;
    drag.x=e.clientX; drag.y=e.clientY; draw();
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('keydown',e=>{
    const delta={ArrowLeft:[-0.15,0],ArrowRight:[0.15,0],ArrowUp:[0,-0.15],ArrowDown:[0,0.15]}[e.key];
    if (!delta) return;
    e.preventDefault(); yaw+=delta[0]; pitch+=delta[1]; draw();
  });
  draw();
}
