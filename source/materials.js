import * as T from 'three'
import roadURL from './worn_asphaltDiffuse.jpg'
import normalURL from './worn_asphaltnor_gl.jpg'
import wallURL from './concrete_wall_004Diffuse.jpg'
import tileURL from './concrete_tile_facadeDiffuse.jpg'
import paverURL from './rectangular_pavingDiffuse.jpg'
import stoneURL from './rectangular_facade_tilesDiffuse.jpg'
import facesURL from './faces.png'
let faces
const texture=(w,h,draw)=>{
 const cv=document.createElement('canvas');cv.width=w;cv.height=h
 draw(cv.getContext('2d'))
 let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;return t}
export function portrait(original,i){
 const id=[0,1,2,3,1][i],size=faces.width/2
 let map=texture(1024,512,a=>{
 a.drawImage(original.image,0,0,1024,512)
 let layer=document.createElement('canvas');layer.width=1024;layer.height=512
 let b=layer.getContext('2d')
 b.drawImage(faces,id%2*size+4,Math.floor(id/2)*size+4,size-8,size-8,372,198,280,231)
 b.globalCompositeOperation='destination-in'
 b.save();b.translate(512,302);b.scale(1.22,1.07)
 let mask=b.createRadialGradient(0,0,65,0,0,114)
 mask.addColorStop(0,'white');mask.addColorStop(.47,'#fffffff7');mask.addColorStop(1,'#ffffff00')
 b.fillStyle=mask;b.fillRect(-130,-130,260,260);b.restore()
 a.drawImage(layer,0,0)
 })
 map.flipY=false;map.anisotropy=2;return map
}
export async function surfaces(){
 let [asphalt,normal,wall,tile,paver,stone,atlas]=await Promise.all([roadURL,normalURL,wallURL,tileURL,paverURL,stoneURL,facesURL].map(url=>new T.TextureLoader().loadAsync(url)))
 faces=atlas.image
 for(let t of [asphalt,normal,wall,tile,paver,stone]){
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(t!==normal)t.colorSpace=T.SRGBColorSpace}
 let seed=301;function r(){seed=(seed*16807)%2147483647;return seed/2147483647}
 const facades=[tile,wall,stone,wall].map((t,k)=>{
 let map=texture(512,1024,a=>{
 for(let q=0;q<2;q++)a.drawImage(t.image,0,512*q,512,512)
 a.fillStyle=['#0c1b32c9','#0c1228dc','#171a2cc5','#182137d9'][k];a.fillRect(0,0,512,1024)
 let w=[128,64,128,85.34][k],h=128
 for(let j=0;j<8;j++)for(let i=0;i<512;i+=w){
 let x=i+(k===1?2:8),y=j*h+8,W=w-(k===1?4:16),H=k===2?68:98
 a.fillStyle='#060916';a.fillRect(x-3,y-3,W+6,H+6)
 let on=r()>.68
 let tint=r()>.5?'#ffd196':'#7ad6ff'
 let grad=a.createLinearGradient(x,y,x,y+H)
 grad.addColorStop(0,on?tint:'#253656');grad.addColorStop(1,on?'#343449':'#0e172f')
 a.fillStyle=grad;a.fillRect(x,y,W,H)
 // Bake each office into the existing atlas once at load.
 a.save();a.beginPath();a.rect(x,y,W,H);a.clip()
 const floor=y+H*.81,mid=x+W*.5
 a.fillStyle='#07132aac';a.fillRect(x,floor,W,H)
 a.fillStyle='#0b12295c';a.beginPath();a.moveTo(x,y);a.lineTo(x+W*.18,y+13);a.lineTo(x+W*.18,floor-7);a.lineTo(x,floor);a.fill()
 if(on){
  a.fillStyle='#fffbe8da';a.fillRect(x+W*.23,y+11,W*.54,2)
  a.fillStyle='#ffffff66';a.fillRect(x+W*.31,y+17,W*.38,1)
 }
 for(let n=0;n<3;n++){
  let dx=x+W*(.06+n*.32),dw=W*.24
  a.fillStyle='#091224cf';a.fillRect(dx,floor-18,dw,3);a.fillRect(dx+2,floor-16,2,16)
  a.fillRect(dx+2,floor-30,dw*.7,9);a.fillRect(dx+dw*.35,floor-22,2,5)
  if(on&&n===1){a.fillStyle='#8cf4ff99';a.fillRect(dx+3,floor-29,dw*.7-2,7)}
 }
 let slats=Math.floor(r()*14)
 for(let n=0;n<slats;n++){
  a.fillStyle='#0a162b88';a.fillRect(x,y+n*4,W,3)
  a.fillStyle='#bbdfff33';a.fillRect(x,y+n*4,W,1)
 }
 let gloss=a.createLinearGradient(x,y,x+W,y+H*.45)
 gloss.addColorStop(0,'#779dda05');gloss.addColorStop(.46,'#82bdff32');gloss.addColorStop(.47,'#537dad18');gloss.addColorStop(1,'#11244526')
 a.fillStyle=gloss;a.fillRect(x,y,W,H)
 let glow=a.createLinearGradient(x,y+H*.4,x,y+H)
 glow.addColorStop(0,'#10163300');glow.addColorStop(1,k%2?'#ff27812e':'#16cbff30')
 a.fillStyle=glow;a.fillRect(x,y,W,H)
 a.fillStyle='#091324';a.fillRect(mid-2,y,4,H);a.fillRect(x,y+H*.73,W,4)
 a.fillStyle='#9dbce277';a.fillRect(mid+2,y,1,H);a.fillRect(x,y+H*.73+4,W,1)
 a.restore()
 a.fillStyle='#9da9bd66';a.fillRect(x-3,y+H+3,W+6,2)
 }})
 return new T.MeshBasicMaterial({map})})
 let shops=[wall,tile,stone].map((t,k)=>{
 let map=texture(2048,256,a=>{
 for(let i=0;i<8;i++)a.drawImage(t.image,i*256,0,256,256)
 a.fillStyle='#10203880';a.fillRect(0,0,2048,256)
 for(let i=0;i<8;i++){
 let x=i*256+12
 a.fillStyle='#060e16';a.fillRect(x,11,232,230)
 if((k+i)%4===0){
 a.globalAlpha=.38;a.drawImage(wall.image,x+3,18,226,218);a.globalAlpha=1
 for(let j=16;j<240;j+=7){a.fillStyle='#050916';a.fillRect(x+3,j,226,2);a.fillStyle='#7891ae';a.fillRect(x+3,j+2,226,1)}
 continue}
 let col=['#ffad6c','#80cfff','#ff6688'][k]
 let g=a.createLinearGradient(0,20,0,241);g.addColorStop(0,col);g.addColorStop(.4,'#293144');g.addColorStop(1,'#080c19');a.fillStyle=g;a.fillRect(x+4,15,224,219)
 a.fillStyle='#1c2436';a.beginPath();a.moveTo(x+4,15);a.lineTo(x+42,78);a.lineTo(x+42,210);a.lineTo(x+4,233);a.fill()
 for(let j=0;j<3;j++){
 a.fillStyle='#181826';a.fillRect(x+44,105+j*34,180,6)
 for(let n=0;n<21;n++){
 a.fillStyle=['#cf9563','#8ca7be','#302632','#40688a','#ffbbbb'][Math.floor(r()*5)]
 let h=8+r()*19;a.fillRect(x+46+n*8,105+j*34-h,4+r()*4,h)}
 }
 a.fillStyle='#fff6da';a.fillRect(x+35,36,160,5);a.fillRect(x+62,59,106,3)
 a.fillStyle='#12213a66';a.fillRect(x,15,232,225)
 a.fillStyle='#111827';a.fillRect(x+72,14,7,224);a.fillRect(x+156,14,7,224);a.fillRect(x,49,232,6)
 a.fillStyle='#bac7d3';a.fillRect(x+146,136,3,32)}
 let shade=a.createLinearGradient(0,0,0,256)
 shade.addColorStop(0,'#00081ae6');shade.addColorStop(.34,'#06103011');shade.addColorStop(1,'#000712b8')
 a.fillStyle=shade;a.fillRect(0,0,2048,256)})
 return new T.MeshBasicMaterial({map})})
 let pavement=texture(1536,1536,a=>{
 a.scale(1.5,1.5);for(let i=0;i<4;i++)for(let j=0;j<4;j++)a.drawImage(paver.image,i*256,j*256,256,256)
 a.fillStyle='#0e192da6';a.fillRect(0,0,1024,1024)
 for(let i=0;i<4;i++){
 let shadow=a.createLinearGradient(0,0,0,78);shadow.addColorStop(0,'#04071a11');shadow.addColorStop(.8,'#010513e8');shadow.addColorStop(1,'#03091cff')
 a.fillStyle=shadow;a.fillRect(0,0,1024,78)
 for(let x of [159,865]){
 let l=a.createRadialGradient(x,0,0,x,0,120);l.addColorStop(0,'#ffb36a85');l.addColorStop(1,'#ffc07400');a.fillStyle=l;a.fillRect(x-120,0,240,120)
 a.fillStyle='#040918c0';a.beginPath();a.moveTo(x-4,8);a.lineTo(x+4,8);a.lineTo(x+37,72);a.lineTo(x+22,72);a.fill()}
 a.translate(1024,0);a.rotate(Math.PI/2)}})
 let sidewalk=new T.MeshBasicMaterial({map:pavement})
 wall.repeat.set(5,1)
 let cladding=new T.MeshLambertMaterial({map:wall,color:0x566786})
 return {asphalt,normal,shops,facades,sidewalk,cladding}
}
