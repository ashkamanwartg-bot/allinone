export const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
export const lcm=(a,b)=>a/gcd(a,b)*b
export function reduce([n,d]){if(!Number.isSafeInteger(n)||!(d>0)||!Number.isSafeInteger(d))throw Error('Invalid fraction');const k=gcd(n,d);return [n/k,d/k]}
export const combine=([a,b],[c,d],sign=1)=>reduce([a*d+sign*b*c,b*d])
export const cmp=([a,b],[c,d])=>Math.sign(a*d-c*b)
export const count=([a,b],d)=>a*d/b
export const total=parts=>parts.reduce((v,p)=>combine(v,p),[0,1])
export const name=f=>f[1]===1?String(f[0]):f.join('/')
export const mixed=([a,b])=>(a>b&&a%b?Math.floor(a/b)+' '+name([a%b,b]):name([a,b]))
export function parse(s){
 s=String(s).trim().replace(/⁄/g,'/').replace(/\s*\/\s*/g,'/')
 let m=s.match(/^(?:(\d{1,3})\s+)?(\d{1,5})\/(\d{1,5})$/)
 if(m&&+m[3])return [(+m[1]||0)*m[3]+ +m[2],+m[3]]
 if(/^(?:\d{1,4}(?:\.\d{0,6})?|\.\d{1,6})$/.test(s))return [Number(s.replace('.','')),10**(s.split('.')[1]||'').length]
 return null
}
export const spoken=([a,b])=>b===1?String(a):a+' '+(b===2?(a===1?'half':'halves'):({3:'third',4:'quarter',5:'fifth',6:'sixth',7:'seventh',8:'eighth',9:'ninth',10:'tenth',11:'eleventh',12:'twelfth',15:'fifteenth',18:'eighteenth',20:'twentieth',24:'twenty fourth',30:'thirtieth',36:'thirty sixth',40:'fortieth',56:'fifty sixth',60:'sixtieth'}[b]||b+'th')+(a===1?'':'s'))
export const speakText=s=>s.replace(/(\d+)\/(\d+)/g,(_,a,b)=>spoken([+a,+b])).replaceAll('+',' plus ').replaceAll('−',' minus ').replaceAll('=',' equals ').replaceAll('□','blank')
export const fmt=s=>String(s).replace(/(\d+)\/(\d+)/g,(_,a,b)=>`<span class="frac" role="img" aria-label="${spoken([+a,+b])}"><b>${a}</b><b>${b}</b></span>`)
export const eq=([a,b])=>`<span class="red">${fmt(name(a))}</span> + <span class="sea">${fmt(name(b))}</span>`
export function working({a,b,kind}){
 const d=lcm(a[1],b[1]),x=count(a,d),y=count(b,d),z=combine(a,b)
 if(kind==='missing')return [`Cut a whole into ${d} equal parts.`,`${name(z)} = ${x+y}/${d}. Take away ${name(a)} = ${x}/${d}.`,`${x+y}/${d} − ${x}/${d} = ${y}/${d} = ${name(b)}.`]
 return [`Use ${d} equal spaces per whole. Both pieces end on marks.`,`${name(a)} = ${x}/${d} and ${name(b)} = ${y}/${d}.`,`${x}/${d} + ${y}/${d} = ${x+y}/${d}${x+y===z[0]&&z[1]===d?'':' = '+name(z)}${z[0]>z[1]&&z[1]>1?' = '+mixed(z):''}.`]
}
