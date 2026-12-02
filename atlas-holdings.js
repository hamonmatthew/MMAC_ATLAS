(()=>{const norm=x=>String(x||'').toLowerCase().trim();const works=window.MMAC_WORKS||[],artists=window.ATLAS_CURATED_ARTISTS||[];const counts=new Map();for(const w of works){const a=artists.find(a=>a.name===w.display_artist);for(const m of new Set([...(w.movement||[]),...(a?.movement||[])].map(norm)))counts.set(m,(counts.get(m)||0)+1)}window.atlasMovementCount=n=>counts.get(norm(n))||0;window.atlasOptions={size:'holdings',context:true,labels:true};window.atlasRadius=(n,c=0)=>n===0?3:window.atlasOptions.size==='uniform'?7:Math.min(32,5*Math.sqrt(window.atlasOptions.size==='connections'?Math.max(1,c):n));})();

// Shared 3D node shading; screen-space lighting remains stable during rotation.
window.atlasSphere=function(ctx,x,y,r,color){
 const hex=color.replace('#','');const rgb=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16));
 const mix=(target,t)=>'rgb('+rgb.map(v=>Math.round(v+(target-v)*t)).join(',')+')';
 const g=ctx.createRadialGradient(x-r*.32,y-r*.36,0,x,y,r);
 g.addColorStop(0,mix(255,.78));g.addColorStop(.24,mix(255,.40));g.addColorStop(.56,color);g.addColorStop(.86,mix(0,.30));g.addColorStop(1,mix(0,.58));
 ctx.fillStyle=g;ctx.fill();
};

window.atlasAxisEnds=function(metric){return ({time:['Earlier','Later'],aesthetic:['Representational','Abstract'],orientation:['Representational','Abstract'],conceptual:['Formal','Conceptual'],theme:['Tag layout −','Tag layout +'],process:['Tag layout −','Tag layout +'],movement:['Tag layout −','Tag layout +'],subject:['Tag layout −','Tag layout +'],approach:['Tag layout −','Tag layout +'],Chronology:['Earlier','Later'],'Collection chronology':['1500','2030'],Dimensionality:['Planar','Spatial / time-based'],Reproducibility:['Unique','Reproducible'],'Technological mediation':['Manual','Computational'],'Material affinity':['No overlap','Full overlap'],'Process affinity':['No overlap','Full overlap'],'Artist overlap':['No overlap','Full overlap'],'Movement overlap':['No overlap','Full overlap'],Holdings:['0%','100%'],'Artist count':['0%','100%'],'Media diversity':['0%','100%']})[metric]||['Negative','Positive']};
window.atlasEndpoint=function(ctx,x,y,label,w,h,color,dy){ctx.save();ctx.font='bold 11px system-ui';ctx.textAlign='left';const tx=Math.max(4,Math.min(w-ctx.measureText(label).width-4,x+5)),ty=Math.max(12,Math.min(h-5,y+dy));ctx.lineWidth=3;ctx.strokeStyle='#000000';ctx.strokeText(label,tx,ty);ctx.fillStyle=color;ctx.fillText(label,tx,ty);ctx.restore()};
