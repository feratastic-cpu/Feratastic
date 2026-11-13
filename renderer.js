/* Canvas renderer: kota pixel-art sederhana dan grafik makro tanpa dependensi. */
(() => {
  'use strict';
  const W = 960, H = 360;
  const buildings = [
    [24,126,78,121,'#3e6260'],[112,90,65,157,'#476a67'],[188,142,83,105,'#38575e'],[281,61,82,186,'#4b706a'],
    [375,112,67,135,'#36555d'],[453,80,96,167,'#4a6665'],[561,131,77,116,'#37565c'],[649,72,81,175,'#456c65'],
    [742,108,75,139,'#38545a'],[827,57,104,190,'#4a6a66']
  ];
  const trees = [92,164,256,348,523,615,718,806,916];
  const cars = Array.from({length: 11}, (_,i)=>({ x:(i*103+31)%1080, lane:i%2, speed:0.45+(i%4)*0.22, color:['#d4ae75','#8db3a4','#b87b72','#9aabd0','#d0d4bf'][i%5], width:17+(i%3)*3 }));
  const walkers = Array.from({length: 13},(_,i)=>({x:(i*79+17)%960,y:244+(i%3)*13,speed:.12+(i%4)*.07,phase:i*.78,color:['#d5b88c','#9fc5a9','#c08d83','#a5b9d1'][i%4]}));
  const px = (n) => Math.round(n) + .5;

  function skyColors(hour) {
    if (hour < 5 || hour >= 20) return ['#111e31','#26394a','#4e5960',.12];
    if (hour < 7) return ['#46556b','#c28b70','#e2ba82',.42];
    if (hour < 17) return ['#5591a0','#9cc3bc','#c6d7b6',.90];
    if (hour < 20) return ['#344a68','#ba856f','#e1aa72',.45];
    return ['#111e31','#26394a','#4e5960',.12];
  }

  function rect(ctx,x,y,w,h,color) { ctx.fillStyle=color; ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); }

  function drawBuilding(ctx, b, isNight, glow, layer) {
    const [x,y,w,h,color] = b;
    rect(ctx,x+7,y+7,w,h,'rgba(8,18,22,.24)');
    rect(ctx,x,y,w,h,color);
    rect(ctx,x,y,w,5,'rgba(194,213,185,.21)');
    rect(ctx,x+4,y+9,w-8,3,'rgba(22,44,49,.35)');
    // Pita sisi agar bangunan terbaca seperti blok pixel art.
    rect(ctx,x+w-7,y+4,7,h-4,'rgba(10,25,30,.20)');
    const rows = Math.max(2,Math.floor((h-22)/17));
    const cols = Math.max(2,Math.floor((w-15)/17));
    for(let r=0;r<rows;r++) for(let c=0;c<cols;c++) {
      const lit = ((r*7+c*3+Math.round(x))%7)<(isNight?5:2);
      const wx=x+8+c*15, wy=y+17+r*16;
      rect(ctx,wx,wy,7,8,isNight&&lit?'#e5cb8e':(lit?'rgba(209,224,189,.43)':'rgba(15,33,39,.35)'));
    }
    if(w>78) {
      rect(ctx,x+w*.47,y-8,5,8,'#526e66');
      rect(ctx,x+w*.47-4,y-10,13,3,'#809d83');
    }
    if(layer==='economy') {
      rect(ctx,x+4,y+h-15,w-12,5,'rgba(207,173,105,.7)');
    }
  }

  function renderCity(canvas, state, timestamp, layer='district') {
    if(!canvas) return;
    const rectBox=canvas.getBoundingClientRect();
    if(rectBox.width<5 || rectBox.height<5) return;
    const dpr=Math.min(window.devicePixelRatio||1,1.5);
    const cw=Math.max(1,Math.floor(rectBox.width*dpr)), ch=Math.max(1,Math.floor(rectBox.height*dpr));
    if(canvas.width!==cw || canvas.height!==ch) { canvas.width=cw; canvas.height=ch; }
    const ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx) return;
    ctx.setTransform(cw/W,0,0,ch/H,0,0);
    ctx.imageSmoothingEnabled=false;
    const progress=state.paused?state.dayProgress:state.dayProgress;
    const hour=(progress*24)%24;
    const night=hour<6 || hour>19.5;
    const colors=skyColors(hour);
    const sky=ctx.createLinearGradient(0,0,0,260);
    sky.addColorStop(0,colors[0]);sky.addColorStop(.58,colors[1]);sky.addColorStop(1,colors[2]);
    rect(ctx,0,0,W,H,colors[0]);ctx.fillStyle=sky;ctx.fillRect(0,0,W,260);
    // Matahari/bulan dan bintang berubah mengikuti jam dalam satu hari game.
    if(night) {
      ctx.fillStyle='rgba(225,235,213,.75)';
      for(let i=0;i<34;i++) { const sx=(i*83+27)%W, sy=(i*41+13)%155; rect(ctx,sx,sy,2,2); }
      ctx.fillStyle='#d6d5ba';ctx.beginPath();ctx.arc(805,58,13,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=colors[0];ctx.beginPath();ctx.arc(811,53,12,0,Math.PI*2);ctx.fill();
    } else {
      const sunX=120+Math.sin((hour/24)*Math.PI*2)*710;
      ctx.fillStyle='rgba(240,215,151,.16)';ctx.beginPath();ctx.arc(sunX,62,36,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#f2d99d';ctx.fillRect(sunX-8,54,16,16);
    }
    // Siluet perbukitan.
    ctx.fillStyle='#334f52';ctx.beginPath();ctx.moveTo(0,200);ctx.lineTo(115,155);ctx.lineTo(223,191);ctx.lineTo(335,145);ctx.lineTo(470,190);ctx.lineTo(588,154);ctx.lineTo(710,191);ctx.lineTo(834,157);ctx.lineTo(960,191);ctx.lineTo(960,256);ctx.lineTo(0,256);ctx.closePath();ctx.fill();
    rect(ctx,0,217,W,43,'#385b56');
    // Gedung dan kawasan komersial.
    buildings.forEach((b)=>drawBuilding(ctx,b,night,colors[3],layer));
    // Jalan raya dua lajur.
    rect(ctx,0,260,W,100,'#29393c');rect(ctx,0,258,W,5,'#718276');rect(ctx,0,355,W,5,'#718276');
    rect(ctx,0,267,W,4,'#3c4b4b');rect(ctx,0,350,W,4,'#3c4b4b');
    for(let x=0;x<W;x+=72) rect(ctx,x+((timestamp/65)%72),308,35,3,'#c3b27c');
    // Area trotoar dan taman.
    rect(ctx,0,236,W,6,'#68816b');rect(ctx,0,242,W,4,'#899987');
    trees.forEach((x,i)=>{
      const y=222+(i%2)*13;
      rect(ctx,x+4,y+11,4,14,'#5e5140');
      rect(ctx,x,y,13,14,i%2?'#6b9675':'#7da47b');rect(ctx,x+3,y-4,8,8,'#88ad80');
      if(night) rect(ctx,x+4,y+5,3,3,'#e0c98d');
    });
    // Pejalan kaki bergerak pada trotoar.
    walkers.forEach(w=>{
      w.x=(w.x+w.speed)%(W+25);
      const step=Math.sin(timestamp/150+w.phase)>0?1:0;
      rect(ctx,w.x,240+w.y%8,4,5,w.color);rect(ctx,w.x+1,236+w.y%8,3,4,'#d3b795');
      rect(ctx,w.x,245+w.y%8,2,4,'#243b3d');rect(ctx,w.x+2,245+step+w.y%8,2,4,'#243b3d');
    });
    // Kendaraan; pergerakan disajikan visual dan tidak mengubah kepadatan lalu lintas model ekonomi.
    cars.forEach(car=>{
      car.x=(car.x+car.speed*(layer==='mobility'?1.6:1))%(W+70);
      const y=car.lane?323:282;
      rect(ctx,car.x,y,car.width,9,car.color);rect(ctx,car.x+4,y-4,car.width-8,5,'#abc0b4');
      rect(ctx,car.x+3,y+7,4,3,'#18262b');rect(ctx,car.x+car.width-6,y+7,4,3,'#18262b');
      rect(ctx,car.lane?car.x:car.x+car.width-2,y+2,2,2,night?'#f4d38e':'#f2e4bd');
    });
    if(layer==='economy') {
      rect(ctx,0,0,W,H,'rgba(200,159,86,.09)');
      for(let i=0;i<6;i++){ const x=90+i*150;rect(ctx,x,190-(i%3)*18,7,45+(i%3)*18,'rgba(226,199,135,.48)'); }
    } else if(layer==='mobility') {
      rect(ctx,0,0,W,H,'rgba(110,158,194,.08)');
      for(let i=0;i<5;i++){const x=80+i*194;rect(ctx,x,269,2,76,'rgba(145,192,214,.65)');}
    }
    // Bayangan malam membuat gedung tetap terbaca.
    if(night) rect(ctx,0,0,W,H,'rgba(8,15,27,.22)');
    // Label pixel kecil untuk orientasi kota.
    ctx.fillStyle='rgba(235,243,225,.65)';ctx.font='9px monospace';ctx.fillText('ARUNIKA CENTRAL',17,202);
  }

  function renderLineChart(canvas, points, key, options={}) {
    if(!canvas) return;
    const box=canvas.getBoundingClientRect();if(box.width<5||box.height<5)return;
    const dpr=Math.min(window.devicePixelRatio||1,1.5), w=Math.max(1,Math.floor(box.width*dpr)),h=Math.max(1,Math.floor(box.height*dpr));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    const ctx=canvas.getContext('2d');if(!ctx)return;
    ctx.clearRect(0,0,w,h);
    const pad=7*dpr, plotW=w-pad*2, plotH=h-pad*2;
    ctx.lineWidth=1*dpr;ctx.strokeStyle='rgba(150,176,176,.13)';
    for(let i=0;i<4;i++){const y=pad+i*plotH/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-pad,y);ctx.stroke();}
    if(!points||points.length<2){ctx.fillStyle='#819497';ctx.font=`${10*dpr}px monospace`;ctx.fillText('Menunggu data simulasi…',pad,h/2);return;}
    const values=points.map(p=>Number(p[key])).filter(Number.isFinite);if(values.length<2)return;
    let min=Math.min(...values),max=Math.max(...values);if(max-min<.0001){min-=1;max+=1;}const margin=(max-min)*.16;min-=margin;max+=margin;
    const coords=values.map((v,i)=>({x:pad+(i/(values.length-1))*plotW,y:pad+(1-(v-min)/(max-min))*plotH}));
    const color=options.color||'#a6cc9c';
    const grad=ctx.createLinearGradient(0,pad,0,h-pad);grad.addColorStop(0,'rgba(159,195,142,.25)');grad.addColorStop(1,'rgba(159,195,142,0)');
    ctx.beginPath();coords.forEach((p,i)=>{if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);});ctx.lineTo(coords[coords.length-1].x,h-pad);ctx.lineTo(coords[0].x,h-pad);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
    ctx.beginPath();coords.forEach((p,i)=>{if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);});ctx.strokeStyle=color;ctx.lineWidth=2*dpr;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
    const last=coords[coords.length-1];ctx.fillStyle=color;ctx.beginPath();ctx.arc(last.x,last.y,3*dpr,0,Math.PI*2);ctx.fill();
  }

  window.CityRenderer={renderCity,renderLineChart};
})();
