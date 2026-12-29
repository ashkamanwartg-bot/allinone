// The two diagrams always have identical reference units.
const ink='#161a3a'
function picture(f,j,scene){
 const [a,b]=f,color=j?'#00a6a0':'#ff4f5e'
 const slice=Array.from({length:b},(_,i)=>{
 const fill=i<a?color:'#fffdf5'
 if(scene==='time') {
 const angle=2*Math.PI/b,x=68+55*Math.sin(angle),y=68-55*Math.cos(angle)
 return `<path transform="rotate(${360*i/b} 68 68)" d="M68 68V13 A55 55 0 0 1 ${x} ${y} Z" fill="${fill}"/>`
 }
 if(scene==='cup')return `<rect x="30" y="${120-(i+1)*104/b}" width="74" height="${104/b}" fill="${fill}"/>`
 return `<rect x="${10+i*116/b}" y="${scene==='sheet'?14:52}" width="${116/b}" height="${scene==='sheet'?108:32}" fill="${fill}"/>`
 }).join('')
 const details={time:'<circle cx="68" cy="68" r="4" fill="#161a3a"/>',cup:'<path d="M104 28h12q15 0 15 15v26q0 15-15 15h-12M21 15h96" fill="none" stroke-width="5"/>',ruler:'<path d="M10 98H126M10 92v12M126 92v12" stroke-width="3"/>',sheet:'<path d="M14 122v5h118V19" fill="none" stroke-width="4"/>'}
 return `<svg viewBox="0 0 140 140" aria-label="${a} of ${b} equal parts shaded" role="img" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round">${slice}${details[scene]}</svg>`
}
export function storyImage(q){
 const style=['time','ruler','time','cup','time','ruler','time','time','sheet','ruler'][+q.story]
 return `<div class="picture">${picture(q.a,0,style)}${picture(q.b,1,style)}</div>`
}
