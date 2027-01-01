// The main thread can terminate this worker at any time, even during a Python loop.
const base = self.assets || new URL('./vendor/py/',self.location.href).href;
async function start() {
  importScripts(base+'pyodide.js');
  const py = await loadPyodide({indexURL:base});
  py.runPython(`
import json, io, traceback, contextlib, random, ast, builtins
class MoreInput(BaseException):
    pass
class Limited(io.StringIO):
    def write(self,text):
        if self.tell()+len(text)>18000:
            raise ValueError("Output too long. Try fewer repetitions.")
        return super().write(text)
def trial(source, replies, seed, show=False):
    out=Limited()
    items=iter(replies)
    random.seed(seed)
    def read(prompt=""):
        if show: print(prompt,end="")
        try: item=next(items)
        except StopIteration: raise MoreInput()
        if show: print(item)
        return item
    info={}
    ns={"__name__":"__main__", "input":read}
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            exec(compile(source,"project.py","exec"),ns)
    except MoreInput:
        info["ask"]=True
    except BaseException as exc:
        frames=[f for f in traceback.extract_tb(exc.__traceback__) if f.filename=="project.py"]
        info["line"]=getattr(exc,"lineno",None) or (frames[-1].lineno if frames else 0)
        info["kind"]=type(exc).__name__
        info["error"]=str(exc)[:500]
    info["out"]=out.getvalue()
    return info
def features(code):
    result=set()
    for n in ast.walk(ast.parse(code)):
        result.add(type(n).__name__.lower())
        if isinstance(n,ast.Call):
            result.add(getattr(n.func,"id",getattr(n.func,"attr","")))
        if isinstance(n,ast.FunctionDef): result.add("def")
        if isinstance(n,ast.JoinedStr): result.add("format")
    return result
def process(request):
    source=request["source"]
    if request["mode"]=="run":
        return trial(source,request["answers"],request["seed"],True)
    tests=[]
    cases=request["cases"]
    if len(cases)<2 and "random" in request["ref"]: cases=[[]]*6
    for i,case in enumerate(cases):
        seed=[14,2,7,17,13,43][i%6]
        wanted=trial(request["ref"],case,seed)
        if "kind" in wanted or "ask" in wanted: return {"internal":wanted}
        if request["mode"]=="example": return wanted
        got=trial(source,case,seed)
        record={"given":case, "want":wanted["out"], **got}
        record["pass"]=not got.get("ask") and not got.get("kind") and got["out"].rstrip("\\n")==wanted["out"].rstrip("\\n")
        tests.append(record)
        if not record["pass"]: break
    missing=None
    if all(t["pass"] for t in tests):
        needed=features(request["ref"]) & {"input","for","while","if","def","break","try","yield","randint","randrange"}
        if request["skill"]: needed.add(request["skill"])
        absent=needed-features(source)
        if absent: missing=sorted(absent)[0]
    return {"tests":tests, "missing":missing}
def answer(text):
    return json.dumps(process(json.loads(text)))
`);
  const answer=py.globals.get("answer");
  self.onmessage=e=>{
    try { postMessage({result:JSON.parse(answer(JSON.stringify(e.data)))}); }
    catch(err){postMessage({crash:String(err).slice(-500)});}
  };
  postMessage({ready:py.version});
}
start().catch(error=>postMessage({crash:String(error)}));
