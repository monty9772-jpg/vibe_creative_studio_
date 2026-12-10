(()=>{
const API="/.netlify/functions/agnes-video";
const style=document.createElement("style");
style.textContent=".agnes-panel{margin:22px 0;background:var(--panel,#171d29);border:1px solid var(--line,#303a4a);border-radius:14px;padding:22px}.agnes-panel p{color:var(--muted,#a7b0bf);font-size:12px;line-height:1.55}.agnes-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.agnes-panel label{display:block;color:#b7c3d2;font-size:11px;margin:10px 0}.agnes-panel input,.agnes-panel select,.agnes-panel textarea{display:block;width:100%;box-sizing:border-box;margin-top:5px;background:#101824;color:var(--text,#eef2f8);border:1px solid #354459;border-radius:7px;padding:10px;font:inherit;font-size:12px}.agnes-panel textarea{min-height:105px}.agnes-wide{grid-column:1/-1}.agnes-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0}.agnes-status{font-size:11px;color:var(--muted,#a7b0bf)}.agnes-badge{display:inline-flex;border:1px solid #317b58;color:#b8f0d0;border-radius:20px;padding:6px 10px;font-size:10px}.agnes-preview{margin-top:14px}.agnes-preview video{display:block;max-width:100%;max-height:480px;border-radius:9px}.agnes-preview a{display:inline-block;color:#cbbaff;font-size:12px;margin-top:9px}.agnes-hidden{display:none!important}@media(max-width:650px){.agnes-grid{grid-template-columns:1fr}.agnes-wide{grid-column:auto}}";
document.head.append(style);
const section=document.createElement("section");
section.className="agnes-panel";
section.innerHTML='<div class="panel-title"><div><small>05 / FREE VIDEO ENGINE</small><h3>Agnes Video 2.5 Flash</h3></div><span class="agnes-badge" id="agnes-connection">Checking connection…</span></div><p>Generate short 720P video clips from a written prompt or animate a still image. The Flash model is currently listed with a limited-time $0/second promotion; pricing and availability can change. Check the Agnes account before production use.</p><div class="agnes-grid"><label>Generation mode<select id="agnes-mode"><option value="text">Text-to-video</option><option value="image">Image-to-video</option></select></label><label>Clip length<select id="agnes-seconds"><option>4</option><option>5</option><option selected>6</option><option>8</option><option>10</option><option>12</option></select></label><label id="agnes-ratio-wrap">Aspect ratio<select id="agnes-ratio"><option value="16:9">Landscape · 16:9</option><option value="9:16">Vertical · 9:16</option><option value="1:1">Square · 1:1</option><option value="4:3">Classic · 4:3</option><option value="3:4">Portrait · 3:4</option><option value="21:9">Ultrawide · 21:9</option></select></label><label id="agnes-image-wrap" class="agnes-hidden">Starting image<input id="agnes-image" type="file" accept="image/png,image/jpeg,image/webp"></label><label class="agnes-wide">Creative prompt<textarea id="agnes-prompt" maxlength="2000" placeholder="Describe the scene, subject movement, camera movement, lighting, mood, and visual style."></textarea></label></div><div class="agnes-actions"><button class="btn primary" id="agnes-run">Generate 720P video</button><span class="agnes-status" id="agnes-status" role="status">Checking provider…</span></div><div class="agnes-preview" id="agnes-preview"></div><p>Clips are generated asynchronously. Keep this page open while the job is checked. Use only images you own or have permission to animate. Generated media links may be temporary; download completed videos promptly.</p>';
const studio=document.querySelector(".ai-studio");
const footer=document.querySelector("main.main footer")||document.querySelector("footer");
if(studio)studio.after(section);else if(footer)footer.before(section);else document.querySelector("main")?.append(section);
const $=id=>document.getElementById(id);
const say=t=>{$("agnes-status").textContent=t;};
const endpoint=action=>API+"?action="+action;
async function call(action,body){
 const r=await fetch(endpoint(action),{method:body?"POST":"GET",headers:body?{"Content-Type":"application/json"}:{},body:body?JSON.stringify(body):undefined});
 const d=await r.json().catch(()=>({}));
 if(!r.ok)throw Error(d.error||"Agnes request failed ("+r.status+").");
 return d;
}
function updateMode(){
 const image=$("agnes-mode").value==="image";
 $("agnes-image-wrap").classList.toggle("agnes-hidden",!image);
 $("agnes-ratio-wrap").classList.toggle("agnes-hidden",image);
}
function fileData(file){
 if(!file)throw Error("Choose a starting image.");
 if(file.size>7*1024*1024)throw Error("Choose an image smaller than 7 MB.");
 if(!["image/png","image/jpeg","image/webp"].includes(file.type))throw Error("Use a PNG, JPG, or WebP image.");
 return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error("Could not read the image."));r.readAsDataURL(file);});
}
async function poll(videoId){
 const preview=$("agnes-preview");
 for(let i=0;i<90;i++){
  await new Promise(resolve=>setTimeout(resolve,6000));
  const d=await call("poll",{videoId});
  const state=String(d.status||"processing").toLowerCase();
  if(state==="completed"&&d.videoUrl){
   const url=new URL(d.videoUrl);
   const video=document.createElement("video");video.controls=true;video.playsInline=true;video.src=url.href;
   const link=document.createElement("a");link.href=url.href;link.target="_blank";link.rel="noopener";link.download="vibe-agnes-video.mp4";link.textContent="Open or save generated MP4";
   preview.replaceChildren(video,link);say("Video generation complete.");return;
  }
  if(state==="failed"||state==="error")throw Error(d.error||"Agnes could not complete this video.");
  say("Video rendering: "+state+(d.progress!=null?" · "+d.progress:"")+"…");
 }
 say("Still processing. Check the Agnes dashboard before submitting another job.");
}
$("agnes-mode").addEventListener("change",updateMode);
$("agnes-run").addEventListener("click",async()=>{
 const button=$("agnes-run");button.disabled=true;$("agnes-preview").replaceChildren();say("Submitting video request…");
 try{
  const mode=$("agnes-mode").value;
  const body={mode,prompt:$("agnes-prompt").value.trim(),seconds:$("agnes-seconds").value,aspectRatio:$("agnes-ratio").value};
  if(mode==="image")body.imageDataUrl=await fileData($("agnes-image").files[0]);
  const job=await call("create",body);
  say("Request accepted. Waiting for the video…");
  await poll(job.videoId);
 }catch(e){say(e.message);}
 finally{button.disabled=false;}
});
updateMode();
call("status").then(d=>{
 $("agnes-connection").textContent=d.configured?"Agnes API connected":"AGNES_API_KEY needed";
 $("agnes-connection").style.borderColor=d.configured?"#317b58":"#805d34";
 $("agnes-connection").style.color=d.configured?"#b8f0d0":"#f1c18d";
 say(d.configured?"Agnes is ready for 720P video generation.":"Add AGNES_API_KEY in Netlify to activate this model.");
}).catch(e=>say("Agnes status unavailable: "+e.message));
})(); 
