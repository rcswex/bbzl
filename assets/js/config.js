'use strict';
// 两个版本共用。只处理本页数据和弹窗，不改写原生对象或原型。
function ownKey(obj,key){
  return typeof Object.prototype.hasOwnProperty==='function'
    ?Object.prototype.hasOwnProperty.call(obj,key)
    :Object.getOwnPropertyDescriptor(obj,key)!==undefined;
}
function bankMap(entries){
  const result=Object.create(null);
  for(const [key,value] of entries)result[key]=value;
  return result;
}
async function readBankText(file){
  function read(encoding){
    return new Promise((resolve,reject)=>{
      const r=new FileReader();
      r.onload=()=>resolve(r.result);
      r.onerror=()=>reject(r.error||Error('无法读取文件。'));
      if(encoding)r.readAsText(file,encoding);else r.readAsArrayBuffer(file);
    });
  }
  const bytes=new Uint8Array(await (typeof file.arrayBuffer==='function'?file.arrayBuffer():read()));
  const enc=bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8';
  if(typeof TextDecoder!=='function'){
    const text=await read(enc);
    return enc==='utf-8'&&text.includes('\ufffd')?read('gb18030'):text;
  }
  try{return new TextDecoder(enc,{fatal:true}).decode(bytes)}
  catch{return new TextDecoder('gb18030',{fatal:true}).decode(bytes)}
}

// 在缺少原生模态对话框的浏览器中保留弹窗层次、焦点和关闭事件。
(()=>{
  const stack=[];
  for(const d of document.querySelectorAll('dialog')){
    if(typeof d.showModal==='function'&&typeof d.close==='function')continue;
    const mask=document.createElement('div'),hasClose='onclose' in d;
    mask.className='bbDialogLayer';
    d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.tabIndex=-1;
    if(!('open' in d))Object.defineProperty(d,'open',{get:()=>d.hasAttribute('open')});
    let prior,marker;
    const tabbable=()=>Array.from(d.querySelectorAll('button,input,textarea,select,a[href],[tabindex]'))
      .filter(x=>!x.disabled&&x.tabIndex>=0&&x.getClientRects().length);
    d.showModal=()=>{
      if(d.open)return;
      prior=document.activeElement;marker=document.createComment('');
      d.parentNode.replaceChild(marker,d);mask.append(d);document.body.append(mask);
      stack.push(d);document.body.classList.add('bbDialogActive');
      d.setAttribute('open','');(tabbable()[0]||d).focus();
    };
    d.close=()=>{
      if(!d.open)return;
      d.removeAttribute('open');stack.splice(stack.indexOf(d),1);
      marker.parentNode.replaceChild(d,marker);mask.remove();
      if(!stack.length)document.body.classList.remove('bbDialogActive');
      if(prior&&prior.focus)prior.focus({preventScroll:true});
      const event=new Event('close');d.dispatchEvent(event);
      if(!hasClose&&typeof d.onclose==='function')d.onclose(event);
    };
    mask.onclick=e=>{if(e.target===mask)d.close()};
    d.addEventListener('keydown',e=>{
      if(d!==stack[stack.length-1]||e.defaultPrevented)return;
      if(e.key==='Escape'){e.preventDefault();d.close();return}
      if(e.key!=='Tab')return;
      const items=tabbable(),first=items[0]||d,last=items[items.length-1]||d;
      if(e.target===d||e.target===(e.shiftKey?first:last)){
        e.preventDefault();(e.shiftKey?last:first).focus();
      }
    });
  }
})();


// 所有网址都相对于 index.html，同时适用于用户主页和项目子目录。
const BUILTIN = {};
const BANKS = {
  thunder: { name: '雷霆', path: './banks/thunder.ini' },
  motion:  { name: '娇躁', path: './banks/motion.ini' }
};

// 本地直接打开时，浏览器可能禁止 fetch 读取 file: 资源，改用同目录下的脚本副本。
function readOfflineBanks() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = './banks/offline.js';
    script.onload = () => resolve(window.offlineBanks);
    script.onerror = () => reject(new Error('请检查 banks/offline.js 是否已解压。'));
    document.head.append(script);
  });
}

async function readFromSite() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const data = await Promise.all(Object.entries(BANKS).map(async ([id, bank]) => {
      const response = await fetch(bank.path, {signal: controller.signal});
      if (!response.ok) throw new Error(bank.name + '字库加载失败');
      const text = await response.text();
      return [id, text];
    }));
    return bankMap(data);
  } finally {
    clearTimeout(timer);
  }
}

async function loadBanks() {
  let files, recovery = false;
  if (location.protocol === 'file:') {
    files = await readOfflineBanks();
  } else {
    try {
      files = await readFromSite();
    } catch {
      files = await readOfflineBanks();
      recovery = true;
    }
  }
  for (const [id, bank] of Object.entries(BANKS)) {
    const ini = files[id].replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
    BUILTIN[id] = bank.ini = ini;
    const row = ini.split('\n').find(line => rateHeader.test(line));
    const fallback = id === 'thunder' ? {...legacyRates, main: 95} : legacyRates;
    try {
      bank.rates = parseRates(row && row.replace(rateHeader, ''), fallback);
    } catch (error) {
      throw new Error(bank.name + '字库' + error.message);
    }
  }
  for (const bank of Object.values(BANKS)) {
    try {
      parseINI(bank.ini);
    } catch (error) {
      throw new Error(bank.name + '字库配置有误。' + error.message);
    }
  }
  return recovery;
}

const labels={main:'主库',rules:'规则',combos:'组合',sub:'副库',fixed:'固定',punct:'标点',sentences:'成句'};
const kinds=['rules','combos','fixed','sentences'];
// 副库和单字余量由其余概率推算。
const rateKeys=['main',...kinds,'punct'];
const rateNames={main:'主库',sub:'副库',rules:'规则',combos:'组合',fixed:'固定',sentences:'成句',punct:'独立标点'};
const rateIds=bankMap(Object.entries(rateNames).map(([key,label])=>[label,key]));
rateIds['标点']='punct';rateIds['固定词']='fixed';
const legacyRates={main:80,rules:45,combos:30,fixed:0,sentences:20,punct:80};
const rateHeader=/^\s*(?:【概率】|\[概率\])/u;
const ratesFrom=o=>bankMap(rateKeys.map(k=>[k,o[k]]));
const ratesDiffer=(a,b)=>rateKeys.some(k=>a[k]!==b[k]);
// 旧文件把固定词计入组合，按两类候选数分摊原组合额度，合计保持不变。
function splitOldCombos(rates,data){
  if(data&&data.fixed.length){
    const share = data.fixed.length / (data.fixed.length + data.combos.length);
    rates.fixed = Math.round(rates.combos*share);
    rates.combos -= rates.fixed;
  }
  return rates;
}
function parseRates(line,fallback=legacyRates,data=null){
  if(line==null)return splitOldCombos({...fallback},data);
  if(!line.trim())throw Error('【概率】不能为空。请填写主库=95% 等项目，或删除这一行。');
  const entries=line.normalize('NFKC').trim()
    .replace(/\s*([=:])\s*/gu,'=').replace(/(\d)\s+%/gu,'$1%')
    .split(/[\s,、;]+/u).filter(Boolean);
  if(!entries.length)throw Error('【概率】请填写主库=95% 等项目。');
  const explicit=Object.create(null);
  for(const term of entries){
    const m=/^([^=]+)=(\d{1,3})%?$/u.exec(term);
    if(!m)throw Error('【概率】请使用“项目=百分比”，填写 0 到 100 的整数。');
    const name=m[1],n=Number(m[2]);
    if(!ownKey(rateIds,name))throw Error('【概率】没有“'+name.slice(0,18)+'”这一项。');
    const key=rateIds[name];
    if(ownKey(explicit,key))throw Error('【概率】“'+rateNames[key]+'”重复了，请只填写一次。');
    if(n>100)throw Error('【概率】“'+rateNames[key]+'”应在 0% 到 100% 之间。');
    explicit[key]=n;
  }
  if(explicit.sub!=null){
    if(explicit.main!=null&&explicit.main+explicit.sub!==100)throw Error('【概率】主库和副库之和应为 100%，也可以只填其中一项。');
    explicit.main=100-explicit.sub;
  }
  const rates=ratesFrom({...fallback,...explicit});
  if(explicit.fixed==null)splitOldCombos(rates,data);
  const total=kinds.reduce((n,k)=>n+rates[k],0);
  if(total>100)throw Error('【概率】规则、组合、固定、成句之和不能超过 100%。当前合计 '+total+'%。');
  return rates;
}
function rateLine(rates,includeFixed=true){
  const values={...rates,sub:100-rates.main};
  return '【概率】'+Object.entries(rateNames).filter(([k])=>k!=='fixed'||includeFixed)
    .map(([key,label])=>label+'='+values[key]+'%').join(' ');
}
function withRates(text,rates){
  const rows=text.trimRight().split(/\r\n?|\n/);
  const i=rows.findIndex(l=>rateHeader.test(l));
  const line=rateLine(rates,!!rates.fixed||!!parseINI(text).fixed.length);
  if(i<0)rows.push(line);else rows[i]=line;
  return rows.join('\n');
}

function unescapeValue(s){
  return s.replace(/\\(n|s|t|r|\\|\|)/g,(_,v)=>({n:'\n',s:' ',t:'\t',r:'\r','\\':'\\','|':'|'})[v]);
}
// 【固定】与【组合】按文字选一个写法。比较时忽略停顿，输出保留原词和转义。
// 两栏重合时留在【固定】。优先有标点的版本，同等条件保留先写的一项。
function selectLiteralForms(rows){
  const sections={'固定':[], '组合':[]};
  let block=null;
  for(let i=0;i<rows.length;i++){
    const line=rows[i].trim();
    if(!line||/^(?:;|#|\/\/)/.test(line))continue;
    const h=/^(【([^】]+)】|\[([^\]]+)\])\s*(.*)$/u.exec(line);
    if(h){
      const name=(h[2]||h[3]).trim();
      block=ownKey(sections,name)?sections[name]:null;
    }
    if(block){
      const body=h?h[4]:line;
      block.push({i,header:h?h[1]:'',terms:body?body.split(/\s+/u):[],keep:[]});
    }
  }
  const chosen=new Map();
  for(const row of [...sections['固定'],...sections['组合']]){
    for(const raw of row.terms){
      const term=unescapeValue(raw);
      const key=term.replace(/[\p{P}\s~～]/gu,'');
      const score=/[\p{P}~～]/u.test(term)?2:/\s/u.test(term)?1:0;
      const prev=chosen.get(key);
      if(!prev || !countChars(term)){
        const slot={raw,score};
        row.keep.push(slot);
        if(countChars(term))chosen.set(key,slot);
      }else if(score>prev.score){
        prev.raw=raw;
        prev.score=score;
      }
    }
  }
  for(const row of [...sections['固定'],...sections['组合']]){
    if(row.keep.length!==row.terms.length||row.keep.some((o,i)=>o.raw!==row.terms[i])){
      rows[row.i]=row.header+row.keep.map(o=>o.raw).join(' ');
    }
  }
}

function upgradeINI(src){
  if(src.length>1000000)return src;
  const rows=src.replace(/^\uFEFF/,'').split(/\r\n?|\n/);
  const find=key=>rows.findIndex(x=>x.trimLeft().startsWith('【'+key+'】')||x.trimLeft().startsWith('['+key+']'));
  const val=key=>{const i=find(key);return i<0?'':rows[i].trim().slice(4).trim()};
  const first=k=>BUILTIN[k].split('\n')[0].slice(4);
  const old=val('排除'),sub=val('副库'),hasFixed=find('固定')>=0;
  const legacyT=val('主库')===first('thunder')&&sub==='老弟舒服间破解'&&(!old||old==='老'||old==='老 间');
  const legacyM=val('主库')===first('motion')&&sub===BUILTIN.motion.split('\n')[3].slice(4)&&!old;
  // 迁移原有的雷霆配置。显式给出的固定词以编辑器为准。
  if(legacyT&&(!hasFixed||['老弟','阴间'].every(t=>val('固定').split(/\s+/u).includes(t)))){
    rows[find('副库')]='【副库】弟舒服破解';
    if(!hasFixed){
      if(find('排除')>=0)rows[find('排除')]='【固定】老弟 阴间';
      else rows.splice(find('副库')+1,0,'【固定】老弟 阴间');
    }
  }else if(!hasFixed&&find('副库')>=0&&!old){
    if(find('排除')>=0)rows[find('排除')]='【固定】';
    else{
      let end=find('副库')+1;
      while(end<rows.length&&rows[end].trim()&&!/^\s*(?:【|\[)/.test(rows[end]))end++;
      rows.splice(end,0,'【固定】');
    }
  }
  // 兼容早期「雷霆」的副库写法，已定制的其他字库保持原样。
  const legacyPair=val('主库')===first('thunder')&&val('副库')==='弟舒服破解'&&
    val('固定').split(/\s+/u).join(' ')==='老弟 阴间'&&val('组合').split(/\s+/u).includes('破解');
  if(legacyPair){
    rows[find('副库')]='【副库】舒';
    rows[find('固定')]='【固定】老弟 阴间 破解';
  }
  if(legacyM&&!hasFixed){
    for(const key of ['标点','成句']){
      const i=find(key);
      if(i>=0)rows[i]=rows[i].split('\\s|\\s').join('\\s').split('\\s｜\\s').join('\\s').replace(/[|｜]/gu,'').replace(/ {2,}/g,' ');
    }
  }
  selectLiteralForms(rows);
  return rows.join('\n');
}

function parseINI(src){
  if(src.length>1000000)throw Error('配置超过 100 万字符，请缩小后再导入。');
  let rows=upgradeINI(src).replace(/^\uFEFF/,'').split(/\r\n?|\n/);
  const byName=bankMap(Object.entries(labels).map(([k,v])=>[v,k]));
  byName['排除']='exclude';byName['概率']='rates';
  let found={}, section='';
  for(let i=0;i<rows.length;i++){
    let l=rows[i].trim();
    if(!l||/^(?:;|#|\/\/)/.test(l))continue;
    let h=l.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*(.*)$/u);
    if(h){
      let name=(h[1]||h[2]).trim();
      if(!ownKey(byName,name))throw Error('第 '+(i+1)+' 行的栏目无法识别，请检查栏目名。');
      section=byName[name];
      if(ownKey(found,section))throw Error('【'+name+'】出现了两次，请合并到同一行。');
      found[section]=[h[3]];
    }else if(section==='rates')throw Error('【概率】请把各项写在同一行，项目之间用空格隔开。');
    else if(section)found[section].push(l);
    else throw Error('请粘贴以【主库】等栏目开头的 INI 配置。');
  }
  if(!section)throw Error('请先粘贴或导入 INI 配置。');
  const data={};
  for(const k of [...Object.keys(labels),'exclude']){
    const value=(found[k]||[]).join(' ').trim();
    if(k==='main'||k==='sub'){
      data[k]=Array.from(value.replace(/\s+/gu,''));
      if(data[k].some(ch=>!countChars(ch)))throw Error('【'+labels[k]+'】请逐字填写，标点应放在【标点】中。');
    }else{
      let tokens=value?value.split(/\s+/u):[];
      if(k==='punct'&&tokens.length===1)tokens=value.match(/\\[nstr\\|]|……|——|~+|～+|./gu)||[];
      data[k]=tokens.map(unescapeValue);
      if(k==='punct'&&data[k].some(t=>countChars(t)))throw Error('【标点】只能使用标点、符号或空白转义。');
      if(k!=='punct'&&data[k].some(t=>!countChars(t)))throw Error('【'+labels[k]+'】每个条目至少要有一个字，单独的标点请移至【标点】。');
    }
  }
  if(data.fixed.some(t=>countChars(t)<2))throw Error('【固定】每项至少两个字。可单用的字请填入主库或副库。');
  data.fixed=[...new Set(data.fixed)];
  const fixedSet=new Set(data.fixed);
  data.combos=data.combos.filter(t=>!fixedSet.has(t));
  if(!['main','sub',...kinds].some(k=>data[k].length))throw Error('请填写至少一个字库或可用条目。');
  data.thunder=data.main.join('')===BUILTIN.thunder.split('\n')[0].slice(4);
  const fallback=data.thunder ? {...legacyRates,main:BANKS.thunder.rates.main} : legacyRates;
  data.rates=parseRates(found.rates&&found.rates[0],fallback,data);
  return data;
}
