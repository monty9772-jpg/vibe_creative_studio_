const reply=(statusCode,data)=>new Response(JSON.stringify(data),{status:statusCode,headers:{"content-type":"application/json","cache-control":"no-store","access-control-allow-origin":"*","access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":"content-type"}});
const ROOT="https://apihub.agnes-ai.com";
const MODEL="agnes-video-2.5-flash";
const ratios=new Set(["16:9","9:16","1:1","4:3","3:4","21:9"]);
const safeVideoId=s=>typeof s==="string"&&s.length>=6&&s.length<=200&&/^[A-Za-z0-9_-]+$/.test(s);
const imageInput=s=>{
  if(typeof s!=="string"||s.length>9500000)throw Error("Choose an image smaller than 7 MB.");
  if(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=\r\n]+$/i.test(s))return s;
  try{const u=new URL(s);if(u.protocol==="https:")return u.toString();}catch{}
  throw Error("Use a PNG, JPG, or WebP image, or a public HTTPS image URL.");
};
const failMessage=d=>d?.error?.message||d?.message||d?.error||d?.detail||"Agnes request failed.";
async function agnes(path,options={}){
  const key=process.env.AGNES_API_KEY;
  if(!key)throw Error("Agnes is not connected yet. Add AGNES_API_KEY to the Netlify site environment variables.");
  const r=await fetch(ROOT+path,{...options,headers:{Authorization:"Bearer "+key,"Content-Type":"application/json",...(options.headers||{})}});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw Error("Agnes API "+r.status+": "+String(failMessage(d)).slice(0,350));
  return d;
}
export default async request=>{
  const action=new URL(request.url).searchParams.get("action")||"";
  if(request.method==="OPTIONS")return reply(204,{});
  try{
    if(request.method==="GET"&&action==="status")return reply(200,{provider:"Agnes AI",model:MODEL,configured:!!process.env.AGNES_API_KEY});
    if(request.method!=="POST")return reply(405,{error:"Method not allowed."});
    const raw=await request.text();
    if(raw.length>10000000)throw Error("Request too large. Keep the image under 7 MB.");
    const b=JSON.parse(raw||"{}");
    if(action==="create"){
      const prompt=String(b.prompt||"").trim();
      if(!prompt||prompt.length>2000)throw Error("Enter a creative prompt up to 2,000 characters.");
      const seconds=String(Number(b.seconds||6));
      if(!["4","5","6","7","8","9","10","11","12"].includes(seconds))throw Error("Choose a duration between 4 and 12 seconds.");
      const mode=b.mode==="image"?"keyframe":"text";
      const payload={model:MODEL,prompt,mode,seconds,size:"720P",n:1};
      if(mode==="text"){
        payload.aspect_ratio=ratios.has(b.aspectRatio)?b.aspectRatio:"16:9";
      }else{
        payload.first_frame=imageInput(b.imageDataUrl);
      }
      const d=await agnes("/v1/videos",{method:"POST",body:JSON.stringify(payload)});
      const videoId=d.video_id||d.id||d.task_id;
      if(!safeVideoId(videoId))throw Error("Agnes accepted the request but did not return a usable video ID. Check the Agnes dashboard before retrying.");
      return reply(202,{provider:"Agnes AI",model:MODEL,videoId,status:d.status||"submitted"});
    }
    if(action==="poll"){
      const videoId=String(b.videoId||"");
      if(!safeVideoId(videoId))throw Error("Invalid video job ID.");
      const d=await agnes("/agnesapi?video_id="+encodeURIComponent(videoId)+"&model_name="+encodeURIComponent(MODEL));
      const status=String(d.status||"processing").toLowerCase();
      const videoUrl=d.url||d.video_url||null;
      if(videoUrl){try{const u=new URL(videoUrl);if(u.protocol!=="https:")throw Error();}catch{throw Error("Agnes returned an invalid video URL.");}}
      return reply(200,{status,videoUrl,progress:d.progress??null,error:status==="failed"?(d.error||d.message||"Video generation failed."):null});
    }
    return reply(400,{error:"Unknown Agnes action."});
  }catch(err){return reply(400,{error:err.message||"Agnes request failed."});}
};
