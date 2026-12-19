'use strict';

// 界面状态、事件和本次生成记录。
const $=id=>document.getElementById(id);
const defaultLength=100;
let bank='thunder', baseline, opts, sourceName=BANKS[bank].name;
let current=null, timer, noticeTimer, uploadID=0;
const ini=$('ini'), panel=$('configPanel'), dialog=$('editorDialog'), info=$('info'), out=$('output');

// 编辑器展开、收起和配置检查时更换图标。
function icon(name) {
  return '<img class="ic" src="./assets/icons/'+name+'.svg" alt="" aria-hidden="true">';
}
function notice(s,error=false){
  const el=$('toast');
  (dialog.open?dialog:info.open?info:document.body).append(el);
  el.textContent=s;el.classList.toggle('error',error);el.hidden=false;
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.hidden=true,error?5200:2300);
}
function numbers(){
  let n=1+(ini.value.match(/\n/g)||[]).length;
  let first=Math.max(0,Math.floor(ini.scrollTop/parseFloat(getComputedStyle(ini).lineHeight))-1);
  const line=$('lineNumbers');
  line.textContent=Array.from({length:Math.min(13,Math.max(0,n-first))},(_,i)=>String(i+first+1).padStart(2,'0')).join('\n');
  line.style.transform='translateY('+(first*parseFloat(getComputedStyle(ini).lineHeight)-ini.scrollTop)+'px)';
}
function calculate(){
  opts.sub=100-opts.main;
  opts.raw=100-kinds.reduce((sum,k)=>sum+opts[k],0);
}
function refreshControls(skip=''){
  calculate();
  $('tune').classList.toggle('changed',ratesDiffer(opts,baseline));
  $('mainRate').value=opts.main;
  $('mainRate').style.setProperty('--val',opts.main+'%');
  $('mainRate').setAttribute('aria-valuetext','主库 '+opts.main+'%，副库 '+opts.sub+'%');
  for(let k of ['main','sub','raw'])$(k+'Val').textContent=opts[k]+'%';
  for(let k of [...kinds,'punct']){
    $(k+'Range').value=opts[k];
    $(k+'Range').setAttribute('aria-valuetext',opts[k]+'%');
    $(k+'Range').style.setProperty('--val',opts[k]+'%');
    if(skip!==k)$(k+'Num').value=opts[k];
  }
  if(skip!=='length')$('length').value=opts.length;
  for(let b of $('quick').children){
    b.classList.toggle('active',+b.textContent===opts.length);
    b.setAttribute('aria-pressed',String(+b.textContent===opts.length));
  }
  $('inc').disabled=opts.length>=50000;$('dec').disabled=opts.length<=1;
}
function setProbability(k,n,editing=false,origin=null){
  // 同一次拖动始终以按下时的比例分配余量，拖回原值即可恢复其他项。
  if(origin && origin.session===session && origin.opts===opts){
    for(const t of kinds)opts[t]=origin.rates[t];
  }
  opts[k]=Math.max(0,Math.min(100,Math.round(n)));
  if(kinds.includes(k)){
    const other=kinds.filter(t=>t!==k);
    const total=other.reduce((sum,t)=>sum+opts[t],0), room=100-opts[k];
    if(total>room){
      // 保持刚编辑的滑杆不动，其他项按最大余数法分配剩余的整数百分点。
      const parts=other.map(t=>({t,n:Math.floor(opts[t]*room/total),r:(opts[t]*room)%total}));
      const extra=room-parts.reduce((sum,p)=>sum+p.n,0);
      parts.sort((a,b)=>b.r-a.r).forEach((p,i)=>{opts[p.t]=p.n+Number(i<extra)});
    }
  }
  refreshControls(editing?k:'');
  if(current) session.rates = ratesFrom(opts);
}
function setLength(v,editing=false,explicit=false){
  const value=Math.max(1,Math.min(50000,Math.round(v)));
  const changed=value!==opts.length;
  opts.length=value;
  if(current) session.length = value;
  refreshControls(editing?'length':'');
  syncResultControls();
  if(editing){
    if(!changed)return;
    stopLengthTimer();
    lengthTimer=setTimeout(()=>generate(true),260);
  }else if(changed || (explicit && (lengthTimer!==null || !displayed||displayed.opts.length!==value))){
    generate(true);
  }
}
function numberEvents(el,key){
  const commit=editing=>{
    if(el.value===''||!Number.isFinite(el.valueAsNumber)){if(!editing)refreshControls();return}
    const n=el.valueAsNumber;
    if(key==='length')setLength(n,editing);else setProbability(key,n,editing);
    if(opts[key]!==n)el.value=opts[key];
  };
  el.oninput=()=>commit(true);el.onblur=()=>commit(false);
  el.onkeydown=e=>{if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey){el.blur();if(key==='length'&&lengthTimer!==null)generate(true)}};
  el.onfocus=()=>el.select();
}
function makeRates(){
  for(const [k,color] of [['rules','var(--yellow)'],['sentences','var(--lilac)'],['combos','var(--mint)'],['fixed','#ffa65c'],['punct','var(--pink)']]){
    const row=document.createElement('div'), title=k==='punct'?'独立标点':k==='fixed'?'固定词':labels[k];
    row.className='rate';row.style.setProperty('--c',color);
    if(k!=='punct')row.id=k+'Row';
    if(k==='fixed'){
      row.hidden=true;
      row.title='按整词抽取【固定】中的条目，计入片段概率总和。';
    }
    row.innerHTML='<label for="'+k+'Range">'+title+'</label><input type="range" min="0" max="100" id="'+k+'Range"><div class="pct"><input type="number" min="0" max="100" step="1" id="'+k+'Num" inputmode="numeric" aria-label="'+title+'概率百分数"><span>%</span></div>';
    $(k==='punct'?'punctRow':'mixRows').append(row);
    const range=$(k+'Range'), field=$(k+'Num');
    let origin=null;
    if(kinds.includes(k)){
      range.addEventListener('pointerdown',e=>{
        if(e.isPrimary && e.button===0)origin={session,opts,rates:ratesFrom(opts)};
      });
      for(const type of ['change','pointerup','pointercancel','lostpointercapture','blur','keydown']){
        range.addEventListener(type,()=>{origin=null});
      }
    }
    range.oninput=()=>setProbability(k,+range.value,false,origin);
    row.querySelector('.pct').onclick=e=>{if(e.target!==field){field.focus();field.select()}};
    numberEvents(field,k);
  }
  $('mainRate').oninput=e=>setProbability('main',+e.target.value);
  numberEvents($('length'),'length');
  $('quick').onclick=e=>{if(e.target.matches('button'))setLength(Number(e.target.textContent),false,true)};
  $('dec').onclick=()=>setLength(opts.length-1);$('inc').onclick=()=>setLength(opts.length+1);
  $('reset').onclick=()=>{
    if(!updateConfig('reset'))return notice($('summary').textContent,true);
    if(generate(true))notice('已恢复 100 字和当前字库的默认概率。');
  };
  refreshControls();
}
// 空栏不参与抽取。旧版字库和缺少部分栏目的自定义字库也可直接载入。
function availableRates(data){
  const rates={...data.rates};
  if(!data.main.length&&data.sub.length)rates.main=0;
  if(!data.sub.length&&data.main.length)rates.main=100;
  const available=k=>data[k].length>0;
  for(const k of [...kinds,'punct'])if(!available(k))rates[k]=0;
  if(!data.main.length&&!data.sub.length){
    const choices=kinds.filter(available);
    let total=choices.reduce((sum,k)=>sum+rates[k],0),remain=100;
    choices.forEach((k,i)=>{
      rates[k]=i===choices.length-1?remain:total?Math.floor(rates[k]*100/total):0;
      remain-=rates[k];
    });
  }
  return rates;
}
// 设置与回看位置属于字库。历史条目保存生成时的参数，翻页不会改动当前设置。
const historyLimit = 20;
function createSession(length = defaultLength){
  return {length, rates:null, records:[], index:-1, readingMode:'auto', editorX:0, editorY:0};
}
const sessions = Object.fromEntries(Object.keys(BANKS).map(id=>[id,createSession()]));
let session = sessions.thunder;
let displayed = null;

// 自定义 INI 按实际内容区分，避免重名文件与内置库串用历史。
// 只为生成成功的自定义配置保留记录，总计至多 20 条，草稿不占用记录。
const customSessions = new Map();
const customTimeline = [];
function sessionFor(key,mode){
  if(key!=='custom') return sessions[key];
  const text = ini.value.trim();
  if(session.snapshot===text) return session;
  const saved = customSessions.get(text);
  if(saved) return saved;
  const draft = createSession(mode==='import' ? defaultLength : opts.length);
  draft.snapshot = text;
  return draft;
}

function loadRates(mode,selected){
  const next = availableRates(current);
  const target = sessionFor(selected,mode);
  const entering = target!==session;
  const newDefaults = ratesDiffer(next,baseline);
  baseline = next;
  if(entering) stopLengthTimer();
  session = target;
  if(mode==='reset'){
    session.length = defaultLength;
    session.rates = null;
  }
  if(mode==='import'&&!session.records.length)session.rates=null;
  if(entering || !session.rates || mode==='switch' || newDefaults){
    // 手动编辑字库正文时，如概率行未变则沿用面板设置。
    const editing = selected==='custom' && mode==='sync' && !newDefaults;
    const chosen = session.rates || (editing ? ratesFrom(opts) : next);
    opts = {length:session.length, ...chosen};
    session.rates = ratesFrom(opts);
    refreshControls();
  }
}
const logo=$('cat');
const catArt={
  thunder:{src:logo.getAttribute('src'),alt:logo.alt},
  motion:{src:logo.dataset.motionSrc,alt:'闭眼微笑，随着音乐翩翩起舞的粉猫'},
  custom:{src:logo.dataset.customSrc,alt:'戴着墨镜、举起扳手的紫色灵感猫'}
};
logo.removeAttribute('data-motion-src');
logo.removeAttribute('data-custom-src');
// 专业版和自定配置共用一张紫猫，单文件中也只嵌入一次。
$('proMascot').src=catArt.custom.src;
function syncCat(kind){
  const key=document.body.dataset.edition==='pro'?'custom':kind;
  if(logo.dataset.bank===key)return;
  const art=catArt[key];
  logo.classList.remove('laugh');
  logo.dataset.bank=key;logo.alt=art.alt;logo.src=art.src;
  const decoration=$('decoration');
  if(decoration)decoration.src='./assets/images/header-'+key+'.svg';
}
// 内置原文只在启动时保存一次。编辑、粘贴、导入均进入自定，不根据原文猜测来源。
let activeKind='thunder', savedCustom=null, displayedSession=null;
const builtinText=Object.create(null);
function initBuiltinText(){
  for(const id of Object.keys(BANKS))builtinText[id]=BANKS[id].ini;
  Object.freeze(builtinText);
}
const bankName=key=>key==='custom'?'自定':BANKS[key].name;
function saveEditorPosition(){
  session.editorX=ini.scrollLeft;
  session.editorY=ini.scrollTop;
}
function showEditorPosition(){
  ini.scrollLeft=session.editorX;
  ini.scrollTop=session.editorY;
  numbers();
}
function showKind(key){
  activeKind=key;
  const custom=key==='custom';
  if(!custom)bank=key;
  const label=bankName(key);
  const source=$('source');
  source.dataset.kind=key;
  source.textContent=label;
  source.title=custom?'自定 · '+sourceName:'内置 · '+label;
  document.body.dataset.theme=key;
  out.closest('.result').dataset.bank=key;
  $('resultName').textContent=label;
  for(const id of Object.keys(BANKS))$(id).setAttribute('aria-pressed',String(id===key));
  const restore=$('restore'),back=$('recallCustom');
  restore.disabled=!custom;
  restore.hidden=!custom&&!!savedCustom;
  restore.title='恢复内置「'+bankName(bank)+'」';
  restore.setAttribute('aria-label',restore.title);
  back.hidden=custom||!savedCustom;
  syncCat(key);
}

function beginCustom(name){
  stopLengthTimer();
  clearTimeout(timer);
  const entering=activeKind!=='custom';
  if(entering)saveEditorPosition();
  sourceName=name;
  current=null;
  $('exportIni').disabled=true;
  $('toast').hidden=true;
  if(entering)showKind('custom');
  syncResultControls(true);
}

function updateConfig(mode='sync',parsed=null){
  clearTimeout(timer);timer=null;
  const summary=$('summary');
  summary.className='';summary.textContent='';
  try{
    current=parsed||parseINI(ini.value);
    summary.innerHTML=icon('check');
    for(const k of ['main','sub','fixed','rules','combos','punct','sentences']){
      const node=document.createElement('span');
      node.innerHTML=labels[k]+' <b>'+current[k].length+'</b>';
      if(k==='fixed')node.title=current.fixed.length?'固定词 · '+current.fixed.join(' '):'尚未设置固定词';
      summary.append(node);
    }
  }catch(e){
    current=null;summary.className='err';summary.textContent=e.message;
  }
  $('exportIni').disabled=!current;
  if(!current){
    $('source').title=summary.textContent;
    syncResultControls();numbers();return null;
  }
  if(activeKind==='custom')$('source').title='自定 · '+sourceName;
  $('fixedRow').hidden=!current.fixed.length;
  $('mixRows').classList.toggle('no-fixed',!current.fixed.length);
  $('fixedRange').disabled=$('fixedNum').disabled=!current.fixed.length;
  loadRates(mode,activeKind);
  syncResultControls();numbers();return current;
}
// 同一份自定配置再次粘贴或导入时，恢复该配置的历史，不另抽一条。
function finishCustom(automatic,parsed=null){
  if(!updateConfig(automatic?'import':'sync',parsed))return;
  const prior=session.records[session.index];
  if(prior)drawRecord(prior);
  else if(automatic){
    const adjusted=ratesDiffer(current.rates,baseline);
    if(generate(true)&&adjusted)notice('已按可用栏目调整概率。');
  }
}
function applyINI(text,name){
  const value=upgradeINI(text);
  const parsed=parseINI(value);
  beginCustom(name||'导入的 INI');
  ini.value=value;ini.scrollTop=ini.scrollLeft=0;
  finishCustom(true,parsed);
}
function stopLengthTimer(){
  clearTimeout(lengthTimer);
  lengthTimer=null;
}
function cancelPending(){
  stopLengthTimer();
  clearTimeout(timer);timer=null;
  uploadID++;
  $('toast').hidden=true;
}
function setBank(key){
  if(!Object.prototype.hasOwnProperty.call(BANKS,key))return;
  if(activeKind===key){uploadID++;return}
  const editing=timer!=null;
  cancelPending();
  if(activeKind==='custom'){
    if(editing)updateConfig();
    savedCustom={text:ini.value,sourceName,opts:{...opts},baseline:{...baseline},
      session,x:ini.scrollLeft,y:ini.scrollTop};
  }else saveEditorPosition();
  const preset=BANKS[key];
  if(!preset.parsed)preset.parsed=parseINI(builtinText[key]);
  ini.value=builtinText[key];
  sourceName=preset.name;
  showKind(key);
  updateConfig('switch',preset.parsed);
  showEditorPosition();
  const prior=session.records[session.index];
  if(prior)drawRecord(prior);
  else generate(true);
}
function recallCustom(){
  if(activeKind==='custom'||!savedCustom)return;
  cancelPending();
  const draft=savedCustom;
  beginCustom(draft.sourceName);
  ini.value=draft.text;
  opts={...draft.opts};baseline={...draft.baseline};
  session=draft.session;
  refreshControls();
  if(updateConfig()){
    const prior=session.records[session.index];
    if(prior)drawRecord(prior);
  }
  ini.scrollLeft=draft.x;ini.scrollTop=draft.y;numbers();
}
function moveInHistory(delta){
  if(!current||session.records[session.index]!==displayed)return;
  const entry=session.records[session.index+delta];
  if(entry)drawRecord(entry);
}
function syncResultControls(editing=false){
  const record=displayed;
  if(!record)return;
  const aligned=!!current&&session.records[session.index]===record&&record.bankKey===activeKind;
  const label=bankName(activeKind),chip=$('resultName');
  const note=$('pendingLabel');
  const hint='仍显示上次的「'+record.name+'」结果。';
  chip.title=aligned?label+' · 本库历史':label+' · '+hint;
  chip.setAttribute('aria-label','当前配置为'+label);
  note.hidden=aligned;
  note.textContent=aligned?'':current||editing?'待生成':'请检查 INI';
  note.title=hint+'生成后更新。';
  $('stats').querySelector('span').textContent=aligned?'本次统计':'上次统计';
  $('stats').setAttribute('aria-label',aligned?'本次统计':'上次统计，'+record.name);
  $('historyBar').setAttribute('aria-label',aligned?label+'的历史记录':label+'配置，'+hint);
  for(const id of ['prev','next','pos'])$(id).hidden=!aligned;
  $('prev').disabled=!aligned||session.index<=0;
  $('next').disabled=!aligned||session.index>=session.records.length-1;
  const mismatch=opts.length!==record.opts.length;
  const caption=mismatch?'生成 '+opts.length+' 字':'生成文本';
  if($('generateLabel').textContent!==caption)$('generateLabel').textContent=caption;
  $('generate').title='按当前设置生成'+label+'文本，共 '+opts.length+' 字';
  $('count').title=(aligned?'当前结果 ':'上次「'+record.name+'」结果 ')+record.opts.length+' 字'+(mismatch?'，下次生成 '+opts.length+' 字':'');
  for(const [id,state] of Object.entries(sessions)){
    const title=BANKS[id].name;
    $(id).title=state.records.length?
      title+' · 目标 '+state.length+' 字 · 第 '+(state.index+1)+' / '+state.records.length+' 条':
      '首次打开'+title+'，自动生成 '+state.length+' 字';
  }
}
function configure(){
  for(const k of Object.keys(BANKS))$(k).onclick=()=>setBank(k);
  $('restore').onclick=()=>setBank(bank);
  $('recallCustom').onclick=recallCustom;
  ini.addEventListener('scroll',numbers);
  let replacing=null;
  ini.addEventListener('beforeinput',e=>{
    replacing=e.inputType==='insertFromPaste'?ini.selectionStart===0&&ini.selectionEnd===ini.value.length:null;
  });
  ini.addEventListener('input',e=>{
    uploadID++;
    const paste=e.inputType==='insertFromPaste';
    const full=paste&&(replacing!=null?replacing:(e.data!=null&&e.data.replace(/\r\n?/g,'\n')===ini.value));
    replacing=null;
    beginCustom(full?'剪贴板':'手动编辑');
    if(full){
      const upgraded=upgradeINI(ini.value);
      if(upgraded!==ini.value)ini.value=upgraded;
      finishCustom(true);
    }else{
      timer=setTimeout(()=>finishCustom(false),75);
    }
  });
  $('expand').onclick=()=>{
    if(dialog.open){dialog.close();return}
    dialog.append(panel);$('done').hidden=false;dialog.showModal();
    $('expand').innerHTML=icon('close');$('expand').title='退出展开';$('expand').setAttribute('aria-label','退出展开');
    ini.focus();ini.scrollTop=0;
  };
  $('done').onclick=()=>dialog.close();
  dialog.onclose=()=>{
    document.querySelector('main').append(panel);$('done').hidden=true;
    $('expand').innerHTML=icon('expand');$('expand').title='展开编辑';$('expand').setAttribute('aria-label','展开配置编辑器');
    $('expand').focus({preventScroll:true});ini.scrollTop=0;numbers();if(timer!=null)finishCustom(false);
  };
  $('paste').onclick=async()=>{
    const request=++uploadID;
    let v;
    try{v=await navigator.clipboard.readText()}catch{}
    if(request!==uploadID)return;
    if(!v){
      ini.focus();ini.select();notice('已选中配置区，请按 Ctrl / ⌘ + V 粘贴，或在手机上长按粘贴。');return
    }
    try{applyINI(v,'剪贴板')}catch(e){notice(e.message,true)}
  };
  $('importBtn').onclick=()=>$('file').click();
  $('file').onchange=()=>{const f=$('file').files[0];$('file').value='';if(f)readFile(f)};
  let depth=0;
  document.addEventListener('dragenter',e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();depth++;$('drop').hidden=false}});
  document.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault()});
  document.addEventListener('dragleave',()=>{depth=Math.max(0,depth-1);if(!depth)$('drop').hidden=true});
  document.addEventListener('drop',e=>{
    if(!e.dataTransfer.files.length)return;
    e.preventDefault();depth=0;$('drop').hidden=true;
    if(e.dataTransfer.files.length!==1)return notice('请每次导入一份 INI 文件。',true);
    readFile(e.dataTransfer.files[0]);
  });
}
async function readFile(f){
  const id=++uploadID;
  try{
    if(f.size>4000000)throw Error('文件过大，请选择 4 MB 以内的文本文件。');
    const buf=new Uint8Array(await f.arrayBuffer());
    if(id!==uploadID)return;
    let enc=buf[0]===255&&buf[1]===254?'utf-16le':buf[0]===254&&buf[1]===255?'utf-16be':'utf-8';
    let text;
    try{text=new TextDecoder(enc,{fatal:true}).decode(buf)}catch{text=new TextDecoder('gb18030',{fatal:true}).decode(buf)}
    if(text.includes('\0'))throw Error('文件含有非文本数据，请用 UTF-8 格式保存。');
    applyINI(text,f.name.replace(/\.(ini|txt)$/i,'').slice(0,80));
  }catch(e){notice('导入失败。'+e.message,true)}
}


function readableThunder(text,cuts,mode,cap,spans=[]){
  if(mode==='raw'||!cuts)return text;
  if(mode==='sentence'){
    let pos=0;
    return text.replace(/[。！？?!]+(?=[^。！？?!\s])/gu,(stop,offset)=>{
      const cut=offset+stop.length;
      while(pos<spans.length && spans[pos+1]<=cut)pos+=2;
      return pos<spans.length && spans[pos]<cut ? stop : stop+'\n';
    });
  }
  if(text.includes('\n')||text.length<=cap)return text;
  // 让每行接近可读宽度，优先句末，其次逗号，再其次片段边界。计入末行以减少孤行。
  const n=cuts.length-1, width=new Uint32Array(n+1);
  for(let i=1;i<=n;i++)width[i]=width[i-1]+Array.from(text.slice(cuts[i-1],cuts[i])).length;
  const score=new Float64Array(n+1), next=new Uint32Array(n);
  const target=cap*.84;
  for(let i=n-1;i>=0;i--){
    let best=Infinity;
    for(let j=i+1;j<=n;j++){
      const columns=width[j]-width[i];
      if(columns>cap&&j>i+1)break;
      const last=text[cuts[j]-1];
      const penalty=(j===n||/[。！？.!?]/u.test(last)) ? 0 : (/[，、：,；;]/u.test(last) ? 0.065 : 0.18);
      const cost=score[j]+((columns-target)/cap)**2+penalty+.02;
      if(cost<best){best=cost;next[i]=j}
    }
    score[i]=best;
  }
  const output=[];
  for(let i=0;i<n;i=next[i])output.push(text.slice(cuts[i],cuts[next[i]]));
  return output.join('\n');
}
let lengthTimer=null;
function readingWidth(){
  const style=getComputedStyle(out);
  const em=(parseFloat(style.fontSize)||20)+(parseFloat(style.letterSpacing)||0);
  const capacity=Math.floor(((out.clientWidth||730)-20)/em);
  return Math.max(10,Math.min(33,capacity));
}
function renderReading(keepScroll=false){
  const record=displayed;
  if(!record)return;
  const top=keepScroll?out.scrollTop:0;
  $('lineMode').hidden=!record.cuts;
  const readingMode=displayedSession.readingMode;
  $('lineMode').value=readingMode;
  out.textContent=record.cuts?readableThunder(record.text,record.cuts,readingMode,readingWidth(),record.spans):record.text;
  out.scrollTop=top;
}

function drawRecord(record,fresh=false){
  if(cancelReveal)cancelReveal();
  const index = session.records.indexOf(record);
  if(index<0) return;
  stopLengthTimer();
  session.index = index;
  const same = record===displayed;
  if(!same && displayed) displayed.scrollTop = out.scrollTop;
  displayed = record;
  displayedSession=session;
  $('count').textContent = record.opts.length.toLocaleString('zh-CN')+' 字';
  $('stats').title = record.name+' · 抽取统计';
  $('clipnote').hidden = !record.clipped;
  $('pos').textContent = (index+1)+' / '+session.records.length;
  $('pos').title = record.name+' · 本库最近 '+session.records.length+' 条';
  $('prev').title = record.name+' · 上一条';
  $('next').title = record.name+' · 下一条';
  $('historyBar').setAttribute('aria-label',record.name+'的历史记录');
  syncResultControls();
  if(same) return;
  out.classList.remove('pop');
  renderReading();
  out.scrollTop = record.scrollTop || 0;
  if(fresh){ void out.offsetWidth; out.classList.add('pop'); }
}

function addRecord(record){
  // 在中间翻页时点生成，也追加到末尾，不截去后面的结果。
  session.records.push(record);
  if(record.bankKey==='custom'){
    customSessions.set(session.snapshot,session);
    customTimeline.push(session);
    if(customTimeline.length>historyLimit){
      const old = customTimeline.shift();
      old.records.shift();
      old.index = Math.max(0,old.index-1);
      if(!old.records.length) customSessions.delete(old.snapshot);
    }
  }else if(session.records.length>historyLimit){
    session.records.shift();
  }
  drawRecord(record,true);
}
// 仅手动生成后跟随正文。每次点击最多安排一次，用户接手时立即停止。
let cancelReveal=null;
function revealAfterCat(){
  if(!matchMedia('(max-width:860px)').matches&&!matchMedia('(pointer:coarse)').matches)return;
  const cat=$('cat'), record=displayed;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const initialWidth=window.innerWidth;
  const startY=window.scrollY;
  let lastY=startY, frame=0, timerId=0, waiting=true;
  const actions=['pointerdown','mousedown','touchstart','touchmove','wheel','keydown','click','input','change','visibilitychange','dragenter'];
  function stop(){
    if(cancelReveal!==stop)return;
    cancelReveal=null;
    if(frame)cancelAnimationFrame(frame);
    clearTimeout(timerId);
    cat.removeEventListener('animationend',settle);
    for(const action of actions)document.removeEventListener(action,stop,true);
    document.removeEventListener('scroll',checkScroll);
  }
  function checkScroll(){
    if(Math.abs(window.scrollY-lastY)>1)stop();
  }
  function invalid(){
    const v=window.visualViewport;
    return cancelReveal!==stop||displayed!==record||document.hidden||window.innerWidth!==initialWidth||
      (v&&v.scale>1.01)||Math.abs(window.scrollY-lastY)>1;
  }
  function settle(event){
    if(!waiting||cancelReveal!==stop)return;
    if(event&&(event.target!==cat||event.animationName!==animation))return;
    waiting=false;
    clearTimeout(timerId);
    cat.removeEventListener('animationend',settle);
    if(invalid())return stop();
    const v=window.visualViewport, top=v?v.offsetTop:0, bottom=top+(v?v.height:window.innerHeight);
    const body=out.getBoundingClientRect();
    if(body.top>=top-1){
      if(body.bottom<=bottom+1)return stop();
      // 短句下方可能有留白，仅留白超出视野时不移动页面。
      if(body.top<bottom&&out.scrollHeight<=out.clientHeight+1&&document.createRange){
        const lines=document.createRange();
        lines.selectNodeContents(out);
        const text=lines.getBoundingClientRect();
        if(text.height>0&&text.bottom<=bottom+1)return stop();
      }
    }
    const panel=document.querySelector('.result').getBoundingClientRect();
    // 能放得下时只滚动必要的距离，长文优先露出标题和首行。
    const heading=panel.top-top-12;
    const shift=body.top<top?heading:Math.min(Math.max(0,heading),panel.bottom-bottom+12);
    const target=Math.max(0,startY+shift);
    const distance=target-startY;
    if(Math.abs(distance)<2)return stop();
    if(reduced){window.scrollTo(window.scrollX,target);return stop()}
    const duration=Math.min(420,210+Math.abs(distance)*.38);
    let start=null;
    function step(now){
      if(invalid())return stop();
      if(start===null)start=now;
      const t=Math.min(1,(now-start)/duration);
      window.scrollTo(window.scrollX,startY+distance*t*t*(3-2*t));
      lastY=window.scrollY;
      if(t<1)frame=requestAnimationFrame(step);
      else stop();
    }
    frame=requestAnimationFrame(step);
  }
  cancelReveal=stop;
  for(const action of actions)document.addEventListener(action,stop,{capture:true,passive:true});
  document.addEventListener('scroll',checkScroll,{passive:true});
  const style=getComputedStyle(cat), animation=style.animationName;
  const length=style.animationDuration||'0s';
  const ms=parseFloat(length)*(length.endsWith('ms')?1:1000);
  if(reduced||animation==='none'||!ms){
    frame=requestAnimationFrame(()=>settle());
    return;
  }
  cat.addEventListener('animationend',settle);
  // 部分内嵌浏览器漏发 animationend 时才用测得的时长兜底。
  timerId=setTimeout(()=>settle(),ms+120);
}

function generate(automatic=false){
  if(cancelReveal)cancelReveal();
  stopLengthTimer();
  const upgraded=upgradeINI(ini.value);if(upgraded!==ini.value)ini.value=upgraded;
  if(!updateConfig()){
    notice($('summary').textContent,true);
    if(matchMedia('(min-width:861px) and (hover:hover) and (pointer:fine)').matches)ini.focus({preventScroll:true});
    return;
  }
  try{
    refreshControls(automatic===true&&document.activeElement===$('length')?'length':'');
    const res=generateText(current,opts);
    if(countChars(res.text)!==opts.length)throw Error('生成字数不符，请检查配置。');
    const name=bankName(activeKind);
    addRecord({...res,name,bankKey:activeKind,hasFixed:!!current.fixed.length,opts:{...opts}});
    $('toast').hidden=true;
    if(automatic===true)return true;
    $('cat').classList.remove('laugh');void $('cat').offsetWidth;$('cat').classList.add('laugh');
    revealAfterCat();
  }catch(e){notice(e.message,true)}
}
function saveText(text,filename){
  const link=document.createElement('a');
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function safeName(name){return name.replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').slice(0,70)||'字库'}
async function copyText(){
  const text=out.textContent;
  let ok=false;
  try{await navigator.clipboard.writeText(text);ok=true}catch{}
  if(!ok){
    const temp=document.createElement('textarea');temp.value=text;
    temp.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:0';
    document.body.append(temp);temp.focus();temp.select();
    try{ok=document.execCommand('copy')}catch{}temp.remove();
  }
  if(ok)notice('已复制 '+countChars(text)+' 字。');
  else{
    const selection=getSelection(),range=document.createRange();range.selectNodeContents(out);
    selection.removeAllRanges();selection.addRange(range);notice('已选中正文，请使用系统复制。');
  }
}
function showInfo(stats){
  $('manual').hidden=stats;$('statsBody').hidden=!stats;
  $('infoTitle').textContent=stats?$('stats').querySelector('span').textContent:'使用说明';
  if(stats){
    const area=$('statsBody'),r=displayed,s=r.stats;area.textContent='';
    const add=(left,right)=>{
      const row=document.createElement('div'),name=document.createElement('span'),value=document.createElement('b');
      row.className='row';name.textContent=left;value.textContent=right;row.append(name,value);area.append(row);
    };
    add('配置',r.name);add('正文长度',countChars(r.text)+' 字');
    for(const k of ['main','sub','rules','combos','fixed','sentences','raw','punct']){
      if(k==='fixed'&&!r.stats.fixed&&!r.opts.fixed&&!r.hasFixed)continue;
      const n=k==='raw'?'单字直出':k==='punct'?'独立标点':k==='fixed'?'固定词':labels[k];
      add(n+'（设定 '+r.opts[k]+'%）',s[k]+' 次');
    }
    const p=document.createElement('p');p.textContent='主副库统计随机取字次数，同一个片段中重复的字母只抽一次。固定词只统计直接抽取的整词，写在模板里的词随模板计数。补上的句末标点不计入独立标点次数。'+(r.clipped?'末段已截短，以满足目标字数。':'');area.append(p);
  }
  info.showModal();info.scrollTop=0;
}
// 切换版本保留各自页面。专业版工作区加入同一份 HTML 后，入口自动启用。
function setupEditions(){
  const container=$('editionPicker'),toggle=$('editionToggle'),panel=$('editionPanel');
  const entries=[
    {name:'雷霆版',id:'lite',button:$('liteEdition'),page:$('liteWorkspace')},
    {name:'专业版',id:'pro',button:$('proEdition'),page:$('proWorkspace')}
  ];
  let selected=entries[0];
  function disclose(open,focusBack=false){
    panel.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open));
    if(open)panel.scrollTop=0;
    if(focusBack)toggle.focus({preventScroll:true});
  }
  function change(entry){
    if(!entry.page)return;
    disclose(false,true);
    if(entry===selected)return;
    selected=entry;
    for(const e of entries){
      if(!e.page)continue;
      e.page.hidden=e!==selected;
      e.button.setAttribute('aria-current',String(e===selected));
    }
    document.body.dataset.edition=entry.id;
    syncCat(activeKind);
    $('editionName').textContent=entry.name;
    $('manualEdition').textContent=entry.name;
    toggle.setAttribute('aria-label','切换版本与查看署名，当前为'+entry.name+' v1.2');
    document.title='绷不住了生成器 · '+entry.name+' v1.2';
    document.dispatchEvent(new CustomEvent('editionchange',{detail:{edition:entry.id}}));
  }
  for(const e of entries){
    e.button.disabled=!e.page;
    if(!e.page)continue;
    e.page.hidden=e!==selected;
    e.button.setAttribute('aria-controls',e.page.id);
    e.button.addEventListener('click',()=>change(e));
  }
  toggle.addEventListener('click',()=>disclose(panel.hidden));
  container.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!panel.hidden){
      e.preventDefault();
      disclose(false,true);
    }else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
      e.preventDefault();
      const actions=entries.filter(x=>x.page);
      const idx=actions.findIndex(x=>x.button===document.activeElement);
      const n=actions.length;
      const next=e.key==='Home'?0:e.key==='End'?n-1:idx<0?(e.key==='ArrowDown'?0:n-1):(idx+(e.key==='ArrowDown'?1:-1)+n)%n;
      if(panel.hidden)disclose(true);
      actions[next].button.focus({preventScroll:true});
    }
  });
  function outside(e){
    if(!panel.hidden&&!container.contains(e.target))disclose(false);
  }
  document.addEventListener('pointerdown',outside);
  document.addEventListener('focusin',outside);
  document.addEventListener('click',outside);
}

function start(){
  setupEditions();makeRates();configure();
  $('tune').onclick=()=>{
    const toggle=$('tune');
    toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
  };
  initBuiltinText();showKind(bank);
  ini.value=builtinText[bank];generate(true);
  $('lineMode').onchange=e=>{displayedSession.readingMode=e.target.value;renderReading()};
  if(typeof ResizeObserver!=='undefined'){
    let width=readingWidth();
    const observer=new ResizeObserver(()=>{
      const w=readingWidth();
      if(w!==width){width=w;if(displayedSession&&displayedSession.readingMode==='auto'&&displayed&&displayed.cuts)renderReading(true)}
    });
    observer.observe(out);
  }
  $('prev').onclick=()=>moveInHistory(-1);
  $('next').onclick=()=>moveInHistory(1);
  $('generate').onclick=()=>generate();
  // 生成按钮获得焦点时也避免组合键触发浏览器的默认点击，保留普通回车和空格。
  $('generate').onkeydown=e=>{
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))e.preventDefault();
  };
  $('stats').onclick=()=>showInfo(true);$('helpBtn').onclick=()=>showInfo(false);
  $('infoClose').onclick=()=>info.close();$('copy').onclick=copyText;
  $('saveTxt').onclick=()=>saveText(out.textContent,'绷不住了生成器_'+safeName(displayed.name)+'_'+displayed.opts.length+'字.txt');
  $('exportIni').onclick=()=>{
    if(!updateConfig())return;
    const name=activeKind==='custom'?(['手动编辑','剪贴板'].includes(sourceName)?'自定':sourceName):bankName(activeKind);
    const content=withRates(upgradeINI(ini.value),opts);
    saveText(content.replace(/\r\n?|\n/g,'\r\n').replace(/(?:\r\n)+$/,'')+'\r\n',safeName(name)+'.ini');
    notice('已导出 INI，当前概率已写入文件。');
  };
}

async function boot() {
  try {
    const recovery = await loadBanks();
    baseline = {...BANKS[bank].rates};
    opts = {length: defaultLength, ...baseline};
    start();
    // 紫猫由版本菜单复用，预取粉猫和其他两套页眉。
    for(const src of [catArt.motion.src, './assets/images/header-motion.svg', './assets/images/header-custom.svg']){
      const image = new Image();
      image.fetchPriority = 'low';
      image.src = src;
      if(typeof image.decode==='function')image.decode().catch(()=>{});
    }
    document.querySelector('header').inert = false;
    document.querySelector('main').inert = false;
    if (recovery) notice('未能读取在线 INI，已使用随附的离线字库。', true);
  } catch (error) {
    out.textContent = '生成器未能启动。' + error.message;
    document.querySelector('main').inert = false;
    document.querySelectorAll('button, input, select, textarea').forEach(node => {node.disabled = true});
  } finally {
    document.body.removeAttribute('aria-busy');
  }
}
boot();
