
(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],icon=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>'
const titles=[{"id":"motor","name":"新车定价","question":"新车降价八千，至少要卖多少辆？","date":"2022.12","origin":"汽车售后研究","length":"98 页","method":"先把价格口径对齐，再判断客户行为和渠道动作会怎样变。","recast":"从售后研究转到新车定价，重设单车成本、成交量与额外投放。","keywords":"汽车 车价 降价 让利 订单 贡献 定价 保本 1223 8000 新车 客户名 客户名称 旧研究","page":5},{"id":"agent","name":"AI 客服","question":"这封退货回复可以自动发出吗？","date":"2026.03","origin":"AI 工作效率演示","length":"12 页","method":"把一句回答拆成资料核对、候选结果和二次验证，最后由人确认。","recast":"用退货条款和八封模拟草稿，测试过期规则、收件权限和过度承诺。","keywords":"人工智能 客服 回信 退货 售后 承诺 权限 时效 日期 误放 放行 条款","page":5},{"id":"scent","name":"香氛零售","question":"客流一样，为什么这边少卖三十瓶？","date":"2024.11","origin":"门店调研与消费品复盘","length":"调研笔记 + 31 页","method":"把经过、试用、购买分开数，定位客户离开的那一步。","recast":"把调研方法用到两个虚拟香水柜，重新设定客流、转化和毛利。","keywords":"门店 试香 零售 柜台 香水 香氛 转化率 客流 购买 试用","page":3},{"id":"ledger","name":"经营复盘","question":"营收增长，为什么反而少赚钱？","date":"2024.09","origin":"渠道经营月报","length":"45 页","method":"分开计算渠道结构和费率的影响，再逐项对回总额。","recast":"设计三渠道模型。改谈判费率、佣金与流失率，重算建议和报表。","keywords":"营收 月报 费用 收入 报表 赚 贡献率 直播 电商 佣金 流失 平台 增长 利润 经营 销售","page":4},{"id":"supper","name":"门店运营","question":"面馆出餐慢，该不该再加一口灶？","date":"一线观察","origin":"区域工作报告","length":"门店轮岗记录","method":"沿订单走一遍高峰班次，核对工位产能和实际交付量。","recast":"把门店换成十二桌面馆，重建核单、煮面、送餐的产能和高峰订单。","keywords":"面馆 分区 等位 餐饮 厨房 产能 核单 出餐 送餐 堵单 瓶颈 店长 碗","page":4},{"id":"blueprint","name":"研发投资","question":"六百万预算，研发中心先建什么？","date":"2022.09","origin":"研发中心规划","length":"66 页","method":"从投资目标倒推各项能力，先找出缺一不可的前置条件。","recast":"用四个虚构模块枚举预算内的可行顺序，核验预测工时与验收条件。","keywords":"研发 新建 建设 投资 研发中心 预算 模块 600万 立项 追溯 工时 预测 依赖","page":5}],hist=[{"title":"凭记忆找回被覆盖的旧版","ref":"2026.12.26　/　验收记录","body":"给出含「按结果提成、先试跑两周」的模糊线索，三版盲测中第二版排第一。实机恢复后，用内容指纹核对与第二版完全一致，覆盖前的第三版已备份。验收报告还记录，四个受限或大文件测试样本在索引中均为零条。","tag":"备份 恢复历史稿 模糊线索 找回旧版 V2 V3 版本还原 权限 受限文件 验收"},{"title":"两个助手各查回对方的决定","ref":"2026.12.12　/　验收记录","body":"在 Mac 上分别用豆包工作模式和 WorkBuddy 新开任务，提供来源和短语后，约 17 秒和 45 秒分别定位对方的旧对话。核对了来源时间，并区分用户决定与随后发来的助手答复。","tag":"接手耗时 助手 交接记录 跨助手 时间 只读验证"},{"title":"原会话中断后继续执行","ref":"2026.12.24　/　验收记录","body":"只读乘法小题的原会话提前结束。监工在约五分钟后触发同一会话恢复，读取原目标并返回正确结果 1073。该次实测覆盖一次恢复并交付，持续多轮另做隔离验证。","tag":"中断 恢复 监护运行 重启 继续执行 监工 同一会话"},{"title":"8,009 份全文 · 1,740 个文件名","ref":"2026.11　/　索引快照","body":"2026 年 11 月的一次索引验收里，8,009 份文本可检索正文，含 1 份测试样本。另有 1,740 条只能定位文件名。后者可以提示去哪里找，不能用来支持结论。","tag":"正文 检索 边界 多少文档 搜索 全文 覆盖"},{"title":"为什么返回了十月？","ref":"12.12　/　检索路径","body":"豆包第一次反查走了 13 次历史、0 次近期，误选 10 月旧会话。 这是一次路由故障。不能据此推断整个历史库的搜索质量。 我先检查助手实际走过的路径。它能找到关键词，接错的却是对话。修正后，先查近期，再回到对应会话末尾。","tag":"选错月份 搜了十三次 检索失败 历史库 路由"},{"title":"什么才算最后决定？","ref":"12.12　/　原始提问","body":"只读交接测试的原话要求，周一下午先看过样稿才能发布。十秒后原话进入索引，之后的助手回复不能代替用户授权。","tag":"原始指令 谁说了算 哪天发布 谁说了 最后决定 周一能直接发 先看样稿 允许条件"},{"title":"豆包接手 WorkBuddy","ref":"12.12　/　正向结果","body":"在一次测试中，豆包从 WorkBuddy 的记录里找回了上次决定。新会话只收到来源和检索线索。找到并回答约用 17 秒，答复入库另约 4.7 秒。","tag":"正向检索 17秒 豆包 接手 片段 不完整"},{"title":"WorkBuddy 接手豆包","ref":"12.12　/　反向结果","body":"在反向测试中，WorkBuddy 从豆包的记录找回了周一看过样稿再发布的条件。回答约用 45 秒，入库另约 5.8 秒。","tag":"反向检索 45秒 WorkBuddy 接手 周一"},{"title":"我给交接定的三个条件","ref":"12.12　/　验收边界","body":"提问中给了来源和关键词，没给目标会话号、答案或行号。不同端之间通过 NAS 查原话，没有自动互派。 测试在 Mac 上完成。NAS 是共享网络存储。两次样本不代表所有工具、所有设备或更复杂任务的表现。网页只回放已核对的资料，不连接私人库。 能回到原件，能区分是谁做的决定，还得说清楚什么没有查到。只给结果不给来源的答复，接手的人依然得重做。","tag":"跨助手接力验收规则 发布条件 归档"},{"title":"补齐遗漏的 15 份报告","ref":"2026.08　/　批次复查","body":"逐项检查数据、页面和能否重跑。查出父子项目进度计算和报告生成有偏差后，补齐 11 份日报、3 份周报和 1 份月报。这里计的是补跑结果。","tag":"缺失 日报 月报 周报 报告 恢复 缺页 故障 补齐 可靠性"}],books=window.VTBooks,ids=['version','handoff','monitor','search','route','monday','left','right','criteria','batch'],num=i=>String(i).padStart(2,'0')
const light=matchMedia('(prefers-reduced-motion:reduce)'),screen=$('#stage'),answer=$('#answer'),ask=$('#question'),receipt=$('#receipt')
const safe=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const plain=s=>s.normalize('NFKC').toLowerCase().replace(/[,\s，、\[\]：。？?!]/g,'')
const terms=s=>{
  const a=new Set()
  for(let z of plain(s).match(/[a-z]+\d*|\d+(?:\.\d+)?|[\u3400-\u9fff]+/g)||[]){
   if(/^[a-z\d]/.test(z)){a.add(z);continue}
   for(let k=2;k<=4;k++)for(let i=0;i+k<=z.length;i++)a.add(z.slice(i,i+k))
  }
  return [...a]
}
const info=[
 {title:'第二大脑能做什么？',body:'把旧研究的方法用在新题目上，找回谁做过什么决定，还能从一次中断接着做。点开这次演示，选个题目拿走提案。',ref:'个人系统　/　功能演示',tag:'第二大脑 是什么 能做什么 到底是什么 用途 有什么用 能干嘛 厉害',go:'#make'}
]
const rows=[...info,...hist.map((v,i)=>({...v,go:'#source-'+ids[i],test:i}))]
for(let b of books){
 const example=titles.find(x=>x.id===b.id)
 for(const s of b.slides){
   const txt=s.items.flatMap(e=>e.txt?[e.txt]:e.k==='table'?(e.rows||[]).flat().map(String):e.k==='graph'?[...(e.names||[]),...(e.values||[])]:[])
   rows.push({title:s.key_message,body:[s.notes,...txt].join(' '),ref:b.meta.title+'　/　P.'+num(s.id),tag:example.name+' '+example.keywords+' '+b.meta.title,go:'folios.html#'+b.id+'-'+s.id,book:b.id,n:s.id,caption:s.notes,art:'plates/'+b.id+'-'+s.id+'.webp'})
 }
}
const df=new Map()
for(const r of rows){r.t=plain(r.title);r.b=plain(r.body);r.g=plain(r.tag);r.words=new Set(terms(r.t+'　'+r.b+'　'+r.g));for(const w of r.words)df.set(w,1+(df.get(w)||0))}
function search(value){
 const norm=plain(value).replace(/怎么回事|请问|请帮我|一下|我想|能不能|为什么|到底|哪里|会不会|可以|有没有|怎么办|的是|帮我|这份|一份/g,'')
 if(/第二大脑/.test(norm)&&!/(恢复|耗时|核对|时长|权限|版本|覆盖|全文)/.test(norm))return [rows[0],rows[4],rows[2]]
 const tok=terms(norm)
 if(!tok.length||/[<>]/.test(value))return []
 const results=[]
 for(let r of rows){
   let score=0,matched=0,real=0,long=0
   for(let w of tok)if(r.words.has(w)){
      let u=r.t.includes(w)?5.1:r.b.includes(w)?2.18:r.g.includes(w)?.94:0
      score+=u*(1+Math.log((1+rows.length)/((df.get(w)||0)+1)))*(w.length>=3?1.65:1)
      matched++;real+=Number(u>=2);long=Math.max(long,w.length)
   }
   if(!matched||tok.length>=7&&matched<2&&long<=2||(!real&&!r.g.includes(norm)))continue
   if(r.t.includes(norm))score+=80
   if(r.b.includes(norm))score+=27
   if(r.test===5&&/周一|星期一/.test(norm))score+=90
   if(r.test===4&&/十三次|13次|接错|查错/.test(norm))score+=70
   if(r.test===0&&/误删|旧稿|覆盖|旧版|版本/.test(norm))score+=40
   if(r.test===1&&/接手|助手|接力/.test(norm))score+=26
   if(r.test===3&&/文件名|8009|1740/.test(norm))score+=32
   results.push([r,score*(.70+.3*matched/tok.length)])
 }
 return results.sort((a,b)=>b[1]-a[1]).map(x=>x[0])
}
let timers=[],rev=0,position=2,topic=titles[0],slide=5,act='make',deferred=false
function cancel(){rev++;timers.forEach(clearTimeout);timers=[];$('#again').classList.remove('running');$('#again').setAttribute('aria-label','从头回放')}
const vURL=(k=topic,n=slide)=>'folios.html#'+k.id+'-'+n
const card=(t,k)=>'<div class="step-intro"><b>'+t+'</b><p>'+k+'</p></div>'
function setHash(hash,replace=true){
 let u=new URL(location.href);u.hash=hash;let key=topic.id
 if(['origin','privacy','make','delivery'].includes(hash)){
    if(key!=='motor'||slide!==5)u.searchParams.set('topic',key+'-'+slide)
    else u.searchParams.delete('topic')
 }
 history[replace?'replaceState':'pushState'](null,'',u)
}
function mark(stage,write=false,animate=true){
 const k=topic,b=books.find(b=>b.id===k.id),s=b.slides[slide-1]
 position=stage
 $('#revision').hidden=k.id!=='motor'||act!=='make'
 if(write)setHash(['origin','privacy','delivery'][stage])
 $('#make').dataset.phase=String(stage)
 $('#beat').textContent=num(stage+1)+' / 03'
 $('#found').textContent=k.origin
 all('[data-step]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===stage)))
 all('[data-id]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.id===k.id)))
 const foot='<small class="provenance">'+k.date+'　 /　'+k.length+'　·　 仅展示摘要</small>'
 const cont=(label='<b>下一步</b>')=>'<button class="go" id="step-next">'+label+' '+icon('go')+'</button>'
 if(stage===0){
   screen.innerHTML='<section class="oldpaper"><header><i>01</i>　 /　 ARCHIVE <span>'+k.date+'</span></header><h2>'+k.origin+'</h2><p>'+k.method+'</p>'+foot+'</section>'
   answer.innerHTML=card('找到了可复用的判断方法',k.recast)+cont('检查资料')
 }else if(stage===1){
   screen.innerHTML='<section class="security"><header><i>02</i>　 /　 PICK &amp; REDACT <span>演示字段</span></header><div class="line"><b>分析方法</b><strong>✓　可用</strong></div><div class="line"><b>业务假设</b><strong>✓　已重设</strong></div><button id="try" class="line danger"><b>原客户名</b><span class="blockout"></span><em>试着带出 ＋</em></button><div class="line muted"><b>原始数字与附件</b><em>锁定</em></div></section>'
   answer.innerHTML=card('保留方法，重新设定题目','交付只读取改编稿和方法摘要。私有资料没有打包进这个网页。')+cont('打开成品')
   $('#try').onclick=()=>{cancel()
     $('#try').classList.add('denied');$('#try em').textContent='已拦截　×'
     $('#answer b').textContent='拦住了，交付范围不变'
     $('#answer p').textContent='只有预先审核过的内容能进入交接包。依据不足时，就留空等待确认。'
     $('#try').setAttribute('aria-pressed','true')
   }
 }else{
   screen.innerHTML='<a href="'+vURL(k,slide)+'" class="give" aria-label="打开'+k.name+'提案第'+slide+'页"><img src="plates/'+k.id+'-1.webp" alt="'+safe(b.meta.title)+'"><span>08 页　/　改编案例 '+icon('out')+'</span></a>'
   answer.innerHTML='<div class="key-line"><a href="'+vURL()+'">P.'+num(slide)+'　'+safe(s.key_message)+icon('out')+'</a></div>'+
   '<div class="take"><a class="go" download href="deck/'+k.id+'.pptx">拿走 PPTX '+icon('dl')+'</a><button class="under" id="take">打包提案与依据 '+icon('dl')+'</button><a class="under" href="'+(k.id==='motor'?'#revision':b.lab+'.html')+'">'+(k.id==='motor'?'改预算出新稿':'试改条件')+' '+icon('out')+'</a></div><span id="packer-state" role="status"></span>'
   $('#take').onclick=pack
 }
 if($('#step-next'))$('#step-next').onclick=()=>{cancel();mark(stage+1,true)}
 if(animate&&!light.matches){
  screen.firstChild.animate([{opacity:.1,transform:'perspective(1100px) rotateY(-23deg) translate(4%,-6%) rotate(-9deg) scale(.75)'},{opacity:1,transform:'perspective(1100px) rotateY(0deg) translate(0,0) rotate(0deg) scale(1)'}],{duration:480,easing:'cubic-bezier(.17,.84,.25,1)'})
  answer.animate([{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:360})
 }
}
function play(){
 cancel();mark(0,true)
 if(light.matches)return
 const v=rev
 $('#again').classList.add('running');$('#again').setAttribute('aria-label','暂停回放')
 timers.push(setTimeout(()=>{if(rev===v)mark(1,true)},2600),setTimeout(()=>{if(rev===v){cancel();mark(2,true)}},4700))
}
function pick(k,n,auto=false){
 cancel();topic=k;slide=n||k.page;ask.value=k.question;ask.removeAttribute('aria-invalid')
 if(auto)play();else mark(2,true)
}
$('#samples').innerHTML=titles.map(t=>'<button data-id="'+t.id+'">'+t.name+'</button>').join('')
all('[data-id]').forEach(a=>a.onclick=()=>{pick(titles.find(t=>t.id===a.dataset.id));showOnMobile()})
function showOnMobile(){if(innerWidth<=760&&!$('#ask').contains(document.activeElement))$('.desk-visual').scrollIntoView({block:'nearest',behavior:light.matches?'instant':'smooth'})}
$('#shuffle').onclick=()=>{pick(titles[(titles.indexOf(topic)+1)%titles.length]);showOnMobile()}
$('#again').onclick=()=>timers.length?cancel():play()
all('[data-step]').forEach((a,n)=>a.onclick=()=>{cancel();mark(n,true);showOnMobile()})
$('#ask').onsubmit=e=>{
 e.preventDefault();cancel()
 const v=ask.value.trim();let hit=titles.find(t=>t.question===v)
 if(hit){pick(hit,hit.page,true);ask.blur();showOnMobile();return}
 let res=search(v),row=res[0]
 if(!row||!row.book){
   $('#query').value=v;fill(v);ask.blur();jump('library');return
 }
 topic=titles.find(t=>t.id===row.book);slide=row.n
 ask.blur();mark(2,true);showOnMobile()
}
const takeBlob=(data,filename)=>{
 const a=document.createElement('a');a.download=filename;a.href=URL.createObjectURL(data);document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),5500)
}
const mods=new Map(),rawBooks=new Map()
window.vtTake=(key,data)=>{if(titles.some(t=>t.id===key))rawBooks.set(key,data)}
function receive(name){
 if(!mods.has(name))mods.set(name,new Promise((yes,no)=>{let s=document.createElement('script');s.src='assets/'+name+'.js'
 s.onload=()=>{s.remove();yes()};s.onerror=()=>{mods.delete(name);s.remove();no(new Error('装载失败'))};document.head.append(s)}))
 return mods.get(name)
}
async function pack(){
 const b=$('#take'),note=$('#packer-state'),k=topic,i=slide,vol=books.find(s=>s.id===k.id)
 b.disabled=true;note.textContent='正在整理可交付文件…'
 try{
   await Promise.all([receive('packer'),receive('package-'+k.id)])
   if(!rawBooks.has(k.id)||!window.VTZip)throw Error('No slides')
   const zip=new window.VTZip()
   const q=vol.slides[i-1]
   let brief=['# '+k.name+'｜'+vol.meta.title,'','## 业务题（模拟）',k.question,'','## 可复用的依据',k.date+' · '+k.origin+' · '+k.length,k.method,'','## 重新设定的情境',k.recast,'','## 请先看第 '+i+' 页',q.key_message,q.notes,'','## 交给下一位复核',vol.slides[7].notes,'','此包保留改编提案、方法说明和页码。不含原始报告、客户信息、用户输入或私人会话。'].join('\n')
   zip.file(k.id+'.pptx',rawBooks.get(k.id),{base64:true})
   zip.file('交接说明.md',brief)
   zip.file('逐页判断.csv','\uFEFF页码,判断,讲者备注\r\n'+vol.slides.map(v=>[v.id,v.key_message,v.notes].map(t=>'"'+String(t).replaceAll('"','""')+'"').join(',')).join('\r\n'))
   const data=await zip.generateAsync({type:'blob',compression:'STORE'})
   if(!note.isConnected)return
   takeBlob(data,'Vincent-'+k.name+'-提案与依据.zip');note.textContent='已打包 3 项 · 可编辑 PPTX、交接说明、逐页判断表。'
 }catch{note.textContent='本地文件载入失败，仍可直接取用 PPTX。'}finally{b.disabled=false}
}

const demoIntro=(n,tag,head,desc,controls,notice)=>'<div class="input"><span class="numcode">'+n+'　/　'+tag+'</span><h1>'+head+'</h1><p class="intro">'+desc+'</p><div class="switches">'+controls+'</div><p class="footnote">'+notice+'</p></div>'
const ending=(ref,desc,link,next)=>'<div class="experiment-end"><div><span class="eyebrow"><i class="led"></i> 实测记录</span><p>'+desc+'</p></div><a class="under" href="#source-'+ref+'">查依据 '+icon('out')+'</a><a class="go" href="#'+link+'">'+next+icon('go')+'</a></div>'
function note(t,src=''){return '<div class="result"><span>'+t+'</span>'+(src?'<b>'+src+'</b>':'')+'</div>'}
function setupRelay(){
 const a=$('#relay')
 a.innerHTML=demoIntro('02','接力演练','周一了，<br>能发了吗<em>？</em>','旧聊天里有发布时间、修改要求，还有 AI 自己的答复。换个助手，你会把哪些依据交给它？',
 '<button id="relay-key">只交关键词</button><button id="relay-all">交原话和上下文</button>',
 '按一次只读测试改编 · 此页不会发布或发送消息。')+
 '<div class="instrument"><header><span>收件箱　/　助手 B</span><span id="relay-status"></span></header><div class="cards" id="relay-cards"></div><div id="relay-end"></div></div>'+
 ending('handoff','豆包和 WorkBuddy 分别用约 17 秒和 45 秒找回对方记录中的决定。各一次测试，归档另计。','restore','找回旧稿')
 function show(correct){
  $('#relay-key').setAttribute('aria-pressed',String(!correct));$('#relay-all').setAttribute('aria-pressed',String(correct))
  $('#relay-status').textContent=correct?'已核对角色与时序':'仅命中关键词'
  $('#relay-cards').innerHTML=(correct?
   '<article class="peel"><span>12 月　 /　 本人</span><b>周一下午先看过样稿，再发布。</b><strong>本人决定</strong></article><article><span>稍后　 /　 AI 助手</span><b>已记录发布安排。</b><small>后发的回复不能替人授权。</small></article>':
   '<article><span>10 月　/　旧话题</span><b>提到了同一个关键词</b><small>在结果里排第一，但月份不对。</small></article><article class="dim"><span>12 月　/　目标会话</span><b>最后一条本人决定</b><small>缺失上下文</small></article>')
  $('#relay-end').innerHTML=correct?note('接手结果','先递交样稿，等本人确认。'):note('接手结果','先停下。找到同名记录，不等于找对了决定。')
 }
 $('#relay-key').onclick=()=>show(false);$('#relay-all').onclick=()=>show(true);show(false)
}
function setupRestore(){
 const a=$('#restore')
 a.innerHTML=demoIntro('03','恢复演练','我要的那版，<br>已经被覆盖了<em>。</em>','我只记得写过「先试跑两周，按结果提成」。有三份同名文件，哪份才对？',
 '<button id="version-search">按线索查找</button><button id="version-write" disabled>备份现稿，再恢复</button><button id="version-reset" hidden>还原演练</button>',
 '三份为本站合成样稿。只改变当前页面里的副本，不读写你的电脑。')+
 '<div class="instrument"><header><span>合作草案　/　版本库</span><span id="version-trail"></span></header><div class="versions"></div><div id="backup"></div></div>'+
 ending('version','历史测试中，三版盲样里 V2 排第一。恢复后内容指纹一致，覆盖前的 V3 另存。','rescue','中断续作')
 const docs=['先试跑一个月，收取固定服务费。','先试跑两周，按结果提成。','先试跑两周，统一收取固定服务费。']
 let file=2,backup=-1,match=-1
 function show(){
   $('#version-trail').textContent='当前 V'+(file+1)
   $('.versions').innerHTML=docs.map((v,i)=>'<article class="'+(i===match?'peel':'')+'"><span>V'+(i+1)+'</span><b>'+v+'</b><small>'+(i===match?'两条都命中':i===backup?'已留备份':i===file?'当前版本':'')+'</small></article>').join('')
   $('#version-write').disabled=match<0||file===match
   $('#version-search').disabled=match>=0
   $('#version-reset').hidden=match<0
   $('#backup').innerHTML=backup>=0?note('恢复完成','V2 已恢复，V3 也还在。'):match===1?note('已定位 V2','先保留 V3，再把 V2 复制到工作区。'):note('线索','「试跑两周」和「按结果提成」要同时满足。')
 }
 $('#version-search').onclick=()=>{match=docs.findIndex(t=>t.includes('试跑两周')&&t.includes('按结果提成'));show()}
 $('#version-write').onclick=()=>{if(match<0||file===match)return;backup=file;file=match;show()}
 $('#version-reset').onclick=()=>{file=2;match=backup=-1;show()};show()
}
function setupResume(){
 const a=$('#rescue')
 a.innerHTML=demoIntro('04','中断演练','跑到一半断了，<br>从哪一步接<em>？</em>','这批报告有的只有数据，有的只剩页面。接手时先核对两者，跳过已完成的任务。',
 '<button id="verify-job">检查 15 份报告</button><button id="resume-job" disabled>从断点补跑</button><button id="replay-job" hidden>重新演练</button>',
 '按真实故障改编 · 缺页位置与中断时点为演示设定，浏览器现场计算。')+
 '<div class="instrument"><header><span>批次 08　/　报告复查</span><span id="jobs-count"></span></header><div id="jobs"></div><div id="jobs-note"></div></div>'+
 ending('batch','2026 年 8 月，追查数据和页面不同步后，实际补齐 11 份日报、3 份周报、1 份月报。','make','回看提案')
 const file=Array.from({length:15},(_,i)=>({id:i,label:i<11?'D'+num(i+1):i<14?'W'+num(i-10):'M01',data:i%3!==1,html:i%3!==2,verified:false,runs:0}))
 let stopped=false,job=null,ready=false
 const count=()=>file.filter(x=>x.verified).length
 function draw(){
   $('#jobs-count').textContent='通过 '+num(count())+' / 15'
   $('#jobs').innerHTML=file.map(f=>'<div class="'+(f.verified?'ok':ready?'fail':'pending')+'"><span>'+f.label+'</span><b>'+(f.verified?f.runs?'已补 ✓':'已验 ✓':ready?f.data?'缺页面':'缺数据':'待检查')+'</b></div>').join('')
 }
 function display(title,text){$('#jobs-note').innerHTML=note(title,text);draw()}
 const run=$('#resume-job'),check=$('#verify-job'),replay=$('#replay-job')
 function endRun(){clearInterval(job);job=null;run.disabled=true;run.textContent='从断点补跑';replay.hidden=false;display('验收通过','补齐 10 份，跳过原有 5 份。没有一份重复执行。')}
 function tick(){
   const row=file.find(f=>!f.verified)
   if(!row){endRun();return}
   row.runs++;row.data=row.html=row.verified=true
   if(count()===10&&!stopped){
     stopped=true;clearInterval(job);job=null;run.disabled=false;run.textContent='继续剩余 5 份'
     display('模拟中断','10 份已确认。接手时只补余下 5 份。');return
   }
   display('补跑中','逐份校验数据和页面，已完成的直接跳过。')
   if(count()===15)endRun()
 }
 run.onclick=()=>{if(!ready||job)return;run.disabled=true;replay.hidden=true;job=setInterval(tick,light.matches?35:185)}
 check.onclick=()=>{ready=true;file.forEach(x=>x.verified=x.data&&x.html);run.disabled=check.disabled;check.disabled=true;display('检查完毕','5 份完整。另有 5 份缺数据，5 份缺页面。')}
 replay.onclick=()=>setupResume()
 display('待核对','D 为日报，W 为周报，M 为月报。')
}
setupRelay();setupRestore();setupResume()
function evidence(i){
 const v=hist[i],mode=i===0?'restore':i===2||i===9?'rescue':i===3?'origin':'relay'
 const more=i===2?'这次任务很小。结论只限于一次中断后能续上并交付。':i===9?'这里是历史补跑的数量。演练页另外设定了哪些步骤已完成。':i===0?'演练公开的是自拟的 3 版示例，不含当时的原稿。':i===3?'文件名命中只能定位文件，不能证明读到了内容。':'已将记录压缩为摘要。这个页面只读展示，不连私人对话。'
 $('#ev').innerHTML='<span class="eyebrow"><i class="led"></i> '+safe(v.ref)+'</span><h2 id="eTitle">'+safe(v.title)+'</h2><p>'+safe(v.body)+'</p><small>'+more+'</small><a class="go" href="#'+mode+'">回到演练 '+icon('go')+'</a>'
 if(!receipt.open)receipt.showModal()
}
$('#eClose').onclick=()=>receipt.close()
receipt.addEventListener('click',e=>{if(e.target===receipt)receipt.close()})
receipt.addEventListener('close',()=>{if(location.hash.startsWith('#source-'))history.replaceState(null,'','#'+(scrollY<$('#proof').offsetTop?'make':scrollY<$('#library').offsetTop?'proof':'library'))})
function fill(value){
 let matches=value.trim()?search(value):[rows[0],rows[4],rows[2],rows[1],rows[5],rows[3],rows[10],rows[6],rows[7],rows[8],rows[9]]
 $('#matches').textContent=matches.length?(value.trim()?matches.length+' 项相关结果':'系统说明与项目记录'):'没有足够依据'
 $('#hits').innerHTML=matches.slice(0,9).map((v,i)=>'<a href="'+v.go+'"><div><span>'+safe(v.ref)+'</span><b>'+safe(v.title)+'</b><p>'+safe(v.caption||v.body)+'</p></div>'+(v.art?'<img src="'+v.art+'" loading="lazy" alt="">':'')+icon('out')+'</a>').join('')||'<p class="missing">本站的公开材料里没找到匹配内容。试试「试香」「周一」或「研发预算」。</p>'
 $('#hits').scrollTop=0
}
$('#query').oninput=e=>fill(e.target.value)
$('#lookup').onsubmit=e=>{e.preventDefault();fill($('#query').value)}
all('#quick button').forEach(b=>b.onclick=()=>{fill($('#query').value=b.textContent);$('#hits').scrollIntoView({block:'nearest'})})
fill('')
let gated=false
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!gated){gated=true
 const start=performance.now();all('[data-value]').forEach(el=>{const n=Number(el.dataset.value);let run=now=>{const v=light.matches?1:Math.min(1,(now-start)/940);el.textContent=Math.round((1-(1-v)**4)*n).toLocaleString('en-US');if(v<1)requestAnimationFrame(run)};requestAnimationFrame(run)})
}}).observe($('.benches'))

function revisionModel(cost,units){
 const baseline=44000,each=36,threshold=Math.ceil((baseline+10*cost)/each)
 const diff=units*each-10*cost-baseline,remaining=units-threshold
 const show=n=>Number(n).toLocaleString('en-US',{maximumFractionDigits:1})
 const signed=diff===0?'刚好持平':(diff>0?'多出 ':'还差 ')+show(Math.abs(diff)/10)+' 万'
 const result=diff>0?'先小范围试投':diff===0?'没有安全余量':'暂缓追加投放'
 const distance=remaining===0?'达到门槛':(remaining>0?'多出 ':'还差 ')+show(Math.abs(remaining))+' 辆'
 return {cost,units,diff,show,threshold,remaining,signed,
  headline:'交付 '+show(units)+' 辆，'+signed,
  calculation:'（4,400 ＋ '+show(cost)+'）÷ 3.6',
  real:show((diff+baseline)/10),
  headlineShort:'扣完投放，月贡献 '+show((diff+baseline)/10)+' 万',
  result:cost===0?(diff<0?'暂缓降价':diff===0?'没有安全余量':'可先试售'):result,distance,
  signal:diff<0?'minus':diff===0?'even':'plus',tint:diff<0?'FF612D':diff===0?'F3CE74':'BDEA9E'}
}
function buildBrief(v){
 const k=titles.find(x=>x.id==='motor')
 const edge=v.show(v.threshold)
 const path=[
  '# 价格委员会 · 假设变更单',
  '',
  '本次推演使用模拟数字。两份文件分开保存，原稿可以随时复核。',
  '',
  '## 最新判断',
  v.headline+'。'+v.result+'。',
  '月交付至少 '+edge+' 辆才能守住原有贡献，'+v.distance+'。',
  '',
  '## 从哪里开始核对',
  '1. 《新车定价》原案第 3 页。每辆车原价 23.9 万元，变动成本 19.5 万元。降价 8,000 元后，单车贡献由 4.4 万元变成 3.6 万元。',
  '2. 原案第 5 页。不追加投放时，按原来每月 1,000 辆、4,400 万元贡献计算，最低月交付量为 1,223 辆。',
  '3. 原案第 6 页。加入投放预算，再对照净交付量。补页使用下列新假设，原稿仍保留原来的对照组。',
  '',
  '## 这次改动',
  '- 预计每月净交付 '+v.show(v.units)+' 辆，额外投放 '+v.show(v.cost)+' 万元。',
  '- 月贡献扣除投放后为 '+v.show(v.units)+' × 3.6 − '+v.cost+' = '+v.real+' 万元。',
  '- 月交付门槛为 '+v.calculation+'，向上取整得 '+edge+' 辆。',
  '- 这里的贡献只扣变动成本和本次投放，未扣房租、人力等固定费用，不能当作净利润。',
  '',
  '## 下一步',
  '在同类门店中保留一组原价对照。扣除跨店转单和提前透支的订单，再看全区域净交付量。把金融贴息、置换补贴、经销返利一并计入价格，按真实毛利重算。',
  '',
  '## 来源与边界',
  k.date+' · '+k.origin+'，只沿用统一价格口径、核对客户与渠道行为的分析方法。业务场景、金额、销量均为重新设定的教学假设。仅按网页选定的两个数值在本机生成，没有访问私有档案。'
 ]
 return path.join('\n')
}
async function newSlide(v,jpg){
 const deck=new window.VTOffice.PPTX()
 deck.layout='LAYOUT_WIDE';deck.author='Vincent Tu';deck.subject='新车定价 · 追加投放敏感性';deck.company='Vincent Tu';deck.title='价格委员会｜更新至 '+v.units+' 辆 · '+v.cost+' 万元'
 const cn='Microsoft YaHei'
 deck.theme={headFontFace:cn,bodyFontFace:cn,lang:'zh-CN'}
 const p=deck.addSlide()
 p.background={color:'101A1F'}
 const text=(t,x,y,w,h,size,color='F9F9F5',bold=false,latin=false,over={})=>p.addText(String(t),{
   x,y,w,h,fontFace:latin?'Arial':cn,fontSize:size,bold,color,align:'left',valign:'middle',margin:0,
   breakLine:false,paraSpaceBefore:0,paraSpaceAfter:0,lang:'zh-CN',lineSpacingMultiple:1.0,objectName:t.slice?.(0,32)||'Value',...over
 })
 p.addImage({data:'data:image/jpeg;base64,'+jpg,x:7.33333,y:0,w:6,h:7.5,altText:'银灰色试验车的轮胎与轮毂',objectName:'Wheel'})
 text('PRICE UPDATE    /    定价决策补页',.59,.54,6.45,.34,13,'BDCED8',true)
 text(v.headline,.55,1.32,6.61,.7,26,'FAF9F4',true)
 text(v.show(v.threshold),.47,2.13,4.81,1.89,123,v.tint,true,true,{charSpacing:-4})
 text('辆',5.31,3.18,1.28,.65,31,v.tint,true)
 text('守住原月贡献所需的最低交付量',.6,4.34,6.22,.48,17,'BDCED8')
 p.addShape(deck.ShapeType.line,{x:.61,y:5.42,w:6.09,h:0,line:{width:.9,color:'65777C'}})
 text(v.calculation,.5,5.61,4.55,.46,16,'F6FAF7')
 text(v.distance,4.75,5.61,1.95,.46,15,v.tint,true,false,{align:'right'})
 text(v.headlineShort+'。'+v.result+'。',.61,6.2,6.4,.4,13,'F6FAF7',false)
 text('VINCENT TU    /    案例改编 · 模拟数据',.61,6.94,6.41,.23,10,'AEBFC8')
 p.addNotes(buildBrief(v).replace(/##? /g,'').split('\n'))
 return deck.write({outputType:'arraybuffer',compression:true})
}
function setupRevision(){
 const area=$('#revision'),cost=$('#extra'),units=$('#quantity'),write=$('#draft11'),note=$('#revision-state')
 const noteText=note.textContent,buttonText=write.innerHTML
 let last=null,busy=false
 function remember(v){
  const u=new URL(location.href)
  u.hash='revision';u.searchParams.set('params',v.cost+','+v.units)
  history.replaceState(null,'',u)
 }
 function refresh(save=true){
   const v=revisionModel(cost.valueAsNumber,units.valueAsNumber)
   for(const slider of [cost,units])slider.style.setProperty('--travel',100*(slider.valueAsNumber-Number(slider.min))/(Number(slider.max)-Number(slider.min))+'%')
   const currency=v.cost+' 万元',delivery=v.show(v.units)+' 辆'
   cost.setAttribute('aria-valuetext',currency);units.setAttribute('aria-valuetext',delivery)
   $('#new-title').innerHTML=v.cost?'再花 <em>'+v.cost+'</em> 万，<br>这笔账还算数吗？':'<em>不加</em>投放，<br>这笔账还算数吗？'
   for(let [id,val] of Object.entries({cost11:currency,unit11:delivery,limit11:v.show(v.threshold),headline11:v.headline,eq11:v.calculation,distance11:v.distance,result11:v.headlineShort,suggest11:v.result}))$('#'+id).textContent=val
   $('.amendment').dataset.gap=v.signal
   all('[data-rev]').forEach(b=>b.setAttribute('aria-pressed',String(v.units===1300&&v.cost===Number(b.dataset.rev))))
   if(last&&v.signal!==last.signal&&!light.matches)$('#limit11').animate([{opacity:.12,filter:'blur(3px)'},{opacity:1,filter:'blur(0)'}],{duration:355})
   if(save){remember(v);if(!busy)note.innerText=noteText}
   last=v
 }
 const currentParam=new URL(location.href).searchParams.get('params')
 if(/^\d{1,3},1\d{3}$/.test(currentParam||'')){
   const [a,b]=currentParam.split(',').map(Number)
   if(a>=0&&a<=500&&b>=1000&&b<=1600){cost.value=a;units.value=b}
 }
 for(const slider of [cost,units])slider.oninput=()=>refresh()
 all('[data-rev]').forEach(b=>b.onclick=()=>{cost.value=b.dataset.rev;units.value=1300;refresh()})
 refresh(false)
 write.onclick=async()=>{
   if(busy)return
   const v=last;busy=true;remember(v)
   write.disabled=true;write.setAttribute('aria-busy','true');write.textContent='正在写入…'
   note.textContent='生成决策补页，保留原版和本次计算依据。'
   try{
     await Promise.all(['package-motor','packer','scenario-office','revision-photo'].map(receive))
     const file=new window.VTZip(),ppt=await newSlide(v,window.VTWheel)
     file.file('01-决策补页-'+v.units+'辆-'+v.cost+'万元.pptx',ppt)
     file.file('02-新车定价原案.pptx',rawBooks.get('motor'),{base64:true})
     file.file('03-交接说明.md',buildBrief(v))
     const packed=await file.generateAsync({type:'blob',compression:'STORE'})
     takeBlob(packed,'定价推演-'+v.units+'辆-'+v.cost+'万元.zip')
     note.textContent='已打包 '+v.show(v.units)+' 辆、追加 '+v.cost+' 万元的版本。原提案 8 页，补页 1 页。'
   }catch(err){note.textContent='本机未能生成改稿。请检查压缩包是否解压完整，再试一次。';console.error(err)}
   finally{busy=false;write.disabled=false;write.removeAttribute('aria-busy');write.innerHTML=buttonText}
 }
}
setupRevision()

function jump(to,replace=false,skip=false){
 let origin=location.hash.slice(1);if(!skip&&origin!==to)setHash(to,replace)
 cancel()
 if(/^source-/.test(to)) {const idx=ids.indexOf(to.slice(7));if(idx>=0){evidence(idx);return}}
 if(receipt.open)receipt.close()
 if(to==='revision')$('#revision').hidden=false
 if(['proof','library','design','revision'].includes(to)){$('#'+to).scrollIntoView({behavior:light.matches?'instant':'smooth'});return}
 act=['relay','restore','rescue'].includes(to)?to:'make'
 $('#revision').hidden=act!=='make'||topic.id!=='motor'
 all('.act').forEach(section=>section.hidden=section.id!==act)
 all('[data-mode]').forEach(a=>a.dataset.mode===act?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))
 if(act==='make'){
   const token=new URLSearchParams(location.search).get('topic')
   if(token&&/^[a-z]+-[1-8]$/.test(token)){const k=titles.find(t=>t.id===token.split('-')[0]);if(k){topic=k;ask.value=k.question;slide=Number(token.slice(-1))}}
   if(to==='replay'){play()}else mark(({origin:0,privacy:1})[to]??2,false,true)
 }
 scrollTo({top:0,behavior:'instant'})
}
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[href^="#"]')
 if(!a||!a.hash||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)return
 e.preventDefault();jump(a.hash.slice(1))
})
addEventListener('hashchange',()=>jump(location.hash.slice(1),false,true))
jump(location.hash.slice(1)||'make',true,true)
if(!screen.childElementCount)mark(2,false,false)
if(location.hash&&['proof','library','design','revision'].includes(location.hash.slice(1)))addEventListener('load',()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
})()
