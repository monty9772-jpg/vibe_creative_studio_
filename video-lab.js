(()=>{
  const main=document.querySelector("main.main")||document.querySelector("main");
  if(!main||document.getElementById("view-video"))return;
  const css=document.createElement("style");
  css.textContent=`.video-lab{display:grid;gap:16px}.video-lab .vl-intro{color:var(--muted);font-size:12px;line-height:1.6;max-width:850px}.vl-group{margin:18px 0 8px;font-size:11px;letter-spacing:1.5px;color:#b5a2e7}.vl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.vl-card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:17px;min-width:0}.vl-card.selected{border-color:#a88cf0;box-shadow:0 0 0 1px #a88cf055}.vl-card h3{margin:0 0 6px;font-size:14px}.vl-card p{font-size:11px;color:var(--muted);line-height:1.55;margin:8px 0}.vl-meta{font-size:9px;color:#c6b6f3;letter-spacing:.8px;text-transform:uppercase}.vl-state{display:inline-block;margin:8px 0;padding:5px 8px;border:1px solid #805d34;border-radius:20px;color:#f1c18d;font-size:9px}.vl-state.ready{border-color:#317b58;color:#b8f0d0}.vl-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}.vl-actions a,.vl-actions button{font-size:10px}.vl-actions a{color:#cbbaff}.vl-actions button{background:#29233a;color:#eee;border:1px solid #51486c;border-radius:7px;padding:7px 10px;cursor:pointer}.vl-selected{padding:12px 14px;border:1px solid #51486c;border-radius:9px;background:#201d30;font-size:11px;color:#e8defe}.vl-warning{padding:14px;border:1px solid #6b5639;border-radius:9px;background:#211d18;color:#e8c99c;font-size:11px;line-height:1.6}.vl-pipeline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.vl-step{border:1px solid var(--line);border-radius:9px;padding:12px}.vl-step b{font-size:11px}.vl-step p{font-size:10px;color:var(--muted);line-height:1.5}.vl-foot{font-size:10px;color:var(--muted);line-height:1.6}@media(max-width:700px){.vl-grid,.vl-pipeline{grid-template-columns:1fr}}`;
  document.head.append(css);
  const view=document.createElement("section");
  view.className="view";view.id="view-video";
  view.innerHTML=`<div class="section-heading"><div><h2>Video Lab</h2><p>Choose a generation engine, then assemble and render the finished production.</p></div></div>
  <div class="video-lab">
    <div class="vl-selected" id="vl-selected">Selected generation engine: Agnes Video 2.5 Flash (existing integration). This selection is a workflow preference only; it does not submit a generation request.</div>
    <div class="vl-warning"><b>Integration status:</b> This is the native tool catalog and workflow selector. Agnes and the existing fal Kling workflow are already present elsewhere in VIBE. The open-weight models below still need a hosted GPU/API adapter or a separately hosted WanGP runtime before they can generate from this dashboard. No paid provider request is triggered by selecting a tool.</div>
    <div><div class="vl-group">AI VIDEO GENERATION ENGINES</div><div class="vl-grid" id="vl-models"></div></div>
    <div><div class="vl-group">VIDEO COMPOSITION & RENDERING</div><div class="vl-grid" id="vl-renderers"></div></div>
    <section class="panel"><div class="panel-title"><div><small>RECOMMENDED PRODUCTION PIPELINE</small><h3>Generate → Compose → Render</h3></div></div><div class="vl-pipeline"><div class="vl-step"><b>1. Generate scenes</b><p>Use Agnes, WanGP-hosted models, LTX, HunyuanVideo, or Open-Sora to create source clips.</p></div><div class="vl-step"><b>2. Compose the production</b><p>Use Remotion for React-based scenes, titles, timing, captions, transitions, and audio layout.</p></div><div class="vl-step"><b>3. Render final assets</b><p>Use Remotion or Hyperframes to render MP4 outputs for TikTok, Reels, YouTube, and client delivery.</p></div></div><p class="vl-foot">Production note: Netlify remains the dashboard and API gateway. GPU inference and browser-based rendering should run on dedicated GPU/render infrastructure, not inside short-lived Netlify Functions. Persistent shared media storage is not yet implemented.</p></section>
  </div>`;
  const footer=main.querySelector("footer");if(footer)footer.before(view);else main.append(view);
  const models=[
    {name:"Wan2GP / WanGP",tag:"Multi-model GPU runtime",state:"Runtime not connected",desc:"A single self-hosted video-generation workspace that can run Wan models and supported HunyuanVideo and LTX families. Best candidate for consolidating open-weight models behind one remote GPU service.",url:"https://wangp.video/",label:"Official WanGP"},
    {name:"Open-Sora 2.0",tag:"Open video foundation model",state:"GPU adapter required",desc:"Independent open video-generation stack. It needs model weights, compatible GPU infrastructure, and an inference service; it is not a drop-in browser plugin.",url:"https://github.com/hpcaitech/Open-Sora",label:"Official repository"},
    {name:"LTX-2",tag:"Audio + video generation",state:"API / GPU adapter required",desc:"Lightricks audio-video model family with synchronized sound and visuals. The current LTX-2 repository identifies LTX-2.5 as its recommended model for new deployments.",url:"https://github.com/Lightricks/LTX-2",label:"Official LTX-2 repository"},
    {name:"HunyuanVideo",tag:"Open video model family",state:"API / GPU adapter required",desc:"Tencent video-generation model family. HunyuanVideo 1.5 is a newer release; WanGP can also serve as a unified runtime for supported Hunyuan variants.",url:"https://github.com/Tencent-Hunyuan/HunyuanVideo",label:"Official repository"},
    {name:"Agnes Video 2.5 Flash",tag:"Existing VIBE integration",state:"Existing connector · queue capacity issue observed",desc:"Already wired through the Agnes Netlify Function with text-to-video, image-to-video, and asynchronous polling. A recent 503 showed the upstream queue can become full.",url:"https://github.com/AgnesAI-Labs/skills/tree/main/agnes-ai-models",label:"API documentation",current:true},
    {name:"fal Kling 3 Pro",tag:"Existing VIBE integration",state:"Existing connector · end-to-end test pending",desc:"The current fal gateway includes Kling 3 Pro image-to-video. The gateway can be extended with additional hosted open-model endpoints after each endpoint contract and cost are verified.",url:"https://fal.ai/docs/documentation/serverless/open-models",label:"Hosted model API docs",current:true}
  ];
  const renderers=[
    {name:"Remotion",tag:"React video composition + rendering",state:"Renderer not installed",desc:"Build reusable, parameterized video compositions with React. Useful for titles, branded layouts, captions, transitions, multi-scene edits, and batch output. Remotion is self-hosted; commercial licensing depends on team size and automation use.",url:"https://www.remotion.dev/",label:"Official website"},
    {name:"Hyperframes",tag:"HTML / CSS / JS to MP4",state:"Renderer not connected",desc:"Turn web pages, data, and animated HTML scenes into deterministic video. Strong fit for explainers, kinetic typography, animated charts, and automated marketing clips.",url:"https://hyperframes.app/",label:"Official website"}
  ];
  function card(item,kind){
    const el=document.createElement("article");el.className="vl-card"+(item.current?" selected":"");
    const h=document.createElement("h3");h.textContent=item.name;
    const tag=document.createElement("div");tag.className="vl-meta";tag.textContent=item.tag;
    const state=document.createElement("span");state.className="vl-state"+(item.current?" ready":"");state.textContent=item.state;
    const p=document.createElement("p");p.textContent=item.desc;
    const actions=document.createElement("div");actions.className="vl-actions";
    const link=document.createElement("a");link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent=item.label;
    actions.append(link);
    if(kind==="model"){
      const button=document.createElement("button");button.type="button";button.textContent="Select engine";
      button.addEventListener("click",()=>{document.querySelectorAll("#vl-models .vl-card").forEach(x=>x.classList.remove("selected"));el.classList.add("selected");document.getElementById("vl-selected").textContent="Selected generation engine: "+item.name+". "+(item.current?"Existing VIBE connector; use its production panel to submit jobs.":"Catalogued only; a GPU/API connection is still required before generation.");try{localStorage.setItem("vibe-video-engine",item.name)}catch{} });actions.append(button);
    }
    el.append(h,tag,state,p,actions);return el;
  }
  const modelRoot=view.querySelector("#vl-models"),rendererRoot=view.querySelector("#vl-renderers");
  models.forEach(x=>modelRoot.append(card(x,"model")));renderers.forEach(x=>rendererRoot.append(card(x,"renderer")));
  try{const saved=localStorage.getItem("vibe-video-engine");if(saved){const item=models.find(x=>x.name===saved);if(item){const idx=models.indexOf(item);const el=modelRoot.children[idx];el.classList.add("selected");view.querySelector("#vl-selected").textContent="Selected generation engine: "+saved+". "+(item.current?"Existing VIBE connector; use its production panel to submit jobs.":"Catalogued only; a GPU/API connection is still required before generation.");}}}catch{}
})();
