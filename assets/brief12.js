(()=>{
const $=q=>document.querySelector(q)
const data={
pilot:['邓白氏　·　总裁办主任','投标前，<br>时间花在<em>哪儿？</em>','我支持中国区总裁向全球管理层汇报，搭建五年期多情景估值模型。还有一项工作更具体，协调三国团队，处理投标截止前的等待。','投标准备周期　 /　本人履历口径',[
 ['投标协同','拆开投标前置条件','境外供应商准入、采购和付款都影响截标。我把三国团队需要确认的材料和依赖列在一起，提前协调卡点。'],
 ['总裁汇报','把增长机会写成可以追问的假设','为中国区总裁梳理业务现状与增长机会，支持面向全球管理层的汇报。把五年期估值拆成多个情景，让讨论落到关键假设。'],
 ['AI 试点','研究和数据，分开验收','竞品研究看比较标准是否成立。营收采集看来源、财年和币种能否逐行核对。下面两份记录保留了各自的验收过程。']
 ],'<a href="research.html">竞品研究 ↗</a><a href="revenue.html">营收复核 ↗</a>'],
ops:['贝泰妮　·　销售运营战略副经理兼副总裁助理','业绩在涨，<br>利润<em>跟上了吗？</em>','我为管理层编写 15 份以上经营分析与月度工作报告。汇报要解释差异从哪来，下一次会议该找谁核对。','经营分析　 /　阅读路径复原',[
 ['渠道','先对齐金额的口径','把销售额、费用和利润按渠道拆开。跨渠道比较时，要先弄清返点和佣金计在哪一期。'],
 ['区域','同一个变化，是否每个区域都发生？','分区域回看同一渠道。先分清是少数区域的异常，还是整条渠道都在变化，再确定复核范围。'],
 ['产品','销量和产品结构分开看','拆到产品后，再看销售增长是否来自利润不同的品类。我也参与账单解析、费用采集自动化，让核对能从原账单开始。']
 ],'<a href="ledger.html">动手复盘一笔佣金 · 模拟 ↗</a>'],
consult:['安永帕特农　·　高级顾问','为什么不再<br>回<em> 4S 店？</em>','我参与汽车售后战略研究，对标十余家车企的新能源售后服务。把问卷、专家访谈和同业比较放到一起，才能判断该改价格、服务还是渠道。','团队研究　 /　交付结构重绘',[
 ['问卷','从最近一次选择往回问','“你觉得贵吗”和“你为什么换店”是两道不同的问题。把满意度和实际去向分开，才知道要继续追问什么。'],
 ['访谈','把一句“贵”拆开','用专家访谈追查配件、工时和报价透明度。每一项都可能让车主觉得贵，对应的动作却不一样。'],
 ['建议','每条建议都要能回到问题','把车主离开的原因、同业做法、可调整的环节放到一起。价格、服务、渠道分别讨论，保留还缺的依据。']
 ],'<a href="folios.html#motor">看另一道汽车定价题 · 改编 ↗</a>']}
const chart=(k,j)=>k==='pilot'?[ 
'<div class="compare12"><strong>7–10 <small>天</small></strong><i style="--size:100%"></i><strong>2–4 <small>天</small></strong><i style="--size:40%"></i></div><p>优化前后周期区间。首月投标数量环比增加 150%，未统计为中标或 AI 收益。</p>',
'<div class="fan12"><b>5 <small>年</small></b><svg viewBox="0 0 500 190"><g fill="none" stroke-width="4"><path d="M5 154Q260 135 493 9" stroke="#fc4c1b"/><path d="M5 154Q230 120 493 84" stroke="#171919"/><path d="M5 154Q230 122 493 168" stroke="#b8b9bc"/></g></svg></div><p>五年期模型的情景结构示意，曲线不代表公司预测。</p>',
'<div class="mini12"><img src="assets/study-a.svg" alt="竞品研究"><img src="assets/study-b.svg" alt="营收复核"></div><p>本人提出问题、决定业务口径与验收标准。AI 辅助梳理资料、匹配数据。</p>'][j]:k==='ops'?'<div class="layers12"><strong>15<em>+</em></strong><small>份经营分析与月度工作报告</small>'+['01　渠道 / 费用','02　区域 / 分布','03　产品 / 结构'].map((s,i)=>'<div class="'+(i===j?'chosen':'')+'">'+s+'</div>').join('')+'</div>':'<div class="book12"><div><b>98</b> 页<br>汽车售后<br>用户研究</div><div><b>66</b> 页<br>研发信息化<br>规划</div></div><p>两份团队交付物的页数，封面为示意。左侧复盘聚焦售后研究。</p>'
function view(){
 let k=location.hash.slice(1);if(!Object.hasOwn(data,k))k='pilot'
 const [firm,h,intro,label,dd,links]=data[k]
 document.body.dataset.job=k
 const ids=Object.keys(data)
 ;[...document.querySelectorAll('.choices a')].forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+k)))
 $('#return').href='index.html#resume-'+k;$('#next').href='#'+ids[(ids.indexOf(k)+1)%ids.length]
 $('#feature').innerHTML='<div class="role"><small>'+firm+'</small><h1>'+h+'</h1><p>'+intro+'</p><nav class="pick">'+dd.map((d,i)=>'<button data-i="'+i+'">'+d[0]+'</button>').join('')+'</nav><div id="body12" aria-live="polite"></div><div class="assoc">'+links+'</div></div><div class="figure"><div class="cap12">'+label+' <b>VT</b></div><div id="chart"></div><small>岗位工作复盘　/　已重绘，未使用公司原稿</small></div>'
 function focus(i){for(let b of document.querySelectorAll('.pick button'))b.setAttribute('aria-pressed',String(+b.dataset.i===i));$('#body12').innerHTML='<h2>'+dd[i][1]+'</h2><p>'+dd[i][2]+'</p>';$('#chart').innerHTML=chart(k,i)}
 for(let b of document.querySelectorAll('.pick button'))b.onclick=()=>focus(+b.dataset.i)
 focus(0);scrollTo(0,0)
}
addEventListener('hashchange',view);view()
})()