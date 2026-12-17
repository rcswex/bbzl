'use strict';

// 界面状态、事件和本次生成记录。
const $=id=>document.getElementById(id);
const defaultLength=100;
let bank='thunder', baseline, opts, sourceName=BANKS[bank].name;
let current=null, dirty=false, timer, noticeTimer, uploadID=0;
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
  }else if(changed || (explicit && (lengthTimer!==null || displayed?.opts.length!==value))){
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

function loadRates(mode,selected,previousKind){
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
  if(mode==='import') session.rates = null;
  if(entering || !session.rates || mode==='switch' || previousKind!==selected || newDefaults){
    // 手动编辑字库正文时，如概率行未变则沿用面板设置。
    const editing = selected==='custom' && mode==='sync' && !newDefaults;
    const chosen = session.rates || (editing ? ratesFrom(opts) : next);
    opts = {length:session.length, ...chosen};
    session.rates = ratesFrom(opts);
    refreshControls();
  }
}
const logo=$('cat');
const yellowCat={src:logo.getAttribute('src'),alt:logo.alt};
const pinkCat={src:logo.dataset.motionSrc,alt:'闭眼微笑，随着音乐翩翩起舞的粉猫'};
logo.removeAttribute('data-motion-src');
function syncCat(kind){
  const key=kind==='motion'?'motion':'thunder';
  if(logo.dataset.bank===key)return;
  const art=key==='motion'?pinkCat:yellowCat;
  logo.classList.remove('laugh');
  logo.dataset.bank=key;logo.alt=art.alt;logo.src=art.src;
  $('decoration').src='./assets/images/header-'+key+'.svg';
}
function updateConfig(mode='sync',parsed=null){
  clearTimeout(timer);
  const summary=$('summary');
  summary.className='';summary.replaceChildren();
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
    $('source').dataset.kind='custom';
    $('source').textContent='配置有误';$('source').title=summary.textContent;
    $('restore').disabled=false;
    syncResultControls();numbers();return null;
  }
  const previousKind=$('source').dataset.kind;
  const selected=matchBuiltin(ini.value)||'custom';
  const theme=selected==='custom'?matchBankBody(ini.value):selected;
  $('source').dataset.kind=selected;
  if(theme)bank=theme;
  $('fixedRow').hidden=!current.fixed.length;
  $('fixedRange').disabled=$('fixedNum').disabled=!current.fixed.length;
  loadRates(mode,selected,previousKind);
  document.body.dataset.theme=theme||selected;
  syncCat(theme||selected);
  $('source').textContent=selected==='custom'?(dirty?'自定义':sourceName):BANKS[bank].name;
  $('source').title=selected==='custom'?sourceName+' · 自定义':'内置 · '+BANKS[bank].name;
  for(const k of Object.keys(BANKS))$(k).setAttribute('aria-pressed',String(selected===k));
  $('restore').disabled=selected!=='custom';
  syncResultControls();numbers();return current;
}
// 仅在导入旧版原样配置时替换副库，保留用户手动编辑的字库。
function importINIText(text){
  const upgraded=upgradeINI(text);
  const value=upgraded.trim();
  const oldThunder=BANKS.thunder.body.replace('【副库】舒','【副库】'+'弟舒');
  if(value===oldThunder||value===oldThunder+'\n'+rateLine(BANKS.thunder.rates))return BUILTIN.thunder;
  for(const preset of Object.values(BANKS))if(value===preset.body)return preset.ini;
  return upgraded;
}
function matchBankBody(text){
  const body=bankBody(text);
  return Object.keys(BANKS).find(k=>body===BANKS[k].body);
}
function matchBuiltin(text){
  const value=text.trim();
  return Object.keys(BANKS).find(k=>value===BANKS[k].ini.trim());
}
function applyINI(text,name){
  text=importINIText(text);
  const result=parseINI(text);
  const match=matchBuiltin(text);
  if(match)name=BANKS[match].name;
  ini.value=text;ini.scrollTop=0;ini.scrollLeft=0;sourceName=name;dirty=false;
  updateConfig('import',result);
  const changed=ratesDiffer(result.rates,baseline);
  if(generate(true)&&changed)notice('已载入 '+name+'，已按可用栏目调整概率。');
}

function stopLengthTimer(){
  clearTimeout(lengthTimer);
  lengthTimer = null;
}

function canReplaceEditor(){
  if(!dirty || matchBuiltin(ini.value)) return true;
  if(confirm('切换字库会覆盖当前编辑内容，继续切换吗？')) return true;
  updateConfig();
  return false;
}

function setBank(key){
  const preset = BANKS[key];
  if(!preset) return;
  const dest = sessions[key];
  const same = current && matchBuiltin(ini.value)===key && session===dest;
  const prior = dest.records[dest.index];
  if(same && prior && displayed===prior) return;
  if(!same && !canReplaceEditor()) return;

  stopLengthTimer();
  uploadID++;
  if(!same){
    if(current && $('source').dataset.kind!=='custom'){
      session.editorX = ini.scrollLeft;
      session.editorY = ini.scrollTop;
    }
    preset.parsed ??= parseINI(preset.ini);
    ini.value = preset.ini;
    sourceName = preset.name;
    dirty = false;
    updateConfig('switch',preset.parsed);
    ini.scrollLeft = dest.editorX;
    ini.scrollTop = dest.editorY;
    numbers();
  }
  $('toast').hidden = true;
  if(prior) drawRecord(prior);
  else generate(true);
}

function moveInHistory(delta){
  if(!current || session.records[session.index]!==displayed) return;
  const entry = session.records[session.index+delta];
  if(entry) drawRecord(entry);
}

// 手动编辑 INI 尚未生成时，可以由上次的结果回到原配置。
function useDisplayedBank(){
  const record = displayed;
  if(!record || $('resultName').disabled) return;
  if(record.bankKey!=='custom') return setBank(record.bankKey);
  if(!canReplaceEditor()) return;
  stopLengthTimer();
  uploadID++;
  ini.value = record.snapshot;
  ini.scrollTop = ini.scrollLeft = 0;
  sourceName = record.name;
  dirty = record.unsaved;
  if(updateConfig('sync')) drawRecord(record);
}

function syncResultControls(){
  const record = displayed;
  if(!record) return;
  const key = $('source').dataset.kind;
  const aligned = !!current && session.records[session.index]===record;
  const name = BANKS[key]?.name || '自定义';
  const chip = $('resultName');
  const label = record.bankKey==='custom' && !aligned ? '自定义' : record.name;
  if(chip.textContent!==label) chip.textContent = label;
  chip.disabled = aligned;
  chip.title = aligned ? record.name+' · 本库历史' : '切到「'+record.name+'」，保留这条结果';
  chip.setAttribute('aria-label',aligned ? '结果字库为'+record.name : chip.title);
  $('prev').disabled = !aligned || session.index<=0;
  $('next').disabled = !aligned || session.index>=session.records.length-1;
  const mismatch = opts.length!==record.opts.length;
  const caption = mismatch ? '生成 '+opts.length+' 字' : '生成文本';
  if($('generateLabel').textContent!==caption) $('generateLabel').textContent = caption;
  $('generate').title = '按当前设置生成'+name+'文本，共 '+opts.length+' 字';
  $('count').title = '当前结果 '+record.opts.length+' 字'+(mismatch?'，下次生成 '+opts.length+' 字':'');
  for(const [id,state] of Object.entries(sessions)){
    const title = BANKS[id].name;
    $(id).title = state.records.length ?
      title+' · 目标 '+state.length+' 字 · 第 '+(state.index+1)+' / '+state.records.length+' 条' :
      '首次打开'+title+'，自动生成 '+state.length+' 字';
  }
}
function configure(){
  for(const k of Object.keys(BANKS)) $(k).onclick=()=>setBank(k);
  $('resultName').onclick=useDisplayedBank;
  $('restore').onclick=()=>setBank(bank);
  ini.addEventListener('scroll',numbers);
  ini.addEventListener('input',e=>{
    stopLengthTimer();uploadID++;dirty=true;
    const fullPaste=e.inputType==='insertFromPaste'&&/【|\[/.test(ini.value);
    if(fullPaste){const upgraded=importINIText(ini.value);if(upgraded!==ini.value)ini.value=upgraded}
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(updateConfig(fullPaste?'import':'sync')&&fullPaste){
        const adjusted=ratesDiffer(current.rates,baseline);
        if(generate(true)&&adjusted)notice('已按可用栏目调整概率。');
      }
    },75);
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
    $('expand').focus({preventScroll:true});ini.scrollTop=0;numbers();updateConfig();
  };
  $('paste').onclick=async()=>{
    let v;
    try{v=await navigator.clipboard.readText()}catch{}
    if(!v){
      ini.focus();ini.select();notice('已选中配置区，请按 Ctrl / ⌘ + V 粘贴，或在手机上长按粘贴。');return
    }
    try{uploadID++;applyINI(v,'剪贴板');dirty=true}catch(e){notice(e.message,true)}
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
  const readingMode=session.readingMode;
  $('lineMode').value=readingMode;
  out.textContent=record.cuts?readableThunder(record.text,record.cuts,readingMode,readingWidth(),record.spans):record.text;
  out.scrollTop=top;
}

function drawRecord(record,fresh=false){
  const index = session.records.indexOf(record);
  if(index<0) return;
  stopLengthTimer();
  session.index = index;
  const same = record===displayed;
  if(!same && displayed) displayed.scrollTop = out.scrollTop;
  displayed = record;
  out.closest('.result').dataset.bank = record.bankKey;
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
    record.snapshot = session.snapshot;
    record.unsaved = dirty;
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
function generate(automatic=false){
  stopLengthTimer();
  const upgraded=upgradeINI(ini.value);if(upgraded!==ini.value)ini.value=upgraded;
  if(!updateConfig()){notice($('summary').textContent,true);ini.focus();return}
  try{
    refreshControls(automatic===true&&document.activeElement===$('length')?'length':'');
    const res=generateText(current,opts);
    if(countChars(res.text)!==opts.length)throw Error('生成字数不符，请检查配置。');
    const name=$('source').dataset.kind==='custom'?(dirty?'自定义':sourceName):BANKS[bank].name;
    addRecord({...res,name,bankKey:$('source').dataset.kind,opts:{...opts}});
    $('toast').hidden=true;
    if(automatic===true)return true;
    $('cat').classList.remove('laugh');void $('cat').offsetWidth;$('cat').classList.add('laugh');
    if(matchMedia('(max-width:860px)').matches&&out.getBoundingClientRect().bottom>innerHeight)
      document.querySelector('.result').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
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
  $('infoTitle').textContent=stats?'本次统计':'使用说明';
  if(stats){
    const area=$('statsBody'),r=displayed,s=r.stats;area.replaceChildren();
    const add=(left,right)=>{
      const row=document.createElement('div'),name=document.createElement('span'),value=document.createElement('b');
      row.className='row';name.textContent=left;value.textContent=right;row.append(name,value);area.append(row);
    };
    add('配置',r.name);add('正文长度',countChars(r.text)+' 字');
    for(const k of ['main','sub','rules','combos','fixed','sentences','raw','punct']){
      if(k==='fixed'&&!r.stats.fixed&&!r.opts.fixed&&!current?.fixed.length)continue;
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
  if(/Mac|iPhone|iPad/.test(navigator.platform))$('key').textContent='⌘ ↵';
  setupEditions();makeRates();configure();
  $('tune').onclick=()=>{
    const toggle=$('tune');
    toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
  };
  ini.value=BANKS[bank].ini;generate(true);
  $('lineMode').onchange=e=>{session.readingMode=e.target.value;renderReading()};
  if(typeof ResizeObserver!=='undefined'){
    let width=readingWidth();
    const observer=new ResizeObserver(()=>{
      const w=readingWidth();
      if(w!==width){width=w;if(session.readingMode==='auto'&&displayed?.cuts)renderReading(true)}
    });
    observer.observe(out);
  }
  $('prev').onclick=()=>moveInHistory(-1);
  $('next').onclick=()=>moveInHistory(1);
  $('generate').onclick=()=>generate();
  $('stats').onclick=()=>showInfo(true);$('helpBtn').onclick=()=>showInfo(false);
  $('infoClose').onclick=()=>info.close();$('copy').onclick=copyText;
  $('saveTxt').onclick=()=>saveText(out.textContent,'绷不住了生成器_'+safeName(displayed.name)+'_'+displayed.opts.length+'字.txt');
  $('exportIni').onclick=()=>{
    if(!updateConfig())return;
    let name=$('source').dataset.kind==='custom'?(dirty?'自定义字库':sourceName):BANKS[bank].name;
    const content=withRates(upgradeINI(ini.value),opts);
    saveText(content.replace(/\r\n?|\n/g,'\r\n').replace(/(?:\r\n)+$/,'')+'\r\n',safeName(name)+'.ini');
    dirty=false;
    notice('已导出 INI，当前概率已写入文件。');
  };
  document.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!info.open&&!e.isComposing&&!$('liteWorkspace').hidden&&$('editionPanel').hidden){
      e.preventDefault();
      if(dialog.open){if(!updateConfig())return;dialog.close()}
      generate();
    }
  });
}

async function boot() {
  try {
    const recovery = await loadBanks();
    baseline = {...BANKS[bank].rates};
    opts = {length: defaultLength, ...baseline};
    start();
    // 后台预取第二套主题的图形，首次切换时无需等待图片请求。
    for(const src of [pinkCat.src, './assets/images/header-motion.svg']){
      const image = new Image();
      image.fetchPriority = 'low';
      image.src = src;
      image.decode().catch(()=>{});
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
