/* Final Exam · Module 2. Questions are displayed only after the access-code gate.
   The answer key is NEVER included in this public site: grading belongs to the teacher's Google Sheet.
   Student responses autosave on this device and are sent in one submission to existing Apps Script. */
(function(){
"use strict";
const CFG=window.SITE_CONFIG||{},STORE="ae7:final:m2",LESSON="Final Exam · Module 2";
const ACCESS_SHA="158a323a7ba44870f23d96f1516dd70aa48e9a72db4ebb026b0a89e212a208ab";
const app=document.getElementById("exam-app");
const sections=[{id:"listening",name:"Listening",n:10,points:20,time:12},{id:"reading",name:"Reading",n:10,points:20,time:20},{id:"vocab",name:"Vocabulary",n:15,points:30,time:18},{id:"grammar",name:"Grammar",n:15,points:30,time:22}];
const HEADINGS=[["I","The limitations of technological evidence"],["II","Combining scientific knowledge with cooperation"],["III","The financial costs of scientific equipment"],["IV","The limitations of traditional conservation strategies"],["V","Involving communities in data collection"],["VI","Wildlife movement beyond protected areas"],["VII","The growing popularity of wildlife tourism"],["VIII","Conflicting perspectives and communication barriers"]];
const PARAS=[
"For much of the twentieth century, wildlife conservation was based on a relatively straightforward assumption: if human activity could be restricted in areas of ecological importance, threatened species would have a better chance of survival. National parks and nature reserves were established, and considerable resources were invested in protecting endangered animals. Although these measures have undoubtedly contributed to conservation, researchers are increasingly questioning whether protecting geographical areas alone is sufficient.",
"One difficulty is that animals do not necessarily remain within the boundaries established by humans. Many species migrate in search of food, suitable breeding grounds or more favourable climatic conditions. As natural habitats become increasingly fragmented, animals may be forced to travel through agricultural land or populated areas. This can lead to conflicts between conservationists and local communities, particularly when wildlife causes damage to crops or threatens livestock.",
"Scientific research can provide valuable insights into these problems. Tracking devices and remote cameras enable researchers to gather detailed information about animal behaviour without constantly interfering with it. Nevertheless, technological advances do not eliminate the need for careful interpretation. A study may reveal a correlation between human activity and changes in animal behaviour, but establishing a causal relationship is considerably more challenging. Researchers must consider alternative explanations before drawing conclusions.",
"Another issue concerns the relationship between scientists and the communities affected by conservation policies. Local residents sometimes feel that decisions are imposed on them by experts who have little understanding of their everyday lives. Conservationists, meanwhile, may become frustrated when scientific recommendations are challenged. If both sides refuse to acknowledge each other's concerns, discussions can quickly become confrontational and opportunities for cooperation may be lost.",
"Some conservation projects have attempted to overcome these difficulties by involving local residents in the research process itself. Farmers, for instance, may be invited to record animal sightings or report changes in wildlife behaviour. Such initiatives can generate information that would otherwise be difficult to obtain. They may also encourage people to develop a greater sense of responsibility for the natural environment. However, the quality of the information collected still needs to be assessed systematically.",
"Ultimately, successful conservation requires more than scientific expertise or strict environmental regulations. It involves recognising that natural ecosystems and human communities are interconnected. This does not mean that every disagreement can be resolved or that all competing interests can be accommodated. Rather, it suggests that long-term solutions are more likely to emerge when reliable scientific evidence is combined with meaningful dialogue and a willingness to reconsider existing assumptions."
];
const q=[];
function choice(n,text,options){q.push({n,text,type:"choice",options});}
function blank(n,text,placeholder){q.push({n,text,type:"short",placeholder:placeholder||"Type your answer"});}
choice(1,"When are farmers particularly likely to experience problems with elephants?",["When agricultural activity has stopped.","During the period when crops are growing.","At the beginning of the tourist season.","When temperatures are at their lowest."]);
choice(2,"What attracts elephants to farming communities?",["The absence of other wild animals.","The availability of shelter.","Access to food and water.","The presence of domestic animals."]);
choice(3,"What is the reporter emphasising when he compares an elephant to several cars?",["The extent of the damage elephants can potentially cause.","The difficulty of transporting elephants.","The speed at which elephants can move.","The amount of space elephants need in captivity."]);
choice(4,"Why has it become more difficult to prevent elephants from entering farms?",["Farmers have deliberately removed protective barriers.","Elephants have learned to avoid all conservation measures.","Local communities have refused to cooperate.","There are insufficient resources to repair damaged barriers."]);
choice(5,"What makes the solution described towards the end of the extract particularly valuable?",["It allows elephants to enter farms without damaging crops.","It protects crops while providing additional benefits for farmers.","It removes the need for agricultural activity.","It encourages elephants to move permanently to another region."]);
blank(6,"Victor Ndombi works at Tsavo __________ in Kenya.","No more than TWO words");
blank(7,"Some elephants enter farming communities from protected areas and private __________.","No more than TWO words");
blank(8,"Two crops that elephants particularly like are __________ and beans.","No more than TWO words");
blank(9,"According to traditional Kenyan beliefs, elephants are afraid of __________.","No more than TWO words");
blank(10,"Apart from helping plants reproduce, the insects also produce __________.","No more than TWO words");
for(let i=11;i<=16;i++)q.push({n:i,type:"heading",text:"Paragraph "+String.fromCharCode(65+i-11)});
for(let n=17;n<=20;n++)q.push({n,type:"tfn",text:([
"Traditional conservation measures have made a positive contribution to wildlife protection.",
"Modern tracking technology removes the need to consider alternative explanations for research findings.",
"Farmers who participate in conservation research receive financial compensation for their work.",
"The author believes that every conflict between conservationists and local communities can eventually be resolved."])[n-17]});
choice(21,"Neither side was willing to ______ down, despite several attempts to reach a compromise.",["break","back","turn","put"]);
choice(22,"The two researchers had been going round in ______ for hours without making any progress.",["cycles","rounds","circles","loops"]);
choice(23,"We need to have an honest conversation and clear the ______ before the situation gets worse.",["air","space","atmosphere","tension"]);
choice(24,"The findings suggest a strong ______ between environmental conditions and changes in animal behaviour.",["coincidence","consequence","contradiction","correlation"]);
choice(25,"Further research is required before we can ______ any reliable conclusions.",["perform","draw","carry","establish"]);
choice(26,"The scientists conducted a larger study to determine whether the original findings could be ______.",["replaced","recovered","replicated","restored"]);
choice(27,"Arctic animals have developed remarkable adaptations that allow them to ______ freezing temperatures.",["withstand","undertake","undergo","overcome"]);
choice(28,"The coastline is characterised by ______ cliffs that rise almost vertically from the sea.",["rough","dense","sharp","sheer"]);
blank(29,"We don't always see eye to __________ on environmental issues, but we respect each other's opinions.","ONE word");
blank(30,"We had got our __________ crossed and ended up arguing about completely different things.","ONE word");
blank(31,"The animal's distinctive colouring enables it to blend __________ the background.","ONE word");
blank(32,"The results remain __________ because the researchers were unable to obtain sufficient evidence. (CONCLUDE)","Correct word form");
blank(33,"The __________ of the data has been questioned by several independent experts. (RELY)","Correct word form");
blank(34,"The scientists published a ground-__________ study that challenged existing theories. (BREAK)","Correct word form");
blank(35,"The expedition involved working in potentially life-__________ conditions. (THREAT)","Correct word form");
choice(36,"I wish I ______ such an aggressive message during yesterday's argument.",["didn't send","wouldn't send","hadn't sent","haven't sent"]);
choice(37,"If only people ______ interrupting each other during discussions!",["would stop","will stop","have stopped","had been stopping"]);
choice(38,"I wish I ______ more confident when dealing with confrontational people, but unfortunately I'm not.",["have been","will be","would be","were"]);
choice(39,"The species is believed ______ from the region approximately fifty years ago.",["to disappear","to have disappeared","having disappeared","to have been disappeared"]);
choice(40,"The research findings should ______ by an independent team before publication.",["have verified","be verifying","be verified","verify"]);
choice(41,"The researchers reported that all the samples ______ before the equipment failed.",["had been collected","have collected","were collecting","had collected"]);
choice(42,"The evidence may appear unconvincing, but the findings ______ indicate that further research is necessary.",["have","are","would have","do"]);
choice(43,"The first research team couldn't identify the species, but the second team ______.",["had","could","was","has"]);
blank(44,"I wish we __________ resolve this conflict, but neither side is willing to compromise.","ONE word");
blank(45,"The new conservation programme is expected __________ reduce the decline in biodiversity.","ONE word");
blank(46,"The researchers haven't published their findings yet, __________ they?","ONE word");
blank(47,"Some species can survive in extremely harsh conditions, whereas others __________.","ONE word");
blank(48,"I regret not listening to her concerns before making a decision. (WISH) → I __________ to her concerns before making a decision.","2–5 words, including WISH");
blank(49,"Scientists believe that the animals migrated to a different region last winter. (HAVE) → The animals are believed __________ to a different region last winter.","2–5 words, including HAVE");
blank(50,"Although the species is rarely seen, it certainly exists in this region. (DOES) → Although the species is rarely seen, it __________ in this region.","2–5 words, including DOES");
if(q.length!==50||q.some((x,i)=>x.n!==i+1))throw Error("Question list validation failed");
let S;try{S=JSON.parse(localStorage.getItem(STORE)||"{}")}catch(e){S={}}S.answers=S.answers||{};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}};
function header(sub){return '<header class="exam-hero"><div class="exam-wrap"><a class="exam-back" href="../../">← Advanced English · Group 6</a><div class="exam-chips"><span>Outcomes Advanced</span><span>B2+ · Module 2</span><span>50 questions</span></div><h1>Final <em>Exam</em></h1><p>'+esc(sub)+'</p></div></header>';}
function gate(msg=""){app.innerHTML=header("Conflict and Resolution · Science and Research · Nature and Nurture")+
'<main class="exam-wrap exam-start"><form id="enter" class="exam-card"><h2>Before you begin</h2><p>The exam lasts 80 minutes. Your responses are saved on this device while you work and sent to the teacher when you submit.</p>'+
'<label for="student">First name and surname</label><input id="student" autocomplete="name" required minlength="4" placeholder="e.g. Anna Petrova" value="'+esc(S.name||getName())+'">'+
'<label for="pass" style="margin-top:20px">Exam access code</label><input id="pass" type="password" autocomplete="off" required placeholder="Code from your teacher">'+
'<p class="exam-error" id="err" role="alert">'+esc(msg)+'</p><button class="exam-btn primary" id="go" type="submit">'+(S.startedAt?"Continue the exam":"Start · 80:00")+'</button></form>'+
'<aside class="exam-card"><h2>Exam overview</h2><p>Listening · 10 questions · 20 points</p><p>Reading · 10 questions · 20 points</p><p>Vocabulary · 15 questions · 30 points</p><p>Grammar · 15 questions · 30 points</p>'+
'<div class="exam-note"><b>Listening:</b> the teacher will play the BBC extract twice. Do not open the video yourself.<br><br><b>Important:</b> you cannot edit answers after submission. Do not use dictionaries or AI tools.</div></aside></main>';
document.getElementById("enter").addEventListener("submit",async e=>{e.preventDefault();const name=document.getElementById("student").value.trim().replace(/\s+/g," "),code=document.getElementById("pass").value.trim().toUpperCase();if(name.split(" ").length<2){document.getElementById("err").textContent="Enter both your first name and surname.";return;}
try{const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(code));const hash=Array.from(new Uint8Array(buf),x=>x.toString(16).padStart(2,"0")).join("");if(hash!==ACCESS_SHA){document.getElementById("err").textContent="Incorrect access code.";return;}S.name=name;S.unlocked=true;if(!S.startedAt)S.startedAt=Date.now();save();try{localStorage.setItem("ae7:name",name)}catch(_){}render();}catch(e){document.getElementById("err").textContent="Please use an up-to-date browser with HTTPS.";}});}
function getName(){try{return localStorage.getItem("ae7:name")||""}catch(e){return""}}
function segment(n){return n<=10?"listening":n<=20?"reading":n<=35?"vocab":"grammar"}
function questionHtml(it){const val=String(S.answers["Q"+String(it.n).padStart(2,"0")]||"");const id="Q"+String(it.n).padStart(2,"0");
let control="";if(it.type==="choice"){control='<div class="exam-choices" role="radiogroup" aria-label="Question '+it.n+'">'+it.options.map((op,i)=>'<label class="exam-choice"><input type="radio" name="'+id+'" data-q="'+id+'" value="'+String.fromCharCode(65+i)+'" '+(val===String.fromCharCode(65+i)?"checked":"")+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(op)+'</span></label>').join("")+'</div>'}
else if(it.type==="heading"||it.type==="tfn"){const opts=it.type==="heading"?HEADINGS.map(x=>[x[0],x[0]+" · "+x[1]]):[["TRUE","True"],["FALSE","False"],["NOT GIVEN","Not Given"]];control='<select class="exam-select" data-q="'+id+'" aria-label="Answer '+it.n+'"><option value="">Select an answer</option>'+opts.map(x=>'<option value="'+esc(x[0])+'" '+(val===x[0]?"selected":"")+'>'+esc(x[1])+'</option>').join("")+'</select>'}
else control='<input class="exam-input" data-q="'+id+'" value="'+esc(val)+'" maxlength="160" placeholder="'+esc(it.placeholder||"Type your answer")+'" autocomplete="off" spellcheck="false" aria-label="Answer to question '+it.n+'">';
return '<div class="exam-q" id="question-'+it.n+'"><span class="exam-n">'+it.n+'</span><div><p>'+esc(it.text)+'</p>'+control+'</div></div>';}
function task(title,info,items){return '<div class="exam-task"><h3>'+esc(title)+'</h3><p class="instructions">'+esc(info)+'</p>'+items.map(questionHtml).join("")+'</div>';}
function secHtml(sec){let h='<section class="exam-section" id="'+sec.id+'"><div class="exam-section-head"><span class="exam-pill">'+(sections.indexOf(sec)+1)+' / 4</span><h2>'+esc(sec.name)+'</h2><span class="meta">'+sec.points+' points · '+sec.time+' minutes</span></div>';
if(sec.id==="listening"){h+='<div class="exam-listen"><span class="exam-pill">BBC Learning English · 6 Minute English</span><h3>Elephant-proof farming</h3><p>You will hear an extract about conflicts between wild elephants and farmers in Kenya. The teacher will play the recording twice. No video or transcript is needed on this page.</p></div>';
h+=task("Task 1 · Multiple choice","Questions 1–5. Choose the correct answer, A, B, C or D.",q.slice(0,5));h+=task("Task 2 · Sentence completion","Questions 6–10. Write NO MORE THAN TWO WORDS from the recording.",q.slice(5,10));}
if(sec.id==="reading"){h+='<article class="exam-passage"><span class="exam-pill">Reading text</span><h3>Rethinking wildlife conservation</h3>'+PARAS.map((p,i)=>'<p><b class="para">'+String.fromCharCode(65+i)+'</b>'+esc(p)+'</p>').join("")+'</article>';
h+='<div class="exam-task"><h3>Task 3 · Matching headings</h3><p class="instructions">Questions 11–16. Match paragraphs A–F with headings I–VIII. Two headings are extra.</p><div class="exam-headings">'+HEADINGS.map(x=>'<span><b>'+x[0]+'</b> · '+esc(x[1])+'</span>').join("")+'</div>'+q.slice(10,16).map(questionHtml).join("")+'</div>';
h+=task("Task 4 · True / False / Not Given","Questions 17–20. Select TRUE, FALSE or NOT GIVEN according to the article.",q.slice(16,20));}
if(sec.id==="vocab"){h+=task("Task 5 · Vocabulary in context","Questions 21–28. Choose the best answer.",q.slice(20,28));h+=task("Task 6 · Lexical chunks","Questions 29–31. Complete each gap with ONE word.",q.slice(28,31));h+=task("Task 7 · Word formation","Questions 32–33. Use the correct form of the word in CAPITALS.",q.slice(31,33));h+=task("Task 8 · Compound adjectives","Questions 34–35. Complete the compound adjective using the correct form.",q.slice(33,35));}
if(sec.id==="grammar"){h+=task("Task 9 · Grammar in context","Questions 36–43. Choose the best answer.",q.slice(35,43));h+=task("Task 10 · Open gap fill","Questions 44–47. Complete each sentence with ONE word.",q.slice(43,47));h+=task("Task 11 · Key word transformations","Questions 48–50. Use TWO TO FIVE words, including the given word. Do not change the given word.",q.slice(47,50));}
return h+'</section>';}
let clock=null;
function mm(ms){let n=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")}
function remaining(){return S.startedAt+80*60000-Date.now()}
function tick(){const node=document.getElementById("exam-timer");if(!node)return;const d=remaining();node.textContent=mm(d);node.classList.toggle("urgent",d<5*60000);if(d<=0){clearInterval(clock);submit(true)}}
function progress(){let n=q.filter(it=>String(S.answers["Q"+String(it.n).padStart(2,"0")]||"").trim()).length;const pc=document.getElementById("exam-count");if(pc)pc.textContent=n+"/50 completed";const fill=document.getElementById("exam-fill");if(fill)fill.style.width=n*2+"%";return n}
function render(){if(S.submittedAt){done();return;}
app.innerHTML=header("Final Examination · Module 2 · 80 minutes · 100 points")+
'<div class="exam-status"><div class="exam-wrap"><div class="line"><strong>'+esc(S.name)+'</strong><span class="exam-timer" id="exam-timer">80:00</span><div class="exam-progress"><small id="exam-count">0/50 completed</small><div class="exam-track"><div class="exam-fill" id="exam-fill"></div></div></div><button class="exam-btn primary" id="top-submit">Submit exam</button></div><nav class="exam-nav">'+sections.map(x=>'<a href="#'+x.id+'">'+esc(x.name)+'</a>').join("")+'</nav></div></div>'+
'<main class="exam-wrap exam-body">'+sections.map(secHtml).join("")+'<div class="exam-final"><h2>Ready to submit?</h2><p>Check your 50 answers. Your teacher will mark the exam using the official 10-point scale. After submission, you cannot change your work.</p><button class="exam-btn primary" id="bottom-submit">Submit my exam</button><p class="exam-error" id="send-error" role="status"></p></div></main><footer class="exam-foot">HSE University · Advanced English · Group 6</footer>';
document.querySelectorAll("[data-q]").forEach(el=>{el.addEventListener(el.type==="radio"?"change":"input",()=>{S.answers[el.dataset.q]=el.value;save();progress()});if(el.tagName==="SELECT")el.addEventListener("change",()=>{S.answers[el.dataset.q]=el.value;save();progress()})});
document.getElementById("top-submit").onclick=()=>confirmSubmit(false);
document.getElementById("bottom-submit").onclick=()=>confirmSubmit(false);
progress();clearInterval(clock);clock=setInterval(tick,1000);tick();window.scrollTo(0,0);}
function confirmSubmit(auto){const left=50-progress();if(!auto&&!confirm("Submit your exam now? "+(left?left+" questions are unanswered. ":"")+"You cannot make changes afterwards."))return;submit(auto)}
let busy=false;
function buildReport(auto){const out=["FINAL EXAM MODULE 2","META_TIME::"+Math.min(80,Math.max(0,Math.round((Date.now()-S.startedAt)/60000))),"META_STARTED_UTC::"+new Date(S.startedAt).toISOString(),"META_SUBMITTED_UTC::"+new Date().toISOString(),"META_DURATION_SEC::"+Math.min(4800,Math.max(0,Math.floor((Date.now()-S.startedAt)/1000))),"META_TABS::"+(S.tabSwitches||0),"META_AUTO::"+(auto?"yes":"no")];
for(const it of q){const id="Q"+String(it.n).padStart(2,"0");let v=String(S.answers[id]||"").replace(/[\r\n\t]/g," ").replace(/\s+/g," ").trim().slice(0,150);out.push(id+"::"+v)}return out.join("\n");}
function send(report){if(!CFG.sheetEndpoint)return Promise.reject(Error("The teacher has not configured the results endpoint."));
return fetch(CFG.sheetEndpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({kind:"submission",group:CFG.group||"Group 6",lesson:LESSON,student:S.name,score:"",total:"",answers:report,sentAt:new Date().toISOString()})});}
function submit(auto){if(busy||S.submittedAt)return;busy=true;clearInterval(clock);
const report=buildReport(auto);S.report=report;save();
document.querySelectorAll(".exam-btn").forEach(b=>b.disabled=true);
send(report).then(()=>{S.submittedAt=Date.now();S.delivery="request-sent";save();done()}).catch(e=>{busy=false;document.querySelectorAll(".exam-btn").forEach(b=>b.disabled=false);const el=document.getElementById("send-error");if(el)el.textContent="The upload could not be initiated: "+e.message+". Copy your answers below and send them to the teacher.";const f=document.querySelector(".exam-final");if(f&&!document.getElementById("backup-copy")){const b=document.createElement("button");b.className="exam-btn";b.id="backup-copy";b.textContent="Copy all my answers";b.onclick=()=>copy(report);f.append(b)}});}
function copy(text){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(()=>alert("Answers copied."),()=>prompt("Copy your answers:",text));else prompt("Copy your answers:",text)}
function done(){clearInterval(clock);const report=S.report||buildReport(false);app.innerHTML=header("Your examination has finished.")+'<main class="exam-wrap" style="padding:34px 0 70px"><div class="exam-card"><h2>Exam submitted</h2><p class="exam-success">Your browser has sent the submission request to the results service.</p><p><strong>'+esc(S.name)+'</strong> · '+new Date(S.submittedAt||Date.now()).toLocaleString()+'</p><p>Correct answers and marks are not shown on this page. Your teacher will confirm receipt and share the assessment result.</p><div class="exam-note">Because the Google Apps Script endpoint does not return a readable receipt to this browser, a successful request is not proof that the spreadsheet recorded it. Please keep a backup copy of your answers until the teacher confirms receipt.</div><button class="exam-btn" id="copy-backup">Copy answers as backup</button> <a class="exam-btn" href="../../">Back to course</a></div></main>';document.getElementById("copy-backup").onclick=()=>copy(report);}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&S.startedAt&&!S.submittedAt){S.tabSwitches=(S.tabSwitches||0)+1;save()}});
if(S.submittedAt)done();else if(S.startedAt&&S.unlocked){render();}else gate();
})();