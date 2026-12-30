'use strict';
// Small, bounded expression and statement interpreter for the seven practice tasks.
// No dynamic code execution or access to host objects.
function runLuau(src){
 let pos=0,line=1,budget=6000,token=[],at=0,out=[],depth=0;
 const fail=(msg,n=token[at]?.line||line)=>{throw Error('Line '+n+' · '+msg)};
 if(src.length>4000)fail('Try a shorter script.');
 const lexer=/[ \t\r\n]+|--[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|[a-zA-Z_]\w*|\d+(?:\.\d+)?|\+=|-=|\*=|\/=|==|~=|>=|<=|\.\.|[+\-*\/%=(){}\[\],#<>;]/y;
 while(pos<src.length){
  lexer.lastIndex=pos;
  let word=lexer.exec(src)?.[0];
  if(!word)fail('Check quotation marks or try a simpler expression. Use Studio for game objects.');
  if(!/^\s|^--/.test(word))token.push({word,line});
  line+=word.split('\n').length-1;pos=lexer.lastIndex;
 }
 token.push({word:'<end>',line});
 const peek=()=>token[at].word, eat=w=>peek()===w&&!!token[at++],
 need=w=>{if(!eat(w))fail('Expected '+w+' here.')},
 name=()=>{if(!/^[a-zA-Z_]/.test(peek()))fail('Give the variable a name.');return token[at++].word},
 limit=n=>{if(--budget<0)fail('That took too many steps. Try smaller numbers.',n)},
 num=(v,n)=>{if(typeof v!=='number'||!Number.isFinite(v))fail('Use a number here.',n);return v},
 str=v=>v===null?'nil':Array.isArray(v)?'table':typeof v==='function'?'function':String(v),
 yes=v=>v!==false&&v!==null,
 get=(s,k,n)=>{for(;s;s=s.outer)if(s.vals.has(k))return s.vals.get(k);fail('Check the name “'+k+'”. For game objects use Studio.',n)},
 scope=outer=>({outer,vals:new Map()});
 const prec=new Map([['or',1],['and',2],['==',3],['~=',3],['>',3],['<',3],['>=',3],['<=',3],['..',4],['+',5],['-',5],['*',6],['/',6],['%',6]]);
 function op(x,a,b,n){
  if(x==='==')return a===b;if(x==='~=')return a!==b;
  if(x==='..'){let t=str(a)+str(b);if(t.length>4000)fail('Text got too long.',n);return t}
  if(['>=','<=','>','<'].includes(x)){
   if(typeof a!==typeof b||!['number','string'].includes(typeof a))fail('Compare two numbers or two strings.',n);
   return x==='>'?a>b:x==='<'?a<b:x==='>='?a>=b:a<=b;
  }
  num(a,n);num(b,n);if((x==='/'||x==='%')&&!b)fail('Try a divisor other than zero.',n);
  return num(x==='+'?a+b:x==='-'?a-b:x==='*'?a*b:x==='/'?a/b:a-Math.floor(a/b)*b,n);
 }
 function list(close,parse){
  const arr=[];if(!eat(close)){do{arr.push(parse())}while(eat(','));need(close)}return arr;
 }
 function expr(min=1){
  const {word:w,line:n}=token[at];let f;
  if(++depth>65)fail('Try fewer levels of brackets.');
  if(eat('(')){f=expr();need(')')}
  else if(eat('{')){const items=list('}',()=>expr());f=s=>items.map(i=>i(s))}
  else if(eat('-')||eat('not')||eat('#')){
   let a=expr(7);
   f=s=>{const v=a(s);if(w==='-')return -num(v,n);if(w==='not')return !yes(v);
    if(typeof v==='string')return new TextEncoder().encode(v).length;
    if(!Array.isArray(v))fail('Use # with a list or text.',n);return v.length};
  }else if(/^\d/.test(w)){at++;f=()=>num(Number(w),n)}
  else if(/^["']/.test(w)){at++;f=()=>w.slice(1,-1).replace(/\\(n|t|\\|"|')/g,(_,ch)=>ch==='n'?'\n':ch==='t'?'\t':ch)}
  else if(eat('true')||eat('false')||eat('nil'))f=()=>w==='nil'?null:w==='true';
  else{const k=name();f=s=>get(s,k,n)}
  while(true){
   const left=f;
   if(eat('[')){
    const index=expr();need(']');f=s=>{const a=left(s);if(!Array.isArray(a))fail('Use brackets with a list.',n);return a[num(index(s),n)-1]??null};
   }else if(eat('(')){
    const args=list(')',()=>expr());f=s=>{limit(n);const fn=left(s);if(typeof fn!=='function')fail('Call a function by its name.',n);return fn(args.map(k=>k(s)))};
   }else{
    const x=peek(),p=prec.get(x);if(!p||p<min)break;at++;
    const right=expr(p+(x==='..'?0:1));
    f=s=>{let a=left(s);return x==='and'?(yes(a)?right(s):a):x==='or'?(yes(a)?a:right(s)):op(x,a,right(s),n)};
   }
  }
  depth--;return f;
 }
 function block(){
  const body=[];
  if(++depth>55)fail('Too many nested blocks.');
  while(!['end','else','<end>'].includes(peek())){
   let n=token[at].line,fn;
   if(eat(';'))continue;
   const local=eat('local');
   if(eat('function')){
    const k=name();need('(');const params=list(')',name),bodyFn=block();need('end');
    fn=s=>{s.vals.set(k,args=>{const inner=scope(s);params.forEach((p,i)=>inner.vals.set(p,args[i]??null));return bodyFn(inner)?.value??null})};
   }else if(!local&&eat('if')){
    const cond=expr();need('then');const a=block(),b=eat('else')?block():()=>{};need('end');
    fn=s=>(yes(cond(s))?a:b)(scope(s));
   }else if(!local&&eat('for')){
    const k=name();need('=');const start=expr();need(',');const end=expr(),step=eat(',')?expr():()=>1;
    need('do');const loop=block();need('end');
    fn=s=>{
     let i=num(start(s),n),stop=num(end(s),n),inc=num(step(s),n);
     if(!inc)fail('A loop step cannot be zero.',n);
     for(;inc>0?i<=stop:i>=stop;i+=inc){
      limit(n);const inner=scope(s);inner.vals.set(k,i);let result=loop(inner);if(result)return result;
     }
    };
   }else if(!local&&eat('return')){
    const value=expr();fn=s=>({value:value(s)});
   }else if(local||['=','+=','-=','*=','/='].includes(token[at+1]?.word)){
    const k=name(),x=peek();if(local&&x!=='=')fail('Use = to give the variable a value.');at++;
    const value=expr();fn=s=>{
     const v=value(s);let target=s;
     if(!local)while(target.outer&&!target.vals.has(k))target=target.outer;
     target.vals.set(k,x==='='?v:op(x[0],get(s,k,n),v,n));
    };
   }else{
    if(token[at+1]?.word!=='(')fail('Try print(...), an assignment, if, for or a function.');
    const call=expr();fn=s=>{call(s)};
   }
   body.push({fn,n});
  }
  depth--;
  return s=>{for(const {fn,n} of body){limit(n);const result=fn(s);if(result)return result}};
 }
 const program=block();need('<end>');
 const root=scope(null);
 root.vals.set('print',args=>{const msg=args.map(str).join('\t');if(out.length>=100||msg.length>4000)fail('Too much output. Try a shorter loop.');out.push(msg);return null});
 try{program(root)}catch(e){if(e instanceof RangeError)fail('Try fewer function calls.');throw e}
 return out.join('\n');
}
