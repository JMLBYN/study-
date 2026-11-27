const SUBJECTS = [
  {name:"Mathematics-I", icon:"∑", code:"MATH / 01"},
  {name:"Physics-I", icon:"⚛️", code:"PHYSICS / 02"},
  {name:"Basic Electricity", icon:"⚡", code:"ELECTRIC / 03"},
  {name:"Engineering Drawing", icon:"📐", code:"DRAWING / 04"},
  {name:"Bangla-I", icon:"অ", code:"BANGLA / 05"},
  {name:"English-I", icon:"🔤", code:"ENGLISH / 06"},
  {name:"Computer Office Application", icon:"💻", code:"COMPUTER / 07"}
];
const TYPE_NAMES = {notes:"Class notes", question:"Question papers", suggestion:"Exam suggestions"};
const TYPE_EMOJI = {notes:"📝", question:"❓", suggestion:"🔥"};
let selectedSubject="all", selectedKind="all";
const $=id=>document.getElementById(id);
const grid=$("materials-grid");
const safe=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function updateStats(){
 const all=Array.isArray(materials)?materials:[];
 $("total-files").textContent=String(all.length).padStart(2,"0");
 $("type-count").textContent=String(new Set(all.map(x=>x.type)).size||3).padStart(2,"0");
}
function buildSubjects(){
 const host=$("subject-grid");
 host.innerHTML=SUBJECTS.map((s,i)=>`
  <button class="subject-card" type="button" data-subject="${safe(s.name)}" aria-label="Show ${safe(s.name)} PDFs">
   <span class="subject-index">0${i+1}</span>
   <span class="subject-emoji">${s.icon}</span>
   <span class="subject-name">${safe(s.name)}</span>
   <span class="subject-code">${s.code}</span>
   <span class="subject-arrow">↗</span>
  </button>`).join("");
 host.querySelectorAll("[data-subject]").forEach(btn=>btn.addEventListener("click",()=>{
   selectedSubject=selectedSubject===btn.dataset.subject?"all":btn.dataset.subject;
   render();
   $("materials").scrollIntoView({behavior:"smooth",block:"start"});
 }));
}
function buildChapters(){
 const select=$("chapter-filter"),current=select.value;
 const chapters=[...new Set((materials||[]).map(m=>m.chapter).filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
 select.innerHTML='<option value="all">All chapters</option>'+chapters.map(c=>`<option value="${safe(c)}">${safe(c)}</option>`).join("");
 if(chapters.includes(current))select.value=current;
}
function makeCard(m,i){
 const url=String(m.url||"").replace(/[\r\n"]/g,"");
 const date=m.added?new Date(m.added+"T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short"}):"IN THE VAULT";
 const kind=TYPE_NAMES[m.type]||"Study material";
 return `<article class="material-card">
  <div class="card-top"><div class="file-icon">PDF</div><span class="file-kind">${TYPE_EMOJI[m.type]||"✳"} ${safe(kind).toUpperCase()}</span></div>
  <h3>${safe(m.title)}</h3>
  <p class="description">${safe(m.description||"A PDF for your study stash.")}</p>
  <div class="meta"><span>${safe(m.subject)}</span>${m.chapter?`<span>${safe(m.chapter)}</span>`:""}</div>
  <div class="card-bottom"><span class="added">${safe(date)}</span><div class="card-actions">
   <button class="preview-btn" type="button" data-preview="${i}">👀 OPEN</button>
   <a class="download-small" href="${safe(url)}" download>↓ SAVE</a>
  </div></div>
 </article>`;
}
function render(){
 const query=$("search").value.trim().toLowerCase(),chapter=$("chapter-filter").value,sort=$("sort").value;
 let data=(materials||[]).map((m,index)=>({...m,_index:index})).filter(m=>
  (selectedSubject==="all"||m.subject===selectedSubject)&&
  (selectedKind==="all"||m.type===selectedKind)&&
  (chapter==="all"||m.chapter===chapter)&&
  `${m.title} ${m.subject} ${m.chapter||""} ${m.description||""}`.toLowerCase().includes(query)
 );
 if(sort==="az")data.sort((a,b)=>a.title.localeCompare(b.title));
 if(sort==="subject")data.sort((a,b)=>a.subject.localeCompare(b.subject)||a.title.localeCompare(b.title));
 if(sort==="newest")data.sort((a,b)=>(b.added||"").localeCompare(a.added||""));
 $("result-count").textContent=data.length;
 const subjectLabel=selectedSubject==="all"?"ALL SUBJECTS":selectedSubject.toUpperCase();
 const typeLabel=selectedKind==="all"?"EVERYTHING":(TYPE_NAMES[selectedKind]||"").toUpperCase();
 $("active-label").textContent=`${typeLabel} / ${subjectLabel}${chapter!=="all"?" / "+chapter.toUpperCase():""}`;
 document.querySelectorAll(".subject-card").forEach(b=>b.classList.toggle("active",b.dataset.subject===selectedSubject));
 document.querySelectorAll(".type-tile").forEach(b=>b.classList.toggle("active",b.dataset.kind===selectedKind));
 grid.innerHTML=data.map((m,i)=>makeCard(m,m._index)).join("");
 $("empty").classList.toggle("hidden",data.length>0);
 grid.querySelectorAll("[data-preview]").forEach(btn=>btn.addEventListener("click",()=>openPreview((materials||[])[Number(btn.dataset.preview)])));
}
function openPreview(m){
 if(!m)return;
 const url=String(m.url||"").replace(/[\r\n"]/g,"");
 $("preview-title").textContent=m.title||"PDF preview";
 $("preview-meta").textContent=[m.subject,m.chapter,TYPE_NAMES[m.type]||"Study material"].filter(Boolean).join(" · ");
 $("pdf-frame").src=url+"#toolbar=1&navpanes=0";
 $("download-link").href=url;
 $("download-link").setAttribute("download",(m.title||"study-material")+".pdf");
 $("fallback-open").href=url;
 $("preview-modal").classList.remove("hidden");
 document.body.style.overflow="hidden";
}
function closePreview(){
 $("preview-modal").classList.add("hidden");
 $("pdf-frame").src="about:blank";
 document.body.style.overflow="";
}
document.querySelectorAll(".type-tile").forEach(btn=>btn.addEventListener("click",()=>{
 selectedKind=btn.dataset.kind;render();
 $("materials").scrollIntoView({behavior:"smooth",block:"start"});
}));
$("search").addEventListener("input",render);
$("chapter-filter").addEventListener("change",render);
$("sort").addEventListener("change",render);
function resetFilters(){
 selectedSubject="all";selectedKind="all";$("search").value="";$("chapter-filter").value="all";render();
}
$("clear-filters").addEventListener("click",resetFilters);
$("empty-reset").addEventListener("click",resetFilters);
$("close-preview").addEventListener("click",closePreview);
$("modal-backdrop").addEventListener("click",closePreview);
document.addEventListener("keydown",e=>{
 if(e.key==="Escape")closePreview();
 if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("search").focus();}
});
buildSubjects();buildChapters();updateStats();render();
