const MO='jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const DY='mon|tues|wednes|thurs|fri|satur|sun';
const R=(s,f='gi')=>new RegExp(s,f);
const D={
scope:{l:'Pages / screens',w:5,c:R('\\b(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|single)[- ]?(?:pages?|screens?|sections?)\\b|\\b(?:landing page|one-pager|homepage)\\b'),q:'How many pages or screens do you need, and what is each one for?',r:'A 3-page site and a 12-page site are priced and scheduled very differently.'},
features:{l:'Features',w:5,f:1,q:'What must the product do on day one, and what can wait?',r:'Unlisted features turn into surprise work after the quote.'},
content:{l:'Content & assets',w:4,c:R('\\b(?:you|i|we|client|they)(?:[\'’]ll| will| shall)?\\s+(?:provide|supply|send|write|handle|prepare|create)\\b[^.,;!?\\n]*'),v:R('\\b(?:designs?|mockups?|logos?|photos?|images|copy|content|text|branding|wireframes?)\\b'),sv:1,vq:t=>`You mention “${t}”. Who supplies it, in what form, and by when?`,q:'Who provides the text, images and logo, and by when?',r:'Late or missing content is the most common cause of delay.'},
deadline:{l:'Deadline',w:5,c:R(`\\b(?:by|before|due|until)\\s+(?:next\\s+)?(?:(?:${DY})day|\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?(?:${MO})|(?:${MO})\\s+\\d{1,2})\\b|\\b(?:${MO})\\s+\\d{1,2}(?:st|nd|rd|th)?\\b|\\bin\\s+(?:\\d+|a|one|two|three|four|five|six)\\s+(?:days?|weeks?|months?)\\b|\\bwithin\\s+\\d+\\s+(?:days?|weeks?|months?)\\b|\\b\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}\\b|\\btomorrow\\b|\\bend of (?:the )?(?:week|month)\\b`),v:R('\\b(?:asap|as soon as possible|quickly|quick|fast|soon|urgent(?:ly)?|immediately|right away|rush)\\b'),sv:1,vq:t=>`What exact date does this need to be finished by? “${t}” isn’t a date.`,q:'What is the deadline, as a date?',r:'Without a date, “soon” means something different to each side.'},
budget:{l:'Budget',w:3,c:R('[$€£₹]\\s?\\d[\\d,.]*\\s?k?|\\b\\d[\\d,.]*\\s?(?:usd|eur|inr|rs|dollars|rupees)\\b|\\bbudget (?:of|is around|is)\\s+[$€£₹\\d][^.;\\n]*'),v:R('\\b(?:cheap|affordable|low[- ]cost|reasonable|budget[- ]friendly|tight budget|budget is tight)\\b'),sv:1,vq:t=>`What is the budget as a number or range? “${t}” can’t be quoted against.`,q:'What budget range do you have in mind?',r:'Scope that doesn’t fit the budget is found out too late.'},
design:{l:'Look & feel',w:3,c:R('\\b(?:like|similar to|inspired by)\\s+(?:the\\s+)?[\\w-]+\\.[a-z]{2,}\\b|\\b(?:brand colou?rs?|colou?r palette|style ?guide|brand guidelines|figma)\\b|#[0-9a-f]{6}\\b'),v:R('\\b(?:modern|clean|sleek|minimal(?:ist)?|nice|beautiful|professional|attractive|stylish|fresh|cool|simple|elegant|premium|user[- ]friendly|intuitive|polished|eye[- ]catching)\\b|\\b(?:like|similar to|inspired by)\\s+(?!a\\b|an\\b|the\\b|this\\b|that\\b)[\\w-]+'),vq:t=>/^(like|similar|inspired)/i.test(t)?`“${t}” is a reference. Which parts should be copied: look, features or flow?`:`“${t}” means different things to different people. Can you share two or three sites you like, or your brand colours?`,q:'Do you have brand colours, a logo or example sites we should follow?',r:'Taste can’t be inferred, and redesign rounds are costly.'},
platform:{l:'Platform / tech',w:3,c:R('\\b(?:wordpress|shopify|wix|squarespace|webflow|react|next\\.?js|vue|angular|laravel|django|flutter|react native|html|ios|android|mobile app|web ?app|woocommerce)\\b'),q:'Is there a platform or tech stack you need, or may I choose?',r:'The platform decides cost, hosting and who can edit the site later.'},
audience:{l:'Audience',w:3,c:R('\\b(?:for|target(?:ing)?|aimed at|audience(?: is)?)\\s+(?:our |my |the )?(?:customers|clients|students|users|visitors|patients|parents|members|shoppers|developers|businesses|tourists|teachers)\\b[^.;\\n]*'),q:'Who will use it, and what should they be able to do?',r:'Design and features should follow the real user.'},
done:{l:'Definition of done',w:4,c:R('\\b(?:done when|complete when|accepted when|acceptance criteria|sign[- ]?off|definition of done|success (?:means|is))\\b[^.;\\n]*'),q:'What must be true for you to call this finished and accepted?',r:'Without it, “finished” can be argued forever.'},
revisions:{l:'Revisions',w:2,c:R('\\b(?:\\d+|one|two|three|four|unlimited)\\s+(?:rounds? of\\s+)?(?:revisions?|rounds?)\\b'),q:'How many rounds of revisions are included?',r:'Open-ended changes quietly erase the margin.'},
hosting:{l:'Hosting & domain',w:2,c:R('\\b(?:i|we|you|client)\\s+(?:already\\s+)?(?:have|own|will buy|will provide)\\s+(?:a |the |our |my )?(?:domain|hosting)\\b[^.;\\n]*'),v:R('\\b(?:hosting|domain|deploy(?:ed|ment)?)\\b'),sv:1,vq:t=>`You mention “${t}”. Who sets it up and who pays?`,q:'Who provides and pays for the domain and hosting?',r:'Launch day stalls if nobody owns this.'},
payment:{l:'Payment terms',w:2,c:R('\\b\\d+\\s?%\\s*(?:upfront|advance|deposit)|\\b(?:upfront|deposit|milestones?|hourly|fixed[- ]price)\\b'),q:'How and when will payment be made (deposit, milestones)?',r:'Agreeing terms first avoids awkward chasing later.'},
other:{l:'Other unclear wording',w:1}
};
const FE=[['login|sign[- ]?up|user accounts?|authentication','User accounts'],['payments?|checkout|stripe|paypal|cart|online store|e-?commerce|online order(?:ing|s)?','Payments / ordering'],['booking|appointments?|reservations?|scheduling','Booking'],['blog|news section','Blog'],['contact form|contact us|enquiry form','Contact form'],['cms|admin (?:panel|dashboard)','Admin / CMS'],['search','Search'],['dashboard|analytics','Dashboard'],['multi[- ]?lingual|translations?','Multiple languages'],['newsletter|mailing list','Newsletter signup'],['seo','SEO'],['gallery|portfolio','Gallery / portfolio'],['live chat|chatbot','Chat'],['animations?','Animations'],['responsive|mobile[- ]friendly','Responsive layout'],['menu','Menu page']];
const SAMPLES=['Build a modern website quickly',
'Hi! I run a bakery in Pune. We need a 5-page website (home, menu, about, gallery, contact) with online ordering and a contact form, ready by 20 March. I’ll send the photos and logo, you write the copy. Budget around ₹40,000. Something clean, like ruchi.in. WordPress is fine. 2 rounds of revisions.',
'hey can u build me an app like uber for dog walkers?? needs to be simple n fast, i have some designs somewhere, launch asap. budget is tight. maybe also a website later etc'];
let src='',F=[],Q=[],ans={},ed={},flt='all',typ='Project';
const $=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SL={confirmed:'Confirmed',unclear:'Unclear',missing:'Missing'};
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1400)}
async function copy(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}toast('Copied')}

function analyze(text){
 src=text;F=[];ans={};ed={};let n=0;
 const add=(dim,status,raw,idx,o={})=>{let q=raw.trim().replace(/[.,;:]+$/,'').slice(0,90),i=idx;if(idx!=null){i=idx+raw.length-raw.trimStart().length;if(F.some(f=>f.idx!=null&&i<f.idx+f.quote.length&&f.idx<i+q.length))return}
  F.push({id:'f'+(++n),dim,status,quote:status==='missing'?'':q,idx:i,label:o.label||D[dim].l,q:o.q||''})};
 for(const k in D){const d=D[k];if(k==='other')continue;let found=false,unc=false;
  if(d.f){for(const[re,lb]of FE){const m=src.match(R('\\b(?:'+re+')\\b','i'));if(m){add(k,'confirmed',m[0],m.index,{label:lb});found=true}}}
  if(d.c)for(const m of src.matchAll(d.c)){add(k,'confirmed',m[0],m.index);found=true}
  if(d.v&&!(d.sv&&found))for(const m of src.matchAll(d.v)){const b=F.length;add(k,'unclear',m[0],m.index,{q:d.vq(m[0].trim())});if(F.length>b)unc=true}
  if(!found&&!unc)add(k,'missing','',null,{q:d.q})}
 let c=0;for(const m of src.matchAll(R('\\b(?:etc\\b\\.?|(?:and so on|a few|some|several|many|a lot of|stuff|things|maybe|probably|somehow|whatever|later|somewhere)\\b)'))){if(c>=6)break;const b=F.length;add('other','unclear',m[0],m.index,{q:`What exactly does “${m[0].trim()}” include? Please list the items.`});if(F.length>b)c++}
 const t=src.match(R('\\b(?:web ?site|landing page|web app|mobile app|app|online store|portfolio|logo|dashboard|e-?commerce|blog|game|chatbot|plugin)\\b','i'));typ=t?t[0][0].toUpperCase()+t[0].slice(1).toLowerCase():'Project';
 const seen=new Set();Q=[];
 for(const f of F){if(f.status==='confirmed')continue;const text=f.status==='missing'?D[f.dim].q:f.q;if(seen.has(text))continue;seen.add(text);Q.push({id:'q'+Q.length,dim:f.dim,text,quote:f.quote,why:f.status==='missing'?D[f.dim].r:'',w:D[f.dim].w,ms:f.status==='missing'?1:0})}
 Q.sort((a,b)=>b.w-a.w||b.ms-a.ms);Q.forEach((q,i)=>q.id='q'+i);Q=Q.slice(0,8);
}
const dimQ=k=>Q.filter(q=>q.dim===k);
const dimAns=k=>dimQ(k).filter(q=>(ans[q.id]||'').trim());
function dimScore(k){const fs=F.filter(f=>f.dim===k);const conf=fs.some(f=>f.status==='confirmed'),unc=fs.some(f=>f.status==='unclear');const qs=dimQ(k),a=dimAns(k);
 if(qs.length&&a.length===qs.length)return 1;let b=conf&&!unc?1:conf?.6:unc?.25:0;if(a.length)b=Math.max(b,.6);return b}
function val(k){const parts=[...new Set(F.filter(f=>f.dim===k&&f.status==='confirmed').map(f=>'“'+f.quote+'”'))];
 const a=dimAns(k).map(q=>ans[q.id].trim()+' (client answer)');const all=[...parts,...a];
 const hint=F.filter(f=>f.dim===k&&f.status==='unclear').map(f=>'“'+f.quote+'”');
 return{text:all.length?all.join('; '):'To be confirmed',ok:all.length>0,hint:hint.length&&!a.length?'Request says '+hint.join(', ')+', which is not specific enough.':''}}
const fv=k=>ed['f:'+k]??val(k).text;
function checklist(){const L=[];
 for(const f of F.filter(f=>f.dim==='features'&&f.status==='confirmed'))L.push(`- [ ] ${f.label}: “${f.quote}”`);
 for(const k of['scope','platform','content','deadline','design','revisions']){const v=val(k);L.push(v.ok?`- [ ] ${D[k].l}: ${v.text}`:`- [ ] To be confirmed: ${D[k].l.toLowerCase()}`)}
 if(!F.some(f=>f.dim==='features'&&f.status==='confirmed'))L.push('- [ ] To be confirmed: features');
 const v=val('done');L.push(v.ok?`- [ ] Done when: ${v.text}`:'- [ ] To be confirmed: definition of done');return L.join('\n')}
const clv=()=>ed.cl??checklist();
function briefMd(){const ks=Object.keys(D).filter(k=>k!=='other');
 return`# Project brief: ${typ}\n\nDraft from the client’s pasted request. Items marked To be confirmed have not been agreed.\n\n## Details\n${ks.map(k=>`- **${D[k].l}:** ${fv(k)}`).join('\n')}\n\n## Deliverables checklist\n${clv()}\n\n## Original request\n${src.split('\n').map(l=>'> '+l).join('\n')}\n`}

function renderMarks(){const sp=F.filter(f=>f.idx!=null).sort((a,b)=>a.idx-b.idx);let o='',p=0;
 for(const f of sp){o+=esc(src.slice(p,f.idx))+`<mark class="${f.status}" data-f="${f.id}" tabindex="0">${esc(src.slice(f.idx,f.idx+f.quote.length))}</mark>`;p=f.idx+f.quote.length}
 $('orig').innerHTML=o+esc(src.slice(p));
 const qf=F.filter(f=>f.quote),ok=qf.filter(f=>src.includes(f.quote)).length;
 $('prov').textContent=`✓ Provenance check: ${ok} of ${qf.length} quotes found word for word in your request. Nothing invented.`}
function renderFinds(){const cnt=s=>F.filter(f=>f.status===s).length;
 $('chips').innerHTML=[['all','All '+F.length],['confirmed','Confirmed '+cnt('confirmed')],['unclear','Unclear '+cnt('unclear')],['missing','Missing '+cnt('missing')]].map(([k,t])=>`<button class="s" data-flt="${k}" aria-pressed="${flt===k}">${t}</button>`).join('');
 const ord={unclear:0,missing:1,confirmed:2};
 $('finds').innerHTML=F.filter(f=>flt==='all'||f.status===flt).sort((a,b)=>ord[a.status]-ord[b.status]).map(f=>{
  const note=f.status==='missing'?D[f.dim].r:f.status==='unclear'?'Not specific enough to build from.':'Stated in the request.';
  return`<div class="f ${f.status}" id="c-${f.id}"><span class="pill ${f.status}">${SL[f.status]}</span> <b>${esc(f.label)}</b>${f.quote?`<q>“${esc(f.quote)}”</q>`:''}<div class="n">${esc(note)}</div></div>`}).join('')}
function readiness(){const ks=Object.keys(D).filter(k=>k!=='other');const tot=ks.reduce((s,k)=>s+D[k].w,0),got=ks.reduce((s,k)=>s+D[k].w*dimScore(k),0);return Math.round(got/tot*100)}
function renderScore(){const p=readiness();
 $('score').textContent=p+'%';$('barf').style.width=p+'%';
 $('verdict').textContent=p<50?'Not ready to quote. Key decisions are open.':p<80?'Quote with caveats. A few decisions are still open.':'Ready to quote.'}
function renderQs(){$('qs').innerHTML=Q.length?Q.map((q,i)=>`<div class="q" id="${q.id}"><div class="t">${i+1}. ${esc(q.text)} <span class="pill ${q.w>=4?'missing':q.w>=3?'unclear':'confirmed'}">${q.w>=4?'High':q.w>=3?'Medium':'Low'}</span></div>${q.quote?`<div class="n">You wrote: “${esc(q.quote)}”</div>`:`<div class="n">${esc(q.why)}</div>`}<input type="text" data-q="${q.id}" aria-label="Client’s answer to question ${i+1}" placeholder="Client’s answer (optional)" value="${esc(ans[q.id]||'')}" style="margin-top:6px"></div>`).join(''):'<p class="n">No open questions. Every key decision is stated in the request.</p>'}
function renderBrief(){const ks=Object.keys(D).filter(k=>k!=='other');
 $('fields').innerHTML=ks.map(k=>{const v=val(k),cur=fv(k);return`<div class="fld ${cur==='To be confirmed'?'tbc':''}"><label for="fd-${k}"><span class="pill ${v.ok?'confirmed':'missing'}">${v.ok?'Confirmed':'To confirm'}</span>${D[k].l}</label><textarea id="fd-${k}" data-k="${k}" rows="1">${esc(cur)}</textarea>${v.hint?`<div class="n">${esc(v.hint)}</div>`:''}</div>`}).join('');
 $('cl').value=clv();grow()}
function grow(){document.querySelectorAll('.fld textarea').forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+2+'px'})}
function renderAll(){$('out').classList.remove('hide');$('orig').closest('.card');renderMarks();renderFinds();renderScore();renderQs();renderBrief()}

$('go').onclick=()=>{const t=$('src').value.trim();if(!t){toast('Paste a request first');return}analyze(t);flt='all';renderAll();$('out').scrollIntoView({behavior:'smooth'})};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{$('src').value=SAMPLES[b.dataset.s];$('go').click()});
document.addEventListener('click',e=>{const m=e.target.closest('mark[data-f]');if(m&&m.dataset.f){flt='all';renderFinds();const c=$('c-'+m.dataset.f);c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.add('hl');setTimeout(()=>c.classList.remove('hl'),1500)}
 const f=e.target.closest('[data-flt]');if(f){flt=f.dataset.flt;renderFinds()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('mark[data-f]'))e.target.click()});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.q){ans[t.dataset.q]=t.value;for(const k in ed)if(k==='cl')delete ed.cl;renderScore();renderBrief()}
 else if(t.dataset.k){ed['f:'+t.dataset.k]=t.value;t.style.height='auto';t.style.height=t.scrollHeight+2+'px';t.parentNode.classList.toggle('tbc',t.value.trim()==='To be confirmed')}
 else if(t.id==='cl')ed.cl=t.value});
$('cq').onclick=()=>{if(!Q.length){toast('Nothing to ask');return}copy(`Hi, thanks for sending this over. Before I start, I need to confirm a few things so we both expect the same result:\n\n${Q.map((q,i)=>`${i+1}. ${q.text}`).join('\n')}\n\nOnce I have these I can send a clear scope and quote.`)};
$('cb').onclick=()=>copy(briefMd());
$('dl').onclick=()=>{const a=document.createElement('a');a.href='data:text/markdown;charset=utf-8,'+encodeURIComponent(briefMd());a.download='project-brief.md';document.body.appendChild(a);a.click();a.remove()};
$('rs').onclick=()=>{ed={};renderBrief();toast('Edits reset')};
