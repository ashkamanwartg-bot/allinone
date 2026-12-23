(()=>{
const me={uid:"local-player",displayName:"Local player",isAnonymous:true},listeners=new Set(),auth={currentUser:me};
let records=JSON.parse(localStorage.getItem('local-records')||'{}');
const doc=(p,...path)=>({path:[p?.path,...path].filter(Boolean).join('/'),id:path.at(-1)}),snapshot=r=>({id:r.id,exists:()=>r.path in records,data:()=>records[r.path]});
function fetchLocal(r){
 if(!r.isCollection)return snapshot(r);
 let docs=Object.keys(records).filter(k=>k.startsWith(r.path+'/')&&!k.slice(r.path.length+1).includes('/')).map(path=>snapshot({path,id:path.split('/').at(-1)}));return {docs,forEach:cb=>docs.forEach(cb),size:docs.length,empty:!docs.length}
}
async function setDoc(ref,data,options){records[ref.path]=options?.merge?{...records[ref.path],...data}:data;localStorage.setItem('local-records',JSON.stringify(records));for(let cb of listeners)queueMicrotask(cb)}
const library={initializeApp:()=>({}),getAuth:()=>auth,signInAnonymously:async()=>({user:me}),signInWithCustomToken:async()=>({user:me}),onAuthStateChanged:(_,cb)=>{queueMicrotask(()=>cb(me));return ()=>{}},getFirestore:()=>({}),doc,collection:(...a)=>({...doc(...a),isCollection:true}),query:v=>v,orderBy:()=>{},limit:()=>{},getDoc:async r=>fetchLocal(r),setDoc,addDoc:async(r,data)=>{const d=doc(r,Math.random().toString(36).slice(2));await setDoc(d,data);return d},onSnapshot:(r,cb)=>{let listener=()=>cb(fetchLocal(r));listeners.add(listener);queueMicrotask(listener);return ()=>listeners.delete(listener)},serverTimestamp:()=>Date.now()};
window.arcadeModules??={};for(const mod of ['app','firestore','auth'])window.arcadeModules['firebase/'+mod]=library;
window.__firebase_config='{}';window.__app_id='private';window.__initial_auth_token='';
})();
