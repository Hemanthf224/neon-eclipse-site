// Nearby agents decide at 10 Hz. Positions and steering interpolate every frame.
const cap=(x,a,b)=>Math.max(a,Math.min(b,x))
const approach=(a,b,n)=>a+cap(b-a,-n,n)
export function street(traffic,people,rides){
 let next=0,alarm=-10,horn=-10,origin={x:0,z:0},local=[]
 for(let a of [...people,...traffic]){
 a.sign=Math.sign(a.rate);a.limit=Math.abs(a.rate);a.v=a.rate;a.goal=a.rate;a.bias=a.offset=a.phase=0;a.flee=0
 }
 function signal(type,p,t){
 if(type==='horn')horn=t
 else{alarm=t;origin={x:p.x,z:p.z}}
 next=0}
 function think(p,ride,speed,yaw,t){
 if(!p||t<next)return
 next=t+.10
 let moving=!!ride,beep=t-horn<1.45,noise=t-alarm<2.6
 let vx=moving?-Math.sin(yaw)*speed:0,vz=moving?-Math.cos(yaw)*speed:0
 local.length=0
 for(let a of traffic){
 let along=a.axis?p.x:p.z,across=a.axis?p.z:p.x
 if(Math.abs(a.u-along)>62||Math.abs(a.lane-across)>35){
 a.goal=a.rate;a.bias=0;continue}
 local.push(a)
 let d=(along-a.u)*a.sign,lat=across-a.lane,rel=(a.axis?vx:vz)*a.sign
 let lead=d>0&&d<28,side=Math.abs(lat-a.offset),blocked=side<(moving?2.1:1.44)
 let pull=beep&&Math.abs(d)<26&&side<5
 let fear=noise&&Math.hypot((a.axis?origin.x:origin.z)-a.u,(a.axis?origin.z:origin.x)-a.lane)<26
 let goal=a.limit,bias=0
 if(lead&&blocked){
 let gap=d-(moving?5.4:3.3)
 goal=Math.min(goal,Math.max(0,gap*.76+Math.max(0,rel)*.7))
 if(d<13&&Math.abs(rel)<2)bias=lat>=0?-1.1:1.1
 }
 if(pull||fear){
 let edge=Math.sign(a.lane-Math.round(a.lane/40)*40)
 bias=lat*edge>.13?-edge*2.22:edge*2.22
 if(pull&&d>0&&d<9&&side<2.12)goal=0
 goal=Math.min(goal,pull?2.4:4)
 }
 if(d<0&&d>-18&&moving&&side<2.1&&rel>a.limit+1){
 bias=(lat>0?-1:1)*2.12
 }
 for(let parked of rides){
 if(parked===ride)continue
 let q=parked.position,dist=((a.axis?q.x:q.z)-a.u)*a.sign
 let off=(a.axis?q.z:q.x)-a.lane
 if(dist<18&&dist> -5&&Math.abs(off)<2.1){bias=off>=0?-2:2;goal=Math.min(goal,6)}
 }
 a.bias=bias;a.goal=goal*a.sign
 }
 for(let a of local)for(let b of local){
 if(a===b||a.lane!==b.lane||a.axis!==b.axis)continue
 let gap=(b.u-a.u)*a.sign
 if(gap>0&&gap<19)a.goal=a.sign*Math.min(Math.abs(a.goal),Math.max(0,(gap-5.5)*.8+Math.abs(b.v)*.65))}
 for(let a of people){
 let dx=(a.axis?a.u:a.lane+a.offset)-p.x,dz=(a.axis?a.lane+a.offset:a.u)-p.z
 let dist=dx*dx+dz*dz
 if(dist>32*32){a.goal=a.rate;a.bias=0;a.mode='Walk';a.face=a.axis?a.sign*Math.PI/2:a.sign>0?0:Math.PI;continue}
 let away=a.axis?dx:dz,cross=a.axis?dz:dx
 let run=noise&&Math.hypot(dx+p.x-origin.x,dz+p.z-origin.z)<23
 let eta=cap((vx*dx+vz*dz)/(speed*speed+.01),0,1.2)
 let danger=moving&&Math.abs(speed)>2&&Math.hypot(dx-vx*eta,dz-vz*eta)<3
 if(run||danger||beep&&dist<135){
 if(t>a.flee)a.dir=Math.sign(away)||a.sign
 a.flee=t+(run?2.4:1.25)
 }
 let fleeing=t<a.flee,close=dist<3.6
 let look=dist<11&&!fleeing&&!moving&&!close
 a.goal=fleeing?a.dir*4.45:look?0:a.rate
 let curb=Math.round(a.lane/40)*40
 a.bias=close||fleeing?cap(a.lane+((cross>=0)?1.24:-1.24),curb+(a.lane>curb?5.48:-7.08),curb+(a.lane>curb?7.08:-5.48))-a.lane:0
 a.mode=fleeing?'Run':look?'Idle':'Walk'
 a.face=look?Math.atan2(-dx,-dz):a.axis?Math.sign(a.goal)*Math.PI/2:a.goal>0?0:Math.PI
 }
 }
 function step(a,dt,isPed){
 a.v=approach(a.v,a.goal,dt*(isPed?14:Math.abs(a.goal)<Math.abs(a.v)?12:3.5))
 let lateral=cap((a.bias-a.offset)*3,-3,3)
 a.offset+=lateral*dt;a.u+=a.v*dt
 if(a.u>242)a.u-=484;if(a.u< -242)a.u+=484
 if(isPed){
 a.phase+=dt*(a.mode==='Run'?1.26:a.mode==='Idle'?.83:Math.max(.4,Math.abs(a.v)*.76))
 let d=(a.face??a.g.rotation.y)-a.g.rotation.y
 a.g.rotation.y+=cap(Math.atan2(Math.sin(d),Math.cos(d)),-dt*7,dt*7)
 }else{
 a.g.rotation.y=(a.axis?-a.sign*Math.PI/2:a.sign>0?Math.PI:0)+(a.axis?-1:1)*a.sign*lateral*.046
 a.g.userData.roll?.(dt,Math.abs(a.v),lateral*.14)
 a.g.userData.braking=Math.abs(a.v)<a.limit*.75||Math.abs(a.goal)<Math.abs(a.v)-1
 }
 }
 function contact(x,z,ride){
 let bike=ride?.userData.body
 for(let a of local){
 let ahead=(a.axis?x:z)-a.u,lateral=(a.axis?z:x)-a.lane-a.offset
 if(Math.abs(ahead)<(bike?2.55:3.62)&&Math.abs(lateral)<(bike?1.13:1.72))return a}
 return null}
 return {think,step,signal,contact}
}
