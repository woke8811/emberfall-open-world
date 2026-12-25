
export const WORLD={w:3200,h:2400};
export const landmarks=[
 {name:"Ember Village",x:420,y:420,kind:"village"},{name:"Sunspire Tower",x:2600,y:380,kind:"tower"},
 {name:"Mist Lake",x:1500,y:1150,kind:"lake"},{name:"Old Bridge",x:1500,y:900,kind:"bridge"},
 {name:"Dragon Ruins",x:2750,y:1900,kind:"ruins"},{name:"Harbor",x:500,y:2050,kind:"harbor"},
 {name:"Pine Forest",x:900,y:1600,kind:"forest"},{name:"Crystal Cave",x:2300,y:1400,kind:"cave"}];
export const shards=Array.from({length:24},(_,i)=>({x:200+((i*337)%2800),y:200+((i*521)%2000),got:false}));
export const villagers=[{name:"Mira",x:460,y:450,line:"Follow the golden route to Sunspire."},{name:"Captain Rho",x:540,y:2020,line:"Press E at the dock to sail."},{name:"Elder Bram",x:430,y:390,line:"Collect 8 ember shards to open the ruins."}];
export function terrainAt(x,y){const d=Math.hypot(x-1500,y-1150);if(d<360)return"water";if(x>700&&x<1250&&y>1350&&y<1900)return"forest";if(y<260)return"mountain";return"grass";}
