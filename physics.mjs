export const LIMITS=[60,80,100,120,140,160,180,210];
export const CARS=[{name:'Ferrari-inspired GT',kind:'gt',max:210,accel:32,brake:100,width:1.95,length:4.4,height:1.2,handling:1.7},{name:'Jaguar-inspired coupe',kind:'coupe',max:205,accel:27,brake:92,width:1.9,length:4.5,height:1.35,handling:1.6},{name:'Supercar V12',kind:'super',max:210,accel:35,brake:105,width:2.0,length:4.4,height:1.15,handling:1.8},{name:'Luxury SUV',kind:'suv',max:180,accel:21,brake:82,width:2.05,length:4.9,height:1.85,handling:1.35},{name:'Heavy pickup truck',kind:'pickup',max:165,accel:18,brake:74,width:2.15,length:5.4,height:1.9,handling:1.15},{name:'Cargo truck',kind:'truck',max:125,accel:12,brake:65,width:2.45,length:7.0,height:2.8,handling:.95}];
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function controls(p,car,input,level,dt){p.speed=clamp(p.speed+(input.brake?-car.brake:input.throttle?car.accel:-7)*dt,0,Math.min(car.max,LIMITS[level]));p.x=clamp(p.x+input.steer*car.handling*dt*Math.min(1,p.speed/10),-6+car.width/2,6-car.width/2);}
export function launch(p){if(p.y>0||p.speed<50)return false;p.vy=4.7+p.speed/70;p.y=.04;return true;}
export function gravity(p,dt){if(p.y<=0&&p.vy<=0)return false;p.y+=p.vy*dt;p.vy-=9.81*dt;if(p.y<=0){p.y=0;p.vy=0;return true;}return false;}
export function overlap(p,car,o){return Math.abs(p.x-o.x)<(car.width+o.width)/2&&Math.abs(o.gap)<(car.length+o.length)/2&&p.y<o.height;}
export function advance(o,speed,dt){o.gap+=((o.speed||0)-speed)/3.6*dt;}
