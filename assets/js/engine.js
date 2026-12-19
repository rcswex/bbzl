'use strict';

// 文字生成与固定词校验。输入为解析后的字库和概率选项。
function countChars(s){return (s.match(/[\p{L}\p{N}]/gu)||[]).length}

// 分行只改阅读格式。把片段之间的分隔标点留在上一行，完整保留每个固定词和模板。
function lineCuts(parts, text, spans=[]) {
  const offsets = [0];
  let cursor=0, pos=0;
  for (let i=0;i<parts.length;i++){
    const piece=parts[i];
    if(i){
      // 词首符号跟着词走，独立标点留在上一行。
      while(pos<spans.length && spans[pos+1]<=cursor)pos+=2;
      const start=pos<spans.length && spans[pos]<cursor+piece.length
        ? spans[pos] : cursor+(piece.match(/^[^\p{L}\p{N}]+/u)||[''])[0].length;
      if(start>offsets[offsets.length-1]&&start<text.length)offsets.push(start);
    }
    cursor+=piece.length;
  }
  offsets.push(text.length);
  return Uint32Array.from(offsets);
}

// 固定词里未列入主副库的字只能随登记的完整词出现。保留自定义旧配置的兼容检查。
function exclusionIndex(config) {
  const single=new Set(), banned=new Set(), licensed=new Map();
  for(const token of config.exclude||[]){
    if(!token)continue;
    if([...token].length===1)single.add(token);
    else banned.add(token);
  }
  const fixed=new Set(config.fixed||[]);
  // 雷霆的模板可明写连接字，不将它们加入随机单字。用户显式排除的字仍受限制。
  const connectors = new Set(config.thunder ? [...'是个啥'].filter(ch=>!single.has(ch)) : []);
  const free=new Set([...(config.main||[]),...(config.sub||[])]);
  const protectedChars=new Set();
  for(const word of fixed)for(const ch of word){
    if(!free.has(ch)&&/[\p{L}\p{N}]/u.test(ch)){
      single.add(ch);
      protectedChars.add(ch);
    }
  }
  // 多字排除使用失败链接，比对时保留上一片段末尾的状态。
  const trie=[{next:new Map(),fail:0,stop:false}];
  for(const term of banned){
    let index=0;
    for(const c of term){
      const map=trie[index].next;
      if(!map.has(c)){
        map.set(c,trie.length);
        trie.push({next:new Map(),fail:0,stop:false});
      }
      index=map.get(c);
    }
    trie[index].stop=true;
  }
  function advance(state,ch){
    while(state&&!trie[state].next.has(ch))state=trie[state].fail;
    return trie[state].next.get(ch)||0;
  }
  const queue=Array.from(trie[0].next.values());
  for(let i=0;i<queue.length;i++){
    const parent=trie[queue[i]];
    for(const [ch,id] of parent.next){
      const node=trie[id];node.fail=advance(parent.fail,ch);
      node.stop=node.stop||trie[node.fail].stop;queue.push(id);
    }
  }
  function scan(state,text){
    if(!banned.size)return 0;
    for(const ch of text){
      state=advance(state,ch);
      if(trie[state].stop)return -1;
    }
    return state;
  }
  if(single.size){
    for(const word of new Set([...(config.combos||[]),...fixed])){
      if(countChars(word)<2||scan(0,word)<0)continue;
      let offset=0;
      for(const ch of word){
        if(single.has(ch)&&(!protectedChars.has(ch)||fixed.has(word))){
          if(!licensed.has(ch))licensed.set(ch,[]);
          licensed.get(ch).push({word,offset});
        }
        offset+=ch.length;
      }
    }
  }
  function intact(value,fromTemplate=false){
    if(!single.size)return true;
    let i=0,covered=0;
    for(const ch of value){
      if(i>=covered && single.has(ch) && !(fromTemplate && connectors.has(ch))){
        const words=licensed.get(ch);
        if(!words)return false;
        const match=words.find(({word,offset})=>i>=offset&&value.startsWith(word,i-offset));
        if(!match)return false;
        covered=i-match.offset+match.word.length;
      }
      i+=ch.length;
    }
    return true;
  }
  return {single,scan,intact,active:!!(single.size||banned.size)};
}


function generateText(config, opts, rng = Math.random, grammar = null, share = 0) {
  const target = opts.length;
  // 超级版的词级调用只分配已有的规则额度。关闭时不增加随机抽取。
  const typed=grammar&&share&&opts.rules;
  if(typed){
    const part=opts.rules*share/100;
    opts={...opts,rules:opts.rules-part,typed:part};
  }
  const fixedWords=new Set(config.fixed||[]);
  const ordinary = (config.combos||[]).filter(x=>!fixedWords.has(x));
  const isLiteral = kind=>kind==='combos'||kind==='fixed'||kind==='typed';
  const stats = { main: 0, sub: 0, rules: 0, combos: 0, fixed: 0, raw: 0, punct: 0, sentences: 0 };
  const labels = { typed:'词级规则',rules: '规则', combos: '组合', fixed: '固定', raw: '单字', sentences: '成句',
                   main: '主库', sub: '副库', punct: '标点' };
  const kinds = ['rules', 'combos', 'fixed', 'raw', 'sentences'];
  if(typed){kinds.push('typed');stats.typed=0}
  const fail = msg => { throw new Error(msg); };
  if (!Number.isInteger(target) || target < 1 || target > 50000)
    fail('生成字数应为 1 到 50,000 之间的整数。');
  if (Object.keys(stats).some(k => !Number.isFinite(opts[k]) || opts[k] < 0 || opts[k] > 100))
    fail('各项概率应在 0% 到 100% 之间。');
  if (Math.abs(opts.main + opts.sub - 100) > 1e-8 ||
      Math.abs(kinds.reduce((s, k) => s + opts[k], 0) - 100) > 1e-8)
    fail('主副库的概率之和、五种片段的概率之和都应为 100%。');
  function entries(k) {
    const list = k==='combos' ? ordinary : k==='fixed' ? [...fixedWords] : config[k];
    if (!Array.isArray(list) || !list.length)
      fail('【' + labels[k] + '】为空，请补充内容或将其概率设为 0%。');
    return list;
  }
  const isLetter = /[\p{L}\p{N}]/u;
  const punctuation = opts.punct ? (config.punct||[]) : [];
  if (punctuation.some(s => !s || isLetter.test(s)))
    fail('【标点】只能包含标点、符号和空白。');
  const limits=exclusionIndex(config);
  const pool=k=>opts[k]?(config[k]||[]).filter(ch=>!limits.single.has(ch)):[];
  const main=pool('main'),sub=pool('sub');
  const first=main[0]||sub[0];
  const only=first&&main.every(c=>c===first)&&sub.every(c=>c===first)?first:null;
  function canUse(kind,t){
    const hasSlot=!isLiteral(kind)&&/[A-Z]/.test(t);
    if(hasSlot&&!first)return false;
    if(!limits.active)return true;
    if(hasSlot&&!only){
      // 这里只检查已确定的部分，抽字后再核对完整片段。
      return t.split(/[A-Z]+/).every(chunk=>limits.scan(0,chunk)>=0);
    }
    const fixed=hasSlot?t.replace(/[A-Z]/g,()=>only):t;
    return limits.intact(fixed,kind==='rules'||kind==='sentences')&&limits.scan(0,fixed)>=0;
  }
  const groups=[], sizes=new Set();
  // 回溯和定长收尾都会更换候选片段。只按最终保留的区间建立题图索引。
  const sources=typed&&config.geometry?new Map():null;
  for(const kind of kinds){
    if(!opts[kind])continue;
    const items=(kind==='typed'?grammar.examples(target,sources):kind==='raw'?['A']:entries(kind)).filter(t=>canUse(kind,t));
    if(!items.length)continue;
    const byLength=new Map();
    for(const item of items){
      const size=countChars(item);
      if(!size)fail('【'+labels[kind]+'】每项至少需要一个字、字母或数字。');
      if(!byLength.has(size))byLength.set(size,[]);
      byLength.get(size).push(item);
      if(size<=target)sizes.add(size);
    }
    groups.push({kind,items,byLength,weight:opts[kind]});
  }
  if(!groups.length)fail('没有可用片段。请检查主副库比例、固定词和已启用的生成方式。');

  // 任何可用片段都可以重复。提前求出能用完整片段拼出的长度。
  const reachable = new Uint8Array(target + 1);
  reachable[0] = 1;
  if (sizes.has(1)) reachable.fill(1);
  else {
    for (const size of [...sizes].sort((a, b) => a - b)) {
      if (reachable[size]) continue;
      for (let n = size; n <= target; ++n)
        if (reachable[n - size]) reachable[n] = 1;
    }
  }
  let left = target;
  while (!reachable[left]) --left;
  const tail = target - left;
  const pick = a => a[Math.floor(rng() * a.length)];
  const fits = n => n <= left && reachable[left - n];
  function available(group) {
    for (const n of group.byLength.keys()) if (fits(n)) return true;
    return false;
  }
  function chooseItem(group) {
    if(group.kind==='typed'){
      // 先正常抽词，收尾时只能选仍可拼够目标字数的完整规则。
      // 几何库中 1–3 字的短式只用来满足极短目标，优先保留完整的题干或作图步骤。
      const suitable=n=>!config.geometry||(left<4?n===left:n>=4&&(n===left||left-n>=4));
      for(let i=0;i<16;i++){
        const v=grammar.draw(rng,sources),n=countChars(v);
        if(n&&suitable(n)&&fits(n)&&canUse('typed',v))return v;
      }
      if(config.geometry){
        const lengths=[];
        for(const n of group.byLength.keys())if(suitable(n)&&fits(n))lengths.push(n);
        if(lengths.length)return pick(group.byLength.get(pick(lengths)));
      }
    }
    let total = 0;
    for (const [n, list] of group.byLength) if (fits(n)) total += list.length;
    if (total === group.items.length) return pick(group.items);
    let index = Math.floor(rng() * total);
    for (const [n, list] of group.byLength) {
      if (!fits(n)) continue;
      if (index < list.length) return list[index];
      index -= list.length;
    }
  }
  function trimTail(template, n) {
    let offset = 0, end = 0;
    for (const ch of template) {
      if (isLetter.test(ch) && --n < 0) break;
      offset += ch.length;
      if (!/[\s，,、：:；;—|]/u.test(ch)) end = offset;
    }
    // 不把一个固定词切成单字，即使这个字本身也可以独用。
    for(const word of fixedWords){
      const low=Math.max(0,end-word.length+1);
      const start=template.indexOf(word,low);
      if(start>=0&&start<end&&start+word.length>end)return '';
    }
    return template.slice(0,end);
  }
  const parts = [], history=[], spans=[];
  const hasRhythm=t=>/[^\p{L}\p{N}]/u.test(t);
  let finalLiteral=false;
  const impossible=typed?'请调整字数或启用更多片段，以保留完整词级规则。':'当前设置无法在保留固定词和带标点组合的同时拼出指定字数。请调整字数或启用更多片段。';
  let canSeparate=false, units=0, state=0, attempts=0, rewinds=0, rejectedUnits=0;
  const afterTrim=tail?groups.filter(g=>g.kind!=='fixed'&&g.kind!=='typed').map(g=>{
    const items=g.items.filter(t=>g.kind!=='combos'||!hasRhythm(t))
      .map(t=>trimTail(t,tail)).filter(t=>t&&canUse(g.kind,t));
    return {...g,items};
  }).filter(g=>g.items.length):[];
  if(tail&&!afterTrim.length)fail(impossible);
  while(left || tail){
    const candidates=left?groups.filter(available):afterTrim;
    let roll=rng()*candidates.reduce((sum,g)=>sum+g.weight,0);
    const group=candidates.find(g=>(roll-=g.weight)<0)||candidates[candidates.length-1];
    const template=left?chooseItem(group):pick(group.items);
    const values=Object.create(null);
    let mainDraws=0,subDraws=0;
    function draw(){
      const fromMain=main.length&&(!sub.length||rng()*100<opts.main);
      if(fromMain)mainDraws++;else subDraws++;
      return pick(fromMain?main:sub);
    }
    const text=isLiteral(group.kind)?template:template.replace(/[A-Z]/g,k=>values[k]===undefined?(values[k]=draw()):values[k]);
    const mark=canSeparate&&opts.punct&&punctuation.length&&/^[\p{L}\p{N}]/u.test(text)&&rng()*100<opts.punct?pick(punctuation):'';
    const joined=mark+text;
    const next=limits.scan(state,joined);
    if(next<0 || !limits.intact(text,group.kind==='rules'||group.kind==='sentences')){
      // 不合规的片段不计入字数或抽取统计。必要时撤销前一片段，避免相邻冲突。
      rejectedUnits+=joined.length;
      if(rejectedUnits>16000000)fail(impossible);
      if(++attempts<80)continue;
      if(!history.length||++rewinds>96)fail(impossible);
      const h=history.pop();
      units-=parts.pop().length;
      if(spans.length && spans[spans.length-1]>units)spans.length-=2;
      state=h.state;canSeparate=h.canSeparate;left=h.left;
      stats.main-=h.main;stats.sub-=h.sub;stats[h.kind]--;stats.punct-=h.mark;
      attempts=0;
      continue;
    }
    attempts=0;
    if(limits.active&&left)history.push({left,state,canSeparate,main:mainDraws,sub:subDraws,kind:group.kind,mark:mark?1:0});
    state=next;
    stats.main+=mainDraws;stats.sub+=subDraws;stats[group.kind]++;
    if(mark)stats.punct++;
    finalLiteral=isLiteral(group.kind);
    if((config.thunder && finalLiteral && hasRhythm(text))||group.kind==='typed')spans.push(units+mark.length,units+joined.length);
    parts.push(joined);
    units+=joined.length;
    if(units>8000000)fail('输出包含过多符号，请精简模板或减少生成字数。');
    canSeparate=/[\p{L}\p{N}]$/u.test(text);
    if(!left)break;
    left-=countChars(template);
  }
  // 先完成正文计数，再统一处理结尾。标点概率仅作用于片段之间。
  let text=parts.join('').trimRight();
  // 组合和固定词自带的末尾标点属于原词。
  if(!finalLiteral){
    let stop=text.length;
    while(stop>0&&/[\s，,、：:；;—|｜…]/u.test(text[stop-1]))--stop;
    text=text.slice(0,stop);
  }
  if(!/[。！？.!?]$/u.test(text)&&!(finalLiteral&&/\p{P}$/u.test(text))){
    const terminal=(config.punct||[]).filter(t=>/^[。！？.!?]$/u.test(t));
    const fallback=terminal.length?pick(terminal):'。';
    const prefix=limits.scan(0,text);
    const last=[fallback,...new Set(terminal),'。','！','？'].find(x=>limits.scan(prefix,x)>=0);
    if(!last)fail('当前限制无法添加句末标点。');
    text+=last;
  }
  const cuts=(config.thunder||stats.typed)?lineCuts(parts,text,spans):null;
  if(typed)stats.rules+=stats.typed;
  const result={text,stats,cuts,spans:spans.length?Uint32Array.from(spans):undefined,clipped:tail>0};
  if(sources&&spans.length){
    result.figures=[];
    for(let i=0;i<spans.length;i+=2){
      const from=spans[i],to=spans[i+1],title=sources.get(text.slice(from,to));
      if(title)result.figures.push({title,from,to});
    }
  }
  return result;
}
