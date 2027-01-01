function boot(){
  let give, buffer='', lineCount=0, reading=false
  const modules=/^(src\/builtin\/sys|src\/lib\/(math|random|string|re|itertools|collections|operator|array|time))\.(py|js)$/
  self.onmessage=async ({data})=>{
    if(data.answer!==undefined){ if(give)give(data.answer); give=null;return }
    let reply=data.inputs ? data.inputs.slice() : null
    buffer='';lineCount=0
    const print=chunk=>{
      if(buffer.length+chunk.length>15000 || lineCount++>3000)throw new Sk.builtin.ValueError('Output too long. Try fewer turns.')
      buffer+=chunk
      if(!reply)postMessage({chunk})
    }
    Sk.configure({__future__:Sk.python3,output:print,inputfunTakesPrompt:true,
      read(path){let file=Sk.builtinFiles.files[path];if(!file||!modules.test(path))throw new Error('Module unavailable in this browser');return file},
      inputfun(prompt){
        if(reply){
          if(!reply.length)throw new Sk.builtin.ValueError('The program asked for extra input.')
          return Promise.resolve(reply.shift())
        }
        return new Promise(done=>{give=done;postMessage({ask:String(prompt||'')})})
      }
    })
    try{
      await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('lesson',false,data.source,true))
      postMessage({end:true,output:buffer.trimEnd(),remaining:reply?.length||0})
    }catch(e){ postMessage({end:true,error:String(e).slice(0,500),line:e.traceback?.[0]?.lineno,output:buffer.trimEnd()}) }
  }
}
const workerURL=URL.createObjectURL(new Blob(['(',loadPython.toString(),').call(self);\n(',loadLibrary.toString(),').call(self);\n(',boot.toString(),')()'],{type:'text/javascript'}))
function runCode(source,inputs,stream){
  let worker=new Worker(workerURL),resolve,timeout,closed=false
  const result=new Promise(ok=>resolve=ok)
  const end=m=>{closed=true;clearTimeout(timeout);worker.terminate();resolve(m)}
  const send=m=>{if(closed)return;clearTimeout(timeout);timeout=setTimeout(()=>end({error:'Time limit reached. Check whether your loop stops.'}),6500);worker.postMessage(m)}
  worker.onerror=e=>end({error:e.message||'Python could not start. Try another browser.'})
  worker.onmessage=({data})=>{
    if(data.end)return end(data)
    if(data.ask!==undefined)clearTimeout(timeout)
    stream?.(data)
  }
  send({source,inputs})
  return {result,answer:answer=>send({answer}),stop:()=>end({stopped:true})}
}
