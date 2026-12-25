import {WORLD,landmarks,shards,villagers,terrainAt} from "./world.js";
const cv=document.getElementById("game"),ctx=cv.getContext("2d"),questEl=document.getElementById("quest");
const player={x:420,y:460,speed:3.4,vehicle:null};const keys={};let showMap=false,msg="Talk to Elder Bram in Ember Village.",time=0.35,won=false;
addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==="m")showMap=!showMap;if(e.key.toLowerCase()==="e")interact();});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
function interact(){
 for(const v of villagers)if(Math.hypot(player.x-v.x,player.y-v.y)<70){msg=v.name+": "+v.line;return;}
 if(Math.hypot(player.x-500,player.y-2050)<120){player.vehicle=player.vehicle?null:"boat";msg=player.vehicle?"Sailing! Cross Mist Lake faster.":"Docked.";return;}
 if(Math.hypot(player.x-420,player.y-420)<120){player.vehicle=player.vehicle?null:"cart";msg=player.vehicle?"Cart hitched. Roads are faster.":"Cart parked.";}
}
function update(){
 time=(time+0.00035)%1;let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
 let dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 const len=Math.hypot(dx,dy)||1;dx/=len;dy/=len; // diagonal is not faster than straight
 const sp=player.speed*(keys.shift?1.7:1)*(player.vehicle?2.1:1);
 const nx=Math.max(20,Math.min(WORLD.w-20,player.x+dx*sp)),ny=Math.max(20,Math.min(WORLD.h-20,player.y+dy*sp));
 const t=terrainAt(nx,ny);
 if(t!=="water"||player.vehicle==="boat"||Math.abs(ny-900)<45){player.x=nx;player.y=ny;}
 for(const s of shards)if(!s.got&&Math.hypot(player.x-s.x,player.y-s.y)<34){s.got=true;msg="Ember shard collected "+shards.filter(x=>x.got).length+"/24";}
 const got=shards.filter(s=>s.got).length;
 if(!won&&got>=8&&Math.hypot(player.x-2750,player.y-1900)<90){won=true;msg="The ruins open. Emberfall is saved!";}
 questEl.textContent=(won?"Quest complete: Emberfall is saved with "+got+"/24 shards.":got<8?"Quest: collect ember shards "+got+"/8, then reach Dragon Ruins.":"Quest: enter Dragon Ruins in the southeast!")+" "+msg;
}
function draw(){
 update();const camX=Math.max(0,Math.min(WORLD.w-cv.width,player.x-cv.width/2)),camY=Math.max(0,Math.min(WORLD.h-cv.height,player.y-cv.height/2));
 ctx.fillStyle="#87b56b";ctx.fillRect(0,0,cv.width,cv.height);
 ctx.save();ctx.translate(-camX,-camY);
 ctx.fillStyle="#4a90c2";ctx.beginPath();ctx.ellipse(1500,1150,360,300,0,0,7);ctx.fill();
 ctx.strokeStyle="#c9a86a";ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(420,420);ctx.lineTo(1500,900);ctx.lineTo(2600,380);ctx.moveTo(420,420);ctx.lineTo(500,2050);ctx.lineTo(2750,1900);ctx.stroke();
 for(let i=0;i<260;i++){const x=(i*397)%WORLD.w,y=(i*613)%WORLD.h;ctx.fillStyle=terrainAt(x,y)==="forest"?"#2d6a35":"#5d9c52";ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill();}
 for(const l of landmarks){ctx.fillStyle="#7a4a21";ctx.fillRect(l.x-24,l.y-24,48,48);ctx.fillStyle="#fff";ctx.font="bold 15px system-ui";ctx.textAlign="center";ctx.fillText(l.name,l.x,l.y-34);}
 for(const s of shards)if(!s.got){ctx.fillStyle="#ffb347";ctx.beginPath();ctx.arc(s.x,s.y,9,0,7);ctx.fill();}
 for(const v of villagers){ctx.fillStyle="#ffe08a";ctx.beginPath();ctx.arc(v.x,v.y,13,0,7);ctx.fill();ctx.fillStyle="#222";ctx.fillText(v.name,v.x,v.y-18);}
 ctx.fillStyle="#d33";ctx.beginPath();ctx.arc(player.x,player.y,16,0,7);ctx.fill();ctx.fillStyle="#fff";ctx.fillText(player.vehicle?player.vehicle:"You",player.x,player.y-22);
 ctx.restore();
 const night=Math.max(0,Math.sin((time-0.25)*Math.PI*2))*-0.45+0.25;ctx.fillStyle=`rgba(10,10,50,${Math.max(0,night)})`;ctx.fillRect(0,0,cv.width,cv.height);
 // minimap with route
 ctx.fillStyle="rgba(0,0,0,.55)";ctx.fillRect(cv.width-190,12,178,138);ctx.strokeStyle="#ffd76a";ctx.beginPath();
 landmarks.forEach((l,i)=>{const x=cv.width-190+l.x/WORLD.w*178,y=12+l.y/WORLD.h*138;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();
 ctx.fillStyle="#f44";ctx.beginPath();ctx.arc(cv.width-190+player.x/WORLD.w*178,12+player.y/WORLD.h*138,4,0,7);ctx.fill();
 // compass arrow to the nearest uncollected shard (or the ruins once 8 are held)
 const gotNow=shards.filter(s=>s.got).length;
 const target=won?null:gotNow>=8?{x:2750,y:1900}:shards.filter(s=>!s.got).sort((a,b)=>Math.hypot(player.x-a.x,player.y-a.y)-Math.hypot(player.x-b.x,player.y-b.y))[0];
 if(target){const ang=Math.atan2(target.y-player.y,target.x-player.x);ctx.save();ctx.translate(cv.width/2,44);ctx.rotate(ang);ctx.fillStyle="#ffd76a";ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(-10,-8);ctx.lineTo(-10,8);ctx.closePath();ctx.fill();ctx.restore();}
 if(showMap){ctx.fillStyle="rgba(0,0,0,.75)";ctx.fillRect(120,70,720,460);ctx.fillStyle="#fff";ctx.font="bold 24px system-ui";ctx.fillText("Emberfall Map — landmarks and quest route",160,115);
  landmarks.forEach(l=>{const x=140+l.x/WORLD.w*680,y=140+l.y/WORLD.h*360;ctx.fillStyle="#ffd76a";ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill();ctx.fillStyle="#fff";ctx.font="15px system-ui";ctx.fillText(l.name,x+10,y);});}
 requestAnimationFrame(draw);
}
draw();
