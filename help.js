// Help Center: edit this file only. Add <div id="helpMount"></div> and this script to any page.
(function(){
const FORM_URL=""; // paste your Formspree link here to receive requests
function saved(key){ try{ return JSON.parse(sessionStorage.getItem(key))||{}; }catch(e){ return {}; } }
let sid="—";
try{ sid=sessionStorage.getItem("examSessionId")||"—"; }catch(e){}

const style=document.createElement("style");
style.textContent=`
#helpPop{margin-top:10px;padding:12px;border-radius:10px;background:#e7f7ed;border:1px solid #22a355;color:#14663a;font-weight:700;text-align:center}
#helpPop[hidden]{display:none}
/* ===== Help notice + Help Center ===== */
.help-note{display:flex;align-items:center;gap:12px;margin-bottom:16px;padding:10px 14px;border-left:4px solid var(--verify,#1976d2);background:var(--panel-2,#eef4fc);border-radius:8px;font-size:.84rem}
.help-note p{flex:1}
.help-open{flex-shrink:0;min-height:40px;padding:0 14px;border:1px solid var(--brand,#0d47a1);border-radius:999px;background:#fff;color:var(--brand,#0d47a1);font:inherit;font-weight:700;cursor:pointer}
#helpCenter{margin:auto;width:calc(100% - 32px);max-width:420px;max-height:85vh;overflow-y:auto;border:0;border-radius:18px;padding:22px 20px;color:var(--ink,#0f2547)}
#helpCenter::backdrop{background:rgba(15,37,71,.6)}
#helpCenter details{border-bottom:1px solid var(--line,#d3e0f2);padding:10px 0;font-size:.88rem}
#helpCenter summary{font-weight:600;cursor:pointer}
#helpCenter details p{margin-top:6px;color:var(--muted,#5c7196)}
#helpCenter .contact{margin:14px 0 6px;font-size:.88rem}
#helpForm{margin-bottom:8px;font-size:.88rem}
#helpMsg{width:100%;margin-top:6px;padding:10px;border:1px solid var(--line,#d3e0f2);border-radius:10px;font:inherit;font-size:16px;resize:vertical}
#helpCenter *,.help-note *{box-sizing:border-box}
#helpCenter h2{margin:0 0 8px}
#helpCenter .btn{width:100%;min-height:48px;border:0;border-radius:999px;background:var(--brand,#0d47a1);color:#fff;font:inherit;font-weight:700;cursor:pointer}
`;
document.head.appendChild(style);

document.getElementById("helpMount").innerHTML=`
    <div class="help-note">
      <p><b>Having trouble?</b> Sort it out before you start your exam.</p>
      <button class="help-open" type="button" onclick="document.getElementById('helpCenter').showModal()">Help Center</button>
    </div>

`;
document.body.insertAdjacentHTML("beforeend",`
<dialog id="helpCenter" aria-labelledby="helpTitle">
  <h2 id="helpTitle">Help Center</h2>
  <details><summary>My camera or microphone is blocked</summary><p>Tap the lock icon beside the web address, allow Camera and Microphone, then reload the page.</p></details>
  <details><summary>My face is not detected</summary><p>Face a light source, remove anything covering your face and keep the camera at eye level.</p></details>
  <details><summary>The status shows offline</summary><p>Check your Wi-Fi or mobile data. Start only when the status shows online.</p></details>
  <details><summary>Something went wrong during the exam</summary><p>Stay on the exam page and call your invigilator. Note your Session ID.</p></details>
  <p class="contact">Still stuck? Contact your invigilator and give them Session ID <b class="sid">—</b>.</p>
  <form id="helpForm" onsubmit="sendHelp(event)">
    <label for="helpMsg"><b>Write your problem</b></label>
    <textarea id="helpMsg" rows="4" maxlength="1000" required placeholder="Tell us what is wrong"></textarea>
    <button class="btn" id="helpSend">Save problem</button>
    <p class="note" id="helpStatus" role="status"></p>
    <div id="helpPop" role="status" hidden><span></span></div>
  </form>
  <form method="dialog"><button class="help-open" style="width:100%">Close</button></form>
</dialog>

`);
document.querySelectorAll("#helpCenter .sid").forEach(el=>el.textContent=sid);

/* ---------- Help Center: send a problem ---------- */
async function sendHelp(e){
  e.preventDefault();
  const box=document.getElementById("helpMsg"), btn=document.getElementById("helpSend"), out=document.getElementById("helpStatus");
  const message=box.value.trim();
  if(!message){ out.textContent="Write your problem first."; out.className="note warn"; return; }
  const item={reg:saved("examUser").reg||"",session:sid,message,time:new Date().toISOString()};
  btn.disabled=true; out.textContent="";
  try{
    if(FORM_URL){
      const res=await fetch(FORM_URL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(item)});
      if(!res.ok) throw new Error();
    }else{
      const list=JSON.parse(localStorage.getItem("examHelp")||"[]");
      list.push(item);
      localStorage.setItem("examHelp",JSON.stringify(list));
    }
    box.value="";
    showPop(FORM_URL?"Your request has been received.":"Your request has been saved.");
  }catch(err){
    out.textContent="Not sent. Try again or call your invigilator.";
    out.className="note warn";
  }
  btn.disabled=false;
}
function showPop(text){
  const pop=document.getElementById("helpPop");
  pop.querySelector("span").textContent="✓ "+text;
  pop.hidden=false;
  clearTimeout(pop.timer);
  pop.timer=setTimeout(()=>{ pop.hidden=true; },4000);
}
window.sendHelp=sendHelp;
})();
