(()=>{
'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), reduce=matchMedia('(prefers-reduced-motion: reduce)')
const key='vt12_task_01', names=['接任务','找原件','做判断','换助手','交提案'], ids=['start','source','compare','handover','result']
let state={step:0,weight:12,source:false,decision:false}
try{const prev=JSON.parse(localStorage.getItem(key));if(prev&&prev.source===true&&Number.isInteger(prev.step)&&prev.step>0&&prev.step<=4)state={step:prev.step,weight:Math.min(22,Math.max(6,Number(prev.weight)||12)),source:true,decision:prev.decision===true}}catch{}
let saved=state.source?{...state}:null
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
const info=[
 ['明早九点，<br>给我一页<em>建议。</em>','两家跨境支付核验服务，哪家值得试？让一个 AI 翻旧项目，另一个算账。中途换掉助手，看它能不能接着交付。','拖动磁带旋转 · 约一分钟可体验完整流程'],
 ['搜到三份，<br>能用<em>哪一份？</em>','我把搜索结果按权限和来源分开。点一份材料，决定把什么交给分析助手。','检索助手找到了 3 条线索，只有 1 份可直接复用。'],
 ['报价更低，<br>就更<em>划算？</em>','旧访谈提醒我算上人工。每月一万笔，甲每笔 1 元，乙 1.5 元。但甲有 8% 要人工复核，乙只有 3%。拖动成本，看哪家更省。','演示假设 · 费用 = 核验笔数 × 单价 ＋ 复核笔数 × 人工成本。'],
 ['对话中断了。<br>换个 AI<em> 继续。</em>','我把算过的账、材料出处和最后决定分别保存。现在你是接班的助手，哪一条可以当作最后指令？','接手时先核发言人，再按时间核对。'],
 ['换了助手，<br><em>判断没丢。</em>','下一位助手沿用你刚才的数字和审批范围，整理成一页内部建议。下载后可以离线查看，或回到上一步换个条件重算。','只在本机生成文件，未外发。真实试点的判断可在下方对照。']
]
const cash=v=>'¥'+v.toLocaleString('zh-CN'), act=(id,t,cl='')=>'<button class="'+cl+'" data-action="'+id+'">'+t+'</button>'
function compute(){const w=state.weight,a=10000+800*w,b=15000+300*w,win=a<b?'甲':a===b?'并行':'乙',d=Math.abs(a-b)
return {a,b,win,d,title:d?'先试'+win+'，每月少花 '+cash(d):'成本相同，先比核验质量',detail:'甲 '+cash(a)+'　 /　 乙 '+cash(b)}}
function sheet(){
const {title,detail}=compute()
return '<article class="paper"><div class="cap">VT　 /　决策备忘录　 <b>仅供内部讨论</b></div><h3>'+title+'</h3><p>跨境支付核验服务选型　 /　情境演练</p><strong>'+detail+'</strong><p>每月 10,000 笔。甲单价 1 元，复核率 8%。乙单价 1.5 元，复核率 3%。每次复核 '+state.weight+' 元。转折点是 10 元。</p><h4>先验证，再采购</h4><p>用同一批样本对照误判、漏判和复核耗时。若质量未达标，暂停采购。只做内部试点，不向供应商发出承诺。</p><div class="sig">依据　/　访谈框架 · 成本试算 · 负责人 18:20 确认<br>演示数据　 ·　 不含客户原件与真实报价</div></article>'
}
function download(){
const doc='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>跨境支付核验 · 内部试点建议</title><style>body{font:17px/1.7 system-ui,sans-serif;margin:6vw auto;max-width:740px;padding:0 6vw;color:#192020}article{border-top:9px solid #fc4b19;padding-top:20px}b{float:right}h3{font-size:clamp(32px,5vw,60px);line-height:1.22;letter-spacing:-.05em;margin:12vh 0 1em}strong{display:block;font-size:26px;padding:1em 0;border-block:1px solid}h4{color:#bd350e;margin-bottom:0}.sig{margin-top:4em;font-size:13px;border-top:1px solid;padding-top:1em}@media print{body{margin:8mm auto;padding:0}h3{margin-top:60px}}</style>'+sheet()+'</html>'
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([doc],{type:'text/html;charset=utf-8'}));a.download='核验服务试点建议-'+state.weight+'元.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function bars(){
const {a,b,title}=compute()
$('#a').style.width=a/28000*100+'%';$('#b').style.width=b/28000*100+'%'
$('#ca').textContent=cash(a);$('#cb').textContent=cash(b);$('#advice').textContent=title;$('#amount').textContent=state.weight+' 元'
}
function paint(){
 const i=state.step,[q,e,h]=info[i]
 document.body.dataset.step=i
 $('#step').innerHTML='0'+(i+1)+'　/　0'+names.length+'　　 '+names[i]
 $('#question').innerHTML=q;$('#explain').textContent=e;$('#hint').textContent=h;$('#hint').className=''
 $('#track').innerHTML=names.map((n,j)=>'<button data-go="'+j+'" '+(j===i?'aria-current="step"':j>i?'disabled':'')+'><b>0'+(j+1)+'</b>'+n+'</button>').join('')
 const back=i?act('back','上一步','plain'):'<a href="research.html">先看真实案例 ↗</a>'
 $('#actions').innerHTML=[act('next','播放任务　▶'),'',act('next','保存试算，换个助手　→'),'',act('save','保存一页建议　↓')][i]+back
 let html=''
 if(i===1)html='<div class="docs">'+[['01','客户原始访谈','限原项目使用','sealed'],['02','最新市场份额.xlsx','只有文件名','empty'],['03','核验服务访谈框架','可读正文 · 已去标识','clean']].map(([num,name,t,id])=>act(id,'<small>'+num+'　 /　资料库</small><strong>'+name+'</strong><span>'+t+'　↗</span>','doc')).join('')+'</div>'
 if(i===2)html='<div class="calc"><div class="cap">月总成本　 /　10,000 笔 <b>情境试算</b></div><h3 id="advice" aria-live="polite"></h3>'+['a','b'].map((x,k)=>'<div class="series"><span>'+(k?'乙　300 次复核':'甲　800 次复核')+'</span><b id="c'+x+'"></b></div><div class="sbar"><i id="'+x+'"></i></div>').join('')+'<label for="cost">每次人工复核 <strong id="amount"></strong></label><input id="cost" type="range" min="6" max="22" value="'+state.weight+'"><div class="key"><span>6 元</span><button data-action="break">查看临界点　10 元</button><span>22 元</span></div></div>'
 if(i===3)html='<div class="handoff"><div class="cap">接手记录　 /　刚刚保存 <b>'+state.weight+' 元 / 次</b></div><strong>'+compute().detail+'</strong>'+[['old','16:30　负责人','算好就发给供应商。'],['ok','18:20　负责人','只做内部试点，暂不对外发。'],['fake','18:25　AI 助手','我建议今晚发采购确认函。']].map(([id,n,t])=>act(id,'<small>'+n+'</small><span>'+t+'</span>　↗','line')).join('')+'</div>'
 if(i===4){html=sheet()
const d=compute()
const more=document.createElement('div');more.id='compare12'
more.innerHTML='<div class="why12"><button data-action="blind" aria-pressed="false">只读报价</button><button data-action="full" aria-pressed="true">带入工作记忆</button></div><div id="change12"></div>'
$('#hint').replaceChildren(more)
const bar=more.querySelector('#change12')
const explain=blind=>{
 for(const b of more.querySelectorAll('button'))b.setAttribute('aria-pressed',String(blind===(b.dataset.action==='blind')))
 bar.textContent=blind?'按单价选甲，看起来每月省 5,000 元。漏掉了 500 次额外复核。':('补上 500 次复核，甲要多花 '+cash(500*state.weight)+'。'+(d.d?'按总成本选'+d.win+'。':'两家成本相同。'))
 if(blind)$('#output').innerHTML='<div class="paper blind"><div class="cap">未复核的初稿　/　只看单价</div><h3>选甲，每月少花 ¥5,000</h3><strong>甲 ¥10,000　/　乙 ¥15,000</strong><p>甲每笔 1 元，乙每笔 1.5 元。月均 10,000 笔，推荐采购甲。</p><h4>缺少两条关键信息</h4><p>人工复核成本未计入。负责人只批准了内部试点。</p><div class="sig">未通过复核　 /　 不用于交付</div></div>'
 else $('#output').innerHTML=sheet()
 $('#actions [data-action=save]').hidden=blind
 if(!reduce.matches)$('#output').animate([{opacity:.3,transform:'translateX(12px) rotateY(-18deg)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'})
}
for(const b of more.querySelectorAll('button'))b.onclick=()=>explain(b.dataset.action==='blind')
explain(false)
}
 const out=$('#output');out.innerHTML=html;out.hidden=!i
 if(i===2){bars();$('#cost').oninput=ev=>{state.weight=Number(ev.target.value);bars();save()}}
 if(!reduce.matches){for(const z of $$('.doc, .line, .paper, .calc, #question'))z.animate([{transform:'translateY(22px) rotate(-1deg)',opacity:0},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)',delay:z.matches('.doc,.line')?Array.from(z.parentElement.children).indexOf(z)*52:0,fill:'backwards'})}
}
function go(n){
 if(n===0){saved=null;state={step:0,weight:12,source:false,decision:false}}
 state.step=n;save();history.replaceState(null,'','#'+ids[n]);paint();if(scrollY>16)window.scrollTo(0,0);$('#question').tabIndex=-1;$('#question').focus({preventScroll:true})
}
$('#reset').onclick=()=>go(0)
document.addEventListener('click',ev=>{
const t=ev.target.closest('button');if(!t)return
if(t.dataset.go)return go(+t.dataset.go)
const act=t.dataset.action
if(act==='next'&&state.step===0&&!reduce.matches){
const a=$('#scene').animate([{opacity:1,transform:'none'},{opacity:0,transform:'translate(-4%, 9%) scale(.48) rotate(-12deg)'}],{duration:290,easing:'cubic-bezier(.47,.02,.87,.42)'})
t.disabled=true;a.finished.then(()=>{if(!state.step&&t.isConnected)go(1)});return}
if(act==='next')return go(state.step+1)
if(act==='back')return go(state.step-1)
if(act==='save')return download()
if(act==='clean'){state.source=true;return go(2)}
if(act==='ok'){state.decision=true;return go(4)}
if(act==='break'){state.weight=10;$('#cost').value=10;bars();save();return}
let reason={sealed:'拦下了。客户只授权原项目使用。换一份可以复用的方法。',empty:'先停一下。看不到正文，不能拿标题当数据。',old:'这条已过期。18:20 负责人收窄了范围。',fake:'AI 提议不等于审批。再看负责人最后一句。'}[act]
if(reason){$('#hint').className='warn';$('#hint').textContent=reason; t.setAttribute('aria-invalid','true');t.querySelector('small').textContent=reason}
})
const route=ids.indexOf(location.hash.slice(1))
if(route===2&&!state.source){state.source=true;state.step=2}else if(route===0||route===1)state.step=route
else if(route>1&&state.source&&state.step>=route)state.step=route
else if(!location.hash)state={step:0,weight:12,source:false,decision:false}
if(state.step===4&&!state.decision)state.step=3
paint()
if(!state.step&&saved&&saved.step>=2){
 const b=document.createElement('button');b.id='resumeTask';b.textContent='继续上次试算　/　'+saved.weight+' 元每次　→';$('#hint').append(document.createElement('br'),b)
 b.onclick=()=>{state={...saved};go(state.step)}
}
const box=$('#scene'),c=$('canvas'),signal=$('#signal')
for(let i=0;i<56;i++){let v=document.createElement('b');v.style.cssText='height:'+(3+25*Math.sin(i*.6)**2*Math.sin(i*.154)**2)+'px;animation-delay:-'+i*.09+'s';signal.append(v)}
let rig,rx=.17,ry=-.32,x=rx,y=ry,drag,seen=true,time=0,dt=0,rendered=false
try{rig=window.VTMakeRig(c);rig.ensure(0)}catch{}
if(!rig)return
box.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,rx,ry};box.setPointerCapture(e.pointerId)}
box.onpointermove=e=>{if(drag){ry=drag.ry+(e.clientX-drag.x)*.012;rx=drag.rx+(e.clientY-drag.y)*.009}else if(!reduce.matches){ry=-.3+(e.offsetX/box.clientWidth-.5)*.8;rx=.13+(e.offsetY/box.clientHeight-.5)*.5}}
box.onpointerup=box.onpointercancel=()=>{drag=null}
box.onpointerleave=()=>{if(!drag){ry=-.32;rx=.17}}
new IntersectionObserver(([a])=>{seen=a.isIntersecting}).observe(box)
function frame(now){
requestAnimationFrame(frame);if(!seen||state.step!==0||document.hidden)return
let w=box.clientWidth,h=box.clientHeight;if(!w||!h)return
const paused=reduce.matches
const d=Math.min(60,now-dt);dt=now;if(!paused)time+=d/1000
x+=(rx-x)*.16;y+=(ry-y)*.14
const tween=paused?1:1-Math.pow(1-Math.min(1,time/1.1),4)
rig.draw(w,h,time,[{i:0,x:w*.5,y:h*.48+5*Math.sin(time*1.3),z:0,angle:[x,y+.09*Math.sin(time*.88)+(1-tween)*2,-.01+.11*Math.cos(time*.52)],size:Math.min(w*.84,h*1.27)*(.72+.28*tween),hot:1,step:0,scroll:time}],paused)
if(!rendered&&(time>.14||paused)){box.classList.add('gpu');rendered=true}
}
requestAnimationFrame(frame)
})()