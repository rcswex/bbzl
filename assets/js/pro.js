// 只输出可打印 ASCII 与换行。每次的画签、图形和仪表共用同一个随机源。
function asciiPrint(name,raw,rng){
  const list=["猫猫电传", "月球猫航员", "纸箱潜伏", "猫爪咖啡馆", "键盘占领", "招财猫铺", "雨窗看鱼", "双猫合奏", "月面接收站", "远洋灯塔", "雾都天际线", "轨道舷窗", "夜班检票口", "宠物通行证", "月历便笺", "小型货运单", "环线换乘", "双声道磁带", "四轨鼓机", "便携光谱仪", "波形示波器", "迷宫寻径", "生命游戏", "分形群岛", "矩阵万花筒", "等高线图", "砖墙弹球", "方块井", "推箱地图", "齿轮传动", "逻辑电路", "单字符铺满", "全表乱序", "对称回文"],i=list.indexOf(name);
  if(i<0)return raw;
  const W=42,p=raw.replace(/。$/,'').trim().split(/\s+/);
  if(p.length!==7||p.some((s,n)=>s.length!==[4,4,1,1,4,5,1][n]||/[^\x21-\x7e]/.test(s)))throw Error('画签须依次提供站名、目的地、眼睛、鼻尖、航号、时间和频道，宽度为 4、4、1、1、4、5、1。');
  const rand=n=>Math.floor(rng()*n),pick=a=>a[rand(a.length)],many=(n,f)=>Array.from({length:n},(_,j)=>f(j)),
    fit=(t,n=W)=>String(t).slice(0,n).padEnd(n),mid=(t,n=W)=>fit(' '.repeat(Math.max(0,(n-String(t).length)>>1))+t,n),
    lr=(a,b,n=W)=>fit(a,Math.max(0,n-b.length))+b,grid=(h,w=W,fill=' ')=>many(h,()=>Array(w).fill(fill)),
    put=(g,x,y,t)=>{if(g[y])for(const c of String(t)){if(x>=0&&x<g[y].length)g[y][x]=c;x++}},
    rows=g=>g.map(r=>r.join('')),pair=n=>String(n).padStart(2,'0'),flip=t=>t.split('').reverse().join(''),
    shuffle=a=>{for(let n=a.length;n>1;){let j=rand(n--),t=a[n];a[n]=a[j];a[j]=t}return a},
    pi=Math.PI,sin=Math.sin,cos=Math.cos,round=Math.round,abs=Math.abs,limit=(x,n)=>Math.max(0,Math.min(n,x));
  const [from,to,eye,nose,id,time,ch]=p,line='+--------------------------------------+';
  if(i>=31){
    // 测试流没有标题、框线、换行或自动补点。换行仅由显示层完成。
    const alphabet=many(95,k=>String.fromCharCode(k+32));
    if(i===31)return alphabet[1+rand(94)].repeat(396);
    if(i===32)return many(4,()=>shuffle(alphabet).join('')).join('');
    const alphabet2=pick(['.:-=+*#%@','011001','o.*OX+/','<>$/#|','oO08@*.']);
    const top=many(5,()=>{const a=many(22,()=>pick(alphabet2)).join('');return a+flip(a)}).join('');
    return top+flip(top);
  }
  const [title,content,note]=i<8?catArt(name):i<12?world():i<17?ticket():i<21?music():i<26?mathArt():arcadeArt(name);
  const rule=pick(['--','==','--','..']),edge=rule[0];
  const head=('.'+rule+' '+title+' ').padEnd(W+1,edge)+'.';
  const tail="'"+edge.repeat(W)+"'";
  return [head,...content.map(t=>'|'+mid(t)+'|'),':'+rule.repeat(21)+':','|'+mid(note)+'|',tail].join('\n');
  function catArt(name){
 const [a,d,e,n,id,time,ch]=p,g=grid(12),cmd=pick(['MORE TUNA!','SEND MILK!','FEED ME!','HELLO, '+d,'NAP TIME!','MIAO? MIAO!']),m=pick('^o=uw'),face=e+' '+n+' '+e;
 const art=(x,y,t)=>t.split(';').forEach((line,i)=>put(g,x,y+i,line));
 const post=(h,f)=>[h,rows(g),f];
 const sky=(h,chars='..*+')=>{for(let i=0;i<h*2;i++)put(g,rand(W),rand(h),pick(chars))};
 const bars=(w,c='.:-=+*')=>Array.from({length:w},()=>pick(c)).join('');
 if(name==='猫猫电传'){
  art(1,0,'     /\\_____/\\   ;    /  \'   \'  \\  ;   |   '+e+'   '+e+'   |  ;  =|     '+n+'     |= ;  =\\ '+pick(['//     //','..     ..','         '])+' /= ;    \x60-._____.-\'   ;  __/  \x60-o-\'  \\__ ');
  art(20,0,'    .--------------. ; .--\'  FROM '+a+'   | ;<   '+mid(cmd,15)+'| ; \x60--.   '+mid(pick(['- - - -','<3  <3','.....','* . *']),8)+'   | ;    \x60--------------\' ');
  art(1,7,' / '+pick(['(___)   (___)','(ooo)   (___)','(___)   (ooo)'])+' /|;/_______________/ |;|  [] [] [] []  | /;|____[ '+ch+' ]______|/');
  art(23,5,'      / '+pick([')))',')) ',' ) '])+'   ; .---/---------. ; | '+bars(7)+' (O) | ; | ==========  | ; | '+a+' > '+d+' | ; \'-------------\' ');
  put(g,18,10,'~o~~o~');
  put(g,1,11,'o '+bars(36,'._-')+' o');
  return post('M E O W   //   TELETYPE   '+id,a+'  >  '+d+'   /   '+time+'   /   CH '+ch);
 }
 if(name==='月球猫航员'){
  sky(10);
  const x=1+rand(6);
  art(x,0,'     .-~~~~~-.     ;   .\' /\\___/\\ \'.   ;  /  /       \\  \\  ; [| (  '+face+'  ) |] ;  \\  \'-.   .-\'  /  ;   \'.___~~~___.\'   ;    /  [ '+ch+' ]  \\__  ;   ( o|  '+id+' |__)=;    \x60-|_______|    ;     (_/   \\_)     ');
  art(x+19,1,'           ____ ;          |* * |;          |____|;           |    ;           |    ;           |    ;           |    ;           |    ;           |    ');
  put(g,1,10,bars(40,'_.,~'));
  put(g,10+rand(18),11,'(_____)');
  put(g,24,rand(5),' -=O=-');put(g,x+18,7,'============');
  return post('COSMIC PAWS  /  MISSION '+id,'SEA OF '+a+'   *   GRAVITY 0.16 G');
 }
 if(name==='纸箱潜伏'){
  const x=2+rand(5),u=rand(10);
  art(x+u,0,'   /\\_____/\\;  /    '+pick('?!~')+'    \\; (   '+face+'   )');
  art(x,3,'  /------------------------/\\; /________________________/  \\;/________________________/\\___\\;|                        |   /;| '+a+'   ->   '+d+'   ^ ^ |  /;|             .--------. | /;| '+bars(10,'ilI|')+'  | '+id+' /'+ch+' | |/;|_____________|________|_|');
  put(g,x+u+2,3,'(oo)  (oo)');
  put(g,x+u+14+rand(3),1,pick(['< MRRRP!','< SHHH.','< ME?']));
  put(g,3,11,'~~  '+bars(25,'- .')+'  ~~');
  return post('SPECIAL DELIVERY   /   '+id,'CONTENTS: '+pick(['ONE SOFT LOAF','LIQUID CAT','LIVE PURR UNIT']));
 }
 if(name==='猫爪咖啡馆'){
  const order=pick(['MOCHA','LATTE','MILK','COCOA']);
  for(let i=0;i<3;i++)art(6+6*i,0,pick(['(; )',' );(']));
  art(1,2,'  .----/\\_____/\\----.; /~~~ (  '+face+'  ) ~~~\\; |~~~(ooo)~~~(ooo)~~~|---.; |                   |-. |; |     '+mid(order,9)+'     | | |;  \\                 /--\' /;   \\_______________/----\' ; .---------------------.;  \x60===================\'');
  art(28,1,'.-----------.;|  P A W S  |;|   CAFE    |;|-----------|;| '+lr(order,'$'+(2+rand(5)),9)+' |;| '+lr('PURR','$0',9)+' |;| - - - - - |;|   #'+id+'   |;\x60-----------\'');
  return post('CAFE '+a+'  /  ORDER #'+id,time+'  /  '+pick(['TAKE AWAY','FOR HERE','CUP TO GO']));
 }
 if(name==='键盘占领'){
  const key=pick(['ESC','F01','F02','TAB','CAP','END','DEL','INS','ALT','CMD','OPT','CTL']),x=2+rand(13);
  art(2,0,'.------------------------------------.;| '+a+'  > '+bars(21,'ASDFJKL_')+'   _  |;\x60------------------------------------\'');
  art(x,3,'    /\\___/\\_________    __;   (  '+face+'  )        \x60--\\_);  (___/___/___/__________) ');
  art(2,6,' /----------------------------------\\;| [Q][W][E][R][T][Y][U][I][O][P] [<] |;|  [A][S][D][F][G][H][J][K][L]  [>]  |;|   [Z][X][C][V][B][N][M][,][.] [/]  |;| ['+key+'] [      S P A C E      ] [FN] |; \x60----------------------------------\'');
  return post('KEYBOARD TAKEOVER  /  '+a,'HELP! '+key+' HELD FOR '+(1+rand(59))+' MIN');
 }
 if(name==='招财猫铺'){
  sky(9);
  const coin=pick(['LUCK','FISH','LOVE','GOLD']);
  art(3,0,'       /\\_____/\\     ;  ___ /  ^   ^  \\    ; (ooo)   '+face+'   |   ; |   |=         =|   ; |   |\\__     __/    ;  \\    [--o--]  \\    ;   |  .------.   |   ;   | /  '+coin+'  \\__)   ;   | \\  $$$   /  |   ;  (___\x60------\x60___)   ');
  const q=2+rand(6);
  for(let j=0;j<q;j++)put(g,28,9-j,'(====='+pick(['$','@'])+'====)');
  put(g,26,9-q,pick(['      + 1','      $$$','      * *']));
  art(2,10,'======================================;  '+mid(a+'    '+coin+' x '+q,34));
  return post('MANEKI  /  STALL '+ch+'-'+id,'OPEN '+time+'   /   PLEASE PET THE CAT');
 }
 if(name==='雨窗看鱼'){
  sky(3,'/|.');
  const x=19+rand(5),f=pick(['><(((o>','<o)))><']);
  art(1,0,'+--------------+;|              |;|              |;|              |;|              |;|              |;+--------------+');
  for(let i=0;i<15;i++)put(g,2+rand(14),1+rand(5),pick('/.|'));
  art(2,3,'   /\\___/\\    ;  /       \\   ; (  '+face+'  )  ;  /       \\   ; |   /|\\   |  ; |  ( | )  |  ;  \\__ | __/~~);    \x60---\x60~~~\' ');
  art(x,3,'  .------------.;  \\____________/; /~~~~~~~~~~~~~~\\;|                |;|                |;|                |; \\  Y Y Y  o o  /;  \'------------\'');
  put(g,x+1+rand(10),6+rand(3),f);
  put(g,x+3+rand(10),5,'o');
  put(g,1,11,'='.repeat(40));
  return post('RAINY DAY   /   '+time,a+' WINDOW  /  '+pick(['DRIZZLE','DOWNPOUR','SHOWERS']));
 }
 if(name==='双猫合奏'){
  const tempo=60+rand(101),j=rand(2);
  for(let i=0;i<4;i++)put(g,1+10*i+rand(6),rand(2),pick(['o-^','/|','|~','oo','*']));
  for(let i=0;i<2;i++){
   const x=3+i*21,y=2;
   art(x,y,'   /\\___/\\   ;  (  '+(i?m+' '+pick('wou')+' '+m:face)+'  )  ; =\\       /= ;  / \\_o_/ \\ ');
   art(x-1,6,i===j?'  __o     o__  ; (___\\___/___) ; |\\ /\\ /\\ /\\ | ; |_/__V__V__\\| ':'  _(o)___(o)_  ; /  | | | |  \\ ;|_|_|_|_|_|_|_|; \\__   |   __/ ');

  }
  art(18,3,' .--.;(::::); \x60--\';  ||;  ||;  ||; _||_');
  put(g,1,10,'|'+bars(38,'-_o:*.')+'|');
  put(g,1,11,lr('L  '+a+'  '+bars(9,'|.'),bars(9,'|.')+'  '+d+'  R',40));
  return post('THE PURR DUET   /   '+id,tempo+' BPM   //   '+pick(['SWING','DISCO','BOSSA','JAZZ','WALTZ']));
 }
}

  function arcadeArt(name){
  const g=grid(13),r=rand;
  if(name==='砖墙弹球'){
    let n=0;
    for(let y=0;y<12;y++)put(g,0,y,'|'+' '.repeat(40)+'|');
    for(let y=0;y<5;y++){
      const tile=pick(['[==]','[##]','[::]','[XX]','[//]']),gap=r(10);
      for(let x=0;x<10;x++)if(x!==gap&&r(9)>y||x===(gap+5)%10){
        put(g,1+x*4,y,tile);n++;
      }
    }
    const x=10+r(22),d=pick([-1,1]);
    for(let i=1;i<=4;i++)put(g,x+2*i*d,10-i,i>2?'.':'*');
    put(g,x,10,'O');put(g,x-4+r(3),11,'<=====>');
    put(g,0,12,'+'+'-'.repeat(40)+'+');
    return ['BRICK / '+p[4],rows(g),lr('LEFT '+n+' / 50','SCORE '+(50-n)*10)];
  }
  if(name==='方块井'){
    const piece=()=>pick(['.X./XXX/.X.','XX./.X./.XX','XXX/X.X','X.X/XXX','X../X../XXX','XX./XXX']).split('/').map(t=>t.replace(/X/g,'[]').replace(/\./g,'  '));
    const gap=r(10),next=piece(),x=r(8);
    let n=0;
    for(let i=0;i<12;i++)put(g,1,i,'|'+'. '.repeat(10)+'|');
    piece().forEach((t,y)=>put(g,2+2*x,y+1,t));
    for(let i=0;i<10;i++)if(i!==gap){
      const h=r(7)+1;n+=h;
      for(let y=0;y<h;y++)put(g,2+2*i,11-y,pick(['##','%%','==']));
    }
    put(g,1,12,'+'+'-'.repeat(20)+'+');
    ['+--- NEXT ---+','',...next.map(t=>mid(t,14)),'','+------------+','','  LOAD '+n+'/120','','  DROP  vvv'].forEach((t,y)=>put(g,26,y+1,t));
    return ['GRAVITY WELL / '+p[0],rows(g),lr('STACK '+n,'FREE '+(120-n))];
  }
  if(name==='推箱地图'){
    const wall='##'.repeat(21), lanes=[wall];
    for(let y=1;y<=9;y++){
      const a=Array(21).fill('  ');a[0]=a[20]='##';
      if(!(y%2)){
        const start=2+r(5),end=14+r(5),gap=7+r(7);
        for(let j=start;j<=end;j++)if(j!==gap)a[j]='##';
      }else if(y===5)a[1+r(19)]='@ ';
      else{
        const i=3+r(6),j=12+r(6),flip=r(2);
        a[flip?j:i]='[]';a[flip?i:j]='<>'
      }
      lanes.push(a.join(''));
    }
    return ['FREIGHT / '+p[4]+' / 4 CRATES',[...lanes,wall],'@ PLAYER    [] CRATE    <> BAY    ## WALL'];
  }
  if(name==='齿轮传动'){
    const a=4+r(4),c=4+r(4),rpm=5*(1+r(8)),turn=r(2);
    let x=1;
    [a,18-a-c,c].forEach((h,i)=>{
      x+=h;
      const t='ABC'[i];
      for(const d of [-1,1]){
        for(let j=2;j<h;j++)put(g,x+j*d,6,'-');
        for(let j=1;j<h/2;j++)put(g,x,6+j*d,'|');
      }
      const dot=(v,k,l)=>put(g,x+Math.round(k*Math.cos(v)),6+Math.round(k*Math.sin(v)/2),l);
      const spin=pick([0,.25,.5,.75]);
      for(let j=0;j<96;j++)dot(j*Math.PI/48,h-1.2,'|/-\\|'[Math.round(j%48/12)]);
      for(let j=0;j<2*h;j++)dot((j+spin)*Math.PI/h,h,'#');
      put(g,x-1,6,'('+t+')');
      put(g,x-1,0,i%2===turn?'>>>':'<<<');
      put(g,x-1,12,t+2*h);
      x+=h+1;
    });
    return ['GEAR TRAIN / TEETH',rows(g),lr('IN '+c*rpm+' RPM','OUT '+a*rpm+' RPM')];
  }
  if(name==='逻辑电路'){
    const bits=()=>r(2);
    function gate(x,y,a,b){
      const [op,mask]=pick([['AND',8],['NAND',7],['OR',14],['NOR',1],['XOR',6],['XNOR',9]]);
      const z=(mask>>(2*a+b))&1;
      put(g,x,y-1,'.------.');put(g,x,y,'| '+fit(op,4)+' |--'+z);put(g,x,y+1,"'------'");
      return [op,z];
    }
    function pair(y,l,m){
      const a=bits(),b=bits();
      put(g,1,y-1,l+' '+a+' ----');put(g,1,y+1,m+' '+b+' ----');
      put(g,20,y,'--+');put(g,22,y<6?4:8,'|');
      put(g,22,y<6?5:7,'+---');
      return gate(9,y,a,b);
    }
    const [u,h]=pair(3,'A','B'),[v,k]=pair(9,'C','D'),[w,z]=gate(26,6,h,k);
    put(g,37,6,'--> Y');
    return ['LOGIC / 4 IN + 1 OUT',rows(g).slice(1,-1),'(A '+u+' B) '+w+' (C '+v+' D) = '+z];
  }
}

  function scatter(g,amt,s){
    for(let j=0;j<amt;j++){const a=rand(W),b=rand(g.length);g[b][a]=pick(s)}
  }
  function world(){
    const g=grid(13),z=rand(14);
    scatter(g,30,'.+.*...');
    if(i===8){
      const x=23+rand(9),a=3+rand(6),phase=rand(8);
      for(let y=0;y<8;y++)for(let dx=-8;dx<=8;dx++){
        const h=(y-3.5)/3.9,r=(dx/8)**2+h*h;
        if(r<=1)put(g,x+dx,y,r>.80?pick('o.:*'):dx/8>cos(phase*pi/4)*Math.sqrt(1-h*h)?pick('oo@88%#'):pick('  .  '));
      }
      put(g,a,2,'\\    .');put(g,a,3,' \\. /');put(g,a,4,'  \\/____');put(g,a,5,'   \\___/');put(g,a,6,'    /|');put(g,a,7,'   / |');
      for(let j=0;j<W;j++){const y=9+round(sin(j*.28+z));for(let b=y;b<13;b++)g[b][j]=b===y?'_':pick("..: o   '-")}
      put(g,25,11,'[_]--[===]o');put(g,25,12,' o    o o  ');
      return ['LUNAR  /  '+from+'   '+time,rows(g),'RX '+id+'    PHASE '+phase+'/8    UPLINK '+ch];
    }
    if(i===9){
      const x=rand(2)?5:28,dir=x<10?1:-1,beam=rand(4),yacht=x<10?25+rand(8):2+rand(10);
      for(let j=6;j<32;j++){
        const y=3+round((beam-2)*j/18);
        put(g,x+4+j*dir,y,pick('-.= '));if(j>14)put(g,x+4+j*dir,y+1,'-')
      }
      ['    ^','   /_\\','  |[O]|','  +===+','  /   \\','  | # |','  |   |',' /_____\\','/_______\\'].forEach((v,y)=>put(g,x,y+1,v));
      for(let y=10;y<13;y++)for(let j=0;j<W;j++)g[y][j]=pick('~-~._  ');
      ['   |\\','  /| \\',' /_|__\\','\\______/'].forEach((s,j)=>put(g,yacht,j+7,s));
      return ['COAST LIGHT   /   '+id,rows(g),from+'  ---->  '+to+'     WIND '+(4+rand(18))+' KT'];
    }
    if(i===10){
      put(g,4+rand(32),0,pick(['(  )','(_)',')','(*)']));
      for(let x=0;x<W;){
        const w=3+rand(6),y=3+rand(7);
        put(g,x,y,'+'+'-'.repeat(w-2)+'+');if(rand(2))put(g,x+1,y-1,'|');
        for(let j=y+1;j<11;j++)put(g,x,j,'|'+many(w-2,()=>pick(' o..: #')).join('')+'|');
        x+=w;
      }
      for(let j=0;j<W;j++){g[11][j]=pick('_==-');g[12][j]=pick('"|:. ~  ')}
      return ['NIGHT BUS   '+from+' > '+to,rows(g),'ROUTE '+ch+'    '+time+'   /   STOP '+pair(1+rand(17))];
    }
    const a=rng()*pi,b=6+rand(30);
    for(let y=0;y<13;y++)for(let x=0;x<W;x++){
      const u=(x-b)/8,v=(y-6)/4,r=u*u+v*v,t=u*cos(a)+v*sin(a);
      if(r<1)g[y][x]=r>.78?'o':pick(t>.1?'#%88@':'..-::');
      if(r>1&&Math.abs((u*sin(a)-v*cos(a))**2/3+t*t*6-1)<.21)g[y][x]='=';
    }
    for(let y=0;y<13;y++){put(g,0,y,'|:');put(g,40,y,':|')}
    put(g,1,0,'+----[ '+id+' ]');put(g,25,12,'[ '+time+' ]----+');
    return ['ORBITAL WINDOW / '+ch,rows(g),'ALT '+(220+z*18)+' KM    TARGET '+pick(['RHEA','IO','TITAN','LUNA'])];
  }
  function ticket(){
    const bars=()=>many(38,()=>pick('|i:|I/  ')).join('');
    if(i===12){
      const m=rand(1440),d=25+rand(245),clock=n=>pair(Math.floor(n/60)%24)+':'+pair(n%60);
      const seat=pair(1+rand(32))+ch,gate=pair(1+rand(23)),train='N'+(100+rand(900));
      return ['MIDNIGHT EXPRESS   /   '+train,[
        '',lr('     FROM '+from,'TO '+to+'     '),
        'o====o=====o=====o=====o=====o====o',lr('     '+clock(m),'   '+clock(m+d)+(m+d>=1440?' +1':'   ')+'  '),
        '',line,'COACH '+pair(1+rand(12))+'     SEAT '+seat+'     GATE '+gate,
        'TRAVEL TIME  '+Math.floor(d/60)+'h '+pair(d%60)+'m    /    SINGLE',line,bars(),id+'  -  '+train+'  -  '+seat
      ],'KEEP THIS STUB   *   '+from+' > '+to];
    }
    if(i===13){
      const cat=rand(2)===0,kind=cat?'CAT':'DOG',nm=pick(cat?['MISO','MOCHI','BEAN','NORI','BISCUIT']:['TOFU','MAPLE','SPOT','PEPPER','RUFUS']);
      const face=cat?['   /\\___/\\','  /       \\',' (  '+eye+'   '+eye+'  )','==\\   '+nose+'   /==','   / --- \\','  ( U   U )','   (_)-(_)']:['  __   __',' /  \\_/  \\','| | '+eye+' '+eye+' | |','U |  O  | U','   \\_u_/','   /   \\','  (m)_(m)'];
      const data=['NAME     '+nm,'TYPE     '+kind,'COAT     '+pick(['WHITE','BLACK','GOLD','BICOLOR']),'TAG      '+id,'HOME     '+from,'PORT     '+to,'STATUS   CLEARED'];
      return ['PAWSPORT  /  '+kind,['','+---------------+   '+fit('IDENTITY CARD',18),...face.map((x,k)=>'|'+mid(x,15)+'|   '+fit(data[k],18)),'+---------------+   '+fit('SIGNED:  '+(cat?'=^^=':'wuff'),18),'',bars()],from+'  //  '+to+'    PET ENTRY   '+id];
    }
    if(i===14){
      const y=2000+rand(100),m=rand(12),first=new Date(Date.UTC(y,m,1)).getUTCDay(),n=new Date(Date.UTC(y,m+1,0)).getUTCDate(),j=1+rand(n);
      const cal=many(6,b=>many(7,d=>{const v=b*7+d+1-first;return v<1||v>n?'    ':v===j?'['+pair(v)+']':' '+pair(v)+' '}).join(' '));
      return ['DESK  /  '+y+'.'+pair(m+1),['',' SU   MO   TU   WE   TH   FR   SA ',line,...cal,line,'['+pair(j)+']   '+time+'  /  '+pick(['REHEARSAL','NIGHT SHIFT','RECITAL','CHECK-IN'])],'WEEK STARTS SUN    *    '+from];
    }
    if(i===15){
      const freight=shuffle(['PAPER','TONER','WIRE','GLASS','LENS','FILM','STEEL']).slice(0,4),q=freight.map(()=>1+rand(8)),w=q.map(()=>2+rand(28)),sum=q.reduce((s,x,n)=>s+x*w[n],0);
      return ['PARCEL  /  '+id,['',from+'  >----->----->----->  '+to,line,'ITEM          QTY     UNIT    TOTAL',
        ...freight.map((x,k)=>fit(x,15)+pair(q[k])+'     '+pair(w[k])+' kg   '+String(w[k]*q[k]).padStart(3)+' kg'),line,lr('    NET WEIGHT',sum+' kg    '),bars(),id+' / '+from+to+' / '+ch],
        freight.includes('GLASS')?'!!   FRAGILE   /   THIS WAY UP   !!':'MANIFEST   *   CHECKED '+time];
    }
    const stops=shuffle(['PIER','HILL','PARK','DOME','GATE','MILL','MALL','WEST','EAST','PORT','FARM','LAKE']),at=rand(8);
    const g=grid(12);
    for(let y=2;y<=9;y++)put(g,5,y,'|                              |');
    for(const y of [2,9])put(g,5,y,'o---------o---------o----------o');
    const coords=[[5,2],[15,2],[25,2],[36,2],[36,9],[25,9],[15,9],[5,9]];
    coords.forEach(([x,y],n)=>put(g,x-2,y===2?1:10,stops[n]));
    const turn=rand(2)?15:25;
    for(let y=3;y<9;y++)put(g,turn,y,':');
    put(g,turn,2,'+');put(g,turn,9,'+');put(g,turn,5,'x '+stops[8]);
    put(g,...coords[at],'@');put(g,...coords[(at+1)%8],'>');
    return ['CIRCLE LINE   /   '+ch,rows(g),'@ '+stops[at]+'    NEXT > '+stops[(at+1)%8]+'    : LOCAL'];
  }
  function music(){
    const bpm=72+rand(23)*4,tone=pick(['C','D','E','F','G','A','B']),a=1+rand(5),b=1+rand(6),ph=rng()*pi;
    if(i===17){
      const reel=' .oXO*',r=rand(6),s=5-r;
      const deck=['.--------------------------------------.','| o                                  o |','|  '+mid(from+' SOUND  /  '+id,34)+'  |','| .----------------------------------. |',
        '| |    .----.              .----.    | |',
        '| |   ( '+reel[r]+'@'+reel[r]+'  )============(  '+reel[s]+'@'+reel[s]+' )   | |',
        "| |    '----'              '----'    | |","| '----------------------------------' |",'| o    /____o_______OO_______o____\\  o |',"'--------------------------------------'"];
      return ['STEREO  /  SIDE '+pick('AB'),[...deck,'','[REW]  [ > PLAY ]  [FF]  [STOP]'],'C-'+pick([46,60,90])+'   '+bpm+' BPM   /   KEY '+tone];
    }
    if(i===18){
      const pattern=['KICK','SNAR','HAT ','CLAP'].map((x,j)=>many(16,k=>k%8===(j===1?4:0)&&j<2?'X':rand(10)<[2,2,7,3][j]?pick('xXo'):'.'));
      const ticks=a=>many(4,i=>a.slice(i*4,i*4+4).join(' ')).join('|');
      return ['STEP SEQ  /  '+bpm+' BPM',['','     |1 . . .|2 . . .|3 . . .|4 . . .|',line,
        ...pattern.map((v,j)=>['KICK','SNAR','HAT ','CLAP'][j]+' |'+ticks(v)+'|'),line,
        'BASS |'+ticks(many(16,j=>j%4===0?tone:pick('---CDEFGAB.')))+'|',
        '     |'+' '.repeat(2*a)+'^'+' '.repeat(30-2*a)+'|','', 'X ACCENT   x HIT   o GHOST   . REST'],'4/4    SIXTEENTHS    BANK '+ch];
    }
    if(i===19){
      const peaks=many(18,()=>1+rand(10)),max=Math.max(...peaks);
      const g=grid(12);
      for(let y=0;y<10;y++){put(g,0,y,pair((9-y)*6)+' |');peaks.forEach((h,x)=>put(g,5+x*2,y,h===10-y?'^':h>10-y?'#':y%3===0?'.':' '))}
      put(g,0,10,'   +------------------------------------');
      put(g,0,11,'dB   01      05      09      13      17');
      return ['SPECTRUM  /  '+from,rows(g),'PEAK '+6*(max-1)+' dB   @ BAND '+pair(peaks.indexOf(max)+1)];
    }
    const g=grid(13),waves=[['SINE',sin],['SAW',q=>2*(q/(2*pi)%1)-1],['TRI',q=>Math.asin(sin(q))*2/pi],['PULSE',q=>sin(q)>0?1:-1]],w=pick(waves);
    for(let j=0;j<W;j++){
      for(let y=0;y<13;y++)g[y][j]=y===6?'-':j%10===0?'|':j%5===0&&y%3===0?'.':' ';
      const x=2*pi*j/W,k=6+round(4*w[1](a*x+ph)),l=6+round(2*sin(b*x));
      g[k][j]=k===l?'#':'*';if(k!==l)g[l][j]='o';
    }
    return ['SCOPE   /   DUAL TRACE',rows(g),'* '+w[0]+' x'+a+'    o SINE x'+b+'    # CROSS'];
  }
  function mathArt(){
    const h=13,band=pick([' .-+:*#%@$',' .,:;ox8#@',"  '.:!=xX#"]);
    if(i===21){
      const g=grid(h,41,'#'),path=[[1,1]];
      g[1][1]=' ';
      let sol=[];
      while(path.length){
        const [x,y]=path[path.length-1],step=[[0,2],[2,0],[0,-2],[-2,0]].filter(([a,b])=>g[y+b]&&g[y+b][x+a]==='#');
        if(!step.length){path.pop();continue}
        const [a,b]=pick(step);
        g[y+b][x+a]=g[y+b/2][x+a/2]=' ';
        path.push([x+a,y+b]);if(x+a===39&&y+b===11)sol=path.slice();
      }
      for(let j=1;j<sol.length;j++){
        const [x,y]=sol[j],[a,b]=sol[j-1];g[y][x]=g[(y+b)/2][(x+a)/2]='.';
      }
      g[1][1]='S';g[11][39]='E';
      return ['LABYRINTH  /  '+id,rows(g),'S > E     '+(sol.length-1)*2+' STEPS     . ROUTE'];
    }
    if(i===22){
      let g=grid(h).map(r=>r.map(()=>rand(5)<2?1:0)),n=1+rand(13),retry=true;
      for(let a=0;a<n;a++){
        const ng=grid(h, W,0);
        g.forEach((r,y)=>r.forEach((v,x)=>{
          let c=-v;
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)c+=g[(y+dy+h)%h][(x+dx+W)%W];
          ng[y][x]=c===3||v&&c===2?1:0;
        }));
        // 若整版熄灭，改由一枚滑翔机作初代，从头演算。
        if(retry&&!ng.some(r=>r.includes(1))){
          g=ng;g[1][3]=g[2][4]=g[3][2]=g[3][3]=g[3][4]=1;
          retry=false;a=-1;continue;
        }
        g=ng;
      }
      const v=pick('oOX#@'),text=g.map(r=>r.map(x=>x?v:' ').join(''));
      return ['LIFE   /   GENERATION '+pair(n),text,'B3 / S23     LIVE '+text.join('').replace(/ /g,'').length+'     42 x 13 TORUS'];
    }
    const a=rng()*pi,b=2+rand(6),c=1+rand(4),nx=.72*cos(2*a)-.08,ny=.61*sin(2*a),stars=shuffle(['o','+','*','.','|','/','\\',' ']);
    const img=grid(h).map((row,y)=>row.map((_,x)=>{
      const u=(x-20.5)/11,v=(y-6)/6;
      if(i===23){
        let m=u,l=v,d=0;
        while(m*m+l*l<4&&d<40){const q=m*m-l*l+nx;l=2*m*l+ny;m=q;d++}
        return d===40?'@':band[limit(Math.floor(2.2*Math.log(1+d)),9)];
      }
      if(i===24){
        const k=Math.hypot(u,v),theta=Math.atan2(v,abs(u));
        return stars[Math.floor(abs(4*sin(b*theta)*cos(c*k+a)+6*sin(6*k)))%8];
      }
      const z=sin(u*b+v*2+a)+cos(v*c-u+a)+sin(u*v*4+a);
      return ' ..:=+x%#@'[limit(round(4.5+1.55*z),9)];
    }).join(''));
    return i===23?['JULIA SET  /  z^2 + c',img,'c = '+nx.toFixed(3)+(ny<0?' - ':' + ')+abs(ny).toFixed(3)+'i    LIMIT 40']:
      i===24?['KALEIDOSCOPE  /  '+id,img,b*2+' SECTORS   *   MIRROR PRINT']:
      ['RELIEF  /  SURVEY '+id,img,'LOW   .  :  =  +  x  %  #  @   HIGH'];
  }
}

// 从两个内置原件读取主副库，取诗云字表内的交集。固定词和组合只提供节奏素材，不能扩充字表。
function pureLexicon(words){
  const allowed=new Set(),sources=['thunder','motion'].map(key=>{
    const data=parseINI(BUILTIN[key]),keep=a=>[...new Set(a.filter(c=>words.has(c)))];
    const main=keep(data.main),sub=keep(data.sub);
    for(const c of main.concat(sub))allowed.add(c);
    return {main,sub,percent:data.rates.main,raw:data.combos.concat(data.fixed)};
  });
  if(!allowed.size)throw Error('两库在诗云字表中没有可用字。');
  for(const src of sources){
    src.phrases=[[],[],[],[],[],[]];
    const seen=new Set();
    for(const item of src.raw)for(const w of item.match(/\p{Script=Han}+/gu)||[]){
      if(w.length>1&&w.length<=5&&!seen.has(w)&&Array.from(w).every(c=>allowed.has(c))){
        src.phrases[w.length].push(w);seen.add(w);
      }
    }
  }
  const finals=['麻炸抓拉哈啊大爬','舒酥酷猪熟触','爆躁燥骚跳抛飘脚娇妙嗷草闹尿','柔手头抖球','咪踢痞','刚爽狂','蒸绷嘭','润顺嫩身','鬼飞雷呸','糯矬作哦摸'].map(g=>Array.from(g).filter(c=>allowed.has(c))).filter(g=>g.length>=3);
  const starts=['骚润绷乐麻','拉柔拉拉酷','炸绷飞鬼麻','绷绷雷霆爆'].filter(w=>Array.from(w).every(c=>allowed.has(c)));
  return {allowed,sources,finals,starts};
}
function pureVerse(shape,lex,rng){
  const pick=a=>a[Math.floor(rng()*a.length)],{allowed,sources}=lex;
  const turn=rng()<.5?0:1,drive=pick([.26,.38,.5,.62,.74]);
  const choose=()=>sources[rng()<drive?turn:1-turn];
  function single(src){
    const pool=src.sub.length&&(!src.main.length||rng()*100>=src.percent)?src.sub:src.main;
    return pool.length?pick(pool):pick([...allowed]);
  }
  function unit(n,src=choose()){
    if(n===1)return single(src);
    if(src.phrases[n].length&&rng()<(n===2 ? .63 : .48))return pick(src.phrases[n]);
    const a=single(src),b=single(choose()),x=rng();
    if(n===2)return x<.13?a+a:a+b;
    if(n===3)return x<.2?a+a+b:x<.36?a+b+b:x<.7?unit(2,src)+b:a+unit(2,choose());
    return unit(2,src)+unit(n-2,choose());
  }
  const beats=[[],['1'],['2'],['3','21','12'],['22','22','13','31','4'],['23','32','221','5','23'],['222','33','42','24'],['223','232','322','43','25','52'],['2222','332','44'],['333','432','225','234']];
  const lyric=shape.name==='采桑子';
  const regular=/^(四言|[五六七]言(?:绝句|排律|律诗))$/.test(shape.name);
  const rhyme=(lyric||regular)&&lex.finals.length&&rng()<.75?pick(lex.finals):null;
  let head='',tail='',last='',previous='',at=0;
  const answers=pick(['head','tail','tail','swap','free']),refrain=unit(2),echo=rng();
  const values=[],lines=new Set();
  for(let i=0;i<shape.sizes.length;i++){
    const n=shape.sizes[i],meter=pick(beats[n]||['2'.repeat(Math.floor(n/2))+(n%2?'1':'')]);
    let line='';
    for(let a=0;a<9;a++){
      line='';
      for(const length of meter)line+=unit(+length);
      if(n>=4){
        if(n===4&&last.length===4&&previous.length!==4){
          if(answers==='head')line=last.slice(0,2)+unit(2);
          if(answers==='tail')line=unit(2)+last.slice(-2);
          if(answers==='swap')line=last.slice(-2)+unit(2);
        }else if(i===0&&n===5&&lex.starts.length&&rng()<.12)line=pick(lex.starts);
        else if(i===0&&echo<.34)line=refrain+line.slice(2);
        else if(i===shape.sizes.length-1&&echo<.34)line=line.slice(0,-2)+refrain;
        else if(n>=5&&i>1&&head.length===2&&rng()<.18)line=rng()<.5?head+line.slice(2):line.slice(0,-2)+tail;
      }
      if(rhyme&&(lyric?i%4!==0:i%2===1)&&!rhyme.includes(line[n-1])){
        const sound=pick(rhyme);
        line=line.slice(0,-1)+sound;
      }
      if(!lines.has(line)&&!/(.)\1\1\1/u.test(line))break;
    }
    for(let k=0;k<n;k++){
      const slot=shape.positions[at++];
      if(values[slot]===undefined)values[slot]=line[k];
    }
    if(!head&&n>=2){head=line.slice(0,2);tail=line.slice(-2)}
    lines.add(line);previous=last;last=line;
  }
  if(values.length!==shape.size||values.some(c=>!allowed.has(c)))throw Error('绷系字数或字表不匹配，请检查所选诗体。');
  return verseFill(shape,values);
}


// 逐个诗体保存本页用过的正文。试读不写入，换库和翻页也不会擦除记录。
const verseSessions=new WeakMap();
function composeScene(entry,mood,rng,previous=[]){
  const {shape,lanes}=entry,pick=a=>a[Math.floor(rng()*a.length)];
  const live=previous!==null;
  if(!lanes.has(mood))mood=pick([...lanes.keys()]);
  const options=lanes.get(mood);
  let states=verseSessions.get(entry);
  if(!states){states=new Map();if(live)verseSessions.set(entry,states)}
  let state=live&&states.get(mood);
  if(!state){state={used:new Set(),recent:[]};if(live)states.set(mood,state)}
  const recent=state.recent.slice();
  if(live)for(const r of previous.slice(0,5)){
    if(r&&r.mood===mood&&!recent.some(x=>x.text===r.text))recent.push({text:r.text});
  }
  const prev=recent.slice(0,10),first=prev[0];
  const recentLines=new Map(),recentPairs=new Map();
  const split=text=>text.match(/\p{Script=Han}+/gu)||[];
  function collect(map,key,w){map.set(key,(map.get(key)||0)+w)}
  function pairs(line,f){for(let j=1;j<line.length;j++)f(line.slice(j-1,j+1))}
  for(let i=0;i<prev.length;i++){
    const w=1/(1+i*.72);
    for(const line of split(prev[i].text)){
      if(line.length>=2)collect(recentLines,line,w);
      pairs(line,p=>collect(recentPairs,p,w));
    }
  }
  function render(lane,serial){
    if(lane.pure)return pureVerse(shape,lane.pure,rng);
    const sequence=lane.parts.map(p=>{
      if(serial===undefined)return pick(p);
      const j=serial%p.length;serial=Math.floor(serial/p.length);return p[j];
    }).join('');
    if(!lane.full)return verseFill(shape,sequence);
    let k=0;return shape.template.replace(/\p{Script=Han}/gu,()=>sequence[k++]);
  }
  let best=null,bestCost=Infinity;
  const last=state.recent.map(r=>r.lane);
  // 不把多条场景排成固定轮播。相同场景也从头选句。
  let lanesFree=options;
  if(last.length&&options.length>1){
    const ban=new Set();
    if(options.length>2||last[0]===last[1]||rng()<.36)ban.add(last[0]);
    if(last.length>=3&&last[0]===last[2]&&last[1]!==last[0]){
      ban.add(last[1]);if(options.length===2)ban.delete(last[0]);
    }
    if(last.length>=5&&options.length>3&&last[0]===last[3]&&last[1]===last[4])ban.add(last[2]);
    lanesFree=options.filter(o=>!ban.has(o));
    if(!lanesFree.length)lanesFree=options;
  }
  function consider(lane,text){
    if(state.used.has(text)||prev.some(r=>r.text===text))return;
    let cost=0,lines=split(text);
    if(first){
      for(const line of lines){
        cost+=3*(recentLines.get(line)||0)*line.length;
        pairs(line,p=>{cost+=recentPairs.get(p)||0});
      }
    }
    // 适度打散并列选择，避免每次都取上一首的互补项。
    cost+=rng()*shape.total*.26;
    if(cost<bestCost){bestCost=cost;best={text,lane}}
  }
  const tries=!first?1:options[0].pure?6:22;
  for(let n=0;n<tries;n++){
    const lane=pick(!best&&n>=tries*.8?options:lanesFree);
    consider(lane,render(lane));
    if(best&&bestCost<shape.total*.045)break;
  }
  // 对很小的自建词句组逐项检查余下搭配，确实用尽后才开始下一轮。
  if(!best){
    for(const lane of options){
      if(lane.pure)continue;
      const count=lane.parts.reduce((v,p)=>Math.min(Number.MAX_SAFE_INTEGER,v*p.length),1);
      const start=Math.floor(rng()*Math.min(count,1e8));
      for(let j=0;j<Math.min(count,state.used.size+prev.length+1);j++){
        consider(lane,render(lane,(j+start)%count));
        if(best)break;
      }
      if(best)break;
    }
  }
  if(!best){
    state.used.clear();
    const lane=pick(options);
    best={text:render(lane),lane};
    if(first&&best.text===first.text){
      const other=state.recent.find(r=>r.text!==first.text);
      if(other)best=other;
    }
  }
  if(live){
    state.used.add(best.text);
    state.recent.unshift(best);state.recent.length=Math.min(10,state.recent.length);
  }
  return {text:best.text,mood};
}


// 诗云序号永远按原字表和诗体计算。意境只参与选句，不参与编码。
function verseShape(q,d,render){
  if(!q)throw Error('请选择诗体。');
  let tick=0;
  const template=render(q.body,d.words,false,d.grammar,()=>(tick+++.5)/d.words.length,q.name);
  const marks=template.match(/\p{Script=Han}/gu)||[],ids=new Map(),positions=marks.map(c=>{
    if(!ids.has(c))ids.set(c,ids.size);
    return ids.get(c);
  });
  const sizes=(template.match(/\p{Script=Han}+/gu)||[]).map(s=>s.length);
  return {name:q.name,template,positions,size:ids.size,total:positions.length,sizes};
}
function verseFill(shape,chars){
  let i=0;
  return shape.template.replace(/\p{Script=Han}/gu,()=>chars[shape.positions[i++]]);
}
function sceneBank(d,render){
  if(!d.verses||!d.verses.length)return null;
  const slots=new Map(),words=new Set(d.words),forms=new Map(d.seq.map(q=>[q.name,q]));
  let pure;
  if(d.words.length!==6763||!d.groups.some(g=>g.name==='汉字'&&g.ids.length===6763))throw Error('【意境】需要诗云原有的 6763 字和「汉字」词类。');
  for(const {name,mood,body} of d.verses){
    function issue(msg){throw Error('意境「'+name+' / '+mood+'」'+msg)}
    if(!forms.has(name))issue('找不到对应诗体。');
    if(!slots.has(name))slots.set(name,{shape:verseShape(forms.get(name),d,render),lanes:new Map()});
    const {shape,lanes}=slots.get(name),parts=[],keys=[];
    if(!mood||mood.length>16||/[=\/\r\n]/.test(mood))issue('意境名须为 1 至 16 个字符。');
    const source=body.replace(/\s/g,'');
    if(source==='@纯绷'){
      if(!pure)pure=pureLexicon(words);
      if(!lanes.has(mood))lanes.set(mood,[]);
      lanes.get(mood).push({pure});
      continue;
    }
    if(!source||source.length>16000)issue('请填写词句，每组不超过 16000 个字符。');
    const token=/\p{Script=Han}+|\[([^\[\]]+)\]/guy;
    let at=0;
    while(at<source.length){
      const m=token.exec(source);
      if(!m)issue('请用汉字和 [备选一/备选二] 编排。');
      at=token.lastIndex;
      const list=m[1]?m[1].split('/'):[m[0]],n=list[0].length;
      for(const t of list){
        if(!t||t.length!==n)issue('同一组的词句须等长。');
        for(const c of t)if(!words.has(c))issue('「'+c+'」不在诗云字表内。');
      }
      for(let j=0;j<n;j++){
        const all=list.map(t=>t[j]);
        keys.push(all.every(c=>c===all[0])?all[0]:parts.length+all.join(''));
      }
      parts.push(list);
    }
    const full=keys.length===shape.total;
    if(!full&&keys.length!==shape.size)issue('需要 '+shape.total+' 字，当前 '+keys.length+' 字。');
    if(full&&shape.total>shape.size)for(let i=0;i<shape.total;i++){
      const j=shape.positions.indexOf(shape.positions[i]);
      if(keys[j]!==keys[i])issue('第 '+(i+1)+' 字须复用第 '+(j+1)+' 字。请将相互关联的字放在同一组选项中。');
    }
    if(!lanes.has(mood))lanes.set(mood,[]);
    lanes.get(mood).push({parts,full});
  }
  return slots;
}

/* 词类和词级规则只处理文本。解析时完成校验，不消耗生成器的随机数。 */
const WordGrammar=(()=>{
  const ident=/^[\p{L}_][\p{L}\p{N}_-]{0,63}$/u;
  const callPattern=/^@([\p{L}_][\p{L}\p{N}_-]{0,63})(?:\(([1-9]\d*(?:[,，][1-9]\d*)*)\))?$/u;
  const nested=/@([\p{L}_][\p{L}\p{N}_-]{0,63})/uy;
  const fmt=s=>String(s).slice(0,60);
  const error=msg=>{throw Error(msg)};
  function remap(data,old,ids){
    function next(n,where){
      const text=old.get(+n);
      if(text==null)error(where+'找不到词号 '+n+'。');
      const dest=ids.get(text);
      if(!dest)error(where+'仍引用「'+fmt(text)+'」，请先移除该引用。');
      return dest;
    }
    const groups=(data.groups||[]).map(g=>({name:g.name,ids:g.ids.map(x=>next(x,'词类「'+g.name+'」'))}));
    const forms=(data.forms||[]).map(f=>({name:f.name,body:f.body.replace(/\\[\s\S]|\{\s*#([1-9]\d*)\s*\}/gu,(s,n)=>n?'{#'+next(n,'规则「'+f.name+'」')+'}':s)}));
    const frames=(data.frames||[]).map(f=>({...f,body:f.body.replace(/\\[\s\S]|\{\s*#([1-9]\d*)\s*\}/gu,(s,n)=>n?'{#'+next(n,'定式「'+f.pos+'」')+'}':s)}));
    const tables=(data.tables||[]).map(t=>({name:t.name,pairs:t.pairs.map(pair=>pair.map(id=>next(id,'条件「'+t.name+'」')))}));
    return {groups,forms,frames,tables,share:forms.length?data.share:null};
  }
  function compile(data){
    const words=data.words,classes=new Map(),member=new Map(),rules=new Map(),used=new Set();
    for(const g of data.groups||[]){
      if(!ident.test(g.name))error('无效词类名「'+fmt(g.name)+'」，请以字母或汉字开头。');
      if(classes.has(g.name))error('词类「'+g.name+'」重复。');
      if(!g.ids.length)error('词类「'+g.name+'」没有词号。');
      const group=new Set(g.ids);
      if(group.size!==g.ids.length)error('词类「'+g.name+'」内有重复词号。');
      for(const id of group){
        if(!Number.isSafeInteger(id)||id<1||id>words.length)error('词类「'+g.name+'」的词号 '+id+' 不存在。');
        if(!member.has(id))member.set(id,[]);
        if(data.layout==='逐行'&&/[\r\n]/.test(words[id-1]))error('逐行模式中词类「'+g.name+'」不能包含多行词。');
        member.get(id).push(g.name);
      }
      classes.set(g.name,{ids:g.ids,group});
    }
    // 条件表按词号保存，导入时检查来源唯一、目标存在。每次从同一变量取得对应值。
    const tables=new Map();
    for(const t of data.tables||[]){
      if(!ident.test(t.name)||tables.has(t.name)||!t.pairs.length)error('条件表名称重复、格式有误或内容为空。');
      const values=new Map();
      for(const [from,to] of t.pairs){
        const a=words[from-1],b=words[to-1];
        if(a==null||b==null||values.has(a))error('条件「'+t.name+'」含未知词号或重复的来源词。');
        if(t.name==='互余'||t.name==='互补'){
          const total=t.name==='互余'?90:180;
          if(!/^[1-9]\d*°$/.test(a)||!/^[1-9]\d*°$/.test(b)||Number(a.slice(0,-1))+Number(b.slice(0,-1))!==total)
            error('条件「'+t.name+'」的角度 '+a+'、'+b+' 应为正整数度且相加等于 '+total+'°。');
        }
        values.set(a,b);
      }
      tables.set(t.name,values);
    }
    for(const f of data.forms||[]){
      if(!ident.test(f.name))error('无效词级规则名「'+fmt(f.name)+'」。');
      if(rules.has(f.name))error('词级规则「'+f.name+'」重复。');
      const fail=m=>error('规则「'+f.name+'」'+m);
      const parts=[],vars=new Map(),slots=[],str=f.body;
      if(!str.trim())fail('内容为空。');
      let lit='',i=0;
      const flush=()=>{if(lit)parts.push({literal:lit});lit=''};
      while(i<str.length){
        const ch=str[i++];
        if(ch==='\\'){
          const c=str[i++];
          if(c==null)fail('末尾的反斜杠需要转义。');
          lit+=({s:' ',n:'\n',t:'\t',r:'\r'})[c]||c;continue;
        }
        if(ch==='}')fail('多了一个右花括号。');
        if(ch==='@'){
          nested.lastIndex=i-1;
          const m=nested.exec(str);
          if(!m)fail('请在 @ 后填写规则名，字面 @ 请写成 \\@。');
          i=nested.lastIndex;flush();used.add(m[1]);parts.push({call:m[1]});continue;
        }
        if(ch!=='{'){lit+=ch;continue}
        flush();
        const end=str.indexOf('}',i);
        if(end<0)fail('缺少右花括号。');
        const tag=str.slice(i,end).trim();i=end+1;
        if(/^#[1-9]\d*$/.test(tag)){
          const word=words[Number(tag.slice(1))-1];
          if(word==null)fail('找不到词号 '+tag+'。');
          parts.push({literal:word});continue;
        }
        if(vars.has(tag)){parts.push({slot:vars.get(tag)});continue}
        const linked=/^([A-Z])\s*(?:→|->)\s*(.+)$/u.exec(tag);
        if(linked){
          const slot=vars.get(linked[1]),convert=tables.get(linked[2]);
          if(slot==null||!convert)fail('请先绑定变量 '+linked[1]+' 并声明条件「'+fmt(linked[2])+'」。');
          for(const id of classes.get(slots[slot]).ids)if(!convert.has(words[id-1]))fail('条件「'+linked[2]+'」缺少 '+words[id-1]+' 的对应项。');
          parts.push({slot,convert});continue;
        }
        const binding=/^([A-Z])[:：](.+)$/u.exec(tag);
        const name=binding?binding[2].trim():tag;
        if(!classes.has(name))fail('没有词类或已绑定的变量「'+fmt(name)+'」。');
        if(binding){
          if(vars.has(binding[1]))fail('重复定义变量 '+binding[1]+'。复用时只写 {'+binding[1]+'}。');
          vars.set(binding[1],slots.length);
        }
        parts.push({slot:slots.length});slots.push(name);
        if(parts.length>4096)fail('过长，请拆分。');
      }
      flush();
      rules.set(f.name,{name:f.name,slots,parts,vars});
    }
    const active=new Set(),done=new Map();
    function cost(name){
      if(active.has(name))error('规则循环调用：'+[...active,name].join(' → '));
      if(done.has(name))return done.get(name);
      const f=rules.get(name);
      if(!f)error('找不到词级规则 @'+name+'。');
      if(active.size>=32)error('词级规则嵌套超过 32 层。');
      active.add(name);let units=1,depth=0;
      for(const part of f.parts){
        if(part.call){const c=cost(part.call);units+=c.units;depth=Math.max(depth,c.depth)}else units++;
        if(units>4096||depth>=32)error('规则「'+name+'」展开过大或嵌套过深。');
      }
      active.delete(name);const result={units,depth:depth+1};done.set(name,result);return result;
    }
    for(const name of rules.keys())cost(name);
    const inGeometry=classes.has('甲顶点')&&classes.has('圆心点')&&words.includes('四边形');
    const independent=[...rules.keys()].filter(name=>!used.has(name));
    const brief=inGeometry?independent.filter(name=>!rules.get(name).parts.some(p=>p.literal&&p.literal.includes('\n'))&&!/^推演_|^长证_/.test(name)):null;
    const roots=brief&&brief.length?brief:independent;
    function resolve(name,args=null,rng=Math.random,bindings=null){
      const f=rules.get(name);
      if(!f)error('找不到词级规则 @'+fmt(name)+'。');
      if(args&&args.length!==f.slots.length)error('@'+name+' 需要 '+f.slots.length+' 个词号。');
      const values=f.slots.map((g,i)=>{
        const set=classes.get(g),id=args?Number(args[i]):set.ids[Math.floor(rng()*set.ids.length)];
        if(!set.group.has(id))error('词号 '+id+' 不属于「'+g+'」。');
        return words[id-1];
      });
      if(bindings)for(const [letter,index] of f.vars)if(!bindings.has(letter))bindings.set(letter,values[index]);
      let out='';
      for(const part of f.parts){
        out+=part.call?resolve(part.call,null,rng):part.literal!=null?part.literal:part.convert?part.convert.get(values[part.slot]):values[part.slot];
        if(out.length>100000)error('单条词级规则展开过长。');
      }
      return out;
    }
    for(const name of rules.keys()){
      const sample=resolve(name,null,()=>0);
      if(!sample.trim())error('规则「'+name+'」展开后没有正文。');
      if(data.layout==='逐行'&&/[\r\n]/u.test(sample))error('逐行模式中的规则不能再包含换行。');
    }
    // 字数模式提前为各长度找一条完整样例。重复变量只取一次，字数按复用次数累加。
    function examples(target,sources){
      const memo=new Map(),sizes=new Map(),length=w=>(w.match(/[\p{L}\p{N}]/gu)||[]).length;
      let work=0,units=0;
      function group(name){
        if(!sizes.has(name)){
          const byLen=new Map();
          for(const id of classes.get(name).ids){
            const w=words[id-1],n=length(w);
            if(!byLen.has(n))byLen.set(n,w);
          }
          sizes.set(name,byLen);
        }
        return sizes.get(name);
      }
      function variants(name){
        if(memo.has(name))return memo.get(name);
        const f=rules.get(name),times=f.slots.map(()=>0),maps=f.slots.map(()=>[]);
        let fixed=0;
        for(const p of f.parts){
          if(p.convert)maps[p.slot].push(p.convert);
          else if(p.slot!=null)times[p.slot]++;
          else if(p.literal!=null)fixed+=length(p.literal);
        }
        let choices=new Map([[fixed,[]]]);
        function extend(values,multiplier){
          const next=new Map();
          for(const [n,previous] of choices)for(const [m,w] of values){
            if(++work>250000||work*f.parts.length>24000000)error('词级规则长度组合过多，请简化规则或使用逐行模式。');
            const len=n+m*multiplier;
            if(len<=target&&!next.has(len))next.set(len,previous.concat(w));
          }
          choices=next;
        }
        f.slots.forEach((g,i)=>{
          if(!maps[i].length)return extend(group(g),times[i]);
          const candidates=new Map();
          for(const id of classes.get(g).ids){
            const w=words[id-1],n=length(w)*times[i]+maps[i].reduce((a,m)=>a+length(m.get(w)),0);
            if(!candidates.has(n))candidates.set(n,w);
          }
          extend(candidates,1);
        });
        for(const p of f.parts)if(p.call)extend(variants(p.call),1);
        const out=new Map();
        for(const [n,items] of choices){
          let i=f.slots.length;
          const text=f.parts.map(p=>p.call?items[i++]:p.literal!=null?p.literal:p.convert?p.convert.get(items[p.slot]):items[p.slot]).join('');
          units+=text.length;
          if(units>4000000)error('词级规则展开过长，请减少规则或使用逐行模式。');
          if(n>0)out.set(n,text);
        }
        memo.set(name,out);return out;
      }
      const items=[];
      for(const k of roots)for(const v of variants(k).values()){
        items.push(v);if(sources)sources.set(v,k);
      }
      return items;
    }
    return {member,roots,resolve,examples,tables,frames:data.frames||[],layout:data.layout,draw:(rng=Math.random,sources)=>{
      if(!roots.length)error('请先定义词级规则。');
      const k=roots[Math.floor(rng()*roots.length)],v=resolve(k,null,rng);
      if(sources)sources.set(v,k);
      return v;
    }};
  }
  return {remap,compile,callPattern};
})();

// 定式在选定的正文中插入完整行。正数从开头算，负数从末尾算。
const FormLines=(()=>{
  const key=f=>(f.scope?f.scope+'/':'')+f.pos;
  function offset(pos){
    if(pos==='开头'||pos==='首行')return 1;
    if(pos==='结尾'||pos==='末行')return -1;
    const m=/^(倒数)?第([1-9]\d{0,5})行$/.exec(pos);
    if(!m)throw Error('定式「'+pos+'」的位置应为开头、第2行、倒数第2行或结尾。');
    return m[1]?-Number(m[2]):Number(m[2]);
  }
  function parse(name,body){
    const i=name.lastIndexOf('/'),scope=i<0?'':name.slice(0,i).trim(),pos=name.slice(i+1).trim();
    if((i>=0&&!scope)||!body.trim())throw Error('定式需要有效的作用范围和行内容。');
    offset(pos);return {scope,pos,body};
  }
  function plan(grammar,words,scope,bindings=new Map(),rng=Math.random){
    const result=new Map();
    if(!grammar||!grammar.frames||!grammar.frames.length)return result;
    for(const f of grammar.frames){
      if(f.scope&&f.scope!==scope)continue;
      const pos=offset(f.pos);
      if(result.has(pos))throw Error('定式重复指定「'+f.pos+'」。');
      const text=f.body.replace(/\\([\s\S])|\{([^{}]*)\}|[{}]|@([\p{L}_][\p{L}\p{N}_-]{0,63})/gu,(token,escape,tag,rule)=>{
        if(escape!=null)return ({s:' ',t:'\t',n:'\n',r:'\r'})[escape]||escape;
        if(rule)return grammar.resolve(rule,null,rng);
        if(tag==null)throw Error('定式中的花括号没有成对。');
        tag=tag.trim();
        if(/^#[1-9]\d*$/.test(tag)&&words[+tag.slice(1)-1]!=null)return words[+tag.slice(1)-1];
        if(bindings.has(tag))return bindings.get(tag);
        const linked=/^([A-Z])\s*(?:→|->)\s*(.+)$/u.exec(tag);
        if(linked&&grammar.tables.has(linked[2])){
          const value=grammar.tables.get(linked[2]).get(bindings.get(linked[1]));
          if(value!=null)return value;
        }
        throw Error('定式「'+key(f)+'」找不到正文变量或词号 '+token+'。');
      });
      if(!text.trim()||/[\r\n]/u.test(text))throw Error('每条定式只能占一行，请分行设置。');
      result.set(pos,text);
    }
    return result;
  }
  function apply(body,plan){
    if(!plan.size)return body;
    const src=body.split(/\r\n?|\n/),length=src.length+plan.size,lines=new Array(length);
    for(const [n,txt] of plan){
      const i=n<0?length+n:n-1;
      if(i<0||i>=length)throw Error('定式位置超出正文范围，当前共有 '+length+' 行。');
      if(lines[i]!==undefined)throw Error('两条定式指向同一行，请检查第 '+(i+1)+' 行。');
      lines[i]=txt;
    }
    let j=0;
    for(let i=0;i<length;i++)if(lines[i]===undefined)lines[i]=src[j++];
    const out=lines.join('\n');
    if(out.length>1000000)throw Error('加入定式后超过 100 万字符。');
    return out;
  }
  function source(frames){
    return frames&&frames.length?['','#【定式】',...frames.map(f=>'# '+key(f)+'='+f.body)]:[];
  }
  return {plan,apply,parse,source};
})();
// 超级版 INI。词号只属于当前字库，重新排序时按词文迁移所有引用。
const ProCodec = (() => {
  const LIMIT = 1000000;
  const size = s => (s.match(/[\p{L}\p{N}]/gu) || []).length;
  const decode = s => s.replace(/\\([nstr\\|])/g, (_,ch) =>
    ({n:"\n",s:" ",t:"\t",r:"\r","\\":"\\","|":"|"})[ch]);
  const escape = s => s.replace(/[\\ \n\t\r]/g, ch =>
    ({"\\":"\\\\"," ":"\\s","\n":"\\n","\t":"\\t","\r":"\\r"})[ch]);
  const tokens = s => String(s || "").trim().split(/\s+/u).filter(Boolean);
  const index = words => new Map(words.map((w,i) => [i + 1,w]));
  function sort(words) {
    const list = Array.from(new Set(words), w => {
      if (typeof w !== "string" || !size(w) || /[^\S \r\n\t]/u.test(w))
        throw Error("词条需包含文字，空白请使用普通空格或换行。");
      return {w, n:size(w), cp:Array.from(w, c => c.codePointAt(0))};
    });
    return list.sort((a,b) => {
      if (a.n !== b.n) return a.n - b.n;
      for (let i=0; i<Math.min(a.cp.length,b.cp.length); i++)
        if (a.cp[i] !== b.cp[i]) return a.cp[i] - b.cp[i];
      return a.cp.length - b.cp.length;
    }).map(e => e.w);
  }
  // 用同一个语法检查顺序、显示正文和改写词号，避免漏掉规则中的参数。
  function walk(body, lookup, renumber, lines=false,grammar=null,rng=Math.random,bindings=null) {
    if (typeof body !== "string" || !body.trim()) throw Error("请填写模板内容。");
    if (body.length > LIMIT) throw Error("模板内容过长。");
    let count = 0, length = 0;
    function word(raw) {
      const w = lookup(+raw);
      if (!w) throw Error("找不到词号 "+raw+"。");
      count++;
      if (!renumber) return w;
      const id = renumber.get(w);
      if (!id) throw Error("仍引用「"+w+"」，请先移除该引用。");
      return String(id);
    }
    const chunks = [];
    function add(s) {
      length += s.length;
      if (length > LIMIT) throw Error("模板展开后超过 100 万字符，请缩短。");
      chunks.push(s);
    }
    for (const item of tokens(body)) {
      if (/^[1-9]\d*$/.test(item)) { add(word(item)); continue; }
      const call=WordGrammar.callPattern.exec(item);
      if(call && !(grammar&&!grammar.roots.length&&/^@[A-Z]+\(/.test(item))){
        if(!grammar)throw Error("请先定义词级规则。");
        const args=call[2]?call[2].split(/[,，]/):null;
        if(renumber)add('@'+call[1]+(args?'('+args.map(word).join(',')+')':''));
        else add(grammar.resolve(call[1],args,rng,bindings));
        count++;continue;
      }
      if (/^(?:\\[nstr\\|])+$/.test(item) || item==="↵" || item==="换行" || item==="空格") {
        add(renumber ? item : item==="空格" ? " " : item==="↵" || item==="换行" ? "\n" : decode(item));
        continue;
      }
      if (/^[\p{P}\p{S}]+$/u.test(item) && !item.includes("\\")) { add(item); continue; }
      const rule = /^([^()（）\d]+)[(（]([1-9]\d*(?:[,，][1-9]\d*)*)[)）]$/u.exec(item);
      if (!rule || !/[A-Z]/.test(rule[1]) || item.endsWith("）") !== item.includes("（"))
        throw Error("无法识别「"+item.slice(0,36)+"」。词号与标点请用空格分隔。");
      const params = rule[2].split(/[,，]/);
      const slots = new Set(rule[1].match(/[A-Z]/g));
      if (params.length !== slots.size || params.some((_,i) => !slots.has(String.fromCharCode(65+i))))
        throw Error("规则「"+rule[1].slice(0,32)+"」请从 A 连续使用字母，每个字母对应一个词号。");
      const values = params.map(word);
      if (renumber) add(rule[1]+"("+values.join(",")+")");
      else for (const ch of rule[1]) add(/[A-Z]/.test(ch) ? values[ch.charCodeAt(0)-65] : ch);
    }
    if (!count) throw Error("模板中至少需要一个词号或词级规则。");
    if(lines&&!renumber){
      const rows=chunks.join("").split(/\r?\n/);
      return rows.map(r=>r.trimRight()).filter(Boolean).join("\n");
    }
    const text = chunks.join(renumber ? " " : "").trimRight();
    return renumber || /[。！？!?…~～—.][）】」』”’"']*$/u.test(text) ? text : text+"。";
  }
  // ⟦ ... | ... ⟧ 可以选择一整段。迁移词号时保留所有选项，生成时才选一路。
  function routes(body){
    if(!/[⟦⟧]/u.test(body))return null;
    const parts=[];let current=null,count=1;
    for(const item of tokens(body)){
      if(item==='⟦'){
        if(current)throw Error('模板分支不能嵌套。');
        current=[[]];parts.push(current);
      }else if(item==='⟧'){
        if(!current||current.length<2||!current[current.length-1].length)throw Error('请在 ⟦ ⟧ 内用 | 分开至少两个非空选项。');
        count*=current.length;
        if(count>128)throw Error('一个模板的分支组合数不能超过 128。');
        current=null;
      }else if(current&&item==='|'){
        if(!current[current.length-1].length)throw Error('模板分支不可留空。');
        current.push([]);
      }else if(current)current[current.length-1].push(item);
      else parts.push(item);
    }
    if(current)throw Error('缺少分支结束符 ⟧。');
    if(body.length*count>4000000)throw Error('模板分支过长，请拆分。');
    return {count,expand(n){
      return parts.map(p=>{
        if(typeof p==='string')return p;
        const slot=n%p.length;n=Math.floor(n/p.length);
        return p[slot].join(' ');
      }).join(' ');
    }};
  }
  function render(body, words,lines=false,grammar=null,rng=Math.random,scope='') {
    const plan=routes(body);
    if(plan)body=plan.expand(Math.floor(rng()*plan.count));
    if(lines&&!/(?:\\n|↵|换行)/.test(body))body=tokens(body).join(" ↵ ");
    const bindings=grammar&&grammar.frames&&grammar.frames.length?new Map():null;
    let raw=walk(body,id=>words[id-1],null,lines,grammar,rng,bindings);
    // 画幅是独立的纯文本指令，普通模板和旧版 INI 照原样排版。
    const plate=!lines&&/^@画幅_([^\s(]+)$/.exec(body.trim());
    if(plate&&typeof asciiPrint==='function')raw=asciiPrint(plate[1],raw,rng);
    return bindings?FormLines.apply(raw,FormLines.plan(grammar,words,scope,bindings,rng)):raw;
  }
  function migrate(seq, old, words, grammar) {
    const ids = new Map(words.map((w,i) => [w,i+1])), seen = new Set();
    let total = 0;
    return seq.map(entry => {
      const name = String(entry.name || "").trim();
      if (!name || /[=\r\n]/.test(name)) throw Error("请填写模板名，不能使用等号或换行。");
      if (seen.has(name)) throw Error("模板名「"+name+"」重复。");
      seen.add(name);
      try {
        const body = walk(entry.body, id => old.get(id), ids,false,grammar);
        const plan=routes(body);
        for(let n=0;n<(plan?plan.count:1);n++){
          total+=render(plan?plan.expand(n):body,words,grammar&&grammar.layout==="逐行",grammar,()=>0,name).length;
          if(total>4*LIMIT)break;
        }
        if (total > 4*LIMIT) throw Error("模板展开后总长度过大，请拆分字库。");
        return {name,body};
      } catch(e) { throw Error("模板「"+name+"」"+e.message); }
    });
  }
  function remap(seq, oldWords, newWords,grammar) {
    return migrate(seq,index(oldWords),newWords,grammar);
  }
  function collect(base) {
    const singles = new Set(), literals = [];
    let field = "";
    for (const line of base.split(/\r\n?|\n/)) {
      const h = /^(?:【([^】]+)】|\[([^\]]+)\])(.*)$/u.exec(line.trim());
      if (h) field = (h[1] || h[2]).trim();
      const values = tokens(h ? h[3] : line);
      if (field==="主库" || field==="副库") {
        for (const ch of values.join("")) singles.add(ch);
      } else if (field==="固定" || field==="组合") {
        for (const v of values) { const w=decode(v); if (size(w)>1) literals.push(w); }
      }
    }
    return {singles,literals};
  }
  // 模板名称可以含空格。分类引用名称，因此重排词号不影响分类。
  function categoryItems(body){
    const names=[];let word='';
    for(let i=0;i<body.length;i++){
      const ch=body[i];
      if(ch==='\\'&&(body[i+1]==='|'||body[i+1]==='\\'))word+=body[++i];
      else if(ch==='|'){names.push(word.trim());word=''}
      else word+=ch;
    }
    names.push(word.trim());
    return names;
  }
  function categoryRows(data){
    return (data.categories||[]).map(c=>c.name+'='+c.items.map(n=>n.replace(/[\\|]/g,ch=>'\\'+ch)).join(' | '));
  }
  function checkCategories(categories,seq){
    const names=new Set(seq.map(q=>q.name)),used=new Set();
    for(const {name,items} of categories){
      if(!name||/[=\r\n]/.test(name)||name==='全部'||name==='未分类')throw Error('请填写分类名称，不能用「全部」「未分类」、等号或换行。');
      if(used.has(name))throw Error('模板分类「'+name+'」重复。');
      used.add(name);
      if(!items.length||items.some(n=>!n))throw Error('分类「'+name+'」含空白项，请用 | 分隔模板名称。');
      if(new Set(items).size!==items.length)throw Error('分类「'+name+'」中同一个模板只能列一次。');
      for(const n of items)if(!names.has(n))throw Error('分类「'+name+'」找不到模板「'+n+'」。');
    }
    return categories;
  }
  function reindex(data,oldWords,newWords){
    const old=oldWords instanceof Map?oldWords:index(oldWords);
    const ids=new Map(newWords.map((w,i)=>[w,i+1]));
    const meta=WordGrammar.remap(data,old,ids);
    const grammar=WordGrammar.compile({...meta,words:newWords,layout:data.layout});
    const seq=migrate(data.seq||[],old,newWords,grammar);
    if(data.featured&&!seq.some(q=>q.name===data.featured))throw Error("首选模板「"+data.featured+"」不存在。");
    if(meta.frames.length){
      const names=new Set(seq.map(e=>e.name));
      for(const {scope} of meta.frames)if(scope&&scope!=='随机'&&!names.has(scope))throw Error('定式找不到模板「'+scope+'」。');
      FormLines.plan(grammar,newWords,'随机',new Map(),()=>0);
    }
    return {...data,...meta,words:newWords,grammar,seq,categories:checkCategories(data.categories||[],seq)};
  }
  function normalize(base,dict,seq,meta={}) {
    const {singles,literals}=collect(base);
    const raw=dict?Array.from(dict.values()):literals;
    const words=sort([...singles,...raw]);
    const d=reindex({...meta,base,seq},dict||index(words),words);
    for(const [i,w] of words.entries()){
      const technical=/^[\x20-\x7e]+$/.test(w)&&d.grammar.member.has(i+1);
      if(size(w)===1&&!singles.has(w)&&!technical)throw Error("单字「"+w+"」请先加入主库或副库。");
    }
    if(d.share!=null&&(!Number.isInteger(d.share)||d.share<0||d.share>100))throw Error("词级占比请填写 0 到 100 的整数。");
    return d;
  }
  function parse(ini) {
    if (typeof ini!=="string" || !ini.trim()) throw Error("请粘贴或导入 INI。");
    if (ini.length>LIMIT) throw Error("配置超过 100 万字符，请缩小后再导入。");
    const base=[], seq=[], categories=[], groups=[], forms=[], frames=[], tables=[], verses=[], headers=new Set(), unique=new Set();
    let share=null,part="", dict=null, n=0, layout="", hasLayout=false, featured="", hasFeature=false;
    for (const raw of ini.replace(/^\uFEFF/,"").split(/\r\n?|\n/)) {
      n++;
      const l = raw.trim();
      if (!l || /^(?:;|\/\/)/.test(l)) continue;
      const error = msg => Error("第 "+n+" 行"+msg);
      if (!l.startsWith("#")&&!/^【(?:换行|首选)】/.test(l)) {
        if (/^【(?:词库|顺序|模板分类|模版分类|分类|模板|模版|词类|词级规则|定式|条件|意境)】/.test(l)) throw error("的超级版栏目请加 # 前缀。");
        if (part && !/^(?:【|\[)/.test(l)) throw error("的超级版内容请加 # 前缀。");
        part="";
        base.push(raw);
        continue;
      }
      const s = l.startsWith("#")?l.slice(1).trim():l;
      if (!s) continue;
      if(s.startsWith("【首选】")){
        if(hasFeature)throw error("重复声明【首选】。");
        hasFeature=true;
        const v=s.slice(4).trim();
        const m=/^(?:模板|模版|顺序)(?:生成)?\s*[=:：]\s*(.+)$/u.exec(v);
        if(v&&!/^随机(?:生成)?$/.test(v)&&!m)throw error("的首选请写「随机」或「模板=名称」。");
        featured=m?m[1].trim():"";part="";continue;
      }
      if(s.startsWith("【换行】")){
        if(hasLayout)throw error("重复声明【换行】。");
        hasLayout=true;
        const aliases=new Map([["原文","保留原文"],["智能","智能分行"],["逐句","每句一行"],["强制逐行","逐行"]]);
        const modes=[...new Set(s.slice(4).trim().split(/[\s,，、]+/u).filter(Boolean).map(m=>aliases.get(m)||m))];
        if(modes.some(m=>!["保留原文","智能分行","每句一行","逐行"].includes(m)))throw error("的换行模式可选智能分行、每句一行、保留原文或逐行。");
        if(modes.includes("逐行")&&modes.length>1)throw error("的逐行模式须单独使用。");
        layout=modes.join(" ");
        part="";continue;
      }
      const heading = /^【(词库|顺序|模板分类|模版分类|分类|模板|模版|词类|词级规则|定式|条件|意境)】(?:\s*占比\s*=\s*(\d{1,3})%?)?$/.exec(s);
      if (heading) {
        part=heading[1]==="模板"||heading[1]==="模版"?"顺序":heading[1];
        if(part==="模版分类"||part==="分类")part="模板分类";
        if (headers.has(part)) throw error("重复声明【"+part+"】。");
        headers.add(part);
        if(heading[2]!=null){
          if(part!=="词级规则"||+heading[2]>100)throw error("只有词级规则可以设置占比，范围为 0% 至 100%。");
          share=+heading[2];
        }
        if (part==="词库") dict=new Map();
        continue;
      }
      if (/^【(?:词库|顺序|模板分类|模版分类|分类|模板|模版|词类|词级规则|定式|条件|意境)/.test(s)) throw error("的栏目格式有误。词级规则可写成 #【词级规则】占比=50%。");
      if (!part) continue;
      if (part==="词库") {
        for (const pair of tokens(s)) {
          const m=/^([1-9]\d*)=(.+)$/u.exec(pair);
          if (!m || !Number.isSafeInteger(+m[1])) throw error("请使用「1=词条」格式。");
          const id=+m[1], w=decode(m[2]);
          if (dict.has(id)) throw error("词号 "+id+" 重复。");
          if (unique.has(w)) throw error("词条「"+w+"」重复。");
          unique.add(w);
          dict.set(id,w);
        }
      } else {
        const eq = s.indexOf("=");
        if(eq<1)throw error("请使用「名称=内容」格式。");
        const name=s.slice(0,eq).trim(),body=s.slice(eq+1).trim();
        if(part==="意境"){
          const k=name.lastIndexOf('/');
          if(k<1)throw error('请按「诗体/意境=词句」填写。');
          verses.push({name:name.slice(0,k).trim(),mood:name.slice(k+1).trim(),body});
        }else if(part==="模板分类")categories.push({name,items:categoryItems(body)});
        else if(part==="词类"){
          const terms=tokens(body);
          if(terms.some(t=>!/^[1-9]\d*$/.test(t)||!Number.isSafeInteger(+t)))throw error("的词类请用空格分隔正整数词号。");
          groups.push({name,ids:terms.map(Number)});
        }else if(part==="定式")frames.push(FormLines.parse(name,body));
        else if(part==="条件")tables.push({name,body});
        else (part==="词级规则"?forms:seq).push({name,body});
      }
    }
    if(!base.length){
      if(!forms.length)throw Error("缺少雷霆版的基础 INI 栏目。");
      base.push("【主库】","【规则】","【组合】","【副库】","【固定】","【标点】， 。 ！","【成句】","【概率】主库=100% 规则=100% 组合=0% 固定=0% 成句=0% 独立标点=80%");
    }
    if((seq.length||groups.length||forms.length||tables.length)&&!dict)throw Error("请先提供 #【词库】。");
    if(!forms.length&&share>0)throw Error("已设置词级占比，请先填写词级规则。");
    if(tables.length){
      const numbers=new Map(Array.from(dict,([id,w])=>[w,id]));
      for(const t of tables){
        t.pairs=tokens(t.body).map(term=>{
          const pair=term.split(/→|->/);
          if(pair.length!==2||pair.some(v=>!v))throw Error('请用「来源→目标」填写条件「'+t.name+'」。');
          return pair.map(v=>{
            const n=/^#[1-9]\d*$/.test(v)?+v.slice(1):numbers.get(decode(v));
            if(!dict.has(n))throw Error('条件「'+t.name+'」引用的「'+v+'」不在词库中。');
            return n;
          });
        });
      }
    }
    const data=normalize(base.join("\n").trim(),dict,seq,{groups,forms,frames,tables,share,layout,featured,categories,verses});
    if(verses.length)data.scenes=sceneBank(data,render);
    return data;
  }
  function tableRows(data){
    const token=id=>/→|->|^#\d+$/u.test(data.words[id-1])?'#'+id:escape(data.words[id-1]);
    return (data.tables||[]).map(t=>t.name+'='+t.pairs.map(pair=>pair.map(token).join('→')).join(' '));
  }
  function encode(input) {
    const {base,words,seq=[],layout=""}=input;
    const data=normalize(base.trim(),index(words),seq,input);
    const lines=[data.base,""];
    lines.push("#【换行】"+layout,"#【首选】"+(data.featured?"模板="+data.featured:"随机"));
    lines.push("#【词库】");
    for (let i=0;i<data.words.length;i+=10)
      lines.push("# "+data.words.slice(i,i+10).map((w,j) => (i+j+1)+"="+escape(w)).join(" "));
    if(data.groups.length){
      lines.push("","#【词类】");
      for(const g of data.groups)lines.push("# "+g.name+"="+g.ids.join(" "));
    }
    if(data.tables.length)lines.push("","#【条件】",...tableRows(data).map(line=>"# "+line));
    if(data.forms.length){
      lines.push("","#【词级规则】"+(data.share==null?"":"占比="+data.share+"%"));
      for(const f of data.forms)lines.push("# "+f.name+"="+f.body);
    }
    lines.push(...FormLines.source(data.frames));
    if(data.verses&&data.verses.length)lines.push("","#【意境】",...data.verses.map(v=>"# "+v.name+"/"+v.mood+"="+v.body));
    if(data.categories.length)lines.push("","#【模板分类】",...categoryRows(data).map(line=>"# "+line));
    lines.push("","#【模板】");
    for (const {name,body} of data.seq) lines.push("# "+name+"="+body);
    const ini = lines.join("\n");
    if (ini.length>LIMIT) throw Error("配置超过 100 万字符，请缩小后再导出。");
    return ini;
  }
  return {sort,parse,encode,render,remap,reindex,tableRows,categoryRows,tokens,routes};
})();

/* 超级版。与雷霆版共用随机引擎，保留独立会话。 */
function startPro(){
'use strict';
const C=ProCodec, id=$, get=(key)=>id(key), btn=(key,fn)=>id(key).onclick=fn;
const key='bbzl.pro.1.libraries', books=[], modal=$('pModal'), full=$('pMax'), desk=$('pDesk');
const narrow=matchMedia('(max-width:860px)'), textArea=$('pbText');
const mark=(name)=>'<svg class="ic" aria-hidden="true"><use href="#px-'+name+'"/></svg>';
const elem=(tag,cls='',s='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=s;return el};
// 同时适用于列表、下拉框和文档片段，不修改浏览器原型。
function setChildren(el,...nodes){
  el.textContent='';
  if(nodes.length)el.append(...nodes);
}
const button=(label,cls,fn)=>{const b=elem('button',cls,label);b.type='button';b.onclick=fn;return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const encodeToken=w=>w.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/\t/g,'\\t').replace(/\r/g,'\\r').replace(/ /g,'\\s');
const roleNames={main:'主库',sub:'副库',combos:'组合',fixed:'固定词',only:'仅编入词库'};
const filters=[['rules','规则','#ffdb43'],['combos','组合','#57e4c6'],['fixed','固定词','#ffac69'],['sentences','成句','#b9a8ff'],['punct','独立标点','#ff92b6']];
const tones={thunder:['#ffdf47','#fff0af','zap'],motion:['#ff9ebc','#ffe4ee','wave'],poetry:['#c4afff','#eee6ff','poetry'],geometry:['#c4afff','#eee6ff','geometry'],ascii:['#c4afff','#eee6ff','terminal'],building:['#c4afff','#eee6ff','hardhat'],asm:['#c4afff','#eee6ff','chip'],quantum:['#c4afff','#eee6ff','atom'],custom:['#c4afff','#eee6ff','book']};
let s,view='Words',filter=0,page=1,iniDraft=null,seqDraft=null,expanded=!narrow.matches,active=false,importID=0,noticeID=0;
let stopMotion=()=>{};
const clamp=(x,min,max)=>Math.min(max,Math.max(min,Math.round(Number(x)||0)));
const chars=t=>Array.from(t).length;
const dirty=()=>iniDraft!==null||seqDraft!==null;
function report(message,error=false){
  if(modal.open){$('pmError').textContent=message;$('pmError').hidden=false;return}
  const t=$('toast');(full.open?full:document.body).append(t);
  clearTimeout(noticeTimer);clearTimeout(noticeID);t.textContent=message;t.hidden=false;t.classList.toggle('error',error);
  noticeID=setTimeout(()=>t.hidden=true,error?6000:2400);
}
const safe=fn=>(...args)=>{try{return fn(...args)}catch(e){report(e.message,true)}};
function show(title,html,actions=[]){
  $('pmTitle').textContent=title;$('pmContent').innerHTML=html;$('pmError').hidden=true;
  const box=$('pmFoot');setChildren(box);
  for(const [text,fn,cls='pPurple'] of actions)box.append(button(text,'btn '+(cls==='link'||cls==='link pDanger'?cls:'border '+cls),safe(fn)));
  if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const close=()=>modal.close();
btn('pmClose',close);
modal.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))close()});
const cancel=['取消',close,'link'];
const field=(caption,k,v='',hint='',extra='')=>'<label class="pField">'+caption+'<input id="'+k+'" value="'+esc(v)+'" placeholder="'+esc(hint)+'" autocomplete="off" '+extra+'></label>';
const hint=msg=>'<p class="pHint">'+esc(msg)+'</p>';
function clean(action){
  if(!dirty())return action();
  show('还有未保存的编辑',hint('继续会放弃本次'+(iniDraft!==null?' INI ':'模板')+'修改。'),[['返回编辑',close,'link'],['放弃修改',()=>{iniDraft=seqDraft=null;close();renderDesk();action()}]]);
}
function unique(name){
  let base=(name.trim()||'新字库').slice(0,32),out=base,i=2;
  while(books.some(b=>b.name===out))out=base.slice(0,27)+' '+i++;
  return out;
}
function checkName(val,ignore){
  const name=val.trim();
  if(!name||name.length>32||/[\x00-\x1f]/.test(name))throw Error('请填写 1 至 32 个字符的字库名。');
  if(books.some(b=>b!==ignore&&b.name===name))throw Error('已经有同名字库，请换一个名称。');
  return name;
}
// 纯词级 INI 可不写单字模板。空基础栏只在读取旧格式时临时占位。
function configOf(data){
  try{
    const cfg=parseINI(data.base);
    cfg.geometry=data.groups.some(g=>g.name==='甲顶点')&&data.groups.some(g=>g.name==='圆心点')&&data.words.includes('四边形');
    return cfg;
  }
  catch(e){
    if(!data.forms.length||!e.message.includes('至少一个字库或可用条目'))throw e;
    const header=/^[ \t]*(?:【规则】|\[规则\])[ \t]*$/mu;
    const cfg=parseINI(header.test(data.base)?data.base.replace(header,'【规则】A'):data.base+'\n【规则】A');
    cfg.rules=[];return cfg;
  }
}
function rateBase(b){
  if(!b.data.forms.length)return withRates(b.data.base,b.rates);
  const rows=b.data.base.trimRight().split(/\r\n?|\n/),i=rows.findIndex(l=>rateHeader.test(l));
  rows[i<0?rows.length:i]=rateLine(b.rates);
  return rows.join('\n');
}
function activeData(b){return {...b.data,base:rateBase(b),share:b.data.forms.length?b.share:null}}
function bookRates(cfg,data){
  return availableRates(data.forms.length&&!cfg.rules.length?{...cfg,rules:['A']}:cfg);
}
function canPick(k){return s.cfg[k].length>0||k==='rules'&&s.data.forms.length>0}
function useWordRule(k){
  return k==='rules'&&s.share>0&&(s.share===100||Math.random()*100<s.share);
}
function read(text){
  const plain=text.trim().replace(/\r\n?/g,'\n');
  for(const name of ['thunder','motion'])if(plain===BUILTIN[name].trim())return {...C.parse(standard(name)),layout:''};
  const d=C.parse(plain); d.base=upgradeINI(d.base);configOf(d);return d;
}
function standard(name){
  return proFiles[name].trimLeft().startsWith('【')?proFiles[name]:BUILTIN[name].trim()+'\n\n'+proFiles[name];
}
function calc(b){
  const r=b.rates;
  r.sub=100-r.main;
  r.raw=100-kinds.reduce((n,k)=>n+r[k],0);
  r.length=b.length;
}
function newBook(name,data,type='custom'){
  const cfg=configOf(data),rates=bookRates(cfg,data);
  const share=!data.forms.length?0:!cfg.rules.length?100:data.share==null?50:data.share;
  const lines=data.layout==='逐行';
  const options=C.tokens(data.layout||'智能分行 每句一行 保留原文');
  const modes=options.map(x=>({'智能分行':'auto','每句一行':'sentence','保留原文':'raw','逐行':'rows'})[x]);
  const ascii=!lines&&cfg.main.length+cfg.sub.length>0&&['main','sub','combos','fixed','rules','sentences','punct'].every(k=>cfg[k].every(t=>/^[\x20-\x7e]+$/.test(t)));
  const obj={name,data,cfg,poetry:type==='poetry'||data.words.length===6763&&data.groups.some(g=>g.name==='汉字'&&g.ids.length===6763),share,defaultShare:share,type,ascii,lines,rates,length:lines?12:100,mode:data.featured?'order':'random',trial:null,browse:null,which:data.featured?data.seq.findIndex(q=>q.name===data.featured):0,hist:[],pos:-1,line:modes[0],modes,options,locked:type!=='custom',permanent:type==='thunder'||type==='motion'};
  calc(obj);return obj;
}
// 预装原件只读，除前两个常驻库外均可从本机移除，副本独立存储。
const catalog=[['thunder','雷霆'],['motion','娇躁'],['poetry','诗云'],['geometry','几何'],['building','建工'],['asm','汇编'],['quantum','量子汇编'],['ascii','ASCII']];
const optional=catalog.slice(2),removed=new Set(),removedKey=key+'.removed';
let persistWarning='';
try{
  const hidden=JSON.parse(localStorage.getItem(removedKey)||'[]');
  if(Array.isArray(hidden))for(const [type] of optional)if(hidden.includes(type))removed.add(type);
}catch{persistWarning='无法读取本机的字库列表。'}
for(const [type,name] of catalog){
  if(!removed.has(type))books.push(newBook(name,C.parse(standard(type)),type));
}
try{
  const stored=JSON.parse(localStorage.getItem(key)||'[]');
  if(Array.isArray(stored))for(const item of stored){
    try{books.push(newBook(checkName(unique(item.name)),read(item.ini)))}catch(e){persistWarning='部分字库读取失败，请从备份导入。'}
  }
}catch{persistWarning='浏览器未开放本地存储，请及时导出 INI。'}
function persist(){
  try{localStorage.setItem(key,JSON.stringify(books.filter(b=>!b.locked).map(b=>({name:b.name,ini:C.encode(b.data)}))));return true}
  catch{setTimeout(()=>report('当前仅在本页保留修改，请及时导出 INI。',true),200);return false}
}
function snapshot(){
  return C.encode(activeData(s));
}
function commit(data,msg,keepRates=true,openFeatured=false,selected=s.which){
  
  if(keepRates&&s.data.forms.length&&data.forms.length)data={...data,share:s.share};
  const cleanData=C.parse(C.encode(data)),n=newBook(s.name,cleanData),fork=s.locked;
  if(keepRates){
    n.rates=bookRates({...n.cfg,rates:{...s.rates}},n.data);
    if(!s.cfg.sub.length&&n.cfg.sub.length)n.rates.main=80;
    if(!s.cfg.main.length&&n.cfg.main.length)n.rates.main=80;
    if(!s.cfg.fixed.length&&n.cfg.fixed.length&&!n.rates.fixed)n.rates.fixed=Math.min(15,s.rates.raw);
    n.rates={...n.rates};n.data.base=rateBase(n);n.cfg=configOf(n.data);
  }
  if(n.lines===s.lines)n.length=s.length;
  if(!openFeatured&&keepRates){n.which=Math.min(selected,Math.max(0,n.data.seq.length-1));n.mode=s.mode==='order'&&n.data.seq.length?'order':'random'}
  else if(openFeatured||fork){view=n.mode==='order'?'Order':'Words'}
  else if(!keepRates&&s.data.featured===n.data.featured){n.which=Math.min(s.which,Math.max(0,n.data.seq.length-1));n.mode=s.mode==='order'&&n.data.seq.length?'order':'random'}
  if(keepRates&&n.modes.includes(s.line))n.line=s.line;
  if(n.poetry&&n.data.scenes&&s.poetry&&!openFeatured){
    n.indexMode=!!s.indexMode;n.theme=s.theme;
    if(!fork&&s.otherVerse){
      const prev=s.otherVerse,q=s.data.seq[prev.which];
      const i=q?n.data.seq.findIndex(row=>row.name===q.name):-1;
      n.otherVerse={...prev,which:Math.max(0,i),trial:null,browse:null,line:n.modes.includes(prev.line)?prev.line:n.modes[0]};
    }
  }else if(s.poetry){
    n.otherVerse=null;n.indexMode=false;n.theme='';
  }
  if(keepRates&&!openFeatured&&s.browse)n.browse={...s.browse,tops:new Map(s.browse.tops)};
  if(n.browse&&n.data.seq[n.which]&&s.data.seq!==data.seq){
    const name=n.data.seq[n.which].name;
    const cat=n.data.categories.find(c=>c.name===n.browse.cat);
    if(cat&&!cat.items.includes(name))n.browse.cat='';
    if(n.browse.cat==='未分类'&&n.data.categories.some(c=>c.items.includes(name)))n.browse.cat='';
    n.browse.query='';n.browse.tops.clear();
  }
  calc(n);
  if(fork){
    s.ui={view:s.mode==='order'?'Order':'Words',filter:0,page:1,query:'',expanded,seqDraft:null,iniDraft:null,top:0,left:0};
    n.name=unique(s.name+' · 副本');books.push(n);s=n;
  }else{if(n.lines===s.lines&&n.ascii===s.ascii){n.hist=s.hist;n.pos=s.pos}Object.assign(s,n)}
  iniDraft=seqDraft=null;close();persist();renderAll();
  if(!s.hist.length||openFeatured)initial();else draw();
  report((fork?'已另存为「'+s.name+'」。':'')+msg);
}
function activate(b){
  if(s===b)return;
  saveListTop();
  if(s)s.ui={view,filter,page,query:$('pwSearch').value,expanded,seqDraft,iniDraft,top:$('pbIni').scrollTop,left:$('pbIni').scrollLeft};
  stopMotion();s=b;filter=b.ui?b.ui.filter:0;page=b.ui?b.ui.page:1;$('pwSearch').value=b.ui?b.ui.query:'';
  if(b.ui)expanded=b.ui.expanded;
  seqDraft=b.ui?b.ui.seqDraft:null;iniDraft=b.ui?b.ui.iniDraft:null;view=s.ui?s.ui.view:s.mode==='order'?'Order':'Words';
  renderAll();if(!s.hist.length)initial();else draw();
  if(view==='INI'&&b.ui){$('pbIni').scrollTop=b.ui.top;$('pbIni').scrollLeft=b.ui.left}
}
function install(name,d){
  const b=newBook(checkName(name),d);C.encode(d);books.push(b);close();persist();activate(b);report('已添加「'+b.name+'」。');
}
function newDialog(source){
  const copy=!!source;
  show(copy?'复制字库':'新建字库',field('字库名称','pnName',copy?unique(source.name+' · 副本'):'','例如 夜班电台','maxlength="32"')+
    (copy?hint('复制词库、模板和当前概率，保留原库。'):field('主库','pnMain','','输入可独立使用的字，如 星灯雨夜')+field('副库（选填）','pnSub','','如 雾光')+field('固定词（选填）','pnFixed','','多个词用空格隔开')+hint('自动添加基础规则、标点和成句，之后可在 INI 配置里修改。')),
    [cancel,[copy?'创建副本':'创建字库',()=>{
      const name=checkName($('pnName').value);
      if(copy)return install(name,C.parse(C.encode(activeData(source))));
      const main=[...new Set($('pnMain').value.replace(/\s+/g,''))],sub=[...new Set($('pnSub').value.replace(/\s+/g,''))];
      if(!main.length)throw Error('请至少输入一个主库字。');
      if(sub.some(x=>main.includes(x)))throw Error('请将重复的字只保留在主库或副库中。');
      const fixed=$('pnFixed').value.trim();
      const base=['【主库】'+main.join(''),'【规则】AB ABB ABC ABCC','【组合】','【副库】'+sub.join(''),'【固定】'+fixed,'【标点】， 。 ！','【成句】AB，ABC！ A，B，AAC。',rateLine({main:sub.length?80:100,rules:fixed?40:65,combos:0,fixed:fixed?25:0,sentences:30,punct:80})].join('\n');
      install(name,read(base));
    }]]);$('pnName').focus();$('pnName').select();
}
const bankSize=8;
let bankPage=0;
function rememberRemoved(){
  try{localStorage.setItem(removedKey,JSON.stringify([...removed]));return true}
  catch{return false}
}
function restoreBook(type,name){
  if(!removed.has(type))return;
  if(books.some(b=>b.name===name))throw Error('请先给同名的自建字库改名，再恢复「'+name+'」。');
  const book=newBook(name,C.parse(standard(type)),type);
  const pos=catalog.findIndex(([k])=>k===type);
  const index=books.findIndex(b=>!b.locked||catalog.findIndex(([k])=>k===b.type)>pos);
  books.splice(index<0?books.length:index,0,book);
  removed.delete(type);
  const ok=rememberRemoved();
  renderBanks();manage();if(!ok)report('本机存储不可用，恢复操作仅在本页生效。');
}
function removeBook(b){
  if(b.permanent||!books.includes(b))return;
  const info=b.locked?'将从本机列表移除，清除本次历史和未保存的编辑。可在「管理」中恢复原版，已另存的副本不受影响。':'这将移除本机上的字库、模板和本次历史。此操作无法撤销。';
  show('删除「'+b.name+'」',hint(info),[['取消',manage,'link'],['确认删除',()=>{
    const pos=books.indexOf(b);
    if(pos<0||b.permanent)return;
    books.splice(pos,1);
    if(b.locked)removed.add(b.type);
    const saved=b.locked?rememberRemoved():persist();
    close();
    if(s===b)activate(books[0]);else renderBanks();
    report(saved?'已删除「'+b.name+'」。':'本机存储不可用，仅从本次列表移除。',!saved);
  },'pDanger']]);
}
function manage(){
  show('管理字库','<label class="pFind" id="pbLookup">'+mark('search')+'<input type="search" id="pmQuery" aria-label="按名称查找字库" placeholder="按名称查找 '+books.length+' 个字库"></label><div id="pmBooks"></div>'+(removed.size?'<div id="pmRestore"><b>恢复预装字库</b><div></div></div>':'')+hint('雷霆、娇躁常驻。其他预装库删除后可恢复。自建库请先导出备份。'),[['新建字库',()=>clean(()=>newDialog())],['完成',close,'pMint']]);
  const box=$('pmBooks'),q=$('pmQuery');
  if(removed.size)for(const [type,name] of optional)if(removed.has(type)){
    const el=button(name,'pRestoreChip',safe(()=>restoreBook(type,name)));
    el.setAttribute('aria-label','恢复'+name);el.prepend(elem('span','','＋'));
    $('pmRestore').querySelector('div').append(el);
  }
  function search(){
    const needle=q.value.trim().toLowerCase();
    const list=books.filter(b=>b.name.toLowerCase().includes(needle));
    setChildren(box);
    if(!list.length){box.append(elem('p','pEmpty','没有匹配的字库。'));return}
    let n=0;
    function more(){
      const limit=Math.min(n+48,list.length);
      for(;n<limit;n++){
        const b=list[n],row=elem('div','pBankItem');
        const nm=button(b.name,'pBankName',()=>{close();if(b===s)renderBanks();else activate(b)});
        nm.title='切换到「'+b.name+'」';nm.setAttribute('aria-pressed',String(b===s));
        row.append(nm,elem('small','',b.data.words.length+' 词'));
        if(b.locked)row.append(elem('span','pDark',b.permanent?'常驻':'预装'));
        row.append(button('复制','link',()=>newDialog(b)));
        if(!b.locked)row.append(button('改名','link',()=>show('重命名字库',field('字库名','pnName',b.name,'','maxlength="32"'),[cancel,['保存',()=>{b.name=checkName($('pnName').value,b);persist();renderBanks();draw();manage()}]])));
        if(!b.permanent)row.append(button('删除','link pDanger',()=>removeBook(b)));
        box.append(row);
      }
      if(n<list.length){
        const load=button('再显示 '+Math.min(48,list.length-n)+' 个','link',()=>{load.remove();more()});box.append(load)
      }
    }
    more();box.scrollTop=0;
  }
  q.oninput=search;
  q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&box.querySelector('.pBankName'))box.querySelector('.pBankName').click()};
  search();if(!narrow.matches)q.focus();
}
function renderBanks(pageIndex=Math.floor(books.indexOf(s)/bankSize)){
  bankPage=clamp(pageIndex,0,Math.ceil(books.length/bankSize)-1);
  const start=bankPage*bankSize,end=Math.min(books.length,start+bankSize);
  const list=$('pbList');setChildren(list);
  for(let i=start;i<end;i++){
    const b=books[i],t=tones[b.type],el=button('','pChoice',()=>{if(b!==s)activate(b)});
    el.style.setProperty('--hue',t[0]);el.innerHTML=mark(t[2]);el.append(elem('span','',b.name));
    el.title=b.name+' · '+b.data.words.length+' 词';el.setAttribute('aria-pressed',String(s===b));list.append(el);
  }
  list.style.setProperty('--bankRows',Math.max(1,Math.ceil(Math.min(books.length,bankSize)/2)));
  list.style.setProperty('--bankRowsWide',Math.max(1,Math.ceil(Math.min(books.length,bankSize)/4)));
  $('pbBankNav').hidden=books.length<=bankSize;
  $('pbBack').disabled=bankPage===0;$('pbForward').disabled=end===books.length;
  $('pbPage').querySelector('span').textContent=(bankPage+1)+' / '+Math.ceil(books.length/bankSize)+'　共 '+books.length+' 个';
  const tone=tones[s.type],card=$('pCard');card.style.setProperty('--inkline',tone[0]);card.style.setProperty('--paperlight',tone[1]);
}
btn('pbBack',()=>renderBanks(bankPage-1));btn('pbForward',()=>renderBanks(bankPage+1));
btn('pbPage',manage);btn('pbManage',manage);btn('pbNew',()=>newDialog());
btn('pbExport',safe(()=>{if(dirty())return report('请先保存或还原编辑区的修改。',true);saveText(snapshot().replace(/\n/g,'\r\n')+'\r\n',safeName(s.name)+'.ini');report('已导出词库、模板和当前概率。')}));
async function ingest(file){
  const req=++importID;
  try{
    if(file.size>4000000)throw Error('请选择 4 MB 以内的 INI 或 TXT 文件。');
    const t=await readBankText(file);if(req!==importID||!active)return;
    if(t.includes('\0'))throw Error('文件中包含非文本数据。');
    const parsed=read(t);install(unique(file.name.replace(/\.(ini|txt)$/i,'')),parsed);
  }catch(e){report('导入失败。'+e.message,true)}
}

/* 词库、模板和 INI 都以同一份字库数据为准。 */
function role(w){
  for(const k of ['main','sub','fixed','combos'])if(s.cfg[k].includes(w))return k;
  return 'only';
}
function roleChoices(w,initial){
  const choices=chars(w)===1?(/^[a-z0-9]$/i.test(w)?['main','sub','only']:['main','sub']):['fixed','combos','only'];
  setChildren($('pwRole'),...choices.map(k=>new Option(roleNames[k],k,false,k===initial)));
}
function fieldBody(conf){
  return [...Object.keys(labels),'exclude'].filter(k=>k!=='exclude'||conf[k].length)
    .map(k=>'【'+(labels[k]||'排除')+'】'+(k==='main'||k==='sub'?conf[k].join(''):conf[k].map(encodeToken).join(' ')))
    .concat(rateLine(s.rates)).join('\n');
}
function wordDialog(index=-1){
  const prev=s.data.words[index],edit=index>=0;
  const initial=edit?role(prev):'main';
  const apply=(remove=false)=>{
    const w=$('pwValue').value.trim(),k=$('pwRole').value;
    let list=s.data.words.slice(),ref=list.slice(),cf=configOf(s.data);
    if(!remove){
      if(!countChars(w)||w.length>350)throw Error('请填写含字母、数字或汉字的词条，最多 350 个字符。');
      if(w!==prev&&list.includes(w))throw Error('「'+w+'」已有词号 '+(list.indexOf(w)+1)+'。');
      if((k==='main'||k==='sub')&&(chars(w)!==1||!countChars(w)))throw Error('主库和副库只使用单字。');
      if(chars(w)>1&&countChars(w)<2&&k!=='only')throw Error('带标点的词条至少需要两个正文字符。');
    }
    if(edit){
      if(initial!=='only')cf[initial]=cf[initial].filter(v=>v!==prev);
      list.splice(index,1);
      if(!remove)ref[index]=w;
    }
    if(!remove){
      list.push(w);
      if(k!=='only'){
        if(k==='fixed'||k==='combos'){
          const bare=v=>v.replace(/[^\p{L}\p{N}]/gu,'');
          for(const f of ['fixed','combos'])if(cf[f].some(v=>v!==w&&bare(v)===bare(w)))throw Error('相同正文已有其他标点写法，请在 INI 中修改原条目。');
          for(const f of ['fixed','combos'])cf[f]=cf[f].filter(v=>v!==w);
        }
        cf[k].push(w);
      }
    }
    const groups=s.data.groups.map(g=>({name:g.name,ids:g.ids.slice()}));
    if(!remove){
      const id=edit?index+1:ref.push(w);
      const names=new Set($('pwGroups').value.trim().split(/[\s、,，]+/u).filter(Boolean));
      for(const group of groups){
        if(names.delete(group.name)){
          if(!group.ids.includes(id))group.ids.push(id);
        }else group.ids=group.ids.filter(n=>n!==id);
      }
      for(const name of names)groups.push({name,ids:[id]});
    }
    const sorted=C.sort(list),base=fieldBody(cf);
    const d=C.reindex({...s.data,base,groups},ref,sorted);
    const target=remove?0:sorted.indexOf(w);
    safe(()=>{configOf(d);C.encode(d);filter=0;$('pwSearch').value='';page=1+Math.floor(target/perPage());
      commit(d,remove?'已删除词条并更新编号。':'词号 '+(target+1)+' · '+w+' 已保存。')})();
  };
  const actions=[cancel,[edit?'保存修改':'添加词条',()=>apply()]];
  if(edit)actions.unshift(['删除',()=>{
    if($('pmFoot').firstChild.textContent==='确认删除')return apply(true);
    $('pmFoot').firstChild.textContent='确认删除';report('再次点击确认删除。正在使用的词条会受到保护。')
  },'link pDanger']);
  show(edit?'编辑词条 · '+(index+1):'添加词条',field('词条','pwValue',prev||'','输入一个字或一个词','maxlength="350"')+
    '<label class="pField">用途<select id="pwRole"></select></label>'+
    field('所属词类（选填）','pwGroups',(s.data.grammar.member.get(index+1)||[]).join(' '),'用空格分开，可直接填写新词类名')+
    hint('单字放入主库或副库。独立的 ASCII 指令或寄存器字母可选「仅编入词库」，并填写词类。')+
    (s.locked?hint('编辑会自动另存副本，内置库保持原样。'):''),actions);
  const input=$('pwValue');roleChoices(prev||'始',initial);
  input.oninput=()=>{const val=input.value.trim(),r=$('pwRole').value;
    roleChoices(val,chars(val)===1?(r==='sub'||r==='only'?r:'main'):r==='combos'||r==='only'?r:'fixed')};
  input.focus();input.select();
}
const wideWords=()=>s.lines||s.data.words.some(w=>w.length>12);
const textCols=()=>s.lines&&s.data.groups.length?Math.max(1,Math.min(7,Math.floor((desk.clientWidth-24)/126))):Math.max(1,Math.min(4,Math.floor((desk.clientWidth-24)/221)));
const perPage=()=>wideWords()?textCols()*(full.open?10:4):full.open?60:innerWidth<=640?12:innerWidth<=860?20:innerWidth<=1020?16:innerWidth<=1170?20:24;
function matches(w,i,q){return !q||w.toLowerCase().includes(q.toLowerCase())||String(i+1)===q||'#'+(i+1)===q||(s.data.grammar.member.get(i+1)||[]).some(g=>g.toLowerCase().includes(q.toLowerCase()))}
function tile(w,i,fn){
  const r=role(w),el=button('','pWord',fn);
  el.dataset.kind=r;el.title=(i+1)+' · '+w+' · '+roleNames[r]+(s.data.grammar.member.has(i+1)?' · '+s.data.grammar.member.get(i+1).join('、'):'');el.setAttribute('aria-label',el.title);
  el.append(elem('small','',String(i+1).padStart(2,'0')),elem('span','',w));
  return el;
}
function wordsView(){
  const words=s.data.words,query=$('pwSearch').value.trim(),box=$('pwGrid'),filters=$('pwFilters');
  box.classList.toggle('wideWords',wideWords());box.classList.toggle('codeWords',s.lines);
  if(wideWords())box.style.setProperty('--wordCols',String(textCols()));
  const lengths=[...new Set(words.map(w=>Math.min(5,countChars(w))))];
  if(!lengths.includes(filter))filter=0;
  const longer=words.some(w=>countChars(w)>5);
  setChildren(filters);
  for(const v of [0,...lengths]){
    const item=button(v===0?'全部':v+(v===5&&longer?'字+':'字'),'',()=>{filter=v;page=1;wordsView()});
    item.setAttribute('aria-pressed',String(filter===v));filters.append(item);
  }
  const items=[];
  words.forEach((w,i)=>{if((!filter||Math.min(5,countChars(w))===filter)&&matches(w,i,query))items.push(i)});
  const limit=perPage(),pages=Math.max(1,Math.ceil(items.length/limit));page=clamp(page,1,pages);
  const start=(page-1)*limit;
  setChildren(box);
  for(const i of items.slice(start,start+limit))box.append(tile(words[i],i,()=>wordDialog(i)));
  if(!items.length)box.append(elem('div','pEmpty',words.length?'没有匹配的词条。试试其他词号或字数。':'词库还是空的，点击「添加词条」开始。'));
  $('pwNote').textContent=items.length?(start+1)+'–'+Math.min(items.length,start+limit)+' / '+items.length+' 词':'共 0 词';
  $('pwTypes').title=s.data.groups.length+' 个词类 · '+s.data.forms.length+' 条词级规则';
  $('pwSearch').placeholder=s.data.groups.length?'查词、词号或词类':'查词或词号';
  const nav=$('pwPages');setChildren(nav);
  function to(v,txt,ic){
    const el=button(txt,'',()=>{page=v;wordsView();if(full.open)full.scrollTop=0});
    if(ic){el.innerHTML=mark(ic);el.setAttribute('aria-label',txt)}
    else el.setAttribute('aria-current',String(v===page));
    el.disabled=v<1||v>pages;nav.append(el)
  }
  to(page-1,'上一页','left');
  for(let i=1;i<=pages;i++){
    if(pages<=6||i===1||i===pages||Math.abs(i-page)<=1)to(i,String(i));
    else if(i===page-2||i===page+2)nav.append(elem('small','','…'));
  }
  to(page+1,'下一页','right');
}
btn('pwNew',()=>wordDialog());$('pwSearch').oninput=()=>{page=1;wordsView()};
const order=()=>s.data.seq[s.which];
const body=()=>seqDraft!==null?seqDraft:order()?order().body:'';
function previewRng(v){
  if(!s.poetry&&!s.cfg.geometry&&!v.includes('⟦')&&!/^@画幅_/.test(v))return ()=>0;
  let seed=20261219;
  for(const ch of v)seed=(Math.imul(seed,31)+ch.codePointAt(0))>>>0;
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}
function printView(el,t){
  const roll=elem('span','printRoll'),framed=t.includes('\n'),n=t.length===380?38:44;
  if(framed){
    const lines=t.split('\n');
    lines.forEach((line,i)=>{
      if(i)roll.append(document.createTextNode('\n'));
      roll.append(elem('span',i===0||i>=lines.length-3?'printTrim':'',line));
    });
  }else{
    for(let k=0;k<t.length;k+=n)roll.append(elem('span','printRow',t.slice(k,k+n)));
  }
  setChildren(el,roll);
}
function rendered(v,rng=previewRng(v),scope=order()?order().name:""){
  let t=C.render(v,s.data.words,s.lines,s.data.grammar,rng,scope);
  if(s.cfg.geometry)checkNotation(t);
  if(s.ascii)t=t.replace(/。$/,'.');
  return t;
};
// 结构只在字库改变时建立。筛选、滚动与选择都不重新抽取内容。
const templateCache=new WeakMap(), gallery=$('pGallery');
let listOwner=null,displayedData=null,overlay=null;
// 总览内的筛选在选定模板后才带回侧栏。关闭总览则保留原筛选。
function updateGallery(locate=false){
  const box=$('pgTiles'),{rows}=templates();let visible=0;
  for(const q of rows){
    const el=box.children[q.i];
    el.hidden=!includesTemplate(q,overlay);
    if(!el.hidden)visible++;
  }
  syncChips($('pgCats'),overlay);
  $('pgQuery').value=overlay.query;
  $('pgTotal').textContent=visible+' / '+rows.length;
  $('pgNoMatch').hidden=!!visible;box.hidden=!visible;
  box.scrollTop=0;
  if(locate)revealTemplate(box,box.children[s.which]);
}
function openGallery(){
  const b=browseState(),{rows}=templates();
  if(!rows.length){namedOrder(true);return}
  overlay={cat:b.cat,query:b.query};
  $('pgTitle').textContent=s.name+' · 模板总览';
  $('pgPicked').textContent='当前 · '+order().name;
  $('pgQuery').value=overlay.query;
  const area=$('pgTiles');setChildren(area);
  makeChips($('pgCats'),overlay,name=>{overlay.cat=name;updateGallery()});
  for(const q of rows){
    const el=button('','pgTile',()=>{
      const choice=overlay;gallery.close();pickSeq(q.i,choice);
    });
    const meta=elem('div','pgMeta'),label=elem('div','pgName',q.name);
    if(q.name===s.data.featured)label.classList.add('pgStar');
    meta.append(elem('span','',q.cats.join(' · ')||(q.dynamic?'动态模板':'顺序播放')),elem('small','',q.info));
    const sample=elem('div','pgExcerpt',q.sample.trim().replace(/\s+/g,' '));
    if(s.ascii||s.lines){sample.classList.add('pgMono');sample.textContent=s.lines?q.sample.replace(/^(?:\.register [^\n]*\n)+/,''):q.sample}
    if(s.ascii&&/^@画幅_/.test(q.body)){
      sample.classList.add('pgPrint');
      el.classList.add('pgPrintTile');
      printView(sample,q.sample);
    }
    if(s.poetry)sample.classList.add('pgVerse');
    if(q.i===s.which)label.insertAdjacentHTML('beforeend',mark('check'));
    el.append(meta,label,sample);
    el.setAttribute('aria-pressed',String(q.i===s.which));
    el.setAttribute('aria-label','试读「'+q.name+'」');
    area.append(el);
  }
  gallery.showModal();updateGallery(true);
  if(!narrow.matches)$('pgQuery').focus({preventScroll:true});
}
btn('poOverview',openGallery);
btn('pgClose',()=>gallery.close());
btn('pgClear',()=>{overlay.cat=overlay.query='';updateGallery()});
btn('pgLocate',()=>{overlay.cat=overlay.query='';updateGallery(true);$('pgTiles').children[s.which].focus({preventScroll:true})});
$('pgQuery').oninput=()=>{overlay.query=$('pgQuery').value;updateGallery()};
gallery.addEventListener('click',e=>{
  const r=gallery.getBoundingClientRect();
  if(e.target===gallery&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))gallery.close();
});
function searchKeys(e,box){
  if(e.isComposing||e.keyCode===229)return;
  const visible=Array.from(box.children).filter(el=>!el.hidden);
  if(e.key==='Enter'&&visible.length===1){e.preventDefault();visible[0].click()}
  if(e.key==='ArrowDown'&&visible.length){e.preventDefault();visible[0].focus()}
}
$('poQuery').onkeydown=e=>searchKeys(e,$('poList'));
$('pgQuery').onkeydown=e=>searchKeys(e,$('pgTiles'));
for(const k of ['pgTiles','poList']){
  const box=$(k);
  box.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    const items=Array.from(box.children).filter(el=>!el.hidden),index=items.indexOf(e.target);
    if(index<0)return;
    e.preventDefault();
    const cols=Math.max(1,getComputedStyle(box).gridTemplateColumns.trim().split(/\s+/).length);
    const next={Home:0,End:items.length-1,ArrowUp:index-cols,ArrowDown:index+cols,ArrowLeft:index-1,ArrowRight:index+1}[e.key];
    const el=items[Math.max(0,Math.min(next,items.length-1))];
    el.focus({preventScroll:true});revealTemplate(box,el);
  };
}

function templates(){
  const d=s.data;
  if(templateCache.has(d))return templateCache.get(d);
  const names=new Map(d.seq.map((q,i)=>[q.name,i]));
  const groups=d.categories.map(c=>({name:c.name,ids:c.items.map(n=>names.get(n))}));
  const idx=d.seq.map(()=>[]);
  for(const group of groups)for(const i of group.ids)idx[i].push(group.name);
  if(groups.length&&idx.some(a=>!a.length)){
    const rest={name:'未分类',ids:[]};
    idx.forEach((a,i)=>{if(!a.length){a.push(rest.name);rest.ids.push(i)}});
    groups.push(rest);
  }
  const rows=d.seq.map((q,i)=>{
    let sample='',info='请检查';
    let mood='';
    try{
      const piece=verseSample(q);
      sample=piece.text;mood=piece.mood;info=measure(sample);
    }catch{}
    const dynamic=q.body.includes('@')||q.body.includes('⟦');
    if(q.body.includes('⟦')&&s.lines)info=C.routes(q.body).count+' 种编排';
    const search=[q.name,idx[i].join(' '),q.body,sample].join(' ').toLowerCase();
    return {i,name:q.name,body:q.body,cats:idx[i],sample,mood,info,search,dynamic};
  });
  const out={rows,groups};
  templateCache.set(d,out);return out;
}
function browseState(){
  if(!s.browse)s.browse={cat:'',query:'',tops:new Map()};
  const b=s.browse;
  if(b.cat&&!templates().groups.some(c=>c.name===b.cat))b.cat='';
  return b;
}
function saveListTop(){
  const el=$('poList');
  if(listOwner&&listOwner.browse&&el.clientHeight){
    const b=listOwner.browse;
    if(!b.query)b.tops.set(b.cat,el.scrollTop);
  }
}
function includesTemplate(row,b){
  return (!b.cat||row.cats.includes(b.cat))&&row.search.includes(b.query.trim().toLowerCase());
}
function makeChips(target,b,change){
  const {groups,rows}=templates();
  setChildren(target);target.hidden=!groups.length;target.classList.toggle('nineCats',groups.length===8);
  if(!groups.length)return;
  for(const [name,count] of [['',rows.length],...groups.map(g=>[g.name,g.ids.length])]){
    const label=name||'全部';
    const el=button('','pCat',()=>{if(b.cat!==name)change(name)});
    el.dataset.cat=name;el.title=label+' · '+count+' 个模板';
    el.setAttribute('aria-pressed',String(b.cat===name));
    el.append(elem('span','',label));
    if(target.id==='pgCats')el.append(elem('small','',String(count)));
    target.append(el);
  }
}
function syncChips(target,b){
  for(const el of target.children)el.setAttribute('aria-pressed',String(el.dataset.cat===b.cat));
}
function revealTemplate(box,el){
  if(!el||el.hidden||!box.clientHeight)return;
  const y=el.offsetTop;
  if(y<box.scrollTop||y+el.offsetHeight>box.scrollTop+box.clientHeight)
    box.scrollTop=Math.max(0,y-(box.clientHeight-el.offsetHeight)/2);
}
function filterOrders(reveal=false){
  const b=browseState(),box=$('poList'),{rows}=templates();
  let count=0;
  for(const q of rows){
    const el=box.children[q.i];
    el.hidden=!includesTemplate(q,b);
    el.setAttribute('aria-pressed',String(q.i===s.which));
    if(!el.hidden)count++;
  }
  $('poEmpty').hidden=!!count||!rows.length;
  $('poWell').hidden=!rows.length;
  $('poQuery').value=b.query;syncChips($('poCats'),b);
  box.scrollTop=b.query?0:b.tops.get(b.cat)||0;
  if(reveal)revealTemplate(box,box.children[s.which]);
}
function browse(cat,query){
  saveListTop();
  const b=browseState();b.cat=cat;b.query=query;
  filterOrders();
}
$('poQuery').oninput=()=>browse(browseState().cat,$('poQuery').value);
btn('poClear',()=>{browse('','');revealTemplate($('poList'),$('poList').children[s.which])});
function makeList(){
  const choices=$('poList'),same=displayedData===s.data;
  if(listOwner===s&&same)saveListTop();
  listOwner=s;
  const b=browseState(),{rows}=templates();
  if(!same){
    displayedData=s.data;
    $('poQuery').placeholder=s.cfg.geometry?'搜题型或正文':'搜模板或正文';
    setChildren(choices);
    for(const q of rows){
      const el=button('','pSequence',()=>pickSeq(q.i));
      el.classList.toggle('pPicked',q.name===s.data.featured);
      el.title=[q.name,...q.cats,q.dynamic?'动态模板':'顺序播放'].join(' · ');
      el.append(elem('span','',q.name),elem('small','',q.info));
      choices.append(el);
    }
    makeChips($('poCats'),b,cat=>browse(cat,b.query));
  }
  filterOrders(!b.tops.has(b.cat)&&!b.query);
}
function pickSeq(i,source){
  const item=s.data.seq[i];
  if(!item)return;
  const change=()=>{
    const b=browseState();
    saveListTop();
    if(source){b.cat=source.cat;b.query=source.query}
    const q=templates().rows[i];
    if(!includesTemplate(q,b)){
      b.query='';
      if(!includesTemplate(q,b))b.cat='';
    }
    const changed=s.which!==i;
    if(changed){s.which=i;seqDraft=null}
    $('poSelect').value=$('poWhich').value=String(i);
    filterOrders(true);
    if(changed){
      $('poBody').value=body();$('poBody').scrollTop=0;$('poBody').scrollLeft=0;
      settings();
    }
    if(seqDraft===null&&s.mode==='order'&&q.sample)tryTemplate(q);
  };
  if(i!==s.which&&seqDraft!==null){
    $('poSelect').value=$('poWhich').value=String(s.which);clean(change);
  }else change();
}
function tryTemplate(q){
  stopMotion();
  const r=s.hist[s.pos];
  if(r&&r.order===q.name&&r.body===body()&&(!q.mood||r.mood&&(!s.theme||s.theme===r.mood))){s.trial=null;draw();return}
  s.trial={text:q.sample,mood:q.mood,order:q.name,body:body(),framed:s.data.frames.some(f=>!f.scope||f.scope===q.name)};
  draw(true);
}
function groupedTemplates(el,makeOption){
  const {groups,rows}=templates();
  if(!groups.length){for(const row of rows)el.append(makeOption(row));return}
  // Each template has a single home in native menus, even if several filters match.
  for(const g of groups){
    const group=document.createElement('optgroup');group.label=g.name;
    for(const i of g.ids)if(rows[i].cats[0]===g.name)group.append(makeOption(rows[i]));
    if(group.children.length)el.append(group);
  }
}
function orderView(){
  if(!order())s.which=0;
  const saved=order();
  $('poRead').classList.toggle('pCodePreview',s.ascii||s.lines);
  for(const selector of ['poWhich','poSelect']){
    const el=$(selector);setChildren(el);
    if(selector==='poSelect')groupedTemplates(el,q=>new Option(q.name,q.i,false,q.i===s.which));
    else setChildren(el,...s.data.seq.map((q,i)=>new Option(q.name,i,false,i===s.which)));
    if(!saved)el.add(new Option('还没有模板',''));el.disabled=!saved;
  }
  makeList();
  for(const name of ['poRename','poDelete'])$(name).disabled=!saved;
  $('poBody').value=body();$('poUndo').disabled=seqDraft===null;
  setChildren($('poPunct'));
  for(const x of s.lines?['↵']:s.ascii?['.',',','!','?','\\s','↵']:['，','。','！','？','——','↵'])$('poPunct').append(button(x,'',()=>insert(x)));
  parsePreview();
}
function parsePreview(){
  const v=body();
  let preview='',status='',ok=false;
  try{
    if(!v.trim())throw Error('输入词号，或从「选词」中添加词条。');
    preview=rendered(v);status=(v.includes('⟦')?C.routes(v).count+' 种编排 · ':'')+(C.tokens(v).some(t=>WordGrammar.callPattern.test(t))?'示例 · 生成时按规则取词 · ':'')+C.tokens(v).length+' 项 · '+measure(preview);ok=true;
  }catch(e){status=e.message}
  updatePoemTool(ok,preview);
  if(ok&&s.poetry&&order()&&seqDraft===null){
    const current=s.trial||s.hist[s.pos];
    const matches=current&&current.order===order().name&&current.body===v&&
      (sceneFor(order())?current.mood&&(!s.theme||s.theme===current.mood):!current.mood);
    const piece=matches?current:verseSample(order());
    preview=piece.text;
    const which=piece.mood?'意境创作':'随机索引';
    status=(piece.mood||which)+' · '+measure(preview);
    if(s.mode==='order'){
      const label=(piece.mood?'作一首':'随机抽取')+' · '+order().name;
      $('pbRun').querySelector('span').textContent=label;$('pbRun').title=label;
    }
  }
  if(ok&&s.mode==='order'&&s.cfg.geometry&&order()){
    const live=geoEligible(s,order().name,v),label=(live?'生成变式 · ':'生成 · ')+order().name;
    $('pbRun').querySelector('span').textContent=label;$('pbRun').title=label;
    if(live)status='几何变式 · 配图随题目更新 · '+measure(preview);
  }
  const paper=ok&&s.ascii&&/^@画幅_/.test(v);
  if(paper)status=(preview.includes('\n')?'等宽字符画 · 44 列':'纯字符测试 · 复制时不换行')+' · '+measure(preview);
  $('poState').textContent=ok&&seqDraft!==null?'未保存 · '+status:status;
  $('poRead').textContent=ok?preview:'示例写法见右上方「写法」。';
  $('poRead').classList.toggle('pPrint',paper);
  if(paper)printView($('poRead'),preview);
  $('poFacts').textContent=status;$('poSample').textContent=preview||'先编排模板，再按模板生成。';$('poSample').hidden=!!order();$('poFacts').hidden=!!order();
  $('poUndo').disabled=seqDraft===null;
  $('poPlay').disabled=!ok;$('poSave').disabled=!ok||seqDraft===null;
  if(s.mode==='order')$('pbRun').disabled=!ok;
}
$('poBody').oninput=()=>{const v=$('poBody').value;seqDraft=v===(order()?order().body:'')?null:v;parsePreview()};
function insert(value){
  const el=$('poBody'),a=el.selectionStart,b=el.selectionEnd;
  const chunk=(a&&!/\s/.test(el.value[a-1])?' ':'')+value+' ';
  el.setRangeText(chunk,a,b,'end');el.focus({preventScroll:true});el.oninput();
}
btn('poInsert',()=>{
  show('选择词条',field('搜索词、编号或词类','ppQuery','','例如 23')+(s.data.forms.length?'<label class="pField">插入词级规则<select id="ppRule"></select></label>':'')+'<div id="pPicker"></div>',[['完成',close]]);
  const q=$('ppQuery'),grid=$('pPicker');
  if($('ppRule')){
    const rules=$('ppRule');rules.add(new Option('选择规则后插入…',''));
    for(const f of s.data.forms)rules.add(new Option('@'+f.name+' · '+s.data.grammar.resolve(f.name,null,previewRng(f.name)).slice(0,38),f.name));
    rules.onchange=()=>{if(rules.value){insert('@'+rules.value);$('pmTitle').textContent='已插入 @'+rules.value;rules.value=''}};
  }
  q.oninput=()=>{
    setChildren(grid);
    s.data.words.forEach((w,i)=>{
      if(matches(w,i,q.value.trim())&&grid.childElementCount<300)grid.append(tile(w,i,()=>{insert(String(i+1));$('pmTitle').textContent='已插入 '+(i+1)+' · '+w.slice(0,16)}))
    });
    if(!grid.children.length)grid.append(elem('p','pEmpty','没有匹配的词条。'));
  };q.oninput();
});
btn('poSyntax',()=>show('编排模板',hint('旧版顺序可直接当作模板。用 @规则名 随机调用词级规则，或用 @规则名(1,2) 按顺序指定该规则直接使用的词号。子规则另行抽词。用 ⟦ 1 2 | 3 4 ⟧ 在两段中随机选一段，数字也可换成 @规则名。分支符号两侧需留空格。可在「词类与规则」中设置开头、结尾和指定行。')+(s.lines?hint('逐行模式默认每个词号或规则独占一行。需要将多个词号拼在同一行时，用 ↵ 显式分行，用反斜杠加 s 表示空格。正文不会自动添加句末标点。'):'<div class="pHelp"><p>用空格分开词号、标点和规则。空格本身不输出。<code>↵</code> 换行，<code>\\s</code> 插入空格。</p><h3>直接调用</h3><p><code>1 ， 2 ！</code> 依次调用本库的 1 号、2 号词。</p><h3>规则代入</h3><p><code>AAB(1,2)</code> 将 1 号词重复两次，再接 2 号词。重复字母只填一个词号。</p><p>模板从左至右执行一次，按原文保留标点。缺少句末标点时自动补齐。</p></div>'),[['知道了',close]]));
btn('poUndo',()=>{seqDraft=null;orderView()});
function saveOrders(next,idx,chosen=null){
  const old=order(),removed=next.length<s.data.seq.length;
  let frames=s.data.frames;
  if(old&&removed)frames=frames.filter(f=>f.scope!==old.name);
  else if(old&&next.length===s.data.seq.length&&next[idx].name!==old.name)
    frames=frames.map(f=>f.scope===old.name?{...f,scope:next[idx].name}:f);
  const seq=C.remap(next,s.data.words,s.data.words,{...s.data.grammar,frames});
  let featured=s.data.featured;
  if(old&&old.name===featured){
    if(removed)featured='';
    else if(next.length===s.data.seq.length)featured=next[idx].name;
  }
  const adding=next.length>s.data.seq.length;
  const categories=s.data.categories.map(c=>{
    const items=[];
    for(const n of c.items){
      if(!adding&&old&&n===old.name){
        if(!removed&&(!chosen||chosen.has(c.name)))items.push(next[idx].name);
      }else items.push(n);
    }
    return {name:c.name,items};
  });
  if(chosen)for(const name of chosen){
    let cat=categories.find(c=>c.name===name);
    if(!cat){cat={name,items:[]};categories.push(cat)}
    if(!cat.items.includes(next[idx].name))cat.items.push(next[idx].name);
  }
  let verses=s.data.verses||[];
  if(old&&!adding){
    if(removed||old.body!==next[idx].body)verses=verses.filter(v=>v.name!==old.name);
    else verses=verses.map(v=>v.name===old.name?{...v,name:next[idx].name}:v);
  }
  const data={...s.data,seq,frames,verses,featured,categories:categories.filter(c=>c.items.length)};C.encode(data);
  commit(data,'模板已更新。',true,false,idx);
}
function namedOrder(add,withDraft=false){
  const old=order();
  const expr=withDraft?body():'';
  const activeCat=browseState().cat;
  const picks=s.data.categories.map((c,i)=>{
    const tick=add?c.name===activeCat:old&&c.items.includes(old.name);
    return '<label><input type="checkbox" value="'+i+'"'+(tick?' checked':'')+'><span>'+esc(c.name)+'</span></label>';
  }).join('');
  show(add?'新建模板':'名称与分类',field('模板名称','psName',add?'':old.name,'填写易记的名称','maxlength="48"')+
   (add&&!withDraft?'<label class="pField">模板表达式<textarea id="psText" rows="3" placeholder="填入词号，用空格分开">'+(s.data.words.length>=2?(s.lines?'1 2':s.ascii?'1 , 2 !':'1 ， 2 ！'):'1')+'</textarea></label><p id="psRead" class="pHint"></p>':'')+
   '<fieldset id="psCats"><legend>模板分类 · 可多选</legend>'+picks+'</fieldset>'+
   field('新分类（选填）','psExtra','','输入名称，同时加入这个分类','maxlength="36"')+
   (s.locked?hint('保存后自动创建可编辑副本。'):''),[cancel,['保存',()=>{
     const item={name:$('psName').value.trim(),body:add?expr||$('psText').value:old.body};
     const next=s.data.seq.slice(),index=add?next.length:s.which;
     next[index]=item;
     const chosen=new Set([...$('psCats').querySelectorAll('input:checked')].map(el=>s.data.categories[+el.value].name));
     const extra=$('psExtra').value.trim();if(extra)chosen.add(extra);
     saveOrders(next,index,chosen);view='Order';renderDesk();
   }]]);
  if($('psText')){const t=$('psText');t.oninput=()=>{try{$('psRead').textContent=rendered(t.value,undefined,"")}catch(e){$('psRead').textContent=e.message}};t.oninput()}
  $('psName').focus();
}
btn('poSave',safe(()=>{if(!order())return namedOrder(true,true);
  const seq=s.data.seq.slice();seq[s.which]={...order(),body:body()};saveOrders(seq,s.which)
}));
btn('poDelete',()=>clean(()=>show('删除模板「'+order().name+'」',hint('删除模板及其专属定式，同步移除分类引用，保留全部词条。'+(s.locked?'修改将另存副本。':'')),[cancel,['确认删除',()=>saveOrders(s.data.seq.filter((o,i)=>i!==s.which),0),'pDanger']])));
btn('poRename',()=>clean(()=>namedOrder(false)));
for(const k of ['poNew','poAdd'])btn(k,()=>clean(()=>namedOrder(true)));
for(const k of ['poWhich','poSelect'])$(k).onchange=e=>pickSeq(+e.target.value);
btn('poEdit',()=>{selectView('Order');desk.scrollIntoView({block:'nearest',behavior:'smooth'})});
btn('poPlay',()=>{if(full.open)full.close();s.mode='order';settings();run()});
function iniView(){
  $('pbIni').value=iniDraft!==null?iniDraft:snapshot();iniNote();
}
function iniNote(){
  const edited=iniDraft!==null;
  $('piNote').textContent=edited?(s.locked?'应用时将自动另存为副本。':'尚未应用修改。'):'含 '+s.data.words.length+' 词 · '+(s.data.forms.length?s.data.groups.length+' 类 · '+s.data.forms.length+' 规则 · ':'')+s.data.seq.length+' 个模板';
  $('piSave').disabled=$('piUndo').disabled=!edited;
}
$('pbIni').oninput=()=>{iniDraft=$('pbIni').value;iniNote()};
btn('piUndo',()=>{iniDraft=null;iniView()});
btn('piSave',safe(()=>{const data=read(iniDraft);commit(data,'INI 已应用。',false)}));
btn('piPaste',async()=>{
  const el=$('pbIni'),holder=s;
  let v;try{v=await navigator.clipboard.readText()}catch{}
  if(holder!==s||view!=='INI')return;
  if(v){el.value=v;el.oninput()}else{el.focus();el.select();report('已选中配置，请粘贴 INI。')}
});
function renderDesk(){
  $('pwCount').textContent=s.data.words.length;$('poCount').textContent=s.data.seq.length;
  for(const v of ['Words','Order','INI']){
    $('pt'+v).setAttribute('aria-pressed',String(v===view));$('pv'+v).hidden=v!==view;
  }
  if(view==='Words')wordsView();else if(view==='Order')orderView();else iniView();
}
function selectView(v){
  if(view===v)return;
  clean(()=>{saveListTop();if(v==='Words'&&s.trial){s.trial=null;draw()}view=v;if(v==='Order')s.mode='order';else if(v==='Words')s.mode='random';settings();renderDesk()});
}
for(const v of ['Words','Order','INI'])btn('pt'+v,()=>selectView(v));
btn('pbFull',()=>{
  if(full.open)return full.close();
  full.append(desk);full.showModal();$('pbFull').innerHTML=mark('close');$('pbFull').title='收起编辑';$('pbFull').setAttribute('aria-label','收起编辑');
  if(view==='Words')wordsView();
});
full.onclose=()=>{
  $('proWorkspace').append(desk);$('pbFull').innerHTML=mark('expand');$('pbFull').title='展开编辑';$('pbFull').setAttribute('aria-label','展开编辑');
  if(view==='Words')wordsView();
  $('pbFull').focus({preventScroll:true});
};

// 逐行模式只生成文本。一条组合或固定词、一条规则实例各占一行。
function rowsResult(length=s.length){
  const c=s.cfg,r=s.rates,stats={main:0,sub:0,raw:0,rules:0,combos:0,fixed:0,sentences:0,punct:0};
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  const draw=()=>{const k=!c.sub.length||c.main.length&&Math.random()*100<r.main?'main':'sub';stats[k]++;return pick(c[k])};
  // QUANTUM 语法中的声明先于门操作，读出放在末尾。按抽样数保留全部类别。
  const qc=c.fixed.some(v=>/^\.register \d+ \[2,2,2,2\]/.test(v))&&c.fixed.some(v=>/^measure r\d+ -> c\d+/.test(v));
  const result=[], declarations=[], boundary=[], readout=[];
  const last=new Set(), signature=v=>v.split(' ;')[0];
  const group=v=>v.startsWith('.register ')?declarations:v.startsWith('measure ')?readout:/^stabilize\b/.test(v)?boundary:result;
  const fixed=c.fixed;
  
  // 汇编随机片段没有跳转依赖，重名的定义在本次输出内递增编号。
  const labels=s.type==='asm'?new Map():null;
  const recent=[];
  let units=0;
  for(let i=0;i<length;i++){
    let roll=Math.random()*100,k=kinds.find(x=>(roll-=r[x])<0)||'raw';
    if(k==='raw'&&!c.main.length&&!c.sub.length)throw Error('主副库为空，请把片段概率设为合计 100%。');
    const slots=Object.create(null);
    const typed=useWordRule(k);
    if(typed)stats.typed=(stats.typed||0)+1;
    let value=typed?s.data.grammar.draw():k==='raw'?draw():pick(c[k]);
    // 只对新加入的词级抽取避开最近十二行，候选少时允许复现。
    if(typed)for(let j=0;j<8&&recent.includes(signature(value));j++)value=s.data.grammar.draw();
    if(qc&&k==='fixed'){
      const pool=fixed.filter(v=>!last.has(signature(v)));
      if(pool.length)value=pick(pool);
    }
    if(!typed&&(k==='rules'||k==='sentences')){
      if(!c.main.length&&!c.sub.length&&/[A-Z]/.test(value))throw Error('请先填写规则使用的主库或副库。');
      value=value.replace(/[A-Z]/g,x=>slots[x]||(slots[x]=draw()));
    }
    if(!value)throw Error('当前片段为空，无法逐行输出。');
    value=value.replace(/[\n\r]+/g,' ').trimRight();stats[k]++;
    if(labels)value=value.replace(/^([a-z_][a-z0-9_]*):/,(_,name)=>{
      let i=labels.get(name)||0,unique=name;
      while(labels.has(unique))unique=name+'_'+(++i);
      labels.set(name,i);labels.set(unique,0);
      return unique+':';
    });
    units+=value.length;if(units>2000000)throw Error('逐行正文太长，请减小行数。');
    if(s.share&&r.rules){recent.push(signature(value));if(recent.length>12)recent.shift()}
    if(qc){
      group(value).push(value);if(last.size>=fixed.length*3)last.clear();last.add(signature(value));
    }else result.push(value);
  }
  if(qc)return {text:declarations.concat(result,boundary,readout).join('\n'),stats};
  return {text:result.join('\n'),stats};
}
function drawRows(el,str){
  if(str.length>100000||s.length>1500){el.textContent=str;return}
  const rows=str.split('\n'),frag=document.createDocumentFragment();
  for(let i=0;i<rows.length;i++){
    const line=rows[i],m=line.match(/^(\S+)(.*)$/);
    if(m){
      frag.append(elem('b','pOp',m[1]));
      const note = m[2].indexOf(' ;');
      if(note<0)frag.append(document.createTextNode(m[2]));
      else frag.append(document.createTextNode(m[2].slice(0,note)),elem('span','pComment',m[2].slice(note)));
    }else frag.append(document.createTextNode(line));
    if(i!==rows.length-1)frag.append(document.createTextNode('\n'));
  }
  setChildren(el,frag)
}

// 按文本的指令次序画线，保留原行号及注释。未知格式保持原来的逐行阅读方式。
const syncCircuit=(()=>{
  const dlg=$('pCircuit'),open=$('pqOpen');
  const gates=new Map([
    ['hadamard',['H','阿达马门','在计算基与加减基之间变换。']],
    ['pauli_x',['X','泡利 X 门','互换两个基态。']],
    ['pauli_y',['Y','泡利 Y 门','交换基态，同时引入不同的相位。']],
    ['pauli_z',['Z','泡利 Z 门','将 |1⟩ 分量的符号翻转。']],
    ['t',['T','T 门','给 |1⟩ 分量附加 π/4 的相位。']],
    ['s',['S','S 门','给 |1⟩ 分量附加 π/2 的相位。']],
    ['phase',['P','相位门','仅给 |1⟩ 分量附加指定的相位。']],
    ...['X','Y','Z'].map(a=>['r'+a.toLowerCase(),['R'+a,'绕 '+a+' 轴旋转','按给定的角度绕 '+a+' 轴旋转。']]),
    ['cnot',['X','受控非门','实心点为控制位，条件满足时翻转 ⊕ 所在的目标位。']],
    ['cz',['Z','受控 Z 门','将 |11⟩ 分量的符号翻转。']],
    ['cp',['P','受控相位门','给 |11⟩ 分量附加指定的相位。']],
    ['swap',['×','交换门','交换两个叉号所在量子位的状态。']],
    ['toffoli',['X','托佛利门','两个控制位都为 1 时，翻转 ⊕ 所在的目标位。']],
    ['stabilize',['稳','稳定操作','标记一次针对整条线路的稳定处理。']],
    ['measure',['M','测量','将指定寄存器的读数写入对应的经典寄存器。']]
  ]);
  function parse(text){
    if(text.length>30000)return;
    const lines=text.split('\n'),wires=[],steps=[];
    if(lines.length>100)return;
    let count=0;
    for(const [i,raw] of lines.entries()){
      const line=raw.split(';',1)[0].trim();
      if(!line)continue;
      const decl=/^\.register\s+(\d{1,2})\s+\[2,2,2,2\]$/.exec(line);
      if(decl){
        if(steps.length||wires.includes(decl[1])||wires.length===8)return;
        wires.push(decl[1]);continue;
      }
      const op=line.split(/\s/,1)[0],spec=gates.get(op);
      if(!spec||!wires.length)return;
      const tail=line.slice(op.length).trim(),ids=[];
      let note='';
      if(op==='measure'){
        const m=/^r(\d+)\s*->\s*(c\d{1,2})$/.exec(tail);
        if(!m)return;
        ids.push(wires.indexOf(m[1]));note=m[2];
      }else if(op==='stabilize'){
        if(tail)return;
      }else{
        const args=tail.split(/\s*,\s*/);
        if(/^(?:phase|cp|r[xyz])$/.test(op)){
          note=args.pop();
          if(!/^[+\-]?(?:\d+(?:\.\d+)?\*?)?(?:pi|π)(?:\/[1-9]\d*)?$|^[+\-]?\d+(?:\.\d+)?$/.test(note))return;
          note=note.replace('pi','π');
        }
        const n=op==='toffoli'?3:/^(?:cnot|swap|cp|cz)$/.test(op)?2:1;
        if(args.length!==n)return;
        for(const a of args){
          const arg=/^r(\d+)\[0\]$/.exec(a);
          if(!arg)return;
          ids.push(wires.indexOf(arg[1]));
        }
        count++;
      }
      if(ids.includes(-1)||new Set(ids).size!==ids.length)return;
      steps.push({op,spec,ids,note,line:i+1,raw});
    }
    return count?{wires,steps,count}:null;
  }
  // 仅使用上面已校验的号码、角度和固定符号构造 SVG。原始文本始终按纯文本显示。
  function symbol(q,n){
    const y=i=>i*42+21,ys=q.ids.map(y),target=ys.pop(),h=n*42;
    const box=(c,t,bg,extra='')=>'<g transform="translate(23 '+c+')"><rect x="-19" y="-16" width="38" height="32" rx="8" fill="'+bg+'"/><text y="'+(extra?'-1':'5')+'">'+t+'</text>'+(extra?'<text class="pqNote" y="11">'+extra+'</text>':'')+'</g>';
    const dot=c=>'<circle cx="23" cy="'+c+'" r="4.6" fill="currentColor"/>';
    const cross=c=>'<path d="M14 '+(c-9)+'l18 18m-18 0l18 -18" stroke-width="3"/>';
    let g='';
    if(q.op==='stabilize'){
      g='<path d="M23 0V'+h+'" stroke-dasharray="4 4"/>'+box(h/2,'稳','#e8e5ed');
    }else{
      if(ys.length)g='<path d="M23 '+Math.min(...ys,target)+'V'+Math.max(...ys,target)+'"/>';
      if(q.op==='swap')g+=cross(ys[0])+cross(target);
      else{
        g+=ys.map(dot).join('');
        if(q.op==='toffoli'||q.op==='cnot')g+='<g transform="translate(23 '+target+')"><circle r="13" fill="#80efd7"/><path d="M-8 0H8M0 -8V8"/></g>';
        else g+=box(target,q.spec[0],q.op==='measure'?'#ffe16b':ys.length?'#80efd7':'#d7c9ff',q.note.length>6?'…':q.note);
      }
    }
    return '<svg aria-hidden="true" width="46" height="'+h+'" viewBox="0 0 46 '+h+'" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round">'+g+'</svg>';
  }
  let circuit,index,cols,buttons;
  dlg.innerHTML='<div class="row pqHead"><h2 id="pqTitle">量子线路图</h2><span id="pqName" class="pill"></span><button class="square" type="button" id="pqClose" aria-label="关闭线路图">'+mark('close')+'</button></div>'+
    '<div class="pqSummary"><b id="pqSummary"></b><span>从左到右，换行接续</span></div>'+
    '<div id="pqBoard" role="group" aria-label="点击指令或用左右方向键逐步查看"></div>'+
    '<div class="pqFoot"><div class="row"><strong id="pqGate"></strong><div class="actions"><button type="button" class="square" id="pqPrev" aria-label="上一条指令">'+mark('left')+'</button><span id="pqPos"></span><button type="button" class="square" id="pqNext" aria-label="下一条指令">'+mark('right')+'</button></div></div>'+
    '<code id="pqRaw"></code><p id="pqHint"></p></div>';
  const board=$('pqBoard');
  function showStep(i,move=false){
    if(!circuit||!buttons[i])return;
    index=i;
    buttons.forEach((b,j)=>{b.tabIndex=j===i?0:-1;b.setAttribute('aria-pressed',String(j===i))});
    const q=circuit.steps[i];
    $('pqGate').textContent=q.spec[1];
    $('pqPos').textContent=(i+1)+' / '+buttons.length;
    $('pqRaw').textContent=q.raw;
    $('pqHint').textContent=q.spec[2];
    $('pqPrev').disabled=i===0;$('pqNext').disabled=i===buttons.length-1;
    if(move){
      const b=buttons[i];
      b.focus({preventScroll:true});
      b.scrollIntoView({block:'nearest',inline:'nearest'});
    }
  }
  function layout(){
    const room=Math.max(1,Math.floor((board.clientWidth-52)/46));
    if(cols===room)return;
    const {wires,steps}=circuit;
    const focus=board.contains(document.activeElement);
    cols=room;buttons=[];setChildren(board);
    const perRow=Math.ceil(steps.length/Math.ceil(steps.length/cols));
    for(let k=0;k<steps.length;k+=perRow){
      const strip=elem('div','pqStrip'),labels=elem('div','pqLanes');
      for(const id of wires)labels.append(elem('span','','r'+id));
      strip.append(labels);
      steps.slice(k,k+perRow).forEach((q,j)=>{
        const i=k+j,b=button('','pqStep',()=>showStep(i));
        b.setAttribute('aria-label','第 '+q.line+' 行，'+q.spec[1]+'，'+q.raw);
        b.title='第 '+q.line+' 行 · '+q.raw;
        b.innerHTML=symbol(q,wires.length);
        b.append(elem('small','',String(i+1).padStart(2,'0')));
        strip.append(b);buttons.push(b);
      });
      board.append(strip);
    }
    showStep(index,focus);
  }
  btn('pqClose',()=>dlg.close());
  btn('pqPrev',()=>showStep(index-1,true));
  btn('pqNext',()=>showStep(index+1,true));
  dlg.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const dest={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:buttons.length-1};
    if(ownKey(dest,e.key)){e.preventDefault();showStep(dest[e.key],true)}
  };
  dlg.onclick=e=>{
    const b=dlg.getBoundingClientRect();
    if(e.target===dlg&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dlg.close();
  };
  open.setAttribute('aria-haspopup','dialog');open.setAttribute('aria-controls',dlg.id);
  open.onclick=()=>{
    if(!circuit||dlg.open)return;
    const {wires,steps,count}=circuit;
    $('pqName').textContent=circuit.name;
    $('pqSummary').textContent=wires.length+' 路 · '+count+' 个门 · '+steps.filter(q=>q.op==='measure').length+' 次测量';
    cols=0;index=0;buttons=[];setChildren(board);dlg.showModal();layout();board.scrollTop=0;
  };
  const resize=()=>{if(dlg.open)layout()};
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(board);
  else window.addEventListener('resize',resize);
  return (book,record)=>{
    if(dlg.open&&circuit&&record&&circuit.text===record.text&&circuit.name===record.order){
      $('pbForced').hidden=true;return;
    }
    if(dlg.open)dlg.close();
    circuit=book.lines&&record&&record.order&&book.data.words.includes('hadamard')&&book.data.words.includes('.register')?parse(record.text):null;
    if(circuit){circuit.name=record.order;circuit.text=record.text}
    open.hidden=!circuit;$('pbForced').hidden=!book.lines||!!circuit;
  };
})();

const geoBases={"九点圆与十四线共点":{"p":{"A":[-1.763,-99.984],"B":[-30.545,95.221],"C":[87.469,48.469],"T":[-62.139,78.35],"H":[55.161,43.705],"O":[0.0,0.0],"G":[18.387,14.568],"L":[27.581,21.853],"D":[61.175,58.885],"I":[67.189,74.065],"E":[76.791,30.704],"J":[98.42,17.703],"F":[-21.287,32.433],"K":[-97.735,21.161],"A'":[1.763,99.984],"X":[26.699,-28.14],"M":[28.462,71.845],"B'":[30.545,-95.221],"Y":[12.308,69.463],"N":[42.853,-25.758],"C'":[-87.469,-48.469],"Z":[71.315,46.087],"P":[-16.154,-2.382],"U":[-67.189,-74.065],"Q":[-6.014,-15.18],"V":[-98.42,-17.703],"R":[-21.63,13.001],"W":[97.735,-21.161],"S":[76.448,11.272],"T₂":[62.139,-78.35],"T₁":[-3.489,61.028],"T₃":[58.65,-17.322]},"layers":[["三高与垂心","将三条高延长到外接圆。H 关于 BC 的对称点 H' 即 I，垂足 D、E、F 分别平分 HI、HJ、HK。",["A B C A","A I","B J","C K"],[["O",100]],"A B C O D E F H I J K"],["七条直径","作七条直径，从 H 向各端点连线，三组平行四边形给出边中点。",["A A'","B B'","C C'","I U","J V","K W","T T₂","B A' C","C B' A","A C' B","H A'","H B'","H C'","H U","H V","H W","H T","H T₂"],[],"A' B' C' U V W T T₂ M N P"],["位似与九点圆","以 H 为中心缩小一半，七条直径变成以 L 为公共中点的七条新直径。",["X M","Y N","Z P","D Q","E R","F S","T₁ T₃","O H","M T₁ X"],[["L",50.0]],"X Y Z Q R S L T₁ T₃"],["十四线共点","AM 与 HO 的交点 G' 就是重心 G。七个三角形以 HO 为公共中线，另十四条中线也都经过 G。",["A M","A' X","B N","B' Y","C P","C' Z","I Q","U D","J R","V E","K S","W F","T T₃","T₂ T₁"],[],"G"]]},"内外八方与双圆":{"p":{"A":[-25.308,-96.242],"B":[25.034,-61.819],"C":[66.758,18.122],"D":[-24.84,106.546],"E":[20.725,-39.06],"F":[0.097,22.363],"I":[-0.137,-79.031],"J":[45.896,-21.848],"M":[17.075,-104.202],"m1":[9.115,-146.585],"m2":[59.458,-112.162],"M'":[-17.348,-53.86],"m3":[-59.731,-45.9],"m4":[-9.389,-11.477],"N":[85.867,-42.71],"n1":[104.976,-103.543],"n2":[146.7,-23.602],"N'":[5.926,-0.986],"n3":[-54.907,-20.095],"n4":[-13.183,59.846],"P":[65.171,108.133],"p1":[155.182,109.721],"p2":[63.583,198.144],"P'":[-23.252,16.535],"p3":[-21.665,-73.476],"p4":[-113.263,14.947],"Q":[-126.468,5.386],"q1":[-227.628,107.014],"q2":[-228.096,-95.774],"Q'":[76.32,4.918],"q3":[177.948,106.078],"q4":[177.48,-96.71],"K":[60.696,-59.922],"U":[41.123,1.966],"V":[-20.3,-18.662],"X":[33.681,-30.89],"Y":[-4.965,-201.505],"Z":[-70.163,-7.368],"o1":[10.411,-8.348],"o2":[-37.564,-104.437],"X'":[-21.589,-3.294]},"layers":[["四边外作正方形","在四条边的外侧作正方形，标出各自的中心和两条对角线的中点。",["A B C D A","A C","B D","A m1 m2 B","B n1 n2 C","C p1 p2 D","D q1 q2 A"],[],"A B C D E F M N P Q"],["向内作图与旋转","再作四个内侧正方形，将 JN 平移到 EK，绕 E 旋转直角使 M 落在 N 上。",["A m3 m4 B","B n3 n4 C","C p3 p4 D","D q3 q4 A","E I M E J N E K N","E P","E Q","F N","F P","F Q","F M"],[],"M' N' P' Q' I J K"],["四线六交点","四条辅助线两两相交。M'P' 的中点 V' 与 V 重合，两组对角线分别在 U、V 处互相平分。",["Y P","N Q","Y P'","Z Q'","M N' P Q' M","N M' Q P' N"],[],"X X' Y Z U V"],["双圆与公共弦","正方形 EUFV 的外接圆和以 YZ 为直径的圆共用弦 XX'，连心线垂直平分它。",["E U F V E","E F","U V","Y Z","X X'","o1 o2"],[["o1",32.397],["o2",102.396]],""]],"flip":true},"四圆共点与牛顿线":{"p":{"A":[-65.809,-61.97],"B":[32.411,-29.521],"C":[88.049,58.595],"D":[-76.581,105.714],"E":[201.146,26.224],"F":[-58.631,-173.706],"M":[93.786,-113.492],"A₁":[62.735,-19.503],"B₁":[11.998,-61.849],"C₁":[138.877,44.047],"D₁":[-61.857,-123.49],"P":[31.684,74.486],"Q":[-69.79,-10.206],"R":[183.967,201.586],"S":[-217.5,-133.489],"H₁":[-45.093,10.406],"H₂":[71.751,107.927],"H₃":[-103.384,-38.244],"H₄":[6.356,53.347],"U":[-95.614,7.161],"V":[0.565,169.93],"X":[11.12,-1.688],"Y":[-22.085,38.097],"Z":[71.258,-73.741],"o0":[51.925,29.781],"o1":[124.928,-26.315],"o2":[5.677,-113.477],"o3":[-26.759,-31.372],"t":[-17.91,33.094],"t1":[41.077,-37.58],"pa":[-92.908,-29.501],"pb":[-19.053,32.14],"pc":[57.089,95.69],"pd":[-16.766,34.048],"pe":[107.825,138.036],"pf":[-143.645,-71.847]},"layers":[["完全四边形","延长两组对边得 E、F，过 E 的两个外接圆再交于 M。",["A B C D A","A E","C F","D E","D F","A C","B D","E F"],[["o0",149.263],["o1",92.572]],"A B C D E F M"],["四圆与垂足","另两圆同过 M，向四条边线作垂线，四个垂足落在同一条线上。",["A M B","C M D","E M F","M A₁","M B₁","M C₁","M D₁","C₁ D₁"],[["o2",88.109],["o3",145.859]],"A₁ B₁ C₁ D₁"],["八点共线","将 M 关于四条边线反射，四个像点与四个垂心同在直线 l 上。",["A₁ P","B₁ Q","C₁ R","D₁ S","A H₁ D","E H₁","B H₂ C","E H₂","A H₃ B","F H₃","C H₄ D","F H₄","U H₁ V","D U M V D","A U","E V","R S"],[],"P Q R S H₁ H₂ H₃ H₄ U V"],["牛顿线","三条对角线的中点在 l 上有同一个射影，牛顿线 XYZ 垂直于 l。",["A pa","B pb","C pc","D pd","E pe","F pf","Y Z"],[],"X Y Z"]]},"六条西姆松线与两重九点圆":{"p":{"A":[11.55,-99.331],"B":[-60.917,79.304],"C":[66.447,74.732],"O":[0.0,0.0],"H":[17.08,54.705],"N":[8.54,27.352],"D":[17.862,76.476],"E":[56.236,42.356],"F":[-41.326,31.011],"M":[2.765,77.018],"L":[38.999,-12.3],"K":[-24.683,-10.013],"S":[-99.732,7.317],"S'":[95.392,30.006],"A'":[-11.55,99.331],"P":[83.548,-54.953],"P'":[-83.548,54.953],"Q":[-99.427,-10.692],"Q'":[99.427,10.692],"R":[-42.08,-90.715],"R'":[42.08,90.715],"A₁":[88.175,73.952],"B₁":[30.794,-38.315],"C₁":[6.266,-86.304],"A₁'":[-82.645,80.084],"B₁'":[47.204,13.716],"C₁'":[-55.632,66.277],"A₂":[-96.151,80.569],"B₂":[26.937,-50.545],"C₂":[-35.01,15.441],"A₂'":[101.68,73.467],"B₂'":[51.061,25.946],"C₂'":[-14.357,-35.468],"A₃":[-36.009,78.41],"B₃":[9.17,-106.879],"C₃":[0.97,-73.251],"A₃'":[41.538,75.626],"B₃'":[68.827,82.28],"C₃'":[-50.337,53.224],"X":[55.278,9.589],"Y":[0.069,-21.925],"Z":[-31.016,57.935],"I":[-71.016,-117.655],"J":[-21.96,-21.677],"T":[7.25,-9.106],"U":[-15.474,18.005],"V":[12.131,33.762],"W":[27.673,-6.168],"X'":[-13.889,-17.335],"Y'":[46.141,60.31],"Z'":[14.758,-22.259],"o2":[7.895,9.123],"fX":[-3.319,-13.22],"fY":[26.696,25.602],"fZ":[11.004,-15.683]},"layers":[["三高与三直径","三条高交于 H，三条直径给出六个待投影的端点。",["A B C A","A D","B E","C F","O H","P P'","Q Q'","R R'"],[["O",100]],"A B C O H N D E F M L K P P' Q Q' R R'"],["十八个垂足","把直径两端分别投影到三条边线上，六条西姆松线两两配对垂直。",["A₂ A₂'","B₃ B₃'","A B","P A₁","P B₁","P C₁","P' A₁'","P' B₁'","P' C₁'","Q A₂","Q B₂","Q C₂","Q' A₂'","Q' B₂'","Q' C₂'","R A₃","R B₃","R C₃","R' A₃'","R' B₃'","R' C₃'","A₁ C₁","A₁' X","A₂ B₂","A₂' C₂'","A₃ B₃","B₃' C₃'"],[],"A₁ B₁ C₁ A₁' B₁' C₁' A₂ B₂ C₂ A₂' B₂' C₂' A₃ B₃ C₃ A₃' B₃' C₃' X Y Z"],["第一重九点圆","利用反射与以 H 为中心的位似，证得 X、Y、Z 与六个已有点同圆。",["P I J P","P H","P' H","H S P S' H","A S","A S'","A A'","B H C A' B","H A'","I H","X Y Z X"],[["N",50]],"I J S S' A'"],["第二重九点圆","在△XYZ中重复垂心反射与位似，得到圆心为 TN 中点、半径为 OA/4 的小圆。",["Y Z","Z X","X Y","X T X'","Y T Y'","Z T Z'","N T","U V W U"],[["o2",25]],"T U V W X' Y' Z'"]]}};
// 内置几何题共享一套构造。平面坐标向右、向下，正角表示顺时针旋转。
function geometryPlate(title,text,brief=false,v=null,base=null){
  const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  const lerp=([x,y],[u,v],t)=>[x+t*(u-x),y+t*(v-y)];
  const mid=(a,b)=>lerp(a,b,.5);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y+r*Math.sin(deg*Math.PI/180)];
  function turn([x,y],[u,v],deg){
    const c=Math.cos(deg*Math.PI/180),s=Math.sin(deg*Math.PI/180);
    return [u+c*(x-u)-s*(y-v),v+c*(y-v)+s*(x-u)];
  }
  function foot(p,a,b){
    const x=b[0]-a[0],y=b[1]-a[1];
    return lerp(a,b,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y));
  }
  const reflect=(p,a,b)=>lerp(p,foot(p,a,b),2);
  function meet(a,b,c,d){
    const x=d[0]-c[0],y=d[1]-c[1];
    return lerp(a,b,((c[0]-a[0])*y-(c[1]-a[1])*x)/((b[0]-a[0])*y-(b[1]-a[1])*x));
  }
  function center(a,b,c){
    const m=mid(a,b),n=mid(b,c);
    return meet(m,turn(a,m,90),n,turn(b,n,90));
  }
  const expand=s=>(s.match(/[A-Z][₀-₉0-9]*['′]*/gu)||[]).join(' ');
  function fig(p,...layers){
    return {p,text,layers:layers.map(([name,detail,paths,keys,circles=[]])=>
      [name,detail,paths.trim().split(/\s+/).filter(Boolean).map(expand),circles,expand(keys)])};
  }
  const sketch=(p,paths,keys,circles)=>fig(p,[title,text,paths,keys,circles]);
  // 角度取自题面，构造时以第一处已知角为准。
function angleFigures(){
  const angle=text.match(/(\d+)°/),x=angle?Number(angle[1]):0;
  const k=v?2*v.u-1:0,b=v&&v.branch;
  const size=4+Math.floor((k+1)*9);
  function scaled(p,a,c,n){
    const r=n/dist(p[a],p[c]);
    for(const t of Object.keys(p))p[t]=p[t].map(x=>x*r);
    return p;
  }
  let alt;
  function plan(...args){
    const picture=fig(...args);
    if(alt)picture.text=alt;
    return picture;
  }
  switch(title){
    case '内错角与延长线':{
      const E=[0,0],F=polar(E,6+k,180-x),M=lerp(E,F,1.5-.16*k);
      return fig({A:[-4+k,0],B:[3-k,0],C:polar(F,4+k,180),D:polar(F,4-k,0),E,F,M},
        ['平行线','先画两条平行线 AB 和 CD。','AB CD','ABCD'],
        ['截线','连结 EF，令 ∠AEF = '+x+'°。','EF','EF'],
        ['内错角','A、C 在 EF 同侧。比较 ∠AEF 和 ∠EFD。','AEFD',''],
        ['延长线','延长 EF 至 M，∠CFM 与 ∠AEF 同为 '+x+'°。','CFM','M']);
    }
    case '对顶角与平分线':{
      const M=[0,0],ray=(r,a)=>polar(M,r,155+a);
      return fig({M,A:ray(5+k,0),B:ray(5-k,180),C:ray(4+.6*k,x),D:ray(4-.6*k,x+180),E:ray(6+k,x/2),F:ray(6-k,180+x/2)},
        ['两线相交','AB 与 CD 交于 M，∠AMC = '+x+'°。','AB CD','ABCDM'],
        ['对顶角','∠AMC 与 ∠BMD 同为 ∠CMB 的补角。','AMC BMD',''],
        ['内分线','作 ME 平分 ∠AMC，得到两个 '+x/2+'° 的角。','ME','E'],
        ['反向延长','延长 EM 至 F，MF 恰好平分对顶角 ∠BMD。','MF','F']);
    }
    case '同位角与补角':
    case '同旁内角的平分线':
    case '平行线与垂线':{
      const A=[0,0],B=[4.5+k,0],C=polar(A,6-k,x),E=lerp(A,C,1.6+.2*k);
      const D=polar(C,4-k,title==='平行线与垂线'?180:0);
      const base=['平行线','AB ∥ CD，注意两条射线的方向。','AB CD','ABCD'];
      const cut=['截线','连结 AC，∠BAC = '+x+'°。','AC',''];
      if(title==='同位角与补角')return fig({A,B,C,D,E},base,cut,
        ['同位角','延长 AC 至 E，∠DCE 与 ∠BAC 相等。','DCE','E'],
        ['邻补角','射线 CA、CE 方向相反，故 ∠ACD = '+(180-x)+'°。','ACD','']);
      if(title==='同旁内角的平分线'){
        const M=foot(C,A,polar(A,1,x/2));
        return fig({A,B,C,D,M},base,cut,
          ['角平分线','令 AM、CM 分别平分两个互补的同旁内角。','AMC','M'],
          ['直角三角形','∠MAC 与 ∠ACM 的和为 90°，所以 AM ⊥ CM。','AMCA','']);
      }
      return fig({A,B,C,D,E,F:polar(C,4.5-k,90)},base,cut,
        ['延长线','延长 AC 至 E，∠DCE = '+(180-x)+'°。','DCE','E'],
        ['垂线','在 ∠DCE 内作 CF ⊥ CD，剩下的 ∠FCE 为 '+(90-x)+'°。','CF','F']);
    }
    case '邻补角的平分线':{
      const A=[0,0],ray=(r,a)=>polar(A,r,180+a);
      return fig({A,B:[-5-k,0],D:[5-k,0],C:ray(4+k,x),E:ray(6+k,x/2),F:ray(4-k,90+x/2)},
        ['延长线','延长 BA 至 D，A 在 B、D 之间。','BD','BAD'],
        ['邻补角','作射线 AC，将平角分成 '+x+'° 和 '+(180-x)+'°。','AC','C'],
        ['第一条','作 AE 平分 ∠BAC，∠EAC = '+x/2+'°。','AE','E'],
        ['第二条','作 AF 平分 ∠CAD。两半角合成直角 ∠EAF。','EAF','F']);
    }
    case '平行截线与等腰':{
      const A=[0,0],B=polar(A,6+1.2*k,90+x),C=polar(A,8,90-x),t=(6+1.2*k)/(14+1.2*k);
      const D=lerp(B,C,t),E=lerp(A,C,t),F=lerp(E,D,1.55-.13*k);
      return fig({A,B,C,D,E,F},
        ['原三角形','∠BAC 为 '+(2*x)+'°，取两边 AB、AC 不等的一例。','ABCA','ABC'],
        ['角平分线','AD 平分 ∠BAC，∠BAD = ∠DAC = '+x+'°。','AD','D'],
        ['过点平行','过 D 作 DE ∥ AB，交 AC 于 E。','DE','E'],
        ['等腰三角形','延长 ED 至 F。由 ∠DAE = ∠ADE 可知 AE = DE。','FD EADE','F']);
    }
    case '尺规作图':{
      const r=v?5+Math.round(2*v.u)-1:5,s=b?r+2:r;
      if(b)alt='已知 AB = 6。只用直尺和圆规作线段AB的垂直平分线，两侧的作图半径必须不同。\n作法：分别以A、B为圆心，在AB一侧用半径'+r+'作弧交于E，在另一侧用半径'+s+'作弧交于F。作EF交AB于M。\n证明：EA = EB，FA = FB，故E、F都在线段AB的垂直平分线上。两点在AB异侧，故EF即为所求，AM = MB = 3。';
      else if(v)alt=text.replace('已知线段AB','已知线段AB，AB = 6').replace('以大于AB一半的相同长度为半径','以'+r+'为半径');
      return plan({A:[-3,0],B:[3,0],E:[0,-Math.sqrt(r*r-9)],F:[0,Math.sqrt(s*s-9)],M:[0,0]},
        ['已知线段','从线段 AB 出发，圆规张开超过 AB 的一半。','AB','AB'],
        [b?'两组圆':'等半径圆',b?'取两组圆在 AB 异侧的交点 E、F，半径分别为 '+r+'、'+s+'。':'分别以 A、B 为圆心画等半径圆，两圆交于 E、F。','','EF',(b?[r,s]:[r]).reduce((a,t)=>a.concat([['A',t],['B',t]]),[])],
        ['等距点','EA = EB，FA = FB，E、F 都到 A、B 等距。','AEBFA',''],
        ['垂直平分','连结 EF 交 AB 于 M，EF ⊥ AB 且 AM = MB。','EF','M']);
    }
    case '位似作图':{
      const O=[0,0],A=[2.7+.5*k,-3+.6*k],B=[2,1.2+.3*k],C=[4.6-.4*k,-.7+.2*k];
      const n=v?2+Math.round(v.u*2):2,t=b?-n:n;
      if(v)alt="在△ABC外取不在三条边所在直线上的一点O。在射线OA、OB、OC"+(b?"的反向延长线":"")+"上依次取A'、B'、C'，使 OA' = "+n+"OA，OB' = "+n+"OB，OC' = "+n+"OC。求证：△ABC ∽ △A'B'C'。\n证明：由"+(b?"对顶角相等":"两角重合")+"知 ∠AOB = ∠A'OB'，且 OA∶OA' = OB∶OB' = 1∶"+n+"。故 △OAB ∽ △OA'B'，得 A'B' = "+n+"AB。同理其余两组对应边也成相同的比，命题得证。";
      const p={O,A,B,C,"A'":lerp(O,A,t),"B'":lerp(O,B,t),"C'":lerp(O,C,t)};
      if(v){
        scaled(p,'A','B',size);
        const ask=b?"若 A'B' = "+n*size+"，求 AB。":"若 AB = "+size+"，求 A'B'。";
        alt=alt.replace("。\n证明：","。"+ask+"\n证明：")+"\n由对应边之比可得 "+(b?"AB = "+n*size+"÷"+n+" = "+size:"A'B' = "+size+"×"+n+" = "+size*n)+"。";
      }
      return plan(p,
        ['位似中心','在 △ABC 外取点 O。','ABCA','ABCO'],
        ['三条射线','从 O 出发，分别连结三个顶点。','OA OB OC',''],
        [b?'反向取点':v?'顺向取点':'加倍距离',v?'沿'+(b?'反':'原')+'方向取像点，距 O 为原来的 '+n+' 倍。':"将 OA、OB、OC 各延长一倍，得到 A'、B'、C'。","AA' BB' CC'","A'B'C'"],
        ['位似三角形',"依次连结像点。对应边平行，原图和像的相似比为 1∶"+n+"。","A'B'C'A'",""]);
    }
    case '轴对称作图':{
      const M=[-5,0],N=[5,0],A=[-3,-1.7+.8*k],B=[-.5+1.5*k,-4-.5*k],C=[3.2,-.9-.5*k];
      const p={M,N,A,B,C,"A'":reflect(A,M,N),"B'":reflect(B,M,N),"C'":reflect(C,M,N)};
      if(b){
        p.P=meet(A,p["B'"],M,N);
        scaled(p,'A',"B'",size);
        alt="在直线MN同侧取不共线的A、B、C，作△ABC关于MN的对称图形△A'B'C'。已知 A'B = "+size+"，在MN上取动点P。试确定 PA + PB 最小时P的位置，并求最小值。\n作法：过各顶点作MN的垂线，向另一侧等距延长，连结三个像点。连结AB'、A'B。\n证明：由轴对称可知 AB' = A'B，且 PB = PB'。因此 PA + PB = PA + PB' ≥ AB'。当且仅当P为AB'与MN的交点时等号成立，最小值为"+size+"。";
      }else if(v){
        scaled(p,'A',"A'",2*size);
        alt=text.replace('证明：','另已知点A到MN的距离为'+size+"，求 AA' 的长。\n证明：")+"\n对称轴MN垂直平分AA'，故 AA' = "+2*size+"。";
      }
      return plan(p,
        ['原三角形','取不共线的 A、B、C 三点。','ABCA','ABC'],
        ['对称轴','作直线 MN，三个顶点在它的同侧。','MN','MN'],
        ['镜像点',"从各顶点向 MN 作垂线，等距延长到另一侧。","AA' BB' CC'","A'B'C'"],
        b?['最短路径',"取 P 为 AB' 与 MN 的交点，此时 PA + PB 最小。","A'B'C'A' AB' A'B PB","P"]:['对称三角形',"依次连结 A'、B'、C'。两三角形全等，顶点绕行方向相反。","A'B'C'A'",""]);
    }
    case '四边形平移':{
      const p={A:[-1+k,-3],B:[1.7,.6-.4*k],C:[-.45,2.4],D:[-3,1.5+.5*k]};
      for(const t of 'ABCD')p[t+"'"]=[p[t][0]+6+k,p[t][1]-1+.7*k];
      if(b){
          const n=size,scale=Math.sqrt(2*n/(dist(p.A,p.B)*dist(p["A'"],foot(p["A'"],p.A,p.B))));
        for(const t of Object.keys(p))p[t]=p[t].map(c=>c*scale);
        alt="四边形ABCD平移到四边形A'B'C'D'，B不在直线AA'上。若 △ABA' 的面积是"+n+"，求四边形ABB'A'的面积。\n解：由平移性质，AA' ∥ BB' 且 AA' = BB'。所以四边形ABB'A'为平行四边形。对角线BA'将它分成两个全等三角形，故所求面积为"+2*n+"。";
      }else if(v){
        scaled(p,'A','B',size);
        const step=size+3+Math.round(k*2),x=p["A'"][0]-p.A[0],y=p["A'"][1]-p.A[1],r=step/Math.hypot(x,y);
        for(const t of 'ABCD')p[t+"'"]=[p[t][0]+r*x,p[t][1]+r*y];
        alt=text.replace('证明：',"若 AB = "+size+"，平移距离为"+step+"，另求四边形ABB'A'的周长。\n证明：")+"\n由平行四边形的性质，所求周长为 2 × ("+size+" + "+step+") = "+2*(size+step)+"。";
      }
      return plan(p,
        ['原四边形','取凸四边形 ABCD 作示例。','ABCDA','ABCD'],
        ['对应点',"各顶点向右上方平移相同距离。","AA' BB'","A'B'C'D'"],
        ['平移像',"连结四个像点。AA' 与 BB' 平行且相等。","A'B'C'D'A'",''],
        b?['等分面积',"BA' 将平行四边形分成面积相等的两部分。","BA'",'']:['对角线',"在平行四边形 ABB'A' 中，AB' 与 BA' 互相平分。","AB' BA'",'']);
    }
    case '中点四边形':{
      const [A,B,C,D]=text.includes('正方形ABCD')?[[0,0],[5,0],[5,5],[0,5]]:
        text.includes('矩形ABCD')?[[0,0],[8,0],[8,5],[0,5]]:
        text.includes('菱形ABCD')?[[0,3],[5,0],[10,3],[5,6]]:
        text.includes('平行四边形ABCD')?[[2,0],[8,0],[6,5],[0,5]]:
        text.includes('梯形ABCD')?[[text.includes('等腰梯形')?2:1,0],[6,0],[8,5],[0,5]]:
        [[1,2],[7,0],[8,5],[0,6]];
      for(const P of [A,B,C,D]){
        P[0]*=1+.18*k;
        if(text.includes('正方形ABCD'))P[1]*=1+.18*k;
      }
      if(b)alt=text.split('中点。')[0]+'中点。求四边形EFGH与四边形ABCD的面积比。\n解：连结AC、BD。由相似，△AEH的面积是△ABD的四分之一。其余三角同理。对角线AC、BD各将原四边形分成两个三角形，故四个角上截去的三角形面积之和恰为原面积的一半。所求比为 1∶2。';
      return plan({A,B,C,D,E:mid(A,B),F:mid(B,C),G:mid(C,D),H:mid(D,A)},
        ['四边形','从题设四边形 ABCD 出发。','ABCDA','ABCD'],
        ['四边中点','依次取 AB、BC、CD、DA 的中点 E、F、G、H。','','EFGH'],
        ['对角线','连结 AC、BD，用每条对角线将原图分成两个三角形。','AC BD',''],
        b?['比较面积','截去四个角上的三角形，余下面积恰为原来的一半。','EFGHE','']:['中位线','EF、GH 平行于 AC，FG、HE 平行于 BD。','EFGHE','']);
    }
    case '辅助线 · 倍长中线':{
      const A=[-1.5+2.4*k,-4-k],B=[-4,0],C=[4,0],D=mid(B,C),E=lerp(A,D,2);
      if(b)alt='在△ABC中，AD是BC边上的中线。延长AD至E，使DE = AD，连结BE、CE。求证：AB = CE，且 AC ∥ BE。\n证明：AE与BC互相平分，故四边形ABEC是平行四边形。由对边平行且相等即得结论。';
      return plan({A,B,C,D,E},
        ['中线','取 BC 的中点 D，作中线 AD。','ABCA AD','ABCD'],
        ['倍长','延长 AD 至 E，使 DE = AD。','DE','E'],
        ['连结','连结 BE、CE。两条对角线 AE、BC 互相平分。','BEC',''],
        b?['平行四边形','对角线互相平分，故 ABEC 是平行四边形。','ABECA','']:['全等三角形','由边角边知 △ABD ≌ △ECD，对应边 AB 与 CE 平行。','ABDA ECDE','']);
    }
    case '翻折与计算':{
      const [a,h]=(text.match(/\d+/g)||[]).map(Number);
      const A=[0,0],B=[0,a],C=[h,a],D=[h,0],E=reflect(b?D:B,A,C);
      if(b)alt='矩形ABCD的边 AB = '+a+'，BC = '+h+'。沿AC将D翻折到E，求折痕长并证明 AC ⊥ DE。\n解：由勾股定理得 AC² = '+a+'² ＋ '+h+'² = '+(a*a+h*h)+'，故 AC = '+Math.round(dist(A,C))+'。因D、E关于AC对称，AC垂直平分DE。';
      return plan({A,B,C,D,E},
        ['原矩形','在矩形 ABCD 中，AB = '+a+'，BC = '+h+'。','ABCDA','ABCD'],
        ['折痕','连结 AC，由勾股定理得 AC = '+Math.round(dist(A,C))+'。','AC',''],
        ['翻折',b?'把 △ADC 沿 AC 翻折，D 落在 E 处。':'把 △ABC 沿 AC 翻折，B 落在 E 处。','AEC','E'],
        b?['垂直平分','连结 DE。折痕 AC 垂直平分 DE。','DE','']:['垂直平分','连结 BE。折痕 AC 垂直平分 BE。','BE','']);
    }
  }
}

function triangleFigures(){
  const u=v?v.u:.5,alt=v&&v.branch,t=53+Math.round(23*u),w=47+Math.round(15*(1-u)),n=8+Math.round(7*u);
  const B=[0,0],C=[10,0],O=[0,0],P=[v?n:10,0];
  const A=v?meet(B,polar(B,1,-t),C,polar(C,1,w+180)):[3.4,-7.6];
  const tangent=v?Math.acos(5/n)*180/Math.PI:60;
  const prove=(s,p,q)=>{text=s+'\n证明：\n'+p+'\n综上，'+q+'。\n命题得证。'};
  const given='在△ABC中，∠ABC ＝ '+t+'°，∠ACB ＝ '+w+'°，';
  const extra=s=>{if(v)text=text.replace('中，','中，'+s+'，')};
  const tri=(note='以 BC 为底，取顶点 A。')=>['三角形',note,'ABCA','ABC'];
  const circle=(note,marks='')=>['作圆',note,'','O'+marks,[['O',5]]];
  const angle=()=>Number((text.match(/∠(?:BAC|BAD|OAB)\s*[＝=]\s*(\d+)°/)||[])[1]);
  if(title==='垂心证明'){
    const Y=A,X=C,D=foot(B,X,Y),E=foot(X,B,Y);
    const [a,b,c,d,e]=text.includes('以PQ为直径')?'PQRMN':'ABCDE';
    const side=a+b,H='O₁',tname=a+b+c;
    extra('∠'+b+a+c+' ＝ '+t+'°，∠'+a+b+c+' ＝ '+w+'°');
    if(alt)prove('在锐角△'+tname+'中，∠'+a+b+c+' ＝ '+w+'°。分别作高 '+a+d+'、'+b+e+'，垂足为 '+d+'、'+e+'，两高交于 '+H+'。求证第三条高也过 '+H+'。','由两直角知 '+a+'、'+b+'、'+d+'、'+e+' 同在以 '+side+' 为直径的圆上。同理，'+c+'、'+d+'、'+H+'、'+e+' 也共圆。\n连结 '+d+e+'。有 ∠'+H+c+d+' ＝ ∠'+H+e+d+' ＝ ∠'+b+a+d+' ＝ '+(90-w)+'°。',c+H+' ⊥ '+side+'，'+H+' 为△'+tname+'的垂心');
    const J=meet(B,D,X,E);
    return fig({[a]:B,[b]:X,[c]:Y,[d]:D,[e]:E,[H]:J,K:mid(B,X),L:mid(Y,J)},
      ['锐角三角形','从锐角三角形 '+tname+' 的边 '+side+' 开始。',tname+a,tname],
      ['直径圆','以 '+side+' 为直径作圆，标出另两个交点 '+d+'、'+e+'。','',d+e,[['K',5]]],
      ['作两高','直径所对的圆周角是直角，故 '+a+d+'、'+b+e+' 是高。',a+d+' '+b+e,''],
      ['垂心','两高交于 '+H+'，第三条高也经过这一点。',c+H+(alt?' '+d+e:''),H,alt?[['L',dist(Y,J)/2]]:[]]);
  }
  if(title==='角平分线与面积比'){
    extra('∠ABC ＝ '+t+'°');
    if(alt)prove(given+'点 D 在边 BC 上，且 BD∶DC ＝ AB∶AC。求证 AD 平分 ∠BAC。','作 DE ⊥ AB 于 E，DF ⊥ AC 于 F。以 BD、DC 为底，△ABD 与 △ADC 的面积比为 BD∶DC。\n再以 AB、AC 为底，得 AB·DE∶AC·DF ＝ AB∶AC。因此 DE ＝ DF。','D 在角的内部且到两边等距，AD 平分 ∠BAC');
    const D=lerp(B,C,dist(A,B)/(dist(A,B)+dist(A,C)));
    return fig({A,B,C,D,E:foot(D,A,B),F:foot(D,A,C)},tri(),
      alt?['分点','在 BC 上取 D，使 BD∶DC ＝ AB∶AC。','AD','D']:['平分角','作 ∠BAC 的平分线 AD，交 BC 于 D。','AD','D'],
      ['等高','DE、DF 是 D 到角两边的距离，且 DE ＝ DF。','EDF','EF'],
      alt?['逆推','由 DE ＝ DF，知 AD 平分 ∠BAC。','AD','']:['换底','改用 BD、DC 为底，两三角形仍等高，故 BD∶DC ＝ AB∶AC。','BDC','']);
  }
  if(title==='内角平分线共点'){
    extra('∠ACB ＝ '+w+'°');
    if(alt)prove(given+'内切圆 ⊙I 分别切 AB、BC、CA 于 E、F、G。求证三条内角平分线共点。','连结 IE、IF、IG，三条半径均垂直于相应的边。由斜边与直角边分别相等，得 △AIE ≌ △AIG，故 AI 平分 ∠BAC。\n同理，BI、CI 分别平分 ∠ABC、∠ACB。','三条内角平分线都通过 I');
    const a=dist(B,C),b=dist(A,C),c=dist(A,B),I=lerp(lerp(A,B,b/(a+b)),C,c/(a+b+c));
    const E=foot(I,A,B),F=foot(I,B,C),G=foot(I,A,C);
    return fig({A,B,C,I,E,F,G},tri(),
      alt?['内切圆','作内切圆，圆心记作 I。','','I',[['I',dist(I,E)]]]:['交点','作两条内角平分线 AI、BI，交于 I。','AIB','I'],
      ['垂足','从 I 向三边作垂线，IE ＝ IF ＝ IG。','IE IF IG','EFG'],
      alt?['全等','用三对直角三角形的全等性判定三条角平分线。','AI BI CI','']:['内心','CI 也平分 ∠BCA。以 I 为圆心、IE 为半径的圆与三边相切。','CI','',[['I',dist(I,E)]]]);
  }
  if(title==='三点共线'){
    const h=4+Math.round(7*u),m=2+Math.round(6*u),a=alt?A:[5,v?-h:-8];
    const M=lerp(a,B,alt?m/10:.5),N=lerp(a,C,alt?m/10:.5);
    extra('BC ＝ 10，底边 BC 上的高为 '+h);
    if(alt){
      prove(given+'在 AB、AC 上分别取 M、N，使 AM∶AB ＝ AN∶AC ＝ '+m+'∶10。D、E 分别为 BC、MN 的中点。求证 A、E、D 三点共线。','以 A 为位似中心，位似比为 '+m+'/10。此时 B、C 的像分别是 M、N，线段 BC 的中点 D 映到 E。','E 在射线 AD 上，A、E、D 三点共线');
      return fig({A:a,B,C,M,N,D:mid(B,C),E:mid(M,N)},tri(),['位似','在两边上按相同比例取点 M、N。','MN','MN'],['中点','找出底边 BC 及其像 MN 的中点。','','DE'],['共线','对应点 D、E 与位似中心 A 共线。','AED','']);
    }
    return fig({A:a,B,C,D:mid(B,C),M,N,E:mid(M,N)},tri('取 AB ＝ AC 的等腰三角形。'),
      ['中位线','取 AB、AC 的中点 M、N，连结 MN，得 MN ∥ BC。','MN','MN'],
      ['两中点','分别在 BC 和 MN 上标出中点 D、E。','','DE'],
      ['共线','AD、AE 都垂直于 BC，因而 A、E、D 在同一直线上。','AED','']);
  }
  if(title==='射影定理'){
    const x=1+Math.round(8*u),y=10-x,A=v?[x,-Math.sqrt(x*y)]:[3.6,-4.8];
    if(v)text=text.replace('于D。','于D。已知 BD ＝ '+x+'，CD ＝ '+y+'。').replace('BD·CD。','BD·CD ＝ '+x*y+'。');
    if(alt)prove('D 在 BC 上，BD ＝ '+x+'，CD ＝ '+y+'。过 D 作 AD ⊥ BC，且 AD² ＝ '+x*y+'。求证 ∠BAC 为直角。','由 AD² ＝ BD·CD，得 BD∶AD ＝ AD∶CD。又 ∠BDA ＝ ∠ADC ＝ 90°，故 △ABD ∽ △CAD。\n所以 ∠BAD ＝ ∠ACD，而 ∠ACD ＋ ∠CAD ＝ 90°。','∠BAC ＝ 90°');
    return fig({A,B,C,D:foot(A,B,C)},tri(alt?'取 D 在 BC 上，按给定高度确定 A。':'在直角三角形 ABC 中，∠BAC ＝ 90°。'),
      ['斜边高','从 A 向 BC 作垂线，垂足为 D。','AD','D'],
      ['找对应',alt?'两组对应边成比例且夹角均为直角，故 △ABD ∽ △CAD。':'∠BAD ＝ ∠ACD，故 △ABD ∽ △CAD。','AB CA',''],
      alt?['逆定理','由 ∠BAD ＝ ∠ACD 得 ∠BAC 为直角。','BAC','']:['射影','BD∶AD ＝ AD∶CD，故 AD² ＝ BD·CD。','BDC DA','']);
  }
  if(title==='中点与面积'){
    const x=2+Math.round(5*u),h=5+Math.round(5*u),A=v?[x,-h]:[3.4,-7.6],D=v?(alt?[h,x-10]:[10+x,-h]):[9,-5];
    if(v)text=text.replace('凸四边形ABCD中，','平行四边形ABCD中，BC ＝ 10，对应的高为 '+h+'，').replace('的一半。','的一半，即 '+5*h+'。');
    if(alt){
      prove('凸四边形ABCD 的对角线互相垂直，AC² ＝ BD² ＝ '+(h*h+(10-x)**2)+'，E、F、G、H 依次为四边中点。求证 EFGH 为正方形，并求它与原四边形的面积比。','由中位线定理，EF、GH 平行于 AC，FG、HE 平行于 BD，且 EF ＝ FG ＝ AC ÷ 2。\n故 EFGH 为正方形，面积是 AC² ÷ 4。原四边形面积为 AC·BD ÷ 2。','正方形EFGH 占原面积的一半');
      return fig({A,B,C,D,E:mid(A,B),F:mid(B,C),G:mid(C,D),H:mid(D,A)},['四边形','取四边中点。','ABCDA','ABCDEFGH'],['对角线','两条对角线等长且互相垂直。','AC BD',''],['中位线','中位线的长度等于相应对角线的一半。','EFG',''],['正方形','中点四边形为正方形，面积为原来的一半。','EFGHE','']);
    }
    return fig({A,B,C,D,E:mid(A,B),F:mid(B,C),G:mid(C,D),H:mid(D,A)},
      ['四边形','取凸四边形 ABCD，依次标出四边中点。','ABCDA','ABCDEFGH'],
      ['对角线','连结 AC 与 BD，分别作为中位线定理的参照边。','AC BD',''],
      ['第一组','EH、FG 均平行于 BD，△AEH 与 △CFG 合占总面积的四分之一。','EH FG',''],
      ['第二组','另两角的三角形也合占四分之一，故 EFGH 占总面积的一半。','EFGHE','']);
  }
  if(title==='倍长中线与不等式'){
    extra('∠ABC ＝ '+t+'°');
    if(alt)prove(given+'D 为 BC 的中点。求证两边之差的绝对值小于中线 AD 的两倍。','延长 AD 至 E，使 DE ＝ AD。连结 BE、CE。四边形 ABEC 的对角线互相平分，故它是平行四边形，CE ＝ AB。\n在△ACE中，两边之差的绝对值小于第三边，即 |AC － CE| ＜ AE。','|AC － AB| ＜ 2AD');
    const D=mid(B,C),E=lerp(A,D,2);
    return fig({A,B,C,D,E},tri(),
      ['取中线','取 BC 的中点 D，连结 AD。','AD','D'],
      ['倍长','延长 AD 至 E，使 DE ＝ AD。连结 BE、CE，得 △ADB ≌ △EDC。','DE BEC','E'],
      alt?['两边之差','在 △ACE 中，|AC － CE| ＜ AE，且 CE ＝ AB。','ACEA','']:['两边之和','在 △ACE 中，2AD ＝ AE ＜ AC ＋ CE，且 CE ＝ AB。','ACEA','']);
  }
  if(title==='斜边上的高'){
    const q=angle(),A=[0,0],B=[10,0],C=foot(B,A,polar(A,1,-q));
    return fig({A,B,C,D:foot(C,A,B)},tri('∠ACB ＝ 90°，∠BAC ＝ '+q+'°。'),
      ['作高','从 C 向 AB 作垂线 CD。','CD','D'],
      ['互余','∠CBD ＝ '+(90-q)+'°，故 ∠BCD ＝ '+q+'°。','BCD',''],
      ['相似',alt?'∠CAD ＝ ∠BCD，且 D 处两角均为直角，故 △ACD ∽ △CBD。':'∠BAC ＝ ∠BCD，且两三角形共用顶点 B 处的角，故 △ABC ∽ △CBD。',alt?'ACDA CBDC':'CBDC','']);
  }
  if(title==='相似与比例'){
    const [,m,n]=text.match(/(\d+)∶(\d+)/)||[],sum=+m+(+n),k=m/sum;
    if(alt)text='在△ABC中，D、E分别位于AB、AC内部，DE ∥ BC，且 DE∶BC = '+m+'∶'+sum+'。求 AD∶DB。\n解：由两组对应角相等，△ADE ∽ △ABC。\n因此 AD∶AB = DE∶BC = '+m+'∶'+sum+'，又 DB = AB − AD，故 AD∶DB = '+m+'∶'+n+'。';
    else if(v)text+='代入得 DE∶BC = '+m+'∶'+sum+'。';
    return fig({A,B,C,D:lerp(A,B,k),E:lerp(A,C,k)},tri(),
      ['分点',alt?'在 AB 上标出截点 D。':'在边 AB 上取 D，使 AD∶DB ＝ '+m+'∶'+n+'。','AD','D'],
      ['平行线','过 D 作 BC 的平行线，交 AC 于 E。','DE','E'],
      ['相似比',alt?'由相似比求 AD∶DB = '+m+'∶'+n+'。':'△ADE ∽ △ABC，故 DE∶BC ＝ AD∶AB ＝ '+m+'∶'+sum+'。','ADEA BC','']);
  }
  if(title==='四点共圆'){
    const M=mid(B,C);
    extra('∠ABC ＝ '+t+'°');
    if(alt){
      prove(given+'M 是 BC 中点。以 BC 为直径作圆，与 AC、AB 分别再交于 E、F。求证 BE ⊥ AC，CF ⊥ AB。','由直径所对的圆周角是直角，得 ∠BEC ＝ ∠BFC ＝ 90°。\n因此 BE ⊥ AC，CF ⊥ AB。','交点 E、F 正是两条高的垂足');
      return fig({A,B,C,M,E:foot(B,A,C),F:foot(C,A,B)},tri(),['直径圆','以 BC 为直径作圆。','','M',[['M',5]]],['取交点','标出 E、F。','','EF'],['垂足','连结 BE、CF，得到两条高。','BE CF','']);
    }
    return fig({A,B,C,M,E:foot(B,A,C),F:foot(C,A,B)},tri('在锐角三角形 ABC 中考察底边 BC。'),
      ['垂足','BE ⊥ AC，CF ⊥ AB。∠BEC、∠BFC 都是直角。','BE CF','EF'],
      ['中线','取 BC 的中点 M，连结 ME、MF，得 ME ＝ MF ＝ MB ＝ MC。','EMF','M'],
      ['共圆','以 BC 为直径的圆同时经过 E 和 F。','','',[['M',5]]]);
  }
  if(title==='相交弦的乘积'){
    const [A,B,C,D]=(v?[202+t-53,0,-55,98+17*u]:[220,5,-55,119]).map(t=>polar(O,5,t));
    extra('∠AOC ＝ '+(156-t)+'°');
    if(alt)prove('在 ⊙O 中，∠AOC ＝ '+(156-t)+'°，弦 AB 与 CD 交于圆内的 M。求证 MA·MB ＝ MC·MD。','连结 AD、BC。同弧 BD 所对的 ∠MAD 与 ∠MCB 相等，且 ∠AMD ＝ ∠CMB。\n因此 △AMD ∽ △CMB，MA∶MC ＝ MD∶MB。','MA·MB ＝ MC·MD');
    return fig({A,B,C,D,O,M:meet(A,B,C,D)},circle('在圆周上依次取 A、C、B、D。','ACBD'),
      ['交弦','连结 AB、CD，两弦在圆内交于 M。',v?'AB CD AOC':'AB CD','M'],
      alt?['同弧','∠MAD 和 ∠MCB 都对着弧 BD。','AD BC','']:['同弧','连结 AC、BD。同弧 BC 所对的 ∠MAC 与 ∠MDB 相等。','AC BD',''],
      ['乘积',alt?'由 △AMD ∽ △CMB 得 MA·MB ＝ MC·MD。':'由 △AMC ∽ △DMB 得 MA·MB ＝ MC·MD。','AMB CMD','']);
  }
  if(title==='切割线与圆幂'){
    const A=polar(O,5,-tangent),C=v?polar(O,5,122+32*u):[-4,3],M=foot(O,P,C),B=lerp(C,M,2);
    if(v)text=text.replace('外，PA','外，OP ＝ '+n+'，半径为 5，PA');
    if(alt){
      prove('点 P 到 ⊙O 圆心的距离为 '+n+'，半径为 5。作切线 PA 与割线 PBC，B 在 P、C 之间。求 PB·PC。','连结 AB、AC。由弦切角定理，∠PAB ＝ ∠PCA。又 ∠APB ＝ ∠CPA，故 △PAB ∽ △PCA。','PB·PC ＝ PA² ＝ OP² － OA² ＝ '+(n*n-25));
      return fig({O,P,A,B,C},circle('点 P 在圆外。','P'),['切割线','连结 OA，作切线和割线。','OAPBC','ABC'],['弦切角','∠PAB ＝ ∠PCA。','BAC',''],['相似','由 PA∶PC ＝ PB∶PA 得 PB·PC ＝ PA²。','APC OP','']);
    }
    return fig({O,P,A,B,C,M},circle('在 ⊙O 外取一点 P。','P'),
      ['切割线','过 P 作切线 PA 和割线 PBC，连结 OA。','PAO PBC','ABC'],
      ['弦中点','取 BC 的中点 M，连结 OM、OB 和 OP。OM ⊥ BC。','MO BO OP','M'],
      ['圆幂','PA² 与 PB·PC 都等于 OP² － OA²。','APBC','']);
  }
  if(title==='辅助圆与等角'){
    const D=foot(A,B,C),E=foot(B,A,C),H=meet(A,D,B,E);
    extra('∠ACB ＝ '+w+'°');
    if(alt)prove(given+'高 AD、BE 交于 H。连结 CH、DE。求 ∠HCA，并证明它等于 ∠ADE。','由 ∠ADB ＝ ∠AEB ＝ 90° 知，D、E 都在以 AB 为直径的圆上。\n故 ∠ADE ＝ ∠ABE ＝ 90° － ∠BAC。又 H 为垂心，CH ⊥ AB。','∠HCA ＝ ∠ADE ＝ '+(t+w-90)+'°');
    return fig({A,B,C,D,E,H,K:alt?mid(A,B):mid(C,H)},tri('取锐角三角形 ABC。'),
      ['两条高','作 AD ⊥ BC、BE ⊥ AC，标出交点 H。','AD BE','DEH'],
      alt?['直径圆','以 AB 为直径的圆经过 D、E。','CH','',[['K',dist(A,B)/2]]]:['直径圆','∠CDH 与 ∠CEH 均为直角，故 D、E 在以 CH 为直径的圆上。','CH','',[['K',dist(C,H)/2]]],
      ['同弧',alt?'∠ADE ＝ ∠ABE，两者都与 ∠BAC 互余。':'连结 DE。同弧 HE 所对的圆周角相等，故 ∠ADE ＝ ∠HCA。','HDE HCE','']);
  }
  if(title==='圆内接四边形的外角'){
    const q=angle(),A=polar(O,5,-127+40*(u-.5)),B=polar(O,5,70+q),C=polar(O,5,70+.6*q*(u-.5)),D=polar(O,5,70-q);
    return fig({O,A,B,C,D,E:lerp(B,C,1+3/dist(B,C))},circle('在 ⊙O 上依次取 A、B、C、D。','ABCD'),
      ['内接四边形','连成四边形 ABCD，已知 ∠BAD ＝ '+q+'°。','ABCDA',''],
      ['对角','圆内接四边形的对角互补，故 ∠BCD ＝ '+(180-q)+'°。','BCD',''],
      ['外角','延长 BC 至 E，所得外角 ∠DCE ＝ ∠BAD ＝ '+q+'°。','DCE','E']);
  }
  if(title==='垂心与辅助圆'){
    const q=angle(),A=[0,0],B=polar(A,10,90+q/2),C=polar(A,10-(v?1+5*u:2)*(1-Math.cos(q*Math.PI/180)),90-q/2);
    const E=foot(B,A,C),F=foot(C,A,B),H=meet(B,E,C,F);
    return fig({A,B,C,E,F,H,K:mid(A,H)},tri('取锐角三角形 ABC，∠BAC ＝ '+q+'°。'),
      ['垂心','作 BE ⊥ AC、CF ⊥ AB，交于 H。','BE CF','EFH'],
      ['辅助圆','以 AH 为直径作圆，圆过 E、F，故 ∠EHF ＝ '+(180-q)+'°。','EHF','',[['K',dist(A,H)/2]]],
      ['对顶角','∠BHC 与 ∠EHF 是对顶角，故 ∠BHC ＋ ∠BAC ＝ 180°。','BHC','']);
  }
  if(title==='切线与圆周角'){
    const q=angle(),A=[0,5],T=[6.2,5],B=polar(O,5,2*q-90),C=polar(O,5,189+76*(u-.5));
    return fig({O,A,B,C,T},circle('取弦 AB 的两端，在优弧 AB 上取点 C。','ABC'),
      ['切线','过 A 作切线 AT。由 OA ⊥ AT 和 ∠OAB ＝ '+q+'° 得 ∠TAB ＝ '+(90-q)+'°。','OAT AB','T'],
      ['圆心角','连结 OB，由 OA ＝ OB 得 ∠AOB ＝ '+(180-2*q)+'°。','AOB',''],
      ['圆周角','∠ACB 是圆心角 ∠AOB 的一半，故 ∠ACB ＝ ∠TAB。','ACB TAB','']);
  }
  if(title==='圆外两切线'){
    const A=polar(O,5,-tangent),B=polar(O,5,tangent);
    if(v)text=text.replace('外，PA','外，OP ＝ '+n+'，半径为 5，PA');
    if(alt)prove('已知 ⊙O 半径为 5，OP ＝ '+n+'。从 P 作两条切线 PA、PB，切点为 A、B。求 PA²，并证明 OP 垂直平分 AB。','由勾股定理，PA² ＝ PB² ＝ OP² － OA² ＝ '+(n*n-25)+'。\n又 OA ＝ OB，故 O、P 均在 AB 的垂直平分线上。','OP 垂直平分 AB，且 O、A、P、B 同在以 OP 为直径的圆上');
    return fig({O,P,A,B,K:mid(O,P)},circle('在 ⊙O 外取一点 P。','P'),
      ['两切线','从 P 向 ⊙O 作两条切线，切点为 A、B。求 PA²，并证明 OP 垂直平分 AB。','APB','AB'],
      alt?['中垂线','O、P 到 A、B 的距离分别相等。','AOB OP AB','']:['全等','连结两条半径及 OP，直角三角形 OAP、OBP 的斜边相同，OA ＝ OB。','AOB OP',''],
      ['共圆','两个切点都在以 OP 为直径的圆上，且 PA ＝ PB。','','',[['K',dist(O,P)/2]]]);
  }
}

function motionFigures(){
  const len=k=>Number((text.match(new RegExp(k+'\\s*[=＝]\\s*(\\d+)'))||[])[1]);
  const live=v&&!brief&&title.indexOf('短式')!==0,odd=live&&v.branch,u=live?v.u:0,i=Math.min(9,Math.floor(u*10));
  const vary=(old,a,b)=>live?a+(b-a)*u:old;
  const add=(plate,body)=>{if(live)plate.text=body;return plate};
  if(title==='矩形周长与面积'||title==='短式周长'){
    const a=len('AB'),b=len('BC'),A=[0,0],B=[0,a],C=[b,a],D=[b,0];
    return fig({A,B,C,D},
      ['邻边','从 B 出发画两条互相垂直的边，AB = '+a+'，BC = '+b+'。','ABC','ABC'],
      ['对边','过 A、C 作对边的平行线，交于 D。','CDA','D'],
      ['周长','两组对边分别相等，周长为 2 ×（'+a+' + '+b+'）= '+(2*(a+b))+'。','ABCDA',''],
      ['面积','对角线分出两个全等的直角三角形，矩形面积为 '+a+' × '+b+' = '+a*b+'。','AC','']);
  }
  if(title==='勾股与周长'){
    const a=len('AC'),b=len('BC'),c=Math.round(Math.hypot(a,b)),h=a*.13;
    return fig({A:[0,-a],B:[b,0],C:[0,0],X:[0,-h],Y:[h,-h],Z:[h,0]},
      ['直角边','两条直角边 AC、BC 的长分别为 '+a+'、'+b+'。','ACB XYZ','ACB'],
      ['斜边','连结 AB，由勾股定理得 AB² = '+a+'² + '+b+'² = '+c*c+'。','AB',''],
      ['周长','三边之和为 '+a+' + '+b+' + '+c+' = '+(a+b+c)+'。','ABCA',''],
      ['面积','以 BC 为底，AC 为高，面积为 '+b+' × '+a+' ÷ 2 = '+a*b/2+'。','BCA','']);
  }
  if(title==='梯形面积'){
    const a=len('AD'),b=len('BC'),h=len('AE'),x=vary(.41,.18,.82)*(b-a),d=.09*h;
    const A=[x,0],B=[0,h],C=[b,h],D=[x+a,0],M=mid(A,B),N=mid(C,D);
    return fig({A,B,C,D,M,N,E:[x,h],X:[x,h-d],Y:[x+d,h-d],Z:[x+d,h]},
      ['两底','AD ∥ BC，两底的长分别为 '+a+'、'+b+'。','AD BC','ABCD'],
      ['作高','连结两腰，从 A 向 BC 作高 AE，AE = '+h+'。','AB CD AE XYZ','E'],
      ['中位线','M、N 分别为两腰的中点，MN =（'+a+' + '+b+'）÷ 2 = '+(a+b)/2+'。','MN','MN'],
      ['面积','梯形面积等于中位线长乘高，即 '+(a+b)/2+' × '+h+' = '+(a+b)*h/2+'。','MN AE','']);
  }
  if(title==='正方形周长'||title==='正方形折线最短'){
    const a=len('AB'),A=[0,0],B=[a,0],C=[a,a],D=[0,a];
    const first=['正方形','四边相等，AB = '+a+'。','ABCDA','ABCD'];
    if(title==='正方形周长')return fig({A,B,C,D},first,
      ['周长面积','周长为 '+4*a+'，面积为 '+a*a+'。','ABCDA',''],
      ['对角线','在直角三角形 ABC 中，AC² = 2 × '+a+'²。','AC',''],
      ['长度和','两条对角线等长，AC + BD = '+2*a+'√2。','BD','']);
    return fig({A,B,C,D,P:lerp(B,D,odd ? .61+.23*u : vary(.27,.16,.39)),M:mid(B,D)},first,
      ['动点','P 可以沿对角线 BD 移动。','BD','P'],
      ['折线','连结 AP、CP。折线 APC 的长度不小于 AC。','APC',''],
      ['最短路','作 AC 交 BD 于 M。P 移至 M 时，两段合成 AC，最短长度为 '+a+'√2。','AC','M']);
  }
  if(title==='周长定值'){
    const a=len('AB'),x=vary(.39,.22,.78)*a,y=a-x;
    return fig({A:[0,0],B:[a,0],P:[x,0],D:[x,-x],E:[0,-x],F:[a,y],G:[x,y]},
      ['分段','点 P 把长为 '+a+' 的线段 AB 分成两段。','AB','APB'],
      ['第一块','以 AP 为边向上作正方形 APDE，周长为 4AP。','APDEA','DE'],
      ['第二块','以 PB 为边向下作正方形 PBFG，周长为 4PB。','PBFGP','FG'],
      ['定值',odd?'当 AP = PB 时，面积之和取最小值 '+a*a/2+'。':'点 P 移动时，AP + PB 始终等于 AB，两周长之和恒为 '+4*a+'。','APB','']);
  }
  if(title==='圆上动点最值'||title==='短式最值'){
    const r=Number((text.match(/半径为\s*(\d+)/)||[])[1])||len('OP'),a=len('OA'),O=[0,0];
    return fig({O,A:[a,0],P:polar(O,r,(odd?1:-1)*vary(75,32,148)),X:[r,0],Y:[-r,0]},
      ['定点','⊙O 的半径为 '+r+'，圆外点 A 到圆心的距离为 '+a+'。','OA','OA',[['O',r]]],
      ['动点','在圆上取 P，连结 OP、AP，比较三条边的长度。','OPA','P'],
      ['最近','P 移至线段 AO 与圆的交点时，AP 最小，为 '+a+' − '+r+' = '+(a-r)+'。','AX',''],
      ['最远','P 移至 AO 延长线与圆的交点时，AP 最大，为 '+a+' + '+r+' = '+(a+r)+'。','AY','']);
  }
  if(title==='弦长的最大值'){
    const r=len('OA'),O=[0,0],A=polar(O,r,-155);
    return fig({A,O,B:polar(O,r,vary(-26,-108,-7)),X:lerp(A,O,2)},
      ['半径','以 O 为圆心，OA = '+r+' 为半径作圆。','OA','OA',[['O',r]]],
      ['作弦','在圆上另取 B，连结 AB。','AB','B'],
      ['比较','由三角不等式，AB ≤ OA + OB = '+2*r+'。','AOB',''],
      ['直径','将 B 移到 A 的对径点，O 在线段 AB 上，弦长达到最大值 '+2*r+'。','AX','']);
  }
  if(title==='轴对称与最值'){
    const a=3+i%4,b=2+(i*3)%5,d=7+i,A=[0,0],B=live?[d,a-b]:[7,1.5];
    const C=live?[0,a]:[-1,4],D=live?[d,a]:[8.5,4],X=reflect(A,C,D),M=meet(X,B,C,D);
    const P=live?lerp(M,odd?D:C,.53):[1.4,4],n=d*d+(a+b)**2;
    return add(fig({A,B,C,D,P,"A'":X,M},
      ['折线','A、B 在直线 CD 的同侧，P 沿 CD 运动。',live?'CD APB AC BD':'CD APB','ABCDP'],
      ['反射',"作 A 关于 CD 的对称点 A'，则 PA = PA'。","AA' PA'","A'"],
      ['拉直',"连结 A'B 交 CD 于 M，折线 A'PB 的长度不小于 A'B。","A'B",'M'],
      ['最短路',"P 移至 M 时，AM + MB = A'M + MB = A'B。",'AMB','']),
      text.replace(/^证明：\n/,'').replace('\n作点A','\n解：作点A').replace('上运动。','上运动。已知 AC、BD 分别垂直于 CD，AC = '+a+'，BD = '+b+'，CD = '+d+'，求 PA + PB 的最小值。')
        .replace(/命题得证。?$/,'')+"由勾股定理，A'B² = "+d+'² +（'+a+' + '+b+'）² = '+n+'，故最小值为 '+(Number.isInteger(Math.sqrt(n))?Math.sqrt(n):'√'+n)+'。');
  }
  if(title==='定比轨迹'){
    if(live){
      const [m,n]=[[3,2],[5,2],[4,3],[7,4],[3,1],[5,4],[7,3],[2,1],[5,3],[7,5]][i];
      const a=m*m,b=n*n,d=a-b,r=m*n,O=[a,0],P=polar(O,r,(odd?1:-1)*(40+90*u));
      const ratio='PA∶PB = '+m+'∶'+n;
      return add(fig({A:[0,0],B:[d,0],P,O},
        ['定点','取 a 为单位长度，AB = '+d+'a。','AB','AB'],
        ['定比','取满足 '+ratio+' 的点 P。','APB','P'],
        ['圆心','延长 AB 至 O，使 BO = '+(b===1?'':b)+'a。','BOP','O'],
        ['轨迹','当且仅当 PO = '+r+'a 时，距离之比符合要求。','','',[['O',r]]]),
        '已知两定点 A、B 相距 '+d+'a（a > 0），动点 P 满足 '+ratio+'。\n求 P 的轨迹。\n证明：延长 AB 至 O，使 BO = '+b+'a，故 AO = '+a+'a。\n'+
        (odd?'以 O 为原点，射线 OA 为横轴正向，设 P 的坐标为（x，y）。\n则 PA² =（x − '+a+'a）² + y²，PB² =（x − '+b+'a）² + y²。':
          '设 OP 在射线 OA 方向的有向投影为 x。由勾股定理，\nPA² = PO² + '+a*a+'a² − '+2*a+'ax，PB² = PO² + '+b*b+'a² − '+2*b+'ax。')+
        '\n两式分别乘 '+b+' 和 '+a+' 后相减，消去一次项，得 '+b+' × PA² − '+a+' × PB² = '+d+'（'+r*r+'a² − PO²）。\n故 '+ratio+' 当且仅当 PO = '+r+'a。所求轨迹是以 O 为圆心、'+r+'a 为半径的整个圆。');
    }
    const A=[0,0],B=[3,0],O=[4,0],P=polar(O,2,-72);
    return fig({A,B,O,P},
      ['定点','取 a 为单位长度，AB = 3a。','AB','AB'],
      ['定比','在平面内取满足 PA = 2PB 的点 P。','APB','P'],
      ['圆心','延长 AB 至 O，使 BO = a，连结 OP。','BOP','O'],
      ['轨迹','PA = 2PB 与 PO = 2a 等价，故轨迹是以 O 为圆心、2a 为半径的整个圆。','','',[['O',2]]]);
  }
  if(title==='竞赛 · 动点轨迹'||title==='动点轨迹'){
    const M=[0,0],O=[vary(7,6,8),0],P=polar(O,2,vary(-68,-125,-45)),E=mid(M,P);
    if(live){
      const n=2+i%4,m=odd?n+1:n-1,k=m/n,ratio=m+'∶'+n;
      return add(fig({M,O,P,E:lerp(M,P,k),"O'":lerp(M,O,k)},
        ['原圆','M 为圆外定点，P 在圆上运动。','OP','MOP',[['O',2]]],
        ['分点',"使 ME∶MP = MO'∶MO = "+ratio+'。','MP MO ME MO\'',"EO'"],
        ['位似',"线段 OP 的像是 O'E，O'E∶OP = "+m+'∶'+n+'。',"O'E",''],
        ['轨迹',"E 走遍以 O' 为圆心的像圆。",'','',[["O'",2*k]]]),
        '点 M 在 ⊙O 外，动点 P 沿圆周运动。在'+(odd?' MP 的延长线':'线段 MP')+'上取 E，使 ME∶MP = '+ratio+'。求 E 的轨迹。\n'+
        "解：在射线 MO 上取 O'，使 MO'∶MO = "+ratio+"。以 M 为中心作相同比例的位似，O、P 分别对应 O'、E，故 O'E = "+m+'/'+n+" × OP。\n反之，在此像圆上任取 E，用逆位似得到的点 P 必在 ⊙O 上，故所求轨迹为整个像圆。");
    }
    return fig({M,O,P,E,"O'":mid(M,O)},
      ['原圆','定点 M 在圆外，P 沿圆周运动。','OP','MOP',[['O',2]]],
      ['取中点',"连结 MP、MO，分别取中点 E、O'。",'MP MO',"EO'"],
      ['位似',"以 M 为中心缩小至原来的一半，半径 OP 对应 O'E。","O'E",''],
      ['轨迹',"当 P 走遍原圆，E 恰好走遍以 O' 为圆心、OP 的一半为半径的圆。",'','',[["O'",1]]]);
  }
  if(title==='动弦与定点'){
    const r=live?6+i:6,a=live?Math.round(r*(.45+.3*u)):3.6,h=r*r/a;
    const O=[0,0],A=[a,0],H=[h,0],P=[h,(odd?1:-1)*vary(6.8,.72,1.45)*(live?r:1)];
    // 直线 PH 上每个圆外点对应一条过 A 的切点弦。OM · OP = r²。
    function chord(p){
      const m=foot(A,O,p),u=dist(m,O),t=Math.sqrt(r*r-u*u)/u;
      return [m,lerp(m,[m[0]-m[1],m[1]+m[0]],t),lerp(m,[m[0]-m[1],m[1]+m[0]],-t)];
    }
    const [M,B,C]=chord(P),Q=[h,live?(odd?-1:1)*r*(1.36-.6*u):6.3],[N,X,Y]=chord(Q);
    const more=text.includes("P'");
    const pts=more?{"P'":Q,"M'":N,"B'":X,"C'":Y}:{K:mid(A,P)};
    const gcd=(x,y)=>y?gcd(y,x%y):x,g=gcd(r*r,a);
    const end='由 OA · OH = OB² 得 OH = '+r+'² ÷ '+a+' = '+(Number.isInteger(h)?h:r*r/g+'/'+(a/g))+'。';
    return add(fig({O,A,H,P,M,B,C,...pts},
      ['动弦','过圆内定点 A 作不经过圆心 O 的弦 BC。','OA BC','OABC',[['O',r]]],
      ['切线','切线交于 P，OP 垂直平分 BC，垂足为 M。','OBPCO OP','PM'],
      ['投影',live?'作 PH ⊥ OA。'+end:'作 PH ⊥ OA。由射影定理，OM · OP = OB²。','OH PH','H'],
      more?['轨迹',"在 PH 上另取 P'，对应的切点弦 B'C' 仍经过 A。两次投影落在同一点 H。","OP' B'C' B'P'C' PP'","P'M'B'C'"]:
        ['辅助圆','以 AP 为直径的圆经过 M、H，由割线定理得 OA · OH = OM · OP，故 H 的位置不变。','AP','',[['K',dist(A,P)/2]]]),
      '设 ⊙O 的半径为 '+r+'，OA = '+a+'。'+text.replace(/\n证明：/,'另求 OH 的长。\n证明：').replace(/(命题得证。)?$/,'\n'+end+'$1'));
  }
  if(title==='费马点与最短路'){
    const a=4+i%4,b=4+(i*3)%5,c=6+i%3;
    const M=[0,0],A=[0,live?-a:-4.2],B=polar(M,live?b:5.4,150),C=polar(M,live?c:6.4,30),P=[vary(1.15,.8,2.4),vary(4.7,5,7)];
    const rot=p=>turn(p,A,odd?-60:60);
    const reverse=s=>odd?s.replace(/逆?顺?时针|[BC]/g,k=>k==='B'?'C':k==='C'?'B':k==='顺时针'?'逆时针':'顺时针'):s;
    return add(fig({A,B,C,M,P,[odd?"C'":"B'"]:rot(odd?C:B),"M'":rot(M),"P'":rot(P)},
      ['三等角','从 M 看向 A、B、C，三条射线依次相隔 120°。','ABCA MA MB MC','ABCM'],
      ['任取点','连结 PA、PB、PC，考察三段长度之和。','APB PC','P'],
      ['旋转',"绕 A 顺时针旋转 60°。因 PP' = PA，P'B' = PB，三段可拼成折线 B'P'PC。","AB' AP' B'P'PC","B'P'"].map(reverse),
      ['共线',"B'、M'、M、C 顺次共线。P 与 M 重合时，折线拉直为 B'C，长度最小。","AM' B'M'MC","M'"].map(reverse)),
      text.replace(/绕A顺时针[\s\S]+/,reverse).replace('在平面内运动。','在平面内运动。已知 MA = '+a+'，MB = '+b+'，MC = '+c+'，求 PA + PB + PC 的最小值。')
        .replace(/(命题得证。)?$/,'故最小值为 '+(a+b+c)+'。$1'));
  }
}

function competitionFigures(){
  const t=v?2*v.u-1:0,n=Math.round(t*10),alt=v&&v.branch;
  function condition(s){if(v)text=text.replace('。','，'+s+'。')}
  function proof(s){text=text.split('\n').slice(0,2).join('\n')+'\n证明：\n'+s+'\n命题得证。'}
  if(title==='托勒密定理'||title==='托勒密不等式'){
    const cyclic=title==='托勒密定理',O=[0,0];
    const [A,B,C,D]=(cyclic?[v?-154:-155,-15+8*t,70-n,120+6*t]:[-165,-25-9*t,65-n,120+7*t]).map((a,i)=>polar(O,i===3&&!cyclic?8+t:5,a));
    const given='∠ABC = '+((cyclic?68:65)+n/2)+'°';
    if(alt){
      const inv=p=>lerp(B,p,22/dist(B,p)**2),X=inv(A),Y=inv(C),Z=inv(D);
      text=(cyclic?'凸四边形ABCD内接于⊙O':'在凸四边形ABCD中')+'，'+given+'。\n求证：AC·BD '+(cyclic?'=':'≤')+' AB·CD + AD·BC。\n证明：\n在射线BA、BC、BD上分别取点A\'、C\'、D\'，使BA·BA\' = BC·BC\' = BD·BD\' = 22。\n由夹角相等及两边成比例，△BA\'D\' ∽ △BDA，故A\'D\' = 22AD/(BA·BD)，另两边同理。\n'+
        (cyclic?"由共圆得∠BA'C' = ∠BCA = ∠BDA = ∠BA'D'，故A'、D'、C'共线。BD在∠ABC内部，故D'在线段A'C'上。\n":"")+
        "于是 A'C' "+(cyclic?'=':'≤')+" A'D' + D'C'，两边乘以 BA·BC·BD/22 即得所证。\n命题得证。";
      return fig({A,B,C,D,"A'":X,"C'":Y,"D'":Z,...(cyclic?{O}:{})},
        ['原图',given+'。','ABCDA BD',cyclic?'ABCDO':'ABCD',cyclic?[['O',5]]:[]],
        ['反演',"以 B 为中心，对应两点到 B 的距离之积为 22。",'',"A'C'D'"],
        ['相似',"由相似得到 A'D'、D'C' 两段的长度。","A'D'C'",''],
        ['比较',cyclic?"四点共圆，D' 在线段 A'C' 上。":"比较线段与折线，即得托勒密不等式。","A'C' AC",'']);
    }
    condition(given);
    // 以 B 为中心用同一相似变换把 D、C 送到 A、E。
    const angle=v=>Math.atan2(v[1]-B[1],v[0]-B[0])*180/Math.PI;
    const E=turn(lerp(B,C,dist(B,A)/dist(B,D)),B,angle(A)-angle(D));
    return fig(cyclic?{A,B,C,D,E,O}:{A,B,C,D,E},
      ['四边形',cyclic?'四边形 ABCD 内接于 ⊙O。':'取四点不共圆的凸四边形 ABCD。','ABCDA',cyclic?'ABCDO':'ABCD',cyclic?[['O',5]]:[]],
      ['对角线','连结 AC、BD，观察 ∠DBC。','AC BD',''],
      ['相似构造','作 ∠ABE = ∠DBC，使 △ABE ∽ △DBC。','ABEA DBCD','E'],
      [cyclic?'共线取等':'比较折线',cyclic?'△EBC ∽ △ABD，且 E 在线段 AC 上，故 AE + EC = AC。':'△EBC ∽ △ABD。此图中 E 偏离 AC，折线 AEC 比 AC 长。','AEC','E']);
  }
  if(title==='欧拉线'||title==='九点圆'){
    const A=[2+.65*t,0],B=[0,8+n/10],C=[10,B[1]],D=foot(A,B,C),E=foot(B,C,A),H=meet(A,D,B,E);
    condition('BC = 10，△ABC的面积为'+(40+n/2));
    const M=mid(B,C),N=mid(C,A);
    if(title==='欧拉线'){
      const O=center(A,B,C),G=meet(A,M,B,N),P=lerp(O,G,3);
      if(alt){
        const K=lerp(A,O,2);
        proof('作外接圆的直径AK，则BK ⟂ AB，CK ⟂ AC，故BK ∥ CH，CK ∥ BH。\n四边形BHCK的对角线BC、HK互相平分于M。于是AM同时是△AHK的中线。\n因AG = 2GM，G也是△AHK的重心。O为AK中点，故中线HO经过G，且HG = 2GO。');
        return fig({A,B,C,O,G,H,K,M},
          ['直径','延长 AO 得到对径点 K。','ABCA AK','ABCOK',[['O',dist(A,O)]]],
          ['平行线','BH ∥ CK，CH ∥ BK。','BHCKB','H'],
          ['中点','两条对角线在 M 处互相平分。','HK AM','M'],
          ['公共重心','两个三角形共用中线 AM，重心也是同一点 G。','HO','G']);
      }
      return fig({A,B,C,M,N,O,G,P,H},
        ['中点','取 BC、CA 的中点 M、N。','ABCA','ABCMN'],
        ['重心','中线 AM、BN 交于 G，过 M、N 的中垂线交于外心 O。','AM BN OM ON','OG'],
        ['位似','延长 OG 至 P，使 GP = 2OG。以 G 为中心，按 −2 倍位似将 M、N、O 送到 A、B、P。','OP AP BP','P'],
        ['欧拉线','AP ⟂ BC，BP ⟂ CA，故 P 与垂心 H 重合。G 将 OH 分成 1∶2。','OGH','OGH']);
    }
    const P=mid(A,B),F=foot(C,A,B),X=mid(A,H),Y=mid(B,H),Z=mid(C,H),U=mid(X,M);
    if(alt)proof("由中位线定理，A'B' ∥ NM ∥ AB，A'N ∥ B'M ∥ HC。又 HC ⟂ AB，故四边形A'B'MN为矩形。\n其对角线A'M、B'N等长且互相平分。同理考察矩形B'C'NP，故三条对角线等长且中点相同。\n以它们为直径作同一个圆。由AD ⟂ BC知D在此圆上，同理E、F也在圆上。");
    return fig({A,B,C,D,E,F,H,M,N,P,"A'":X,"B'":Y,"C'":Z,U},
      ['三条高','三条高 AD、BE、CF 交于 H，D、E、F 为垂足。','ABCA AD BE CF','ABCDEFH'],
      ['中点三角形','取三边中点 M、N、P，连成 △MNP。','MNPM','MNP'],
      alt?['两矩形',"矩形的两条对角线有同一中点且等长。","A'B'MNA' B'C'NPB' A'M","A'B'C'"]:['直径',"取 AH 的中点 A'。∠A'NM 和 ∠A'PM 都是直角，故 A'M 为外接圆的直径。","NA'P A'M","A'"],
      ['九点共圆',"取 BH、CH 的中点 B'、C'。三条直径 A'M、B'N、C'P 确定同一个圆，三个垂足也在圆上。","B'N C'P","B'C'",[['U',dist(U,M)]]]);
  }
  if(title==='三圆与根轴'){
    // 三圆对原点具有相同的幂，任意公共弦所在直线都经过原点。
    const P=[0,0],a=[-4,1.6],b=[3.5+n/10,1.6],c=[.4-1.2*t,-3.7+.3*t];
    condition('O₁O₂ = '+(75+n)/10);
    if(v)text=text.replace('必有唯一的交点。','必有唯一的交点，记为P。');
    if(alt)proof('设前两圆交于M、N。根轴为公共弦所在直线，故前两条根轴分别垂直于O₁O₂、O₂O₃，相交于一点P。\n记三圆半径为r、s、t。由根轴定义，PO₁² − r² = PO₂² − s² = PO₃² − t²。\n首尾两式相等，故P亦在第三条根轴上。');
    const radius=o=>Math.sqrt(dist(o,P)**2+8);
    function chord(u,v){
      const q=turn(v,u,90),axis=[q[0]-u[0],q[1]-u[1]],h=foot(u,P,axis);
      const r=Math.sqrt(dist(h,P)**2+8)/dist(P,axis);
      return [lerp(h,[h[0]+axis[0],h[1]+axis[1]],r),lerp(h,[h[0]+axis[0],h[1]+axis[1]],-r)];
    }
    const [M,N]=chord(a,b),[U,V]=chord(b,c),[X,Y]=chord(c,a);
    return fig({'O₁':a,'O₂':b,'O₃':c,M,N,P,U,V,X,Y},
      ['两圆相交','前两圆交于 M、N，连结圆心 O₁、O₂。','O₁O₂','O₁O₂MN',[['O₁',radius(a)],['O₂',radius(b)]]],
      ['公共弦','MN ⟂ O₁O₂。直线 MN 是对两圆的幂相等的点的轨迹。','MN','MN'],
      ['第二根轴','作 ⊙O₃。取 P 为前两条根轴的交点。','UV','O₃P',[['O₃',radius(c)]]],
      ['三线共点','P 对三圆的幂相等，故 ⊙O₃ 与 ⊙O₁ 的根轴也经过 P。','XY','P']);
  }
  if(title==='西姆松线及其逆命题'){
    const O=[0,0],[A,B,C,P]=[-40,155+n,25-n,80+5*t].map(t=>polar(O,5,t));
    const D=foot(P,B,C),E=foot(P,C,A),F=foot(P,A,B),U=mid(P,alt?A:C),V=mid(P,B);
    condition('∠BAC = '+(65+n)+'°');
    if(alt)proof('以PA、PB为直径的两圆都过F，且分别过E、D。以下取模180°的有向角。\n∠EFP ≡ ∠EAP ≡ ∠CAP，∠DFP ≡ ∠DBP ≡ ∠CBP。\n故E、F、D共线当且仅当∠CAP ≡ ∠CBP，即P在△ABC的外接圆上。');
    return fig({A,B,C,P,D,E,F,U,V,O},
      ['圆上动点','图示 P 在 △ABC 外接圆上的情形。','ABCA','ABCP',[['O',5]]],
      ['三个垂足','过 P 向三边所在直线作垂线，E 在 AC 的延长线上。','PD PE PF CE','DEF'],
      ['辅助圆',alt?'以 PA、PB 为直径作圆，两圆都过 F。':'以 PC、PB 为直径作圆。两圆都经过 D，并分别经过 E、F。',alt?'PA PB':'PC PB',alt?'F':'D',[['U',dist(U,P)],['V',dist(V,B)]]],
      ['西姆松线',alt?'比较弦 CP 所对的两个有向角。':'E、D、F 共线等价于 ∠ACP ≡ ∠ABP（模 180°），即 A、B、C、P 共圆。','FDE','DEF']);
  }
  if(title==='密克点'){
    const h=alt?5*Math.sqrt(3):9,A=[alt?5:4+t,0],B=[0,h],C=[10,h],f=(55+n)/100;
    const D=lerp(B,C,f),E=lerp(A,C,alt?1-f:.4-.06*t),F=lerp(A,B,alt?f:.65+.05*t);
    condition((alt?'△ABC为等边三角形，BD = CE = AF = ':'BD = ')+(55+n)/10+'，BC = 10');
    if(alt)text=text.replace('求证：点M亦在△CDE的外接圆上。','求证：点M亦在△CDE的外接圆上，且为△ABC的中心。').replace('命题得证。','三圆的公共点唯一，否则每对圆的另一交点F、D也应重合。绕△ABC的中心旋转120°，三圆循环互换，故M为旋转中心。\n命题得证。');
    const U=center(A,E,F),V=center(B,F,D),W=center(C,D,E),M=reflect(F,U,V);
    return fig({A,B,C,D,E,F,U,V,W,M},
      ['边上取点','D、E、F 分别在 BC、CA、AB 的内部。','ABCA','ABCDEF'],
      ['两圆相交','△AEF、△BFD 的外接圆除 F 外还交于 M。','EF FD','M',[['U',dist(U,A)],['V',dist(V,B)]]],
      ['连结三线','连结 MD、ME、MF，利用两个圆上的同弦圆周角相加。','MD ME MF','M'],
      ['第三圆','∠DME ≡ ∠DCE（模 180°），故 △CDE 的外接圆也经过 M。','DE','M',[['W',dist(W,C)]]]);
  }
  if(title==='等角共轭与六点圆'){
    const A=[3+.5*t,0],B=[0,9],C=[10,9],P=v?[(65+n)/20,4.5-.5*t]:mid(A,lerp(B,C,1/3));
    if(v)text=text.replace('设六个垂足互异。','设六个垂足互异，BC = 10，BD = '+(65+n)/20+'。');
    const image=(a,b,c)=>reflect(P,a,lerp(b,c,dist(a,b)/(dist(a,b)+dist(a,c))));
    const Q=meet(A,image(A,B,C),B,image(B,C,A)),O=mid(P,Q);
    const feet=p=>[foot(p,B,C),foot(p,C,A),foot(p,A,B)];
    const [D,E,F]=feet(P),[X,Y,Z]=feet(Q),M=reflect(P,A,B),N=reflect(P,A,C),T=reflect(Q,A,B);
    if(alt){
      proof("取PQ中点O。在△APF、△AQF'中用正弦，得 PF·QF' = AP·AQ·sin∠PAB·sin∠QAB。\n由等角条件，两个角分别等于∠QAC、∠PAC，故 PF·QF' = PE·QE'，同理亦等于 PD·QD'。\n由中线公式，4OF² = 2PF² + 2QF² − PQ²。又 QF² = QF'² + FF'²，PQ² = FF'² + (PF − QF')²。\n代入得 4OF² = PQ² + 4PF·QF'，交换P、Q可知 OF = OF'。对其余两边同理，故六点共圆。");
      return fig({A,B,C,P,Q,O,D,E,F,"D'":X,"E'":Y,"F'":Z},
        ['等角','在顶点 A 比较关于角平分线对称的两对角。','ABCA AP AQ','ABCPQ'],
        ['垂距积','对应两组垂距的乘积相等。',"PD PE PF QD' QE' QF'","DEFD'E'F'"],
        ['中线','取 PQ 中点 O，利用三角形的中线公式。',"PQ QF OF OF'",'O'],
        ['共圆','六个垂足到 O 等距。','OD OE','',[['O',dist(O,D)]]]);
    }
    return fig({A,B,C,P,Q,D,E,F,"D'":X,"E'":Y,"F'":Z,O,M,N,"M'":T},
      ['等角共轭','从各顶点向 P、Q 引出的两条射线关于相应内角平分线对称。','ABCA AP AQ BP BQ CP CQ','ABCPQ'],
      ['两组垂足',"分别作 P、Q 在三边上的垂足 D、E、F 与 D'、E'、F'。","PD PE PF QD' QE' QF'","DEFD'E'F'"],
      ['对称点',"P 关于 AB、AC 的对称点为 M、N，Q 关于 AB 的对称点为 M'。","FM EN F'M' MAN MQN PM'","MNM'"],
      ['六点圆','取 PQ 中点 O。由对称与中位线关系，六个垂足到 O 的距离相等。','PQ OD OE OF','O',[['O',dist(O,D)]]]);
  }
}

function shortOne(){
  const [x,y,z]=(text.match(/\d+/g)||[]).map(Number),O=[0,0];
  const arc=(angle,r=5)=>polar(O,r,angle);
  const ring=(p,lines,labels,r=5)=>sketch({O,...p},lines,'O'+labels,[['O',r]]);
  switch(title){
    case '菱形对角线':
    case '双线全等':
    case '对角线等长':{
      const [A,B,C,D]=text.includes('菱形')?[[0,-3],[-5,0],[0,3],[5,0]]:
        text.includes('正方形')?[[0,0],[0,6],[6,6],[6,0]]:
        text.includes('矩形')?[[0,0],[0,6],[10,6],[10,0]]:
        text.includes('梯形')?[[2,0],[0,6],[10,6],[8,0]]:[[3,0],[0,6],[9,6],[12,0]];
      return sketch({A,B,C,D,M:meet(A,C,B,D)},'ABCDA AC BD',title==='对角线等长'?'ABCD':'ABCDM');
    }
    case '梯形中位线':{
      const u=(y-x)*(text.includes('直角')?0:text.includes('等腰')?0.5:0.25);
      const A=[u,0],B=[0,y*.58],C=[y,B[1]],D=[u+x,0];
      return sketch({A,B,C,D,E:mid(A,B),F:mid(C,D)},'ABCDA EF','ABCDEF');
    }
    case '旋转全等':{
      const B=arc(-38),C=arc(-5),a=text.includes('逆时针')?-x:x;
      return sketch({A:O,B,C,E:turn(B,O,a),F:turn(C,O,a)},'ABCA AEFA BE CF','ABCEF');
    }
    case '高线相似':{
      const A=[0,-4],B=[-2,0],C=[8,0];
      return sketch({A,B,C,D:O},'ABCA AD','ABCD');
    }
    case '斜边中线':return sketch({A:[-x/2,0],B:[x/2,0],C:arc(-111,x/2),M:O},'ABCA CM','ABCM');
    case '等腰三线合一':return sketch({A:[0,-7],B:[-5,0],C:[5,0],D:O},'ABCA AD','ABCD');
    case '角平分线':{
      const B=arc(142,x),C=arc(58,y);
      return sketch({A:O,B,C,D:lerp(B,C,x/(x+y))},'ABCA AD','ABCD');
    }
    case '等腰底角':return sketch({A:O,B:arc(90+x/2),C:arc(90-x/2)},'ABCA','ABC');
    case '中位线推论':{
      const A=text.includes('等边')?[5,-5*Math.sqrt(3)]:text.includes('等腰')?[5,-7]:
        text.includes('钝角')?[3,-3]:text.includes('直角')?[3.6,-4.8]:[3,-7];
      const B=O,C=[10,0];
      return sketch({A,B,C,D:mid(A,B),E:mid(A,C)},'ABCA DE','ABCDE');
    }
    case '垂直平分线':return sketch({A:[-.6*x,0],B:[.6*x,0],M:[0,-.8*x],N:[0,-x],T:[0,.28*x]},'AB AMB NT','ABM');
    case '判定全等':
    case '两角相似':{
      const A=arc(-90-(x||55)/2,6),C=arc(-90+(x||55)/2,8),Q=[11,0];
      const copy=([u,v])=>lerp(Q,[Q[0]+u,v],x?1:.73);
      return sketch({A,B:O,C,P:copy(A),Q,R:copy(C)},'ABCA PQRP','ABCPQR');
    }
    case '同弧圆周角':return ring({A:arc(-90-x/2),B:arc(-90+x/2),C:arc(106)},'AOBCA','ABC');
    case '相交弦':{
      const A=arc(-145),B=arc(26),C=arc(-48),D=arc(94);
      return ring({A,B,C,D,M:meet(A,B,C,D)},'AB CD AC BD','ABCDM');
    }
    case '直径圆周角':return ring({A:[-5,0],B:[5,0],C:arc(-66)},'ABCA','ABC');
    case '弦心距':{
      const h=Math.sqrt(x*x-y*y/4);
      return ring({A:[-y/2,-h],B:[y/2,-h],C:arc(43,x),E:[0,-h]},'AB EOC','ABCE',x);
    }
    case '扇形弧长':return ring({A:arc(-35-x/2,y),B:arc(-35+x/2,y)},'AOB','AB',y);
    case '圆内接四边形':return ring({A:arc(111),B:arc(-90-x),C:arc(-90),D:arc(-90+x)},'ABCDA','ABCD');
    case '弧中点':return ring({A:arc(-151),B:arc(-29),C:arc(110),D:arc(-90)},'ACB CD','ABCD');
    case '切割线':return ring({A:[3,-4],B:[4,3],C:[1.4,4.8],P:[25/3,0]},'OAPC','ABCP');
    case '最短路径':return sketch({A:[2,-3],B:[9,-4],C:O,D:[11,0],P:[6,0],E:[2,3]},'CD APB AE EP EB','ABCDEP');
    case '勾股求值':return sketch({A:[0,-y],B:[z,0],C:O},'ABCA','ABC');
    case '面积比':return sketch({A:[4,-6],B:O,C:[9,0],D:[9*x/(x+y),0]},'ABCA AD','ABCD');
    case '重心分线':{
      const A=[-.28*x,-.96*x],B=[-.7*x,0],C=[.7*x,0];
      return sketch({A,B,C,D:O,M:lerp(A,O,2/3)},'ABCA AD','ABCDM');
    }
  }
}

function shortTwo(){
  const [x,y,z]=(text.match(/\d+/g)||[]).map(Number),o=[0,0],u=[8,0],v=[3,-5];
  switch(title){
    case '尺规角平分':
    case '平分角作图':{
      const C=polar(o,8,-60),E=mid(o,u),F=mid(o,C),M=lerp(o,mid(E,F),2);
      if(title==='尺规角平分')return sketch({A:o,B:u,M:C,E:M,X:E,Y:F},'MAB AE','MABE',[['A',4],['X',4],['Y',4]]);
      return sketch({A:o,B:u,C,E,F,M},'BAC AM','ABCEFM',[['A',4],['E',4],['F',4]]);
    }
    case '尺规圆心':
    case '垂分求圆心':{
      const [a,b,c]=text.includes('等边')?[-90,150,30]:text.includes('等腰')?[-90,138,42]:
        text.includes('钝角')?[-76,-167,-15]:text.includes('直角')?[-66,180,0]:[-73,154,33];
      const A=polar(o,6,a),B=polar(o,6,b),C=polar(o,6,c);
      // 直角三角形以 BC 为直径，外心恰好落在 BC 中点。
      const axis=(p,q)=>polar(o,7.1,(p+q)/2);
      const X=axis(a,b),Y=axis(b,c);
      return sketch({A,B,C,O:o,X,Y,U:lerp(o,X,-1),V:lerp(o,Y,-1)},'ABCA XU YV','ABCO',[['O',6]]);
    }
    case '平行与垂直':return sketch({A:o,B:u,C:[0,4],D:[8,4],E:[3,-2],F:[3,6]},'AB CD EF','ABCDEF');
    case '角的关系':return sketch({A:o,B:u,C:[0,-8],D:polar(o,6.6,-y)},'BAC AD','ABCD');
    case '垂直与直角':return sketch({A:o,B:u,C:[0,-6]},'BAC','ABC');
    case '等边三角形':return sketch({A:polar(o,8,-60),B:o,C:u},'ABCA','ABC');
    case '同位角':return sketch({A:o,B:u,C:v,D:[10,-5],E:lerp(o,v,1.55)},'AB AE CD','ABCDE');
    case '过点作垂线':return sketch({A:o,B:u,E:v,F:[3,0]},'AB EF','ABEF');
    case '过点作平行线':return sketch({A:v,B:o,C:u,M:mid(v,o),N:mid(v,u)},'BCA MN','ABCMN');
    case '垂足':return sketch({A:v,B:o,C:u,H:[3,0]},'AH BC','ABCH');
    case '连结交点':{
      const A=o,B=[7,1],C=[6,6],D=[1,4];
      return sketch({A,B,C,D,M:meet(A,C,B,D)},'AC BD','ABCDM');
    }
    case '中点作线':return sketch({A:o,B:u,C:v,D:mid(o,u)},'AB CD','ABCD');
    case '作辅助线':return sketch({A:o,B:mid(o,u),C:u},'ABC','ABC');
    case '线段作图':return sketch({A:[-2,5.5],B:[2,5.5],O:o},'AB','ABO',[['O',4]]);
    case '简角':
    case '角度求值':
    case '给定角度':return sketch({A:polar(o,6,-(x||52)),B:o,C:u},'ABC','ABC');
    case '简边':
    case '短边求值':
    case '给定长度':
    case '连结两点':return sketch({A:o,B:[x||8,0]},'AB','AB');
    case '判定平行':return sketch({A:o,B:[7,-1],C:[1,4],D:[8,3]},'AB CD','ABCD');
    case '尺规三边':{
      const h=(x*x+z*z-y*y)/(2*x);
      return sketch({A:o,B:[x,0],C:[h,-Math.sqrt(z*z-h*h)]},'ABCA','ABC',[['A',z],['B',y]]);
    }
    case '过点作平行':return sketch({A:o,B:u,M:v,N:[3,0],E:[9,-5]},'AB NME','ABMNE');
    case '指定角':{
      const C=polar(o,8,-x),E=[5.4,0];
      return sketch({A:o,B:u,C,E,F:foot(E,o,C)},'BAC EF','ABCEF');
    }
    case '弦作垂线':return sketch({A:[-4,3],B:[4,3],O:o,M:[0,3]},'OABO OM','OABM',[['O',5]]);
    case '过点作切线':{
      const A=polar(o,4,-60),B=polar(o,4,60);
      return sketch({A,B,P:u,O:o,M:mid(o,u)},'OAPBO OP','OABP',[['O',4],['M',4]]);
    }
    case '中线作图':return sketch({A:v,B:o,C:u,D:mid(o,u)},'ABCA AD','ABCD');
    case '作垂平':return sketch({A:o,B:u,M:[4,-3],N:[4,3]},'AB MN','ABMN',[['A',5],['B',5]]);
    case '作角平分线':return sketch({A:polar(o,7,-76),B:o,C:u,E:polar(o,8,-38)},'ABC BE','ABCE');
    case '位似判定':{
      const k=y/x,shift=10;
      return sketch({A:v,B:o,C:u,"A'":[shift+3*k,-5*k],"B'":[shift,0],"C'":[shift+8*k,0]},"ABCA A'B'C'A'","ABCA'B'C'");
    }
    case '简圆':return sketch({O:o},'','O',[['O',4]]);
    case '短式内错角':{
      const C=polar(o,8,-x);
      return sketch({A:o,B:[6,0],C,D:[C[0]-6,C[1]]},'BACD','ABCD');
    }
    case '短式对顶角':{
      const A=polar(o,6,-x/2),B=polar(o,6,x/2);
      return sketch({M:o,A,B,C:lerp(o,A,-1),D:lerp(o,B,-1)},'AC BD','ABCDM');
    }
    case '短式邻补角':return sketch({A:[-8,0],B:o,C:polar(o,6,x-180),D:[5,0]},'AD BC','ABCD');
    case '短式周长':return sketch({A:o,B:[x,0],C:[x,y],D:[0,y]},'ABCDA','ABCD');
    case '短式最值':return sketch({O:o,A:[-y,0],P:[x,0]},'AP','OAP',[['O',x]]);
  }
}

function longOne(base){
  if(title!=='九点圆与十四线共点'&&title!=='内外八方与双圆')return;
  const {u,branch}=v,p={},layers=base.layers.map(([a,b,c,d,e])=>[a,b,c.slice(),d.map(r=>r.slice()),e]);
  let body=text;
  if(title==='九点圆与十四线共点'){
    const O=p.O=[0,0],angles=branch?[-90+2*u,150+4*u,-11.1+3.1*u,4.4+8.6*u]:
      [-91-2.7*u,107.8-4.2*u,29-2.5*u,128.4-12.2*u];
    angles.forEach((a,i)=>p['ABCT'[i]]=polar(O,100,a));
    const {A,B,C}=p,H=p.H=[A[0]+B[0]+C[0],A[1]+B[1]+C[1]];
    p.G=lerp(O,H,1/3);p.L=mid(H,O);
    p.I=reflect(H,B,C);p.J=reflect(H,C,A);p.K=reflect(H,A,B);
    for(const [a,b,m,n] of [['A',"A'",'X','M'],['B',"B'",'Y','N'],['C',"C'",'Z','P'],
        ['I','U','D','Q'],['J','V','E','R'],['K','W','F','S'],['T','T₂','T₁','T₃']]){
      p[b]=lerp(p[a],O,2);p[m]=mid(H,p[a]);p[n]=mid(H,p[b]);
    }
    if(branch){
      body=body.replace(/（3）把T₁[^\n]+/,'（3）分别从T、T₂向M、N、P、X、Y、Z、D、E、F、Q、R、S连线。这二十四条线段的长度平方和是否随T而变？')
        .replace(/最后，MX为直径[^\n]+/,'最后，L是MX的中点。由中线定理，TM² + TX² = 2TL² + r²/2。其余五对同理，所以从T出发的十二条线段的长度平方和为 12TL² + 3r²。\n对T₂也作同样计算。因O为TT₂的中点，TL² + T₂L² = 2OL² + 2r²。又OL = OH/2，故总和为 30r² + 6OH²，与T的位置无关。');
      layers[2][2]=layers[2][2].slice(0,-1).concat(['M T X T₂ M','T L T₂']);
      layers[2][1]='六对定点都以 L 为中点。连结 T、T₂ 与 M、X，分别在两组三角形中用中线定理。';
    }
  }else{
    const start=branch?[[-54.7,-80.8],[48.9,-27.4],[86.8,4.4],[-94.8,103]]:
      [[-25.308,-96.242],[25.034,-61.819],[66.758,18.122],[-24.84,106.546]];
    const stop=branch?[[-69.1,-72.3],[55.2,-28.6],[92.2,2.1],[-91,123.9]]:
      [[-12.1,-100.3],[36.3,-54.2],[63.8,33],[-43.9,107.1]];
    start.forEach((a,i)=>p['ABCD'[i]]=lerp(a,stop[i],u));
    for(let i=0;i<4;i++){
      const x=p['ABCD'[i]],y=p['BCDA'[i]],k='MNPQ'[i],t=k.toLowerCase();
      for(const s of [-1,1]){
        const a=turn(y,x,s*90),b=turn(x,y,-s*90);
        p[t+(s+2)]=a;p[t+(s+3)]=b;p[s<0?k:k+"'"]=mid(a,y);
      }
    }
    const {A,B,C,D,M,N,P,Q}=p,[m,n,h,q]=["M'","N'","P'","Q'"].map(k=>p[k]);
    p.E=mid(A,C);p.F=mid(B,D);p.I=mid(A,B);p.J=mid(B,C);p.K=turn(p.I,p.E,90);
    p.U=mid(M,P);p.V=mid(N,Q);p.X=meet(M,P,N,Q);p["X'"]=meet(m,h,n,q);
    p.Y=meet(M,P,m,h);p.Z=meet(N,Q,n,q);
    p.o1=mid(p.E,p.F);p.o2=mid(p.Y,p.Z);
    for(const [i,keys] of [['M','P','X','Y'],['N','Q','X','Z'],["M'","P'","X'",'Y'],["N'","Q'","X'",'Z']].entries()){
      const a=p[keys[0]],b=p[keys[1]],proj=k=>p[k][0]*(b[0]-a[0])+p[k][1]*(b[1]-a[1]);
      keys.sort((l,r)=>proj(l)-proj(r));layers[2][2][i]=keys[0]+' '+keys[3];
    }
    layers[3][3]=[['o1',dist(p.E,p.F)/2],['o2',dist(p.Y,p.Z)/2]];
    if(branch){
      body=body.replace("连心线与XX'的位置关系。","$&\n（3）设两圆的圆心距为 d > 0。试用 EF、YZ 和 d 表示公共弦 XX' 的长。")
        .replace("则连心线垂直平分XX'。","$&\n令 a = EF/2，b = YZ/2，取从第一圆心指向第二圆心的数轴，以第一圆心为原点。设公共弦中点的坐标为 t，半弦长为 h。\n由勾股定理，t² + h² = a²，(d − t)² + h² = b²。相减得 t = (d² + a² − b²)/(2d)，故 XX' = 2√(a² − t²)。");
      layers[3][2].push('o1 X o2');
      layers[3][1]="连结两圆心与 X。两个直角三角形共用半弦，勾股等式相减可求弦中点的位置。";
    }
  }
  return {...base,p,layers,text:body};
}

function longTwo(base){
  const quad=title==='四圆共点与牛顿线';
  if(!quad&&title!=='六条西姆松线与两重九点圆')return;
  const layers=JSON.parse(JSON.stringify(base.layers)),p={},d=2*v.u-1,b=v.branch;
  const [l,m,n,k]=layers.map(row=>row[2]);
  const orth=(a,b,c,o)=>a.map((x,i)=>x+b[i]+c[i]-2*o[i]);
  function span(s){
    const keys=s.split(' ');let r=-1,t;
    for(const i of keys)for(const j of keys){
      const a=dist(p[i],p[j]);if(a>r){r=a;t=i+' '+j}
    }
    return t;
  }
  let ask,proof;
  if(quad){
    const A=[0,0],B=[100,0],C=b?[82.5+3*d,98.3-10*d]:[117+5*d,73+4*d],
      D=b?[26.6-d,64.7-9*d]:[-25-d,138+12*d];
    const E=meet(A,B,C,D),F=meet(A,D,B,C);
    const triples=[[A,D,E],[B,C,E],[A,B,F],[C,D,F]];
    triples.forEach(([a,c,e],i)=>{
      const o=p['o'+i]=center(a,c,e);
      p['H'+'₁₂₃₄'[i]]=orth(a,c,e,o);
      layers[i>>1][3][i%2][1]=dist(o,a);
    });
    const M=reflect(E,p.o0,p.o1),X=mid(A,C);
    Object.assign(p,{A,B,C,D,E,F,M,X,Y:mid(B,D),Z:mid(E,F),U:reflect(p['H₁'],A,D),V:reflect(p['H₁'],D,E)});
    [A,B,C,D].forEach((a,i)=>{
      const h=p['ABCD'[i]+'₁']=foot(M,a,[B,C,D,A][i]);
      p['PQRS'[i]]=lerp(M,h,2);
    });
    p.t=foot(X,p.P,p.Q);p.t1=foot(X,p['A₁'],p['B₁']);
    [A,B,C,D,E,F].forEach((a,i)=>p['p'+'abcdef'[i]]=foot(a,p.P,p.Q));
    l.splice(1,4,...['A B E A₁','B C F B₁','C D E C₁','A D F D₁'].map(span));
    m[m.length-1]=span('A₁ B₁ C₁ D₁ t1');
    n[n.length-1]=span('P Q R S H₁ H₂ H₃ H₄ t');
    k[k.length-1]=span('X Y Z t t1');
    ask='求平面上一点，使它到P、Q、R、S的距离平方和最小，说明它与直线XY的位置关系。';
    proof='从任意一点向P、Q、R、S连线。由中线长公式，四个距离的平方和等于该点到PS、QR两中点的距离平方和的两倍再加（PS²＋QR²）/2。再用一次中线长公式，原式便是该点到两中点所连线段中点的距离平方的四倍加上定值。故唯一的极小点恰是上述公共射影，即直线XY与 l 的交点。';
    if(b)layers[3][1]='两次使用中线长公式可知，牛顿线与反射点所在直线的交点使四个距离的平方和最小。';
  }else{
    const O=p.O=[0,0],keys='ABC';
    const angles=b?[-110.1+2.8*d,116.3+0.1*d,41.7-2*d,-149-d,-45.3-0.3*d,-14.6+0.6*d]
      :[-83.4-1.7*d,127.5+2.9*d,48.35-1.5*d,-33.3+1.5*d,-173.9-2.6*d,-114.9+1.5*d];
    angles.forEach((a,i)=>p['ABCPQR'[i]]=polar(O,100,a));
    const {A,B,C,P}=p,H=p.H=orth(A,B,C,O),N=p.N=mid(O,H);
    const sides=[[B,C],[C,A],[A,B]];
    sides.forEach(([a,c],i)=>{p['DEF'[i]]=foot(H,a,c);p['MLK'[i]]=mid(a,c)});
    for(const t of 'APQR')p[t+"'"]=lerp(O,p[t],-1);
    p.S=reflect(H,A,B);p["S'"]=reflect(H,A,C);p.I=reflect(P,A,B);p.J=reflect(P,A,C);
    const ext=['B C','C A','A B'];
    for(let i=0;i<3;i++){
      const x='XYZ'[i],sets=['',"'"].map(tag=>{
        const a='PQR'[i]+tag,u='₁₂₃'[i]+tag;
        const f=sides.map(([r,s],h)=>{
          const t=keys[h]+u;ext[h]+=' '+t;p[t]=foot(p[a],r,s);return t;
        });
        return f;
      });
      const [r,s]=sets;
      p[x]=meet(p[r[0]],p[r[1]],p[s[0]],p[s[1]]);
      sets.forEach((f,j)=>m[21+2*i+j]=span(f.join(' ')+' '+x));
    }
    m.splice(0,3,...ext.map(span));n[n.length-2]=span('I H J');
    const {X,Y,Z}=p,T=p.T=orth(X,Y,Z,N);p.o2=mid(T,N);
    [[Y,Z],[Z,X],[X,Y]].forEach(([a,c],i)=>{
      const x='XYZ'[i];p['UVW'[i]]=mid(a,c);
      p['f'+x]=foot(T,a,c);p[x+"'"]=reflect(T,a,c);
      k[i]=span(['Y Z','Z X','X Y'][i]+' f'+x);
    });
    ask='只用OA、XY、YZ、ZX的长度，判定⊙N与过U、V、W的圆有几个公共点。';
    proof='记ρ＝OA/2。以N为原点，取X、Y、Z三个位置向量之和所指的点。从X到该点的向量是Y、Z两个位置向量之和，因NY＝NZ，它垂直于YZ。同理其余两高也过该点，故此点即T。展开平方得NT²＝9ρ²−XY²−YZ²−ZX²。两圆的圆心距为NT/2，半径之差为ρ/2，半径之和为3ρ/2。由三角不等式及三点互异知NT＜3ρ。故三边平方和小于、等于或大于8ρ²时，两圆分别相交、内切或内含。等号对应直角三角形，已由题设排除。';
    if(b)layers[3][1]='比较 NT 与 OA 的一半，就能判定两重九点圆的位置关系。';
  }
  const out=b?text.replace('证明：','（4）'+ask+'\n证明：').replace('命题得证。',proof+'\n命题得证。'):text;
  return {...base,p,layers,text:out};
}

  if(base){
    if(!v)return base;
    const model=longOne(base)||longTwo(base);
    // 长证明的计算问和作图共用同一条基准线段。只缩放整个欧氏平面。
    const q=4+Math.floor(13*v.u),p=model.p;
    let origin='O',end='A',unit=2*q;
    const add=(problem,answer)=>{
      model.text=model.text.replace('\n证明：','\n'+problem+'\n证明：').replace('命题得证。',answer+'\n命题得证。');
    };
    if(title==='九点圆与十四线共点'){
      model.text=model.text.replace('半径为 r。','半径为 r = '+unit+'。')
        .replace('恒为 6r²','恒为 6r² = '+(6*unit*unit))
        .replace('30r² + 6OH²，与','30r² + 6OH² = '+(30*unit*unit)+' + 6OH²，与');
    }else if(title==='内外八方与双圆'){
      origin='E';end='F';
      add('若 EF = '+unit+'，求四边形EUFV的面积。','正方形EUFV的对角线为EF，故面积为 EF²/2 = '+(2*q*q)+'。');
    }else if(title==='四圆共点与牛顿线'){
      const [i,j]=[[0,1],[1,2],[2,3],[0,3],[0,2],[1,3]][q%6];
      origin='ABCD'[i]+'₁';end='ABCD'[j]+'₁';unit=q;
      const line=origin+end,img='PQRS'[i]+'PQRS'[j];
      add('若 '+line+' = '+q+'，求 '+img+' 的长。','以M为中心放大两倍，线段'+line+'的像是'+img+'，故 '+img+' = '+(2*q)+'。');
    }else{
      unit=4*q;
      const area=v.branch;
      add('若 OA = '+unit+'，求这两个九点圆的'+(area?'面积差':'周长之和')+'。','两圆半径分别为 '+2*q+' 和 '+q+'，故'+(area?'面积之差为 '+3*q*q:'周长之和为 '+6*q)+'π。');
    }
    const ratio=unit/dist(p[origin],p[end]);
    for(const name of Object.keys(p))p[name]=p[name].map(x=>x*ratio);
    for(const layer of model.layers)for(const ring of layer[3])ring[1]*=ratio;
    return model;
  }
  return brief?shortOne()||shortTwo():angleFigures()||triangleFigures()||motionFigures()||competitionFigures();
}

// 识别配套的几何规则。完整导出再导入或仅修改字数、首选、概率时仍可用。
// 草稿和改过的词级规则由普通模板引擎按原稿执行，不能擅自改写。
const geoSupport=new WeakMap();
let geoDictionary;
function geoEligible(book,title,source){
  if(!book.cfg.geometry||book.lines)return false;
  const d=book.data;
  if(!geoDictionary)geoDictionary=book.type==='geometry'?d:C.parse(standard('geometry'));
  if(!geoSupport.has(d)){
    const key=a=>JSON.stringify([a.words,a.groups,a.forms,a.frames,a.tables]);
    geoSupport.set(d,d===geoDictionary||key(d)===key(geoDictionary));
  }
  return geoSupport.get(d)&&(!title||geoDictionary.seq.some(q=>q.name===title&&q.body===source));
}
const geoABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function geoName(t,abc){
  return t.replace(/Rt(?=△)|[A-Z]/g,k=>k.length===2?k:abc[k.charCodeAt(0)-65]);
}
// 整组交换，保持映射一一对应。撇号和下标留在对应点上，O、H、I 等优先沿用惯例。
function geoAlphabet(raw,previous,short=false,keys='',dense=false){
  const quad=/形ABCD/.test(raw);
  const names=Array.from(new Set(raw.replace(/Rt△/g,'△').match(/[A-Z]/g)||[])).join('');
  const tri=/△(?:ABC|PQR)|三角形ABC/.test(raw);
  const paired=!tri&&names.includes('A')&&names.includes('B')&&names.includes('C')&&names.includes('D');
  const main=quad||paired?['ABCDPQRS','ABCDEFGH','ABCDKLMN']:tri?['ABCPQR','ABCDEF','ABCKLM']:['ABPQ','ABCD','ABMN','ABEF'];
  const aux=dense?['PQRSWXYZ','DEFIJK','XYZUVW','MNPKLJ','EFJK','MNKL']:
    quad||paired?['EFGHKLMN','EFGHPQRS','MNEF','MNKL','MNPQ','PQKL','PQ']:
    ['DEFKLM','DEFPQR','DEFLMN','EFKJ','EFMN','EFPQ','MNKL','MNPQ','PQKL','PQ'];
  const exchange=(abc,k)=>{
    const n=k.length/2;
    return abc.replace(/[A-Z]/g,a=>k.includes(a)?k[(k.indexOf(a)+n)%k.length]:a);
  };
  let choice=geoABC,cost=Infinity;
  const order=names==='O'?['OM','ON','OP']:['',...main,...aux];
  const shift=Math.floor(Math.random()*order.length);
  for(let i=0;i<order.length;i++){
    const key=order[(i+shift)%order.length];
    const abc=key?exchange(geoABC,key):geoABC;
    const move=geoName(names,abc);
    if(move===names&&(previous.length===0||key))continue;
    const shown=geoName(raw,abc);
    const repeated=previous.findIndex(q=>q.text===shown);
    const same=previous.findIndex(q=>geoName(names,q.abc||geoABC)===move);
    const visible=keys&&geoName(keys,abc);
    let score=(same<0?0:40/(same+1))+i/order.length;
    if(repeated>=0)score+=repeated<2?400:repeated<5?100:32/(repeated+1);
    if(visible&&previous.slice(0,2).some(q=>q.labels===visible))score+=180;
    if(quad&&!/形(?:ABCD|PQRS)/.test(shown))score+=2;
    if(tri&&!/△(?:ABC|PQR)/.test(shown))score+=5;
    if(dense&&geoName('GHI',abc)!=='GHI')score+=5;
    if(!short&&!dense&&/△ABC|形ABCD/.test(raw)&&!/(?:△ABC|形ABCD)/.test(shown))score+=.34;
    if(score<cost){cost=score;choice=abc}
    if(short&&score<1)break;
  }
  return choice;
}
// 同一变换作用于点坐标、圆心、折线、说明和点名。以刚体旋转保留所有角和距离。
function geoTransform(plate,abc,angle){
  const f=t=>geoName(t,abc),cos=Math.cos(angle),sin=Math.sin(angle),p={};
  for(const k of Object.keys(plate.p)){
    const [x,y]=plate.p[k];
    p[f(k)]=[cos*x-sin*y,sin*x+cos*y];
  }
  const layers=plate.layers.map(([a,b,paths,rings,keys])=>[f(a),f(b),paths.map(f),rings.map(([k,r])=>[f(k),r]),f(keys)]);
  return {p,layers,flip:plate.flip};
}
function geoVariantText(text,branch){
  const lines=text.trim().replace(/\n{2,}/g,'\n').split('\n');
  // 具备全部已知点时，可从结论提取目标，重组成先给题、再证明的形式。
  const end=lines.length-2;
  if(lines[0]==='证明：'&&/^综上，/.test(lines[end])&&lines[1]&&!/求|试证/.test(lines[1])){
    const target=lines[end].slice(3),given=lines[1];
    if((target.match(/[A-Z][₀-₉]*['′]*/gu)||[]).every(k=>given.includes(k))&&!/即为|满足上述|亦为|也为|上述|从而|此时/.test(target)){
      lines.splice(0,2,given,(branch?'试证':'求证')+'：'+target,'证明：');
    }
  }
  return lines.join('\n').replace(/\b1a/g,'a').replace(/连结|连接/g,()=>branch?'连结':'连接')
    .replace(/\n综上，/g,branch?'\n综上，':'\n由此可得，').replace(/。命题得证。$/,'。\n命题得证。');
}
function geometryResult(title,source){
  const previous=s.hist.filter(r=>r.order===title&&r.body===source).reverse().slice(0,8);
  const current=s.trial||s.hist[s.pos];
  if(current&&current.order===title&&current!==previous[0])previous.unshift(current);
  const last=previous.find(r=>r.variant),plan=C.routes(source);
  const route=plan?(last?(last.variant.route+1)%plan.count:Math.floor(Math.random()*plan.count)):0;
  const body=plan?plan.expand(route):source;
  const branch=last?1-last.variant.branch:Math.floor(Math.random()*2);
  // 一次抽取整条条件链。重抽时绝不拆开已绑定的角度、互补角、边长与面积。
  const signature=t=>String(t.match(/\d+(?:\.\d+)?°?/g)||[]);
  const used=previous.map(r=>r.variant?r.variant.signature:signature(r.text));
  let raw='',best=-Infinity;
  for(let i=0;i<12;i++){
    const a=rendered(body,Math.random,title),key=signature(a),n=used.indexOf(key);
    const score=n<0?12:n;
    const known=Number((a.match(/∠BAC\s*[＝=]\s*(\d+)°/)||[])[1]);
    const near=title==='垂心与辅助圆'&&known<30||title==='斜边上的高'&&(known<15||known>75);
    if(score-(near?9:0)>best){best=score-(near?9:0);raw=a}
    if(near)continue;
    if(n<0||!key||i===1&&(geoBases[title]||key==='90'||key==='120,120,120'))break;
  }
  // 让相邻的自由构造有可见的变化，又不越过各题的非退化范围。
  const u=last?(last.variant.u+.27+Math.random()*.46)%1:Math.random();
  const variant={u,branch,route,signature:signature(raw)};
  const plate=geometryPlate(title,raw,false,variant,geoBases[title]);
  if(!plate)throw Error('没有找到此题的作图规则。');
  const prose=geoVariantText(geoQuestions(title,plate,variant),branch);
  const keys=plate.layers.map(l=>l[4]).join(' ');
  const abc=geoAlphabet(prose,previous,false,keys,!!geoBases[title]),labels=geoName(keys,abc);
  const angle=title==='四边形平移'||title==='周长定值'?0:(branch?1:-1)*(.05+Math.random()*.28);
  const framed=s.data.frames.some(f=>!f.scope||f.scope===title);
  return {text:geoName(prose,abc),order:title,body:source,framed,plate:geoTransform(plate,abc,angle),variant,abc,labels};
}
// 随机模式逐题换名，不改变字符个数和题目边界。只在点开看图时计算该题的坐标。
function varyShortFigures(r){
  const out=[],chosen=new Map();
  let end=0;
  for(const part of r.figures){
    const raw=r.text.slice(part.from,part.to),last=chosen.get(part.title);
    const abc=geoAlphabet(raw,last?[last]:[],true);
    const text=geoName(raw,abc);
    chosen.set(part.title,{text,abc});
    part.abc=abc;part.angle=(Math.random()-.5)*.56;
    out.push(r.text.slice(end,part.from),text);
    end=part.to;
  }
  r.text=out.join('')+r.text.slice(end);
}
function geoShortPlate(part,text){
  if(!part.abc)return geometryPlate(part.title,text,true);
  const inverse=geoABC.replace(/[A-Z]/g,k=>geoABC[part.abc.indexOf(k)]);
  const base=geometryPlate(part.title,geoName(text,inverse),true);
  return base&&geoTransform(base,part.abc,part.angle);
}

// 从同一构造交换已知量和待求量。已知值由图中同一组参数反推。
function geoQuestions(title,plate,v){
  const text=plate.text;
  const result=(given,ask,steps)=>given+'\n'+ask+'\n解：'+steps;
  const [x,y]=(text.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
  const angle=s=>Number((text.match(new RegExp('∠'+s+'\\s*[＝=]\\s*(\\d+)°'))||[])[1]);
  const side=k=>Number((text.match(new RegExp(k+'\\s*[＝=]\\s*(\\d+)'))||[])[1]);
  const a=side('AB'),b=side('BC');
  if(v.branch){
    switch(title){
    case '内错角与延长线':
      return result('点E、F分别在线段AB、CD内部，A、C在直线EF同侧。延长EF至M，已知 ∠AEF = ∠CFM = '+x+'°。','试判定 AB 与 CD 的位置关系，并求 ∠CFE。','∠EFD 与 ∠CFM 是对顶角，故 ∠EFD = ∠AEF。由内错角相等可知 AB ∥ CD。\n又 ∠CFE 与 ∠CFM 互补，故 ∠CFE = '+(180-x)+'°。');
    case '对顶角与平分线':
      return result('直线AB、CD交于M。作∠AMC的平分线ME，延长EM至F。已知 ∠BMF = '+x/2+'°。','求 ∠CMB，并判断 MF 是否平分 ∠BMD。','∠AME = ∠BMF = '+x/2+'°，故 ∠AMC = '+x+'°，∠CMB = '+(180-x)+'°。\n由对顶角相等，∠FMD = ∠EMC = ∠BMF，故 MF 平分 ∠BMD。');
    case '同位角与补角':
      return result('射线AB、CD同向且平行，延长AC至E，∠ACD = '+(180-x)+'°。','求 ∠BAC 和 ∠DCE。','因 CA 与 CE 方向相反，∠DCE = 180° − ∠ACD = '+x+'°。两直线平行，同位角相等，故 ∠BAC 也为 '+x+'°。');
    case '同旁内角的平分线':
      return result('B、D在直线AC同侧，∠BAC、∠ACD的平分线交于M，且 AM ⊥ CM，∠MAC = '+x/2+'°。','求 ∠ACD，并证明 AB ∥ CD。','在直角△AMC中，∠ACM = '+(90-x/2)+'°，故 ∠ACD = '+(180-x)+'°。\n又 ∠BAC = '+x+'°。同旁内角之和为180°，故 AB ∥ CD。');
    case '邻补角的平分线':
      return result('延长BA至D，在直线BD同侧作射线AC、AE、AF。AE平分∠BAC，AF在∠CAD内部且垂直于AE。已知 ∠BAE = '+x/2+'°。','判断 AF 是否平分 ∠CAD。','∠CAF = 90° − ∠EAC = '+(90-x/2)+'°。又 ∠CAD = 180° − 2∠BAE = '+(180-x)+'°。\n因此 ∠CAF 恰等于 ∠CAD 的一半，结论成立。');
    case '平行截线与等腰':
      return result('在△ABC中，D是BC上一点，过D作DE ∥ AB交AC于E。已知 AE = DE，延长ED至F，∠ADF = '+(180-x)+'°。','求 ∠BAC，并判断 AD 是否平分它。','∠ADE = '+x+'°。由等边对等角得 ∠DAE = ∠ADE，且 ∠BAD = ∠ADE。\n因此 AD 平分 ∠BAC，∠BAC = '+(2*x)+'°。');
    case '平行线与垂线':
      return result('AB ∥ CD，B、D 在 AC 异侧。延长AC至E，在∠DCE内部作 CF ⊥ CD。已知 ∠FCE = '+(90-x)+'°。','求 ∠BAC。','∠DCE = 90° + ∠FCE = '+(180-x)+'°，故 ∠ACD = '+x+'°。两直线平行，内错角相等，故 ∠BAC = '+x+'°。');
    case '圆内接四边形的外角':
      return result('凸四边形ABCD中，延长BC至E，已知 ∠DCE = ∠BAD = '+x+'°。','证明 A、B、C、D 共圆，并求 ∠BCD。','由邻补角得 ∠BCD = '+(180-x)+'°，于是 ∠BAD + ∠BCD = 180°。由圆内接四边形判定定理，四点共圆。');
    case '切线与圆周角':
      return result('AB是⊙O的一条弦，点C在优弧AB上，∠ACB = '+(90-x)+'°。过A作射线AT，使T与O在直线AB异侧，且 ∠TAB = ∠ACB。','证明 AT 与 ⊙O 相切。','劣弧AB所对的圆心角 ∠AOB = '+(180-2*x)+'°。由 OA = OB 得 ∠OAB = '+x+'°。\n∠OAT = ∠OAB + ∠BAT = 90°，故 AT 为切线。');
    case '斜边上的高':{
      const q=angle('BAC');
      return result('在Rt△ABC中，∠ACB = 90°，CD是斜边AB上的高，∠BCD = '+q+'°。','求 ∠BAC，并证明 △ACD ∽ △CBD。','∠ABC = 90° − ∠BCD = '+(90-q)+'°，故 ∠BAC = '+q+'°。\n又 ∠ADC = ∠CDB = 90°，两角对应相等，故所证两三角形相似。');
    }
    case '垂心与辅助圆':
      return result('锐角△ABC的高BE、CF交于H，已知 ∠BHC = '+(180-x)+'°。','求 ∠BAC，并证明 A、E、H、F 共圆。','因 ∠AEH = ∠AFH = 90°，E、F同在以AH为直径的圆上。\n又 ∠EHF = ∠BHC。由圆内接四边形对角互补，∠BAC = 180° − ∠EHF = '+x+'°。');
    case '矩形周长与面积':
      return result('矩形ABCD的周长为'+2*(a+b)+'，BC 比 AB 长'+(b-a)+'。','求两条邻边的长及矩形的面积。','由 AB + BC = '+(a+b)+'，BC − AB = '+(b-a)+'，解得 AB = '+a+'，BC = '+b+'。\n所以矩形面积为 '+a*b+'。');
    case '勾股与周长':{
      const z=side('AC'),c=Math.round(Math.hypot(z,b));
      return result('在Rt△ABC中，∠ACB = 90°，AB = '+c+'，BC = '+b+'。','求 AC 的长、三角形的周长和面积。','由勾股定理得 AC² = '+c+'² − '+b+'² = '+z*z+'，所以 AC = '+z+'。\n故周长为 '+(c+z+b)+'，面积为 '+z*b/2+'。');
    }
    case '梯形面积':{
      const d=side('AD'),h=side('AE'),m=(d+b)/2;
      return result('在梯形ABCD中，AD ∥ BC，面积为'+m*h+'。作 AE ⊥ BC 于 E，AE = '+h+'，AD = '+d+'。M、N 分别是 AB、CD 的中点。','求 MN 和 BC。','由梯形的面积等于中位线长乘高，得 MN = '+m*h+' ÷ '+h+' = '+m+'。\n故 BC = 2MN − AD = '+b+'。');
    }
    case '正方形周长':
      return result('在正方形ABCD中，对角线AC与BD的长度之和为 '+2*a+'√2。','求正方形的周长与面积。','两条对角线等长，故 AC = '+a+'√2。由 AC² = 2AB² 得 AB = '+a+'。\n周长为 '+4*a+'，面积为 '+a*a+'。');
    case '周长定值':
      return result('P 为线段AB的内点，在AB两侧分别作正方形APDE、PBFG。两个正方形的周长之和为'+4*a+'。','求 AB，并确定两正方形面积之和的最小值。','由 4AP + 4PB = '+4*a+' 得 AB = '+a+'。\n又 AP² + PB² = [AB² + (AP − PB)²] ÷ 2，故当 P 为 AB 中点时取最小值 '+a*a/2+'。');
    case '圆上动点最值':
      return result('点A在⊙O外，P在⊙O上移动。AP的最大值为'+(y+x)+'，最小值为'+(y-x)+'。','求 OA 与圆的半径。','设半径为 r。由三角不等式，AP 的上下界为 OA + r 和 OA − r，在直线 AO 与圆的两个交点处分别取到。\n两式相加、相减可得 OA = '+y+'，r = '+x+'。');
    case '弦长的最大值':
      return result('⊙O中最长的弦长为'+(2*x)+'，A、B为圆上两点。','求半径，并说明 AB 何时取到最大值。','由 AB ≤ OA + OB，且仅当 O 在线段 AB 上时取等号，故最长弦为直径，半径为 '+x+'。');
    case '正方形折线最短':
      return result('点P在正方形ABCD的对角线BD上移动，已知 AP + CP 的最小值为 '+a+'√2。','求正方形面积，并确定 P 的取值位置。','由 AP + CP ≥ AC，等号恰在 P 与两对角线交点 M 重合时成立。\n故 AC = '+a+'√2，正方形面积为 AC² ÷ 2 = '+a*a+'。');
    }
  }
  return text;
}

// 试读使用规范作图，生成后按历史记录复现同一构造。
const syncDiagram=(()=>{
  const dlg=$('pDiagram'),open=$('pdOpen');
  dlg.innerHTML='<div class="row pdHead"><h2 id="pdTitle"></h2><div id="pdPager" hidden><button type="button" id="pdPrev" aria-label="上一题">'+mark('left')+'</button><span id="pdIndex" aria-live="polite"></span><button type="button" id="pdNext" aria-label="下一题">'+mark('right')+'</button></div><button type="button" class="square" aria-label="关闭几何图" id="pdClose">'+mark('close')+'</button></div>'+
    '<div id="pdStage" role="group" aria-label="逐层作图"></div>'+
    '<div id="pdBoard" tabindex="0" role="region" aria-label="几何示意图，放大后可拖动"></div>'+
    '<div class="row pdTools"><button type="button" id="pdNames" aria-pressed="true">点名</button><span id="pdSize"></span><div class="actions"><button class="square" type="button" id="pdOut" aria-label="缩小">−</button><button id="pdFit" type="button" title="恢复全图">100%</button><button class="square" type="button" id="pdIn" aria-label="放大">+</button></div></div>'+
    '<p id="pdNote" aria-live="polite"></p>';
  const board=$('pdBoard'),levels=[1,1.5,2.25,3.5,5];
  let plate,record,mirror,stage,zoom,drag;
  const names=s=>s.trim().split(/\s+/).filter(Boolean);
  function drawPlate(){
    const w=Math.max(1,board.clientWidth),h=Math.max(1,board.clientHeight),z=levels[zoom];
    const W=Math.round(w*z),H=Math.round(h*z),p=plate.p;
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    function include([x,y],r=0){
      x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r);
    }
    for(const v of Object.values(p))include(v);
    for(const l of plate.layers)for(const [k,r] of l[3])include(p[k],r);
    const small=w<480,gap=small?26:34;
    const k=Math.max(.01,Math.min((W-gap*2)/(x1-x0),(H-gap*2)/(y1-y0)));
    const xy=t=>[W/2+(p[t][0]-(x0+x1)/2)*k*(mirror?-1:1),H/2+(p[t][1]-(y0+y1)/2)*k];
    const coords=t=>xy(t).map(v=>v.toFixed(2)).join(',');
    const ink=plate.layers.length===1?['#503395']:['#272236','#504173','#126e68','#6a2bd5'];
    const points=new Map(),strokes=[],segments=[],rings=[];
    for(let i=0;i<=stage;i++){
      const [,,paths,circles,keys]=plate.layers[i];
      const group=[];
      for(const [t,r] of circles){
        const [x,y]=xy(t);
        group.push('<circle cx="'+x+'" cy="'+y+'" r="'+r*k+'"/>');
        rings.push([x,y,r*k]);
      }
      for(const path of paths){
        const vs=names(path);
        group.push('<polyline points="'+vs.map(coords).join(' ')+'"/>');
        for(let m=1;m<vs.length;m++)segments.push([...xy(vs[m-1]),...xy(vs[m])]);
      }
      for(const t of names(keys))points.set(t,i);
      const width=(i===stage?1.85:i===0?1.4:1.15)*(small ? 0.84 : 1);
      strokes.push('<g fill="none" stroke="'+ink[i]+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+width+'" opacity="'+(i===stage?1:.74)+'">'+group.join('')+'</g>');
    }
    const dots=[],captions=[],labels=[];
    const marked=Array.from(points,([t,n])=>[...xy(t),t,n]);
    const size=small&&!zoom?13:small?15:17;
    // 为文字选择较空旷的方向，避开已排好的标记、相邻点、线与圆。
    function clutter(a,b){
      let v=0;
      for(const [x,y,u,w] of segments){
        const dx=u-x,dy=w-y,t=Math.min(1,Math.max(0,((a-x)*dx+(b-y)*dy)/(dx*dx+dy*dy||1)));
        if((x+t*dx-a)**2+(y+t*dy-b)**2<33)v+=1;
      }
      for(const [x,y,r] of rings)if(Math.abs(Math.hypot(a-x,b-y)-r)<6)v+=1;
      return v;
    }
    for(const [x,y,t,n] of marked){
      const color=n===stage?ink[n]:'#201a34';
      dots.push('<circle cx="'+x+'" cy="'+y+'" r="'+(small?2.35:3)+'" stroke="white" stroke-width=".95" fill="'+color+'"/>');
      const len=size*(.8+.41*(t.length-1));
      let score=Infinity,X,Y;
      for(let j=0;j<4;j++)for(let i=0;i<16;i++){
        const r=size*(.92+.42*j),angle=2*Math.PI*i/16;
        const a=x+Math.cos(angle)*(r+(len-size*.8)/2),b=y+Math.sin(angle)*r;
        if(a<len/2+1||a>W-len/2-1||b<size*.6||b>H-size*.6)continue;
        let cost=j*2.5+clutter(a,b)+.6*(clutter(a-len*.32,b)+clutter(a+len*.32,b));
        for(const [u,v,l] of labels)if(Math.abs(u-a)<(len+l)/2+2&&Math.abs(v-b)<size+1)cost+=64;
        for(const [u,v] of marked)if(Math.abs(u-a)<len/2+2&&Math.abs(v-b)<size*.64)cost+=80;
        if(cost<score){X=a;Y=b;score=cost}
      }
      if(Math.hypot(X-x,Y-y)>size*1.6)captions.push('<path stroke="#6b6381" stroke-width=".8" d="M'+x+','+y+' L'+X+','+Y+'"/>');
      labels.push([X,Y,len]);
      captions.push('<text x="'+X+'" y="'+(Y+size*.32)+'" fill="'+color+'">'+esc(t)+'</text>');
    }
    board.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc($('pdTitle').textContent+'，'+plate.layers[stage][0])+'">'+strokes.join('')+dots.join('')+'<g class="pdLabels" font-size="'+size+'" text-anchor="middle">'+captions.join('')+'</g></svg>';
    $('pdSize').textContent=points.size+' 个标记点';
    $('pdFit').textContent=Math.round(100*z)+'%';
    $('pdOut').disabled=!zoom;$('pdIn').disabled=zoom===levels.length-1;
    board.classList.toggle('pdEnlarged',zoom>0);
  }
  function changeZoom(i,px=board.clientWidth/2,py=board.clientHeight/2){
    const u=(board.scrollLeft+px)/levels[zoom],v=(board.scrollTop+py)/levels[zoom];
    zoom=i;drawPlate();
    board.scrollLeft=u*levels[i]-px;board.scrollTop=v*levels[i]-py;
  }
  function changeLayer(i){
    stage=i;
    Array.from($('pdStage').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    $('pdNote').textContent=plate.layers[i][1];drawPlate();
  }
  btn('pdNames',()=>{
    const hide=board.classList.toggle('pdHide');
    $('pdNames').setAttribute('aria-pressed',String(!hide));
  });
  btn('pdClose',()=>dlg.close());
  btn('pdOut',()=>changeZoom(zoom-1));btn('pdIn',()=>changeZoom(zoom+1));btn('pdFit',()=>changeZoom(0));
  board.ondblclick=e=>{const r=board.getBoundingClientRect();changeZoom(zoom?0:2,e.clientX-r.left,e.clientY-r.top)};
  board.onpointerdown=e=>{
    if(!zoom||e.pointerType!=='mouse'||e.button!==0)return;
    board.setPointerCapture(e.pointerId);
    drag=[e.clientX+board.scrollLeft,e.clientY+board.scrollTop];
  };
  board.onpointermove=e=>{if(drag){board.scrollLeft=drag[0]-e.clientX;board.scrollTop=drag[1]-e.clientY}};
  board.onlostpointercapture=board.onpointercancel=board.onpointerup=()=>{drag=null};
  dlg.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target===board&&zoom)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      const step=e.key==='ArrowLeft'?-1:1;
      if(record.figures){loadPlate(record.figureIndex+step);return}
      changeLayer(clamp(stage+step,0,plate.layers.length-1));
      $('pdStage').children[stage].focus();
    }
  };
  dlg.onclick=e=>{
    const r=dlg.getBoundingClientRect();
    if(e.target===dlg&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close();
  };
  btn('pdPrev',()=>loadPlate(record.figureIndex-1));
  btn('pdNext',()=>loadPlate(record.figureIndex+1));
  function loadPlate(index){
    const list=record.figures;
    if(list&&(index<0||index>=list.length))return;
    const part=list&&list[index],title=part?part.title:record.order;
    const text=part?record.text.slice(part.from,part.to):record.text;
    const next=part?geoShortPlate(part,text):record.plate||geometryPlate(title,text,false,null,geoBases[title]);
    if(!next)return report('当前内容没有对应的几何图。',true);
    plate=next;
    $('pdTitle').textContent=part?title.replace(/^短式/,''):title;zoom=0;
    $('pdStage').hidden=!!part;$('pdPager').hidden=!list||list.length<2;
    if(part){
      record.figureIndex=index;
      $('pdIndex').textContent=(index+1)+' / '+list.length;
      $('pdPrev').disabled=!index;$('pdNext').disabled=index===list.length-1;
    }
    mirror=plate.flip&&record.text.includes('按逆时针');
    setChildren($('pdStage'),...(part?[]:plate.layers).map(([title],i)=>{
      const b=button('','',()=>changeLayer(i));
      b.append(elem('b','',i+1),elem('span','',title));
      return b;
    }));
    if(!dlg.open)dlg.showModal();
    changeLayer(plate.layers.length-1);
    board.scrollTop=board.scrollLeft=dlg.scrollTop=0;
  }
  open.onclick=()=>{
    if(open.hidden||dlg.open)return;
    board.classList.remove('pdHide');$('pdNames').setAttribute('aria-pressed','true');
    loadPlate(record.figureIndex||0);
  };
  const resize=()=>{if(dlg.open)drawPlate()};
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(board);
  else window.addEventListener('resize',resize);
  return (book,r)=>{
    if(dlg.open&&r!==record)dlg.close();
    record=r;
    const ready=r&&(r.plate||r.order&&geoEligible(book,r.order,r.body)||!r.order&&r.figures&&r.figures.length&&geoEligible(book));
    open.hidden=!ready;
    open.parentNode.classList.toggle('pdAvailable',!!ready);
    if(ready&&r.framed)$('pbLines').hidden=true;
    open.title=ready&&r.figures?'分题查看 '+r.figures.length+' 幅示意图':'分层查看几何图';
  };
})();

function adjust(k,val,origin){
  const r=s.rates;
  if(origin)Object.assign(r,origin);
  r[k]=clamp(val,0,100);
  if(kinds.includes(k)){
    const rest=kinds.filter(x=>x!==k),room=100-r[k],total=rest.reduce((n,x)=>n+r[x],0);
    if(total>room){
      const frac=rest.map(x=>[x,r[x]*room%total]).sort((a,b)=>b[1]-a[1]);
      for(const x of rest)r[x]=Math.floor(r[x]*room/total);
      const left=room-rest.reduce((n,x)=>n+r[x],0);
      for(let j=0;j<left;j++)r[frac[j][0]]++;
    }
  }
  if(kinds.includes(k)&&s.data.forms.length&&!s.cfg.main.length&&!s.cfg.sub.length){
    const open=kinds.filter(x=>x!==k&&canPick(x)),room=100-r[k];
    if(!open.length)r[k]=100;
    else{
      const sum=open.reduce((a,x)=>a+r[x],0);
      let spare=room;
      for(const x of open){r[x]=sum?Math.floor(r[x]*room/sum):0;spare-=r[x]}
      r[open[0]]+=spare;
    }
  }
  calc(s);ratesUI();syncIni();
}
const syncIni=()=>{if(view==='INI'&&iniDraft===null)iniView()};
for(const [k,title,color] of filters){
  const row=elem('div','rate');row.style.setProperty('--c',color);
  row.innerHTML='<label for="pr-'+k+'">'+title+'</label><input type="range" min="0" max="100" id="pr-'+k+'"><div class="pct"><input type="number" min="0" max="100" step="1" inputmode="numeric" id="pn-'+k+'" aria-label="'+title+'百分比"><span>%</span></div>';
  $('pbMix').append(row);
  const range=$('pr-'+k),num=$('pn-'+k);let origin;
  range.onpointerdown=()=>origin={...s.rates};range.oninput=()=>adjust(k,range.value,origin);
  for(const event of ['pointerup','pointercancel','lostpointercapture','change','blur','keydown'])range.addEventListener(event,()=>{origin=null});
  num.onchange=()=>adjust(k,num.value);num.onfocus=()=>num.select();
  num.onkeydown=e=>{if(e.key==='Enter')num.blur()};
}
$('pbMain').oninput=e=>adjust('main',e.target.value);
function ratesUI(){
  const r=s.rates;
  for(const [k] of filters){
    const bar=$('pr-'+k),num=$('pn-'+k);
    bar.value=num.value=r[k];bar.style.setProperty('--val',r[k]+'%');
    num.disabled=bar.disabled=!canPick(k)||!!(s.data.forms.length&&!s.cfg.main.length&&!s.cfg.sub.length&&kinds.includes(k)&&kinds.filter(canPick).length===1);
    bar.setAttribute('aria-valuetext',r[k]+'%');
  }
  const sep=$('pr-punct').closest('.rate');
  sep.classList.toggle('pFixedRow',s.lines);
  sep.querySelector('label').textContent=s.lines?'片段分隔':'独立标点';
  $('pr-punct').disabled=$('pn-punct').disabled=s.lines||!s.cfg.punct.length;
  $('pbWordShare').hidden=!s.data.forms.length;
  $('pbWordShare').textContent='规则中词级占 '+s.share+'%';
  $('pbMain').value=r.main;$('pbMain').style.setProperty('--val',r.main+'%');
  $('pbMain').disabled=!s.cfg.main.length||!s.cfg.sub.length;
  $('pbMainVal').textContent=r.main+'%';$('pbSubVal').textContent=r.sub+'%';$('pbRaw').textContent=r.raw+'%';
  $('pbRateToggle').setAttribute('aria-expanded',String(expanded));
  $('pbRates').hidden=!expanded;
}
function lengths(){
  Array.from($('pbQuick').children).forEach((b,i)=>b.textContent=(s.lines?[8,12,24,48]:[50,100,200,500])[i]);
  $('pbLengthLabel').textContent=s.lines?'生成行数':s.ascii?'字符数（含符号）':'生成字数';
  $('pbLength').value=s.length;
  for(const b of $('pbQuick').children){b.classList.toggle('active',+b.textContent===s.length);b.setAttribute('aria-pressed',String(+b.textContent===s.length))}
  $('pbDec').disabled=s.length<=1;$('pbInc').disabled=s.length>=50000;
}
function setTarget(val){
  const n=clamp(val,1,50000),changed=n!==s.length;s.length=n;calc(s);lengths();
  if(changed&&s.mode==='random')run(true);
}
$('pbLength').onchange=e=>setTarget(e.target.value||s.length);
$('pbLength').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('pbLength').onfocus=e=>e.target.select();
btn('pbDec',()=>setTarget(s.length-1));btn('pbInc',()=>setTarget(s.length+1));
for(const el of $('pbQuick').children)el.onclick=()=>setTarget(el.textContent);
btn('pbRateToggle',()=>{expanded=!expanded;ratesUI()});
btn('pbDetails',()=>{
  const items=[['main','主库'],...filters.filter(([k])=>!s.lines||k!=='punct'),['raw','单字直出']];
  show('精确设置概率',hint('五种片段概率合计应为 100%。主副库比例和独立标点另计。')+
    items.map(([k,t])=>'<label class="pBankItem"><b>'+t+'</b><input id="pD'+k+'" type="number" min="0" max="100" value="'+s.rates[k]+'" '+(k==='main'?$('pbMain').disabled:k==='raw'?(!s.cfg.main.length&&!s.cfg.sub.length?'disabled':''):!canPick(k)?'disabled':'')+'> %</label>').join('')+(s.data.forms.length?'<label class="pBankItem pWordRate"><b>规则中的词级占比</b><input id="pDshare" type="number" min="0" max="100" value="'+s.share+'" '+(s.cfg.rules.length?'':'disabled')+'> %</label><p class="pHint" id="pDmix"></p>':'')+'<div id="pTotal" class="pHint"></div>',[cancel,['应用',()=>{
      const r={punct:s.rates.punct};
      for(const [k] of items){
        const n=$('pD'+k).valueAsNumber;
        if(!Number.isInteger(n)||n<0||n>100)throw Error('请填写 0 至 100 的整数。');r[k]=n;
      }
      if(kinds.reduce((x,k)=>x+r[k],r.raw)!==100)throw Error('片段合计须为 100%。');
      if(!s.cfg.main.length&&!s.cfg.sub.length&&r.raw)throw Error('主副库为空，不能单字直出。');
      if($('pDshare')){
        const share=$('pDshare').valueAsNumber;
        if(!Number.isInteger(share)||share<0||share>100)throw Error('词级占比应为 0 至 100 的整数。');
        s.share=share;
      }
      s.rates=r;calc(s);close();ratesUI();syncIni()
    }]]);
  $('pDmain').disabled=$('pbMain').disabled;
  const update=()=>{
    if($('pDmix')){
      const ratio=clamp($('pDshare').value,0,100),rules=clamp($('pDrules').value,0,100);
      $('pDmix').textContent=(s.cfg.rules.length?'':'本库只有词级规则。')+'占全部片段的 '+(rules*ratio/100)+'%，其余 '+(rules*(100-ratio)/100)+'% 按单字规则生成。';
    }
    $('pTotal').textContent='副库 '+(100-Number($('pDmain').value))+'%　·　片段合计 '+[...kinds,'raw'].reduce((n,k)=>n+Number($('pD'+k).value),0)+'%'};
  if($('pDshare'))$('pDshare').oninput=update;
  for(const [k] of items)$('pD'+k).oninput=update;update();
});
function settings(){
  const ordered=s.mode==='order';
  verseModes(ordered);
  $('pbFeature').title='首次打开此库时使用'+(s.data.featured?'「'+s.data.featured+'」':'随机生成');
  $('pbRandom').classList.toggle('pPicked',!s.data.featured);$('pbOrder').classList.toggle('pPicked',!!s.data.featured);
  $('pbRandom').setAttribute('aria-pressed',String(!ordered));$('pbOrder').setAttribute('aria-pressed',String(ordered));
  $('poOptions').hidden=!ordered;$('prOptions').hidden=ordered;
  $('pbRun').innerHTML=mark(ordered?'play':'mix')+'<span>'+(ordered?'按模板生成':'生成文本')+'</span>';
  if(ordered&&order()){
    const label='生成 · '+order().name;
    $('pbRun').querySelector('span').textContent=label;
    $('pbRun').title=label;
  }else $('pbRun').title='';
  $('pbRun').disabled=false;
  lengths();ratesUI();if(ordered)parsePreview();
}
function renderAll(){renderBanks();settings();renderDesk();if(view!=='Order')orderView()}
btn('pbFeature',()=>clean(()=>{
  const current=s.data.featured||'';
  show('首选生成方式',hint('首次进入「'+s.name+'」时使用。切换回来时仍保留上一次的设置和结果。')+
    '<label class="pField">首次展示<select id="pDefault"></select></label>'+
    hint('当前首选为'+(current?'模板「'+current+'」':'随机生成')+'。导出 INI 时会写入【首选】。'+(s.locked?'修改预装库将另存为副本。':'')),
    [cancel,['保存',()=>{
      const featured=$('pDefault').value;
      if(featured===current){close();return}
      commit({...s.data,featured},'已保存首选生成方式。',true,true);
    }]]);
  const sel=$('pDefault');
  sel.add(new Option('随机生成',''));
  groupedTemplates(sel,q=>new Option('模板 · '+q.name,q.name));
  sel.value=s.mode==='order'&&order()?order().name:'';
}));

function pickMode(m){
  if(s.mode===m&&!(m==='order'&&view!=='Order'))return;
  clean(()=>{saveListTop();if(m!=='order'&&s.trial){s.trial=null;draw()}s.mode=m;view=m==='order'?'Order':'Words';settings();renderDesk()});
}
btn('pbRandom',()=>pickMode('random'));btn('pbOrder',()=>pickMode('order'));
btn('pbReset',()=>{s.length=s.lines?12:100;s.rates=bookRates(s.cfg,s.data);s.share=s.defaultShare;calc(s);settings();syncIni();
  if(s.mode==='random')run(true);report('已恢复当前库的默认概率和'+(s.lines?' 12 行。':s.ascii?' 100 字符。':' 100 字。'))});
function asciiResult(length=s.length){
  const r=s.rates,c=s.cfg,pick=list=>list[Math.floor(Math.random()*list.length)];
  const stats={main:0,sub:0,raw:0,rules:0,combos:0,fixed:0,sentences:0,punct:0};
  const draw=()=>{const k=!c.sub.length||c.main.length&&Math.random()*100<r.main?'main':'sub';stats[k]++;return pick(c[k])};
  const end=c.punct.filter(w=>/^[.!?]$/.test(w)),stop=pick(end)||'.';
  let out='',tries=0,target=length-1;
  while(out.length<target){
    let v='';
    if(c.punct.length&&Math.random()*100<r.punct){v=pick(c.punct);if(!out&&/^\s/.test(v))v=stop;stats.punct++}
    else{
      let roll=100*Math.random(),k=kinds.find(k=>(roll-=r[k])<0)||'raw',slots={};
      const typed=useWordRule(k);
      v=typed?s.data.grammar.draw():k==='raw'?draw():pick(c[k]);
      if(typed&&/[^\x20-\x7e]/.test(v))throw Error('ASCII 字库的词级规则只能输出可打印的半角字符。');
      if(!typed&&(k==='sentences'||k==='rules'))v=v.replace(/[A-Z]/g,ch=>slots[ch]||(slots[ch]=draw()));
      if(out.length+v.length>target){
        if(++tries<40)continue;
        if(!r.raw&&!r.punct)throw Error('请调整字符数或启用单字直出。');
        if(r.raw){k='raw';v=draw()}else{k='punct';v=stop}
      }
      if(typed&&k==='rules')stats.typed=(stats.typed||0)+1;
      stats[k]++;
    }
    if(++tries>120+target*8)throw Error('无法用当前设置生成所需的 ASCII 长度。');
    if(out.length+v.length<=target)out+=v;
    if(out.length<target&&out.length===0&&tries>200)throw Error('请调整 ASCII 标点。');
  }
  return {text:out+stop,stats};
}
const measure=t=>s.lines?t.split('\n').length+' 行':s.ascii?chars(t)+' 字符':countChars(t)+' 字';
function checkNotation(text){
  // 点名按顺序整体校验，图形之间可以复用端点，一个图形内的顶点不能重合。
  const counts={'△':3,'三角形':3,'∠':3,'扇形':3,'四边形':4,'菱形':4,'梯形':4,'矩形':4,'正方形':4,'平行四边形':4,'线段':2,'射线':2,'直线':2,'⊙':1,'圆心':1};
  const pattern=/(平行四边形|四边形|正方形|矩形|梯形|菱形|三角形|扇形|线段|射线|直线|△|∠|⊙|圆心)((?:[A-Z][0-9₀-₉]*['′]*)*)/gu;
  let m;
  while((m=pattern.exec(text))){
    const [,sign,letters]=m;
    // “三条直线”等叙述不带点名；图形符号和带点名的图形仍按元数逐个检查。
    if(!letters&&!['△','∠','⊙'].includes(sign))continue;
    const names=letters.match(/[A-Z][0-9₀-₉]*['′]*/gu)||[];
    if(names.length!==counts[sign]||new Set(names).size!==counts[sign])throw Error('「'+sign+'」后应有 '+counts[sign]+' 个互不重复的点名。');
  }
}
function genericLines(t,mode,cap){
  if(mode==='sentence')return t.replace(/([。！？!?]+|[.](?=\s|$))(?=[^。！？!?\r\n])/g,'$1\n');
  if(mode==='auto')return t.split('\n').map(line=>{
    let col=0,out='',prev='';
    for(const ch of line){
      const n=ch.codePointAt(0)>255?1:.58;
      if(col>0&&(col>=cap&&/[\p{L}\p{N}]/u.test(ch)||col>=cap*.6&&/[。！？!?,，、；]/.test(prev)&&/[\p{L}\p{N}]/u.test(ch))){out+='\n';col=0}
      out+=ch;col+=n;prev=ch;
    }
    return out;
  }).join('\n');
  return t;
}
function formatFigures(el,txt){
  // 只改变排版。相似或全等式中的半角空格也按原样复制、下载。
  if(txt.length>16000){el.textContent=txt;return}
  const frag=document.createDocumentFragment();
  const re=/(?:Rt)?(?:△|∠|⊙)?(?:[A-Z][0-9₀-₉]*['′]*){1,4}(?: [∽≌∥⊥＝≥] (?:△|∠|⊙)?(?:[A-Z][0-9₀-₉]*['′]*){1,4})?/gu;
  let prev=0,m;
  while((m=re.exec(txt))){
    if(m.index>prev)frag.append(txt.slice(prev,m.index));
    frag.append(elem('span','pMath',m[0]));prev=re.lastIndex;
  }
  frag.append(txt.slice(prev));setChildren(el,frag);
}
function draw(fresh=false){
  const r=s.trial||s.hist[s.pos],t=textArea;
  $('pbResultTitle').textContent=s.trial?'模板试读':r&&r.mood?'意境创作':r&&r.order&&s.poetry?'随机索引':'生成结果';
  $('poBack').hidden=!s.trial;
  $('pCard').classList.toggle('isTrying',!!s.trial);
  for(const id of ['pbPrev','pbPos','pbNext','pbStats'])$(id).hidden=!!s.trial;
  $('pbTag').textContent=s.name+(r&&r.order?' · '+r.order:'');
  $('pbTag').title=$('pbTag').textContent;$('pbPos').textContent=(s.pos+1)+' / '+s.hist.length;
  $('pbPrev').disabled=s.pos<=0;$('pbNext').disabled=s.pos>=s.hist.length-1;
  for(const k of ['pbCopy','pbTxt','pbStats'])$(k).disabled=!r;
  $('pbCount').textContent=r?measure(r.text):'待生成';$('pbForced').hidden=!s.lines;
  $('pbLines').hidden=!r||s.lines; $('pbLines').disabled=s.options.length===1;
  setChildren($('pbLines'),...s.options.map((t,i)=>new Option(t,s.modes[i],false,s.modes[i]===s.line)));
  if(r&&r.framed&&!s.lines){
    setChildren($('pbLines'),new Option('按定式分行','fixed',true,true));
    $('pbLines').disabled=true;
  }
  $('pbLines').title=r&&r.framed?'按定式保留指定行':s.options.length===1?'本库固定为'+s.options[0]:'切换分行方式，不重新生成';
  syncCircuit(s,r);
  syncDiagram(s,r);
  if(!r){t.textContent='调整设置后点击生成文本。';return}

  t.classList.toggle('pLong',!!r.order&&r.text.length>85);
  t.classList.toggle('pGeometry',!!s.cfg.geometry);
  t.classList.toggle('pVerse',s.poetry&&!!r.order);
  t.classList.toggle('poemSheet',s.poetry&&!!r.order);
  t.classList.toggle('mono',s.ascii||s.lines);t.classList.toggle('byLine',s.lines||s.ascii&&!!r.order&&r.text.includes('\n'));
  $('proWorkspace').classList.toggle('pReading',!!r.order&&(r.text.length>85||r.text.split('\n').length>=6));
  const cap=clamp((t.clientWidth-14)/((parseFloat(getComputedStyle(t).fontSize)||20)*1.04),10,33);
  if(s.lines)drawRows(t,r.text);else t.textContent=r.framed||s.line==='raw'?r.text:r.cuts?readableThunder(r.text,r.cuts,s.line,cap,r.spans):genericLines(r.text,s.line,cap);
  const paper=s.ascii&&/^@画幅_/.test(r.body||'')&&!r.framed;
  t.classList.toggle('pPrint',paper);
  if(paper)printView(t,r.text);
  if(s.poetry&&r.text===openingVerse({name:r.order})&&s.line!=='raw'){
    // 只在画面中按两联排版，复制、下载、查号共用同一串原文。
    setChildren(t,elem('span','pVersePair',r.text.slice(0,12)),elem('span','pVersePair',r.text.slice(12)));
  }
  if(s.cfg.geometry&&!s.lines)formatFigures(t,t.textContent);
  if(s.poetry&&r.order)poemSheet(t,r);
  if(s.poetry&&r.order&&s.mode==='order'&&seqDraft===null&&order()&&r.order===order().name&&r.body===body()){
    const preview=$('poRead');
    if(preview.textContent!==r.text){preview.textContent=r.text;preview.scrollTop=0}
    $('poState').textContent=(r.mood||'随机索引')+' · '+measure(r.text);
  }
  t.scrollTop=r.scroll||0;if(fresh)t.scrollLeft=0;
  if(fresh){t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop')}
}
textArea.addEventListener('scroll',()=>{if(s){const r=s.trial||s.hist[s.pos];if(r)r.scroll=textArea.scrollTop}});
function remember(result,manual){
  s.trial=null;
  if(s.data.forms.length)result.share=s.share;
  if(s.type==='poetry'&&result.mood)s.verseIntro=Math.min(2,(s.verseIntro||0)+1);
  result.rates={...s.rates};result.at=Date.now();
  s.hist.push(result);if(s.hist.length>20)s.hist.shift();s.pos=s.hist.length-1;draw(true);
  if(manual)celebrate();
}
function celebrate(){
  stopMotion();
  const cat=$('cat'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  cat.classList.remove('laugh');void cat.offsetWidth;cat.classList.add('laugh');
  if(!narrow.matches&&!matchMedia('(pointer:coarse)').matches)return;
  const events=['pointerdown','touchstart','wheel','keydown','visibilitychange','touchmove','input','change'];
  const y=window.scrollY;let last=y,raf=0,timeout,done=false;
  function stop(){done=true;clearTimeout(timeout);cancelAnimationFrame(raf);cat.removeEventListener('animationend',reveal);for(const k of events)document.removeEventListener(k,stop,true);window.removeEventListener('scroll',check)}
  function check(){if(Math.abs(window.scrollY-last)>1)stop()}
  function reveal(){
    if(done)return;clearTimeout(timeout);cat.removeEventListener('animationend',reveal);
    const box=$('pCard').getBoundingClientRect(),v=window.visualViewport,limit=v?v.height:innerHeight,r=textArea.getBoundingClientRect();
    if(!active||document.hidden||v&&v.scale>1.01||r.top>=0&&r.bottom<limit)return stop();
    const delta=r.top<0?box.top-12:Math.min(box.top-12,box.bottom-limit+10);
    const begin=performance.now();
    function frame(now){
      if(done)return;
      const f=reduce?1:clamp(now-begin,0,330)/330;
      window.scrollTo(0,y+delta*f*f*(3-2*f));last=window.scrollY;
      if(f<1)raf=requestAnimationFrame(frame);else stop();
    }
    raf=requestAnimationFrame(frame);
  }
  stopMotion=stop;for(const k of events)document.addEventListener(k,stop,{capture:true,passive:true});window.addEventListener('scroll',check,{passive:true});
  cat.addEventListener('animationend',reveal);timeout=setTimeout(reveal,reduce?0:760);
}
function orderedResult(){
  const scope=order()?order().name:'草稿';
  const source=body();
  if(geoEligible(s,scope,source))return geometryResult(scope,source);
  if(seqDraft===null&&sceneFor(order())){
    const recent=[s.trial,s.hist[s.pos],...s.hist.slice(-12).reverse()].filter(r=>r&&r.order===scope);
    const intro=s.type==='poetry'?['赛博','绷系'][s.verseIntro||0]:null;
    return {...composeScene(sceneFor(order()),intro||s.theme,Math.random,recent),order:scope,body:source};
  }
  let text=rendered(source,Math.random);
  if(source.includes('⟦')||source.includes('@')&&(['building','asm','quantum','ascii'].includes(s.type)||s.type==='custom'&&s.ascii)){
    // 对照正在看的试读或历史和最近五次。完整重抽，绑定的生成参数始终成组使用。
    const same=x=>x&&x.order===scope&&x.body===source,shown=s.trial||s.hist[s.pos];
    const last=s.hist.filter(same).slice(-5).reverse().filter(x=>x!==shown);
    if(same(shown))last.unshift(shown);
    const key=t=>s.lines?t.split('\n').map(l=>l.trim().split(/\s/,1)[0].replace(/.*:$/,'')).join('/'):
      s.ascii&&t.includes('\n')?t.split('\n').slice(1,-2).join('\n'):s.type==='building'?t.replace(/[A-Za-z0-9.]+/g,'#'):t;
    const recent=last.map(x=>key(x.text));
    let score=-1;
    for(let k=0;k<24&&last.length;k++){
      const t=k?rendered(source,Math.random):text;
      const i=recent.indexOf(key(t)),j=last.findIndex(x=>x.text===t);
      const value=j>=0?j:i<0?20:10+i;
      if(value>score){score=value;text=t}
      if(value===20)break;
    }
  }
  return {text,order:scope,body:source,framed:s.data.frames.some(f=>!f.scope||f.scope===scope)};
}
function randomResult(){
  const plan=FormLines.plan(s.data.grammar,s.data.words,'随机');
  const fixed=[...plan.values()].join('');
  const count=s.lines?plan.size:s.ascii?chars(fixed):countChars(fixed);
  const length=s.length-count;
  if(length<1)throw Error('目标长度需大于定式所占的 '+count+(s.lines?' 行。':s.ascii?' 字符。':' 字。'));
  const opts=plan.size?{...s.rates,length}:s.rates;
  const result=s.lines?rowsResult(length):s.ascii?asciiResult(length):generateText(s.cfg,opts,Math.random,s.data.grammar,s.share);
  if(result.figures&&geoEligible(s))varyShortFigures(result);
  if(plan.size){
    const raw=!s.lines&&s.line==='sentence'?genericLines(result.text,'sentence'):result.text;
    result.text=FormLines.apply(raw,plan);
    result.framed=true;
  }
  return result;
}
function run(auto=false){
  stopMotion();
  try{
    let result=s.mode==='order'?orderedResult():randomResult();
    if(s.mode==='random'&&['geometry','building','asm','quantum','ascii'].includes(s.type)){
      const current=s.hist[s.pos];
      for(let i=0;current&&result.text===current.text&&i<8;i++)result=randomResult();
    }
    if(s.cfg.geometry)checkNotation(result.text);
    remember(result,!auto);
  }catch(e){report(e.message,true)}
}
function initial(){
  draw();
  const first=!s.hist.length&&s.mode==='order'&&!sceneFor(order())&&openingVerse(order());
  if(first){remember({text:first,order:order().name,body:body()},false);return}
  run(true);
}
btn('pbRun',()=>run());
btn('poBack',()=>{s.trial=null;draw()});
btn('pbPrev',()=>{if(s.pos>0){s.pos--;draw()}});
btn('pbNext',()=>{if(s.pos+1<s.hist.length){s.pos++;draw()}});
$('pbLines').onchange=e=>{s.line=e.target.value;draw()};
btn('pbTxt',()=>saveText(textArea.textContent,safeName(s.name)+'_'+measure((s.trial||s.hist[s.pos]).text).replace(' ','')+'.txt'));
btn('pbCopy',async()=>{
  const t=textArea.textContent;let ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch{}
  if(!ok){const rng=document.createRange();rng.selectNodeContents(textArea);getSelection().removeAllRanges();getSelection().addRange(rng);try{ok=document.execCommand('copy')}catch{}if(ok)getSelection().removeAllRanges()}
  report(ok?'已复制正文。':'已选中正文，请使用系统复制。')
});
btn('pbStats',()=>{
  const r=s.hist[s.pos];let lines=[['字库',s.name],['生成方式',r.order?'模板 · '+r.order:'算法生成'],['正文长度',measure(r.text)]];
  if(r.stats)for(const [k,t] of [['main','主库'],['sub','副库'],...filters.filter(([k])=>!s.lines||k!=='punct'),['raw','单字直出']])lines.push([t+'（'+r.rates[k]+'%）',r.stats[k]+' 次']);
  if(r.stats&&r.share!=null)lines.splice(6,0,['其中词级规则（占规则 '+r.share+'%）',(r.stats.typed||0)+' 次']);
  if(r.order&&s.poetry){
    lines[1][1]=r.mood?'意境创作':'随机索引';
    lines.push(['诗体',r.order]);
    if(r.mood)lines.push(['意境',r.mood]);
    const q=s.data.seq.find(x=>x.name===r.order&&x.body===r.body);
    if(q&&s.data.words.length===6763){
      try{
        const id=r.poemIndex||verseIndex(q).rank(r.text);
        lines.push(['诗云序号',id.length+' 位']);
      }catch{}
    }
  }else if(r.order)lines.push(['模板项数',C.tokens(r.body).length]);
  show('本次统计',lines.map(([a,b])=>'<div class="pBankItem"><b>'+esc(a)+'</b>'+esc(b)+'</div>').join('')+
  (s.lines?hint('每个片段占一行。'):r.stats?hint('括号内为生成时的设定。统计抽取次数，末尾补标点单独处理。'):'')+(r.clipped?hint('末段已按目标字数截短。'):''),s.poetry&&r.order&&!$('pPoemIndex').hidden?[['诗云索引',()=>{close();$('pPoemIndex').click()},'pPale'],['完成',close]]:[['完成',close]]);
});

// 词类编辑区复用 INI 的校验和编号迁移。试抽不写入历史，也不改变概率。
btn('pbWordShare',()=>$('pbDetails').click());
btn('pwTypes',()=>clean(()=>{
  const groups=s.data.groups.map(g=>g.name+'='+g.ids.join(' ')).join('\n');
  const forms=s.data.forms.map(f=>f.name+'='+f.body).join('\n');
  const frames=FormLines.source(s.data.frames).slice(2).map(l=>l.slice(2)).join('\n');
  const examples=s.data.words.length>=2?'词组=1 2':'词组=1';
  const area=(id,title,value,eg)=>'<label class="pField">'+title+'<textarea spellcheck="false" id="'+id+'" rows="4" wrap="off" placeholder="'+esc(eg)+'">'+esc(value)+'</textarea></label>';
  const h='<div class="pTypePanel"><div class="pTypeTop"><b>试抽</b><select id="pgPick" aria-label="选择要试抽的规则"></select><button type="button" id="pgTry">'+mark('mix')+'再抽一次</button></div><output id="pgOutput" aria-live="polite"></output></div>'+
    area('pgTypes','词类 · 每行一个，词号用空格分开',groups,examples)+
    '<div class="pGroupHelp"><select id="pgList" aria-label="查看词类成员"></select><span id="pgMembers"></span></div>'+
    '<details class="pGrammarHelp pConditionEdit"><summary>条件 · 关联取词'+(s.data.tables.length?'（'+s.data.tables.length+'）':'')+'</summary>'+
    area('pgTables','每行一组对应关系',C.tableRows(s.data).join('\n'),'互余=35°→55° 55°→35°')+
    hint('两边都要是词库中的词。先在规则中用 {X:锐角度数} 抽值，再写 {X→互余} 取对应角度。条件必须覆盖所选词类。')+'</details>'+
    area('pgForms','词级规则 · 每行一条',forms,'复沓={A:词组}，{A}，{词组}！')+
    '<details class="pGrammarHelp pFrameEdit"><summary>定式 · 首尾与指定行'+(s.data.frames.length?'（'+s.data.frames.length+'）':'')+'</summary>'+
    area('pgFrames','每行一个位置，可加模板名限制范围',frames,'开头=证明：\n倒数第2行=综上，结论成立。\n结尾=命题得证。')+
    hint('可用开头、第2行、倒数第2行、结尾。写成「模板名/位置=正文」只作用于指定模板，「随机/位置=正文」只用于随机生成。用 {A} 沿用模板中的变量，或用 {#1} 指定词号。')+'</details>'+
    '<details class="pGrammarHelp"><summary>查看写法与示例</summary><div class="pHelp"><p>先写 <code>'+examples+'</code>，再写 <code>复沓={A:词组}，{A}，{词组}！</code>。前两处用同一个词，第三处重新抽词。</p><p><code>{#1}</code> 固定取 1 号词。<code>@复沓</code> 调用规则，<code>\\s</code> 表示空格，普通模式还可用 <code>\\n</code> 换行。规则名和词类名可含汉字、字母、数字和下划线，以汉字、字母或下划线开头。</p><p>在模板中插入 <code>@复沓</code> 即可生成。随机模式可在「详细设置」中调整规则中的词级占比。被其他规则调用的子规则不单独参加随机抽取。</p></div></details>'+
    hint((s.locked?'保存会创建副本。':'')+'输入后点击「再抽一次」检查效果。');
  show('词类与规则',h,[cancel,['保存',()=>{const d=validate();commit(d,'词类与规则已保存。')}]]);
  const sel=$('pgPick'),list=$('pgList'),out=$('pgOutput'),test=$('pgTry');
  let checked=null;
  function cleanLines(id){
    return $(id).value.split(/\r\n?|\n/).map(v=>v.trim().replace(/^#\s*/,'')).filter(Boolean).map(v=>'# '+v);
  }
  function validate(){
    const base=s.data.base+'\n#【换行】'+s.data.layout+'\n#【首选】'+(s.data.featured?'模板='+s.data.featured:'随机');
    const text=[base,'#【词库】','# '+s.data.words.map((w,i)=>(i+1)+'='+encodeToken(w)).join(' '),'#【词类】',...cleanLines('pgTypes'),'#【条件】',...cleanLines('pgTables'),'#【词级规则】'+(s.data.forms.length&&$('pgForms').value.trim()?'占比='+s.share+'%':''),...cleanLines('pgForms'),'#【定式】',...cleanLines('pgFrames'),'#【模板分类】',...C.categoryRows(s.data).map(v=>'# '+v),'#【模板】',...s.data.seq.map(q=>'# '+q.name+'='+q.body)].join('\n');
    return C.parse(text);
  }
  function showMembers(){
    const g=checked&&checked.groups[list.selectedIndex];
    $('pgMembers').textContent=g?g.ids.map(n=>n+'='+checked.words[n-1]).join('  '):'填好词类后可查看成员';
  }
  // 切换下拉项时，编辑框同步定位到定义所在行，不抢走键盘焦点。
  function locate(field,name){
    if(!name)return;
    const input=$(field),rows=input.value.split('\n');
    const index=rows.findIndex(r=>r.split('=')[0].trim().replace(/^#\s*/,'')===name);
    if(index<0)return;
    input.scrollTop=Math.max(0,index-1)*parseFloat(getComputedStyle(input).lineHeight);
    input.scrollLeft=0;
  }
  function preview(){
    $('pmError').hidden=true;
    const cur=sel.value,cat=list.value;
    if(!checked){
      checked=validate();
      setChildren(sel,new Option('随机规则',''),...checked.forms.map(f=>new Option('@'+f.name,f.name,false,cur===f.name)));
      setChildren(list,...checked.groups.map(g=>new Option(g.name,g.name,false,cat===g.name)));
      sel.disabled=!checked.forms.length;list.hidden=!checked.groups.length;showMembers();
    }
    out.textContent=!checked.forms.length?'先填入词类和规则，再试抽。':sel.value?checked.grammar.resolve(sel.value):checked.grammar.draw();
  }
  for(const id of ['pgTypes','pgForms','pgFrames','pgTables'])$(id).oninput=()=>{checked=null;out.textContent='已修改，点击「再抽一次」刷新示例。';$('pgMembers').textContent='';$('pmError').hidden=true};
  test.onclick=safe(preview);
  sel.onchange=safe(()=>{preview();locate('pgForms',sel.value)});
  list.onchange=()=>{showMembers();locate('pgTypes',list.value)};
  safe(preview)();
}));

// 两种玩法共用诗体和序号规则，分别保存所选诗体、试读、分行和历史。
function openingVerse(q){
  return s.poetry&&q&&/^(五言|五言绝句)$/.test(q.name)?'啊啊啊啊啊，啊啊啊啊啊，啊啊啊啊啊，啊啊啊啊唉。':'';
}
function sceneFor(q){
  return s.poetry&&!s.indexMode&&q&&s.data.scenes&&s.data.scenes.get(q.name);
}
function verseSample(q){
  const entry=sceneFor(q);
  if(entry)return composeScene(entry,s.theme,previewRng('⟦'+q.name+(s.theme||'')),null);
  return {text:openingVerse(q)||rendered(q.body,undefined,q.name)};
}
function verseModes(ordered){
  const use=!!(ordered&&s.poetry&&s.data.scenes);
  $('pyMode').hidden=$('pyFree').hidden=!use;
  $('pbRandom').parentElement.hidden=use;
  $('pyCompose').setAttribute('aria-pressed',String(!s.indexMode));
  $('pyRandom').setAttribute('aria-pressed',String(!!s.indexMode));
  if(!use)$('pyTheme').hidden=true;
}
function verseRefresh(){
  templateCache.delete(s.data);displayedData=null;listOwner=null;
  renderAll();
}
function verseSwitch(index,init=true){
  if(!!s.indexMode===index)return;
  stopMotion();saveListTop();
  const {which,hist,pos,trial,browse,line}=s;
  const restore=s.otherVerse||{which:Math.max(0,s.data.seq.findIndex(q=>openingVerse(q))),hist:[],pos:-1,trial:null,browse:null,line:s.modes[0]};
  s.otherVerse={which,hist,pos,trial,browse,line};
  Object.assign(s,restore);s.indexMode=index;
  s.mode='order';seqDraft=null;view='Order';
  verseRefresh();
  if(init){if(!s.hist.length)initial();else draw()}
}
btn('pyRandom',()=>clean(()=>verseSwitch(true)));
btn('pyCompose',()=>clean(()=>verseSwitch(false)));
btn('pyFree',()=>pickMode('random'));
$('pyTheme').onchange=()=>{
  const next=$('pyTheme').value;
  $('pyTheme').value=s.theme||'';
  clean(()=>{saveListTop();s.theme=next;verseRefresh();run(true)});
};
function poemSheet(t,r){
  const wrap=elem('span','poemLines');
  if(r.mood)wrap.dataset.seal=r.mood;
  const short=/^(五言绝句|七言绝句|六言绝句|四言)$/.test(r.order);
  if(r.mood&&short&&s.line==='sentence'){
    const lines=t.textContent.split(/([^\n，。]+[，。])/).filter(Boolean);
    for(const x of lines)wrap.append(x==='\n'?document.createTextNode(x):elem('span','poemHalf',x));
    wrap.classList.add('isJue');
  }else while(t.firstChild)wrap.append(t.firstChild);
  setChildren(t,wrap);
}
function updatePoemTool(ok,preview){
  const b=$('pPoemIndex'),menu=$('pyTheme'),q=order(),entry=sceneFor(q);
  $('pyBar').hidden=b.hidden=menu.hidden=true;
  if(!ok||!s.poetry||!q||seqDraft!==null||s.data.words.length!==6763)return;
  const shape=verseShape(q,s.data,C.render);
  if(!shape.size||shape.total!==countChars(preview))return;
  $('pyBar').hidden=b.hidden=false;
  b.querySelector('span').textContent=entry?'查序号':'诗文 ⇄ 序号';
  b.setAttribute('aria-label','诗云索引，输入诗文查序号或按诗云序号取诗');
  b.title='查询'+q.name+'的诗云序号';
  if(entry){
    const opts=[new Option('随机意境','')];
    const moods=['江南','山居','边塞','怀人','赛博','绷系'];
    const six=entry.lanes.size===6&&moods.every(m=>entry.lanes.has(m));
    if(six){
      for(const [name,list] of [['古典 · 2/3',moods.slice(0,4)],['现代抽象 · 1/3',moods.slice(4)]]){
        const group=elem('optgroup');group.label=name;
        for(const m of list)group.append(new Option(m,m));
        opts.push(group);
      }
    }else for(const m of entry.lanes.keys())opts.push(new Option(m,m));
    setChildren(menu,...opts);menu.value=entry.lanes.has(s.theme)?s.theme:'';
    menu.hidden=false;menu.title=six?'随机意境中，古典占三分之二，现代抽象占三分之一。':'随机时各意境等概率出现。';
  }
}
// 词号减一是 6763 进制的一位。十进制用数字数组运算，超长诗云序号不会损失精度。
function verseDigits(digits,from,to,offset){
  const result=[0];
  for(let i=0;i<digits.length;i++){
    let carry=Number(digits[i])+(i===digits.length-1?offset:0);
    for(let j=0;j<result.length;j++){
      const value=result[j]*from+carry;
      carry=Math.floor(value/to);result[j]=value-carry*to;
    }
    while(carry>0){result.push(carry%to);carry=Math.floor(carry/to)}
  }
  return result.reverse();
}
function verseIndex(q){
  const shape=verseShape(q,s.data,C.render),{positions,total,sizes,size}=shape;
  const words=s.data.words,ids=new Map(words.map((ch,i)=>[ch,i])),base=words.length;
  const maximum=verseDigits(Array(size).fill(base-1),base,10,1).join('');
  const opening=openingVerse(q),bounds=new Map();
  let cursor=0;
  sizes.forEach((v,i)=>{cursor+=v;bounds.set(cursor,i)});
  function rank(value){
    const text=[],cuts=[];
    for(const ch of value){
      if(/[\n\r，。、！？；：,.!?;:]/.test(ch)){
        if(text.length)cuts.push(text.length);
        continue;
      }
      if(/[\s“”‘’"'「」『』《》…—·　]/.test(ch))continue;
      if(!ids.has(ch))throw Error('第 '+(text.length+1)+' 字「'+ch+'」不在诗云的 6763 字内。请只粘贴正文，省去题名与作者。');
      text.push(ch);
    }
    if(text.length!==total){
      const diff=total-text.length;
      throw Error(q.name+'共 '+total+' 字，已输入 '+text.length+' 字，'+(diff>0?'还差 '+diff+' 字。':'多了 '+(-diff)+' 字。'));
    }
    for(const k of cuts)if(!bounds.has(k)){
      let start=0,i=0;
      while(start+sizes[i]<k)start+=sizes[i++];
      throw Error('第 '+(i+1)+' 句应为 '+sizes[i]+' 字，请检查第 '+k+' 字后的断句，或粘贴无标点的连续正文。');
    }
    const digits=[];
    for(let i=0;i<total;i++){
      const slot=positions[i];
      if(slot===digits.length)digits.push(ids.get(text[i]));
      else if(digits[slot]!==ids.get(text[i])){
        const j=positions.indexOf(slot);
        throw Error('第 '+(i+1)+' 字应与第 '+(j+1)+' 字相同。这里应是「'+text[j]+'」，当前为「'+text[i]+'」。');
      }
    }
    return verseDigits(digits,base,10,1).join('');
  }
  const openingId=opening?rank(opening):'';
  function poem(value){
    const digits=value.replace(/\s/g,'').replace(/[０-９]/g,c=>c.charCodeAt(0)-65296).replace(/^0+(?=\d)/,'');
    if(!/^\d+$/.test(digits)||digits==='0')throw Error('诗云序号从 1 开始，请输入正整数。');
    if(digits.length>maximum.length||(digits.length===maximum.length&&digits>maximum))throw Error('诗云序号超出本诗体范围，须小于或等于 6763 的 '+size+' 次方。');
    if(digits===openingId)return opening;
    const indexes=verseDigits(digits,10,base,-1);
    return verseFill(shape,Array(size-indexes.length).fill(words[0]).concat(indexes.map(j=>words[j])));
  }
  return {...shape,rank,poem,opening,openingId,maximum};
}
btn('pPoemIndex',safe(()=>{
  if($('pPoemIndex').hidden)return;
  const previous=s.trial||s.hist[s.pos];
  const current=previous&&s.data.seq.findIndex(q=>q.name===previous.order&&q.body===previous.body);
  let selected=previous&&current>=0&&previous.order?current:s.which,model,valid=false;
  function output(){
    if(!valid)return;
    const text=model.poem(num.value),poemIndex=model.rank(text);
    close();stopMotion();
    clean(()=>{
      if(s.data.scenes&&!s.indexMode)verseSwitch(true);
      if(s.which!==selected)pickSeq(selected);
      const result={text,poemIndex,order:order().name,body:body()};
      const last=s.hist[s.pos];
      if(last&&last.text===text&&last.order===result.order){s.trial=null;draw();return}
      remember(result,true);
    });
  }
  show('诗云索引',
    '<div class="pyLookup">'+
    '<div class="pyForm"><select id="pyFormName" aria-label="诗体"></select><span id="pyCounts"></span></div>'+
    '<div class="pyDirections" role="group" aria-label="查询方向"><button id="pyByText">诗文查序号</button><button id="pyByNum">序号取诗</button></div>'+
    '<div id="pyPair">'+
    '<div class="pField" id="pyVerseBox"><div class="row"><label for="pPoemText">诗文</label><button class="link" id="pyUse">当前诗文</button></div>'+
    '<textarea id="pPoemText" maxlength="2500" rows="4" spellcheck="false" aria-describedby="pyHint" placeholder="粘贴正文，可省去标点与分行"></textarea></div>'+
    '<div class="pField" id="pyNumberBox"><div class="row"><label for="pPoemNo">诗云序号</label><button class="link" id="pPoemStart">回到开篇</button></div>'+
    '<textarea id="pPoemNo" maxlength="1200" inputmode="numeric" rows="3" spellcheck="false" aria-describedby="pyHint" placeholder="输入从 1 开始的十进制序号"></textarea></div></div>'+
    '<div class="pyStatus"><span id="pyHint" role="status"></span><button id="pyClear" class="link">清空</button></div>'+
    '<div class="pyNote">按句读、字数和复字查号，不限平仄和韵部。请省去题名与作者。</div></div>',
    [cancel,['复制序号',()=>copyNumber(),'pPale'],['显示此诗',output]]);
  const num=$('pPoemNo'),verse=$('pPoemText'),forms=$('pyFormName'),status=$('pyHint');
  const submit=$('pmFoot').lastElementChild,copy=submit.previousElementSibling;
  const byText=$('pyByText'),byNum=$('pyByNum'),restore=$('pPoemStart');
  groupedTemplates(forms,q=>new Option(q.name,q.i,false,q.i===selected));
  function setup(i){
    selected=i;forms.value=String(i);const q=s.data.seq[i];
    model=verseIndex(q);
    $('pyCounts').textContent=model.total+' 字 · '+model.sizes.length+' 句'+(model.total===model.size?'':' · '+model.size+' 个独立字位');
    restore.hidden=!model.opening;
    $('pyUse').hidden=!(previous&&current>=0);
    const lines=model.template.split('\n');
    verse.rows=Math.min(7,Math.max(3,lines.length));verse.classList.toggle('pFive',!!model.opening);
    verse.style.setProperty('--verse-width',Math.max(...lines.map(l=>l.length))*1.04);
  }
  function note(t,error=false){
    status.textContent=t;status.classList.toggle('pyBad',error);
    verse.classList.toggle('pyTall',verse.value.split(/\r?\n/).length>2);
    copy.disabled=submit.disabled=!valid;
  }
  let lastInput=!s.indexMode;
  function convert(fromText){
    lastInput=fromText;
    const a=fromText?verse:num,b=fromText?num:verse;
    valid=false;copy.textContent='复制序号';b.value='';
    for(const t of [a,b])t.removeAttribute('aria-invalid');
    if(!a.value.trim()){note(fromText?'粘贴或输入诗文后自动查号。':'输入诗云序号后自动取诗。');return}
    try{
      b.value=fromText?model.rank(a.value):model.poem(a.value);
      valid=true;b.scrollTop=0;
      note('已匹配 '+s.data.seq[selected].name+' · 诗云序号共 '+num.value.replace(/\s/g,'').replace(/^[0０]+/,'').length+' 位');
    }catch(e){
      a.setAttribute('aria-invalid','true');note(e.message,true);
    }
  }
  function load(value){verse.value=value;verse.scrollTop=0;convert(true)}
  let fromText=!s.indexMode;
  function direction(useText,focus){
    fromText=useText;
    byText.setAttribute('aria-pressed',String(useText));byNum.setAttribute('aria-pressed',String(!useText));
    $('pyPair').prepend($(useText?'pyVerseBox':'pyNumberBox'));
    if(focus){
      const el=useText?verse:num;
      if(valid||el.value.trim()||!verse.value.trim()&&!num.value.trim())convert(useText);
      el.focus();el.select();
    }
  }
  async function copyNumber(){
    if(!valid)return;
    const value=model.rank(verse.value);
    let copied=false;
    try{await navigator.clipboard.writeText(value);copied=true}catch{
      num.value=value;num.focus();num.select();
      try{copied=document.execCommand('copy')}catch{}
    }
    copy.textContent=copied?'已复制':'已选中';if(!copied)note('已选中诗云序号，请手动复制。');
  }
  byText.onclick=()=>direction(true,true);
  byNum.onclick=()=>direction(false,true);
  forms.onchange=()=>{setup(+forms.value);convert(lastInput)};
  for(const el of [verse,num]){
    el.oninput=e=>{if(!e||!e.isComposing)convert(el===verse)};
    el.oncompositionend=()=>convert(el===verse);
    el.onpaste=e=>{
      const t=e.clipboardData&&e.clipboardData.getData('text/plain');
      if(!t)return;
      const whole=el===verse?(t.match(/\p{Script=Han}/gu)||[]).length>=model.total:/^[\s\d０-９]+$/.test(t);
      if(whole&&t.length<=el.maxLength){e.preventDefault();el.value=t.trim();el.scrollTop=0;convert(el===verse)}
    };
  }
  $('pyUse').onclick=()=>{setup(current);load(previous.text)};
  restore.onclick=()=>load(model.opening);
  $('pyClear').onclick=()=>{verse.value=num.value='';direction(fromText,true)};
  setup(selected);direction(fromText,false);
  load(previous&&current===selected?previous.text:model.opening||rendered(s.data.seq[selected].body,undefined,s.data.seq[selected].name));
  lastInput=fromText;
}));

// 先等雷霆版的猫动画与可选的正文跟随结束。自动生成不会发出此事件。
const invitation=$('proInvite'),inviteKey='bbzl.pro.invite.13';
let invited=false,inviteTimer=0,inviteX=0,inviteY=0;
try{invited=sessionStorage.getItem(inviteKey)==='1'}catch{}
function inviteDone(){
  invited=true;
  try{sessionStorage.setItem(inviteKey,'1')}catch{}
}
function hideInvite(){
  clearTimeout(inviteTimer);
  invitation.hidden=true;
}
function presentInvite(){
  const r=out.getBoundingClientRect(),g=$('generate').getBoundingClientRect();
  const topEdge=Math.max(34,document.querySelector('header').getBoundingClientRect().bottom+26);
  const below=innerHeight-r.bottom,above=g.bottom>0&&g.bottom<r.top?g.top:r.top;
  invitation.classList.remove('piSmall','piHigh','piSlim');
  invitation.style.removeProperty('--launch-top');
  invitation.hidden=false;
  const h=invitation.offsetHeight;
  if(below<h+55){
    if(above<h+45)invitation.classList.add('piSmall');
    const compact=invitation.classList.contains('piSmall');
    if(!compact||below<88||above>=85){
      invitation.classList.add('piHigh');
      if(topEdge+invitation.offsetHeight+12<above)invitation.style.setProperty('--launch-top',topEdge+'px');
      else if(compact&&above>=60&&above<85)invitation.classList.add('piSlim');
      else if(compact&&above<60&&g.bottom>0&&g.bottom+78<r.top)
        invitation.style.setProperty('--launch-top',g.bottom+13+'px');
    }
  }
  inviteX=window.scrollX;inviteY=window.scrollY;
  inviteDone();
}
document.addEventListener('litegenerated',()=>{
  if(active||invited)return;
  const record=displayed,cat=$('cat'),style=getComputedStyle(cat);
  const dur=style.animationDuration||'0s';
  const ms=matchMedia('(prefers-reduced-motion:reduce)').matches||style.animationName==='none'?0:parseFloat(dur)*(dur.endsWith('ms')?1:1000);
  clearTimeout(inviteTimer);
  function check(){
    if(active||invited||displayed!==record||document.hidden||document.querySelector('dialog[open]')||!$('editionPanel').hidden)return;
    if(cancelReveal){inviteTimer=setTimeout(check,60);return}
    presentInvite();
  }
  inviteTimer=setTimeout(check,Math.max(350,ms+200));
});
btn('piDismiss',()=>{hideInvite();$('generate').focus({preventScroll:true})});
btn('piTry',()=>{
  hideInvite();$('proEdition').click();
  window.scrollTo(0,0);
});
document.addEventListener('keydown',e=>{
  if(invitation.hidden)return;
  if(e.key==='Tab'&&!e.shiftKey&&e.target===$('generate')){
    e.preventDefault();$('piTry').focus({preventScroll:true});return;
  }
  if(e.key==='Tab'&&e.shiftKey&&e.target===$('piTry')){
    e.preventDefault();hideInvite();$('generate').focus({preventScroll:true});return;
  }
  if(e.key==='Escape'){
    const inside=invitation.contains(document.activeElement);
    hideInvite();if(inside)$('generate').focus({preventScroll:true});
  }
});
document.addEventListener('pointerdown',e=>{if(!invitation.contains(e.target))hideInvite()},{passive:true,capture:true});
document.addEventListener('focusin',e=>{if(!invitation.hidden&&!invitation.contains(e.target))hideInvite()});
// 自动跟随的最后一个 scroll 可能迟于邀请入场。只在页面又移动时收起。
document.addEventListener('scroll',()=>{
  if(!invitation.hidden&&(inviteX!==window.scrollX||inviteY!==window.scrollY))hideInvite();
},{passive:true});
document.addEventListener('wheel',hideInvite,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hideInvite()});
document.addEventListener('editionchange',e=>{hideInvite();if(e.detail.edition==='pro')inviteDone()});

function help(){
  show('绷不住了生成器 · 超级版 v1.3','<div class="pHelp"><h3>从七言律诗到量子汇编</h3><p>8 大字库，58 个分类，320 种模板。全部由本机算法生成，断网也能使用。点分类缩小范围，或打开「总览」对照示例。点模板试读，按「生成」写入历史。「返回结果」回到试读前的正文。</p><p>雷霆、娇躁沿用原来的规则。诗云以五言绝句开篇。「意境创作」首篇赛博，第二篇绷系，第三篇起默认随机抽取六种意境，三分之一是现代抽象。赛博写义体和数字分身。绷系只用雷霆与娇躁主副库中符合诗云字表的 71 字。选定意境后可连续创作，本页记住已写过的诗，减少整句重复。「随机索引」从 6,763 个汉字抽字，保留「啊啊啊啊唉」开篇。点「诗云索引」可输入诗云序号取诗，也可粘贴正文反查。33 种诗体都按字数、断句和复字检查，不限平仄与韵部。</p><p>首次使用时，雷霆和娇躁随机生成，其余六库各展示一个首选模板。几何模板的试读是固定示例。点击「生成」会按题型重选点名、条件和构造，正文与图形一起存入历史。56 套模板均可点「看图」，按 1 至 4 分层查看。试试「终极竞赛」中的四道长证明。也可搜「动点」「当且仅当」等词，查看定点证明、轨迹、最值、九点圆等题型。默认随机生成的几何短题可以在图中用左右箭头逐题查看。ASCII 随机模式从 95 个可打印字符中抽取，空格和符号都算长度，末位为半角标点。建工混用图纸索引、砼构件、桩号和测量数据，生成刻意错配的虚构记录，不能作为施工依据。汇编混排不同指令。量子汇编采用 QUANTUM 的寄存器和门操作写法。量子汇编有 46 个模板，涵盖 15 种门。可点「线路图」查看门与原始指令的对应关系。两种汇编都只生成文本，不执行。</p><h3>添加和管理</h3><p>新建、复制或导入 INI 即可扩充字库。每页八个，点「管理」可以搜索并切换字库。雷霆与娇躁常驻。其余预装库可在「管理」中删除并单独恢复，原有副本不受影响。修改预装内容时自动生成副本。自建库保存在当前浏览器，建议另行导出备份。各库的临时概率、字数和最近 20 条结果仅在本次打开期间有效。</p><h3>词库与模板</h3><p>点击词条修改用途。词条按字数和 Unicode 升序排列，改词时自动迁移引用。先在「模板」选一个试读，或写入 <code>1 ， 2 ！</code>。点击「生成」输出整篇。在「名称与分类」中勾选分类，或直接编辑 <code>#【模板分类】</code>。如 <code>动点最值=动弦与定点 | 定比轨迹</code>。旧的 <code>#【顺序】</code> 仍可导入。按模板生成时忽略随机字数与概率。</p><h3>词类与规则</h3><p>在「词库」里打开「词类与规则」，可以按词号分组、试抽和保存。两种汇编的词级占比初始为 0%，在「概率设置」的「详细设置」里调整。它只分配规则内部的比例。模板里用 <code>@规则名</code> 直接抽词，不受这个比例限制。可试读汇编的「交错变奏」或量子汇编的「相位变奏」。</p><h3>配置与导出</h3><p>在「词类与规则」中使用 <code>#【条件】</code> 关联取值。如表内有 <code>互余=35°→55°</code>，抽到 35° 后可用 <code>{X→互余}</code> 取 55°。用 <code>#【定式】</code> 指定行的位置，如 <code>垂心证明/开头=证明：</code> 或 <code>垂心证明/结尾=命题得证。</code>。位置也可用第2行、倒数第2行。点击「☆ 首选」指定首次展示，INI 写作 <code>#【首选】随机</code> 或 <code>#【首选】模板=动弦与定点</code>。未指定时使用随机生成。INI 保留基础栏目，支持 <code>#【词库】</code>、<code>#【词类】</code>、<code>#【词级规则】</code> 和 <code>#【模板】</code>。<code>#【换行】</code> 可用空格列出「智能分行 每句一行 保留原文」，首项为默认。留空或省略即开放三种。单独写「逐行」可锁定整行输出。逐行模式下，随机片段和模板词号各占一行，字数设置改为行数。旧版会忽略这些扩展。导出时写入当前概率。修改概率不会改变之前的结果。</p><p class="pAbout">© 2026 <a href="https://rcswex.github.io/" target="_blank" rel="noopener noreferrer">陈文戈</a>　|　使用 GPT-6.3 Astra 制作</p></div>',[['知道了',close]]);
}
const liteHelp=$('helpBtn').onclick,liteFile=$('file').onchange;
$('helpBtn').onclick=()=>active?help():liteHelp();
$('file').onchange=e=>{if(!active)return liteFile(e);const f=$('file').files[0];$('file').value='';if(f)ingest(f)};
document.addEventListener('drop',e=>{
  if(!active||!e.dataTransfer.files.length)return;
  e.preventDefault();e.stopImmediatePropagation();$('drop').hidden=true;
  if(e.dataTransfer.files.length!==1)return report('请一次导入一个文件。',true);
  ingest(e.dataTransfer.files[0]);
},true);
function edition(mode){
  const pro=mode==='pro',ver=pro?'1.3':'1.2',label=(pro?'超级版':'雷霆版')+' v'+ver;
  stopMotion();if(cancelReveal)cancelReveal();importID++;uploadID++;
  active=pro;$('toast').hidden=true;
  document.title='绷不住了生成器 · '+label;
  document.querySelector('.editionNo').textContent='v'+ver;
  $('editionToggle').setAttribute('aria-label','切换版本与查看署名，当前为'+label);
  document.querySelector('.editionHead time').textContent=pro?'2026-12-19':'2026-12-17';
  document.querySelector('.editionHead time').dateTime=document.querySelector('.editionHead time').textContent;
  if(pro){if(!s)activate(books[0]);else{draw();if(view==='Words')wordsView()}}
  else if(displayed)renderReading(true);
}
document.addEventListener('editionchange',e=>edition(e.detail.edition));
// 三个按钮随页面复用。只在对应窗口打开后撤掉该按钮的提示。
for(const [id,panel] of [['pdOpen','pDiagram'],['pqOpen','pCircuit'],['pPoemIndex','pModal']]){
  const button=$(id);
  button.classList.add('pGlint');
  button.addEventListener('click',function opened(){
    if(button.hidden||!$(panel).open)return;
    button.classList.remove('pGlint');
    button.removeEventListener('click',opened);
  });
}
let lastWidth=innerWidth,resizeId;
window.addEventListener('resize',()=>{
  if(innerWidth===lastWidth)return;
  lastWidth=innerWidth;cancelAnimationFrame(resizeId);
  resizeId=requestAnimationFrame(()=>{if(active&&s){if(view==='Words')wordsView();draw()}});
});
if(location.hash==='#pro'||location.hash==='#super')$('proEdition').click();else edition('lite');
$('editionToggle').blur();if(persistWarning)report(persistWarning,true);
}
