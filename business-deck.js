(() => {
  "use strict";

  const app = window.BusinessRoom;
  const {safe, money, time, wholeFmt, scaleLevels} = app.helpers;
  const el = id => document.getElementById(id);
  const W = 1280, H = 720;
  const C = {
    paper:"F3F1E7", white:"FAF8EE", ink:"142620", dark:"132620", deep:"0C1C17",
    sub:"52605A", grid:"CDD2C6", darkGrid:"3D5348", dim:"AEC0B2",
    lime:"DCFA97", green:"46745B", soft:"D4DECA", red:"AB462D", coral:"FF9A75", blush:"EFDDD0",
  };
  const chapters = [
    ["决策","DECISION"], ["月账","UNIT ECONOMICS"], ["工时","CAPACITY"], ["回款","CASH FLOW"],
    ["假设","DRIVERS"], ["证据","EVIDENCE"], ["行动","NEXT STEPS"],
  ];
  const amount = (value, visible = true) => visible ? money(value, true) : "—";
  const asHours = (value, visible = true) => visible ? time(value) : "—";
  const pct = value => wholeFmt.format(value * 100) + "%";
  const rateLabel = value => "¥" + wholeFmt.format(value) + "/h";
  const lossColor = (value, dark = false) => value < -.005 ? (dark ? C.coral : C.red) : (dark ? C.lime : C.ink);
  const active = model => model.projects.length > 0;
  const folio = number => String(number).padStart(2, "0");
  let position = 0, pptxLoader, pointerStart, lastDrawn;

  function scene(index, dark = false) {
    const items = [];
    const ink = dark ? C.paper : C.ink;
    const muted = dark ? C.dim : C.sub;
    const rule = dark ? C.darkGrid : C.grid;
    let motion = "";
    const push = (kind, props) => items.push({kind, motion, ...props});
    const d = {
      bg:dark ? C.dark : C.paper, items, ink, muted, rule,
      t:(value,x,y,w,fs,opts={}) => push("text",{value,x,y,w,fs,color:ink,face:"cn",...opts}),
      num:(value,x,y,w,fs,opts={}) => d.t(value,x,y,w,fs,{face:"latin",bold:true,...opts}),
      line:(x1,y1,x2,y2,color=rule,weight=1) => push("line",{x1,y1,x2,y2,color,weight}),
      box:(x,y,w,h,color) => push("box",{x,y,w,h,color}),
      dot:(x,y,r,color) => push("dot",{x,y,r,color}),
      layer:name => {motion = name;},
      reader:(title,lines) => {d.title = title; d.lines = lines;},
      head:(title,description) => {
        d.t(title,56,103,1168,52,{bold:true});
        if (description) d.t(description,58,178,1164,20,{color:muted});
      },
    };
    d.box(56,52,14,14,dark ? C.lime : C.green);
    d.num(chapters[index][1],83,50,420,16,{color:muted});
    d.t("经营决策简报 / 情境试算",822,48,402,17,{align:"right",color:muted});
    d.line(56,650,1224,650);
    d.t("税前人民币 · 《全球经营机会库与回款测算》",56,666,850,14,{color:muted});
    d.num("VINCENT TU     ·     "+folio(index+1)+" / "+folio(chapters.length),951,665,273,14,{align:"right",color:muted});
    return d;
  }

  function selection(m) {
    const selected = m.projects.slice(0,2).map(p => p.id+" "+p.label).join("  /  ");
    if (!active(m)) return "尚未选择项目";
    const tail = m.projects.length > 2 ? "  等 "+m.projects.length+" 项" : "";
    return selected + tail + (m.projects.length > 1 ? "  ·  同月启动" : "");
  }

  function valueSize(value, ideal, width) {
    return Math.min(ideal, Math.floor(width / Math.max(1, value.length * .60)));
  }

  function summary(s,m) {
    const d = scene(0,true), has = active(m);
    const monthly = amount(m.matureAfter,has);
    const annual = amount(m.final.after,has);
    const headline = m.headline;
    d.head(headline,selection(m));

    d.layer("focus");
    d.box(56,235,773,240,C.deep);
    d.box(56,235,7,240,has && m.matureAfter < -.005 ? C.coral : C.lime);
    d.t("普通月 · 扣除本人时间成本",86,258,710,20,{color:C.dim});
    d.num(monthly,79,300,722,valueSize(monthly,107,722),{color:lossColor(m.matureAfter,true)});
    d.t("按第 7–12 月的平均单量估算",86,433,701,17,{color:C.dim});
    d.box(845,235,379,240,C.lime);
    d.t("首年 · 累计扣时结余",870,260,329,19,{color:C.ink,bold:true});
    d.num(annual,866,311,331,valueSize(annual,52,331),{color:m.final.after < -.005 ? C.red : C.ink});
    d.line(870,388,1197,388,C.green);
    d.t("含启动付现和筹备工时",870,419,329,17,{color:C.ink});
    d.layer("");

    const facts = [
      ["当前时薪",rateLabel(s.rate)],
      ["峰值工时",has ? time(m.maxPeak)+"  /  M"+m.peakAt : "—"],
      ["最深现金缺口",has ? money(-Math.min(0,m.low)) : "—"],
    ];
    facts.forEach(([label,value],i) => {
      const x = 58+i*389;
      d.t(label,x,503,343,17,{color:C.dim});
      d.num(value,x-2,530,345,valueSize(value,31,345),{color:i===1 && m.startOverflow ? C.coral : C.paper});
    });
    d.t(m.verdict,58,600,1166,19,{color:C.dim});
    d.reader(headline,[selection(m),"普通月扣时 "+monthly+" · 首年扣时 "+annual,m.verdict]);
    return d;
  }

  function cashTick(number) {
    const prefix = number < 0 ? "−" : "";
    const magnitude = Math.abs(number);
    return prefix + (magnitude >= 1000 ? (magnitude/1000).toLocaleString("en",{maximumFractionDigits:2})+"k" : String(magnitude));
  }

  function blank(d, message) {
    d.box(56,237,1168,339,C.white);
    d.line(95,339,1185,339);
    d.t(message,95,375,1090,29,{bold:true,align:"center"});
    d.line(95,467,1185,467);
  }

  function waterfall(s,m) {
    const d = scene(1), has = active(m);
    const cost = m.matureHours * s.rate;
    const title = !has ? "普通月结余怎么来的" : m.matureAfter < -.005 ? "扣完工时，普通月转负" : "把时间算进去，还有多少";
    d.head(title,"普通月 · 第 7–12 月平均单量 · 单位为元");
    if (!has) {
      blank(d,"回到调参，选中项目后查看月账");
      d.reader(title,["选中项目后可拆解普通月现金、工时成本和扣时结余。"]);
      return d;
    }

    const {bottom,top,ticks} = scaleLevels([m.matureCash,m.matureAfter],4);
    const y = v => 476 - (v-bottom)/(top-bottom)*240;
    const plotX = 114, plotR = 890;
    const columnX = [175,425,675], barWidth = 148;
    ticks.forEach(v => {
      d.line(plotX,y(v),plotR,y(v),v === 0 ? C.green : C.grid,v === 0 ? 1.5 : 1);
      d.num(cashTick(v),56,y(v)-9,47,14,{align:"right",color:C.sub});
    });
    const values = [m.matureCash,-cost,m.matureAfter];
    const range = [[0,m.matureCash],[m.matureCash,m.matureAfter],[0,m.matureAfter]];
    const colors = [C.green,C.blush,m.matureAfter < -.005 ? C.red : C.lime];
    d.layer("plot");
    range.forEach(([from,to],i) => {
      const x = columnX[i], low = Math.min(y(from),y(to));
      d.box(x,low,barWidth,Math.max(2,Math.abs(y(from)-y(to))),colors[i]);
      if (i<2) d.line(x+barWidth,y(to),columnX[i+1],y(to),C.sub,1.25);
    });
    d.layer("focus");
    ["普通月净现金","本人时间成本","扣时后结余"].forEach((label,i) => {
      d.t(label,columnX[i]-33,501,214,18,{align:"center",color:C.sub});
      const value = amount(values[i]);
      d.num(value,columnX[i]-38,536,224,valueSize(value,35,224),{align:"center",color:i===2 ? lossColor(values[i]) : C.ink});
    });
    d.layer("");

    d.box(921,230,303,345,C.ink);
    d.t("打平时薪",947,258,248,21,{color:C.dim});
    const threshold = m.critical == null ? "—" : money(m.critical);
    d.num(threshold,943,295,249,valueSize(threshold,55,249),{color:C.lime});
    d.t("元／小时",948,365,249,17,{color:C.dim});
    d.line(948,417,1197,417,C.darkGrid);
    d.t("时间成本 = 工时 × 时薪",948,447,249,17,{color:C.paper});
    d.num(time(m.matureHours)+" × "+rateLabel(s.rate),946,484,253,27,{color:C.paper});
    d.reader(title,["净现金 "+amount(m.matureCash)+" · 时间成本 "+amount(-cost),"扣时后 "+amount(m.matureAfter)+" · 打平时薪 "+threshold]);
    return d;
  }

  function capacity(s,m) {
    const d = scene(2), has = active(m);
    const monthHours = m.months.map((row,i) => row.hours + (i === 0 ? m.prep : 0));
    const firstOver = monthHours[0] - s.capacity;
    const title = !has ? "给启动留出时间" : firstOver > .001 ? "筹备把首月推过上限" :
      m.startOverflow ? "月均之外，还要看峰值" : "当前排期在工时上限内";
    d.head(title,"每月工时 · 筹备计入第 1 月");
    if (!has) {
      blank(d,"当前只设置了月工时上限 "+time(s.capacity));
      d.reader(title,["月工时上限 "+time(s.capacity)+" · 选中项目后核对峰值和筹备时间。"]);
      return d;
    }

    const {top,ticks} = scaleLevels([m.maxPeak,s.capacity],4);
    const plotX = 114, plotR = 912, base = 488;
    const y = value => base - (value/top)*228;
    const x = i => 148+i*64;
    ticks.filter(v => v >= 0).forEach(v => {
      d.line(plotX,y(v),plotR,y(v));
      d.num(String(v)+"h",57,y(v)-9,44,14,{align:"right",color:C.sub});
    });
    d.layer("plot");
    m.months.forEach((row,i) => {
      const full = monthHours[i];
      if (row.hours > 0) d.box(x(i)-16,y(row.hours),32,base-y(row.hours),i===m.peakAt-1 ? C.green : C.soft);
      if (i===0 && m.prep>0) d.box(x(i)-16,y(full),32,y(row.hours)-y(full),C.blush);
      if (full > s.capacity+.001) d.line(x(i)-16,y(full),x(i)+16,y(full),C.red,3);
    });
    d.line(plotX,y(s.capacity),plotR,y(s.capacity),C.red,1.5);
    d.layer("");
    m.months.forEach((_,i) => d.num(String(i+1),x(i)-20,506,40,14,{align:"center",color:C.sub}));
    d.t("月",892,505,23,14,{color:C.sub});
    const legend = [[C.soft,"当月交付及管理"],[C.blush,"首月筹备"],[C.red,"月上限 "+time(s.capacity)]];
    legend.forEach(([color,label],i) => {
      const left = 114+i*227;
      d.box(left,556,21,10,color);
      d.t(label,left+31,550,181,16,{color:C.sub});
    });

    d.box(945,230,279,356,C.white);
    const stats = [
      ["首月筹备",time(m.prep),C.ink],
      ["第 "+m.peakAt+" 月 · 峰值",time(m.maxPeak),m.startOverflow ? C.red : C.ink],
      [m.room < -.001 ? "普通月超额" : "普通月余量",time(m.room),m.room < -.001 ? C.red : C.ink],
    ];
    stats.forEach(([label,value,color],i) => {
      const py = 252 + i*108;
      if(i) d.line(966,py-12,1200,py-12);
      d.t(label,966,py,234,17,{color:C.sub});
      d.num(value,963,py+27,242,40,{color});
    });
    const note = m.startOverflow ? "峰值超上限 "+time(m.maxPeak-s.capacity)+"。"+(m.projects.length>1 ? "先排单项，分期开工后重算。" : "先调整筹备排期与交付范围。") : "峰值在上限内，按实际交付和返工工时复算。";
    d.t(note,57,604,1166,18,{color:C.sub});
    d.reader(title,["月上限 "+time(s.capacity)+" · 首月含筹备 "+time(monthHours[0]),note]);
    return d;
  }

  function timeline(_s,m) {
    const d = scene(3,true), has = active(m);
    const title = !has ? "回款与结余如何累积" : m.afterTurn === "年内未回正" ? "扣时后，首年未持续回正" :
      "扣时后，"+m.afterTurn.replaceAll(" ","")+"持续回正";
    d.head(title,"模拟到账按账期分摊 · 纵轴为累计金额（元）");
    if (!has) {
      d.box(56,237,1168,339,C.deep);
      d.t("回到调参，选中项目后查看回款曲线",95,375,1090,28,{align:"center",bold:true});
      d.reader(title,["选中项目后可查看累计净现金与累计扣时结余。"]);
      return d;
    }

    const rows = [{cash:-m.startup,after:-m.startup},...m.months];
    const {bottom,top,ticks} = scaleLevels(rows.flatMap(row => [row.cash,row.after]),5);
    const x = i => 118+i*62;
    const y = v => 527 - (v-bottom)/(top-bottom)*261;
    const horizon = 3;
    d.box(x(0),251,x(horizon)-x(0),276,C.deep);
    ticks.forEach(v => {
      d.line(x(0),y(v),x(12),y(v),v === 0 ? C.dim : C.darkGrid,v === 0 ? 1.5 : 1);
      d.num(cashTick(v),56,y(v)-9,53,14,{color:C.dim,align:"right"});
    });
    d.line(x(horizon),252,x(horizon),527,C.darkGrid);
    d.line(x(0),527,x(12),527,C.darkGrid);
    rows.forEach((_,i) => d.num(String(i),x(i)-20,537,40,14,{color:C.dim,align:"center"}));
    d.t("月",879,536,27,14,{color:C.dim});

    d.layer("plot");
    [["cash",C.paper],["after",C.lime]].forEach(([key,color]) => {
      rows.forEach((row,i) => {
        if(i) d.line(x(i-1),y(rows[i-1][key]),x(i),y(row[key]),color,3);
      });
      rows.forEach((row,i) => {
        if(i===horizon || i===12) d.dot(x(i),y(row[key]),5,color);
      });
    });
    d.layer("");
    [[C.paper,"累计净现金"],[C.lime,"累计扣时结余"]].forEach(([color,label],i) => {
      const left = 118+i*204;
      d.line(left,587,left+32,587,color,3);
      d.t(label,left+44,577,153,16,{color});
    });

    d.line(914,229,914,610,C.darkGrid);
    const metrics = [
      ["第 3 月 · 累计扣时",amount(m.months[2].after),lossColor(m.months[2].after,true)],
      ["第 12 月 · 累计扣时",amount(m.final.after),lossColor(m.final.after,true)],
      ["年末 · 尚未到账",money(m.final.pending),C.paper],
    ];
    metrics.forEach(([label,value,color],i) => {
      const py=254+i*113;
      d.t(label,944,py,275,18,{color:C.dim});
      d.num(value,939,py+32,285,valueSize(value,42,285),{color});
      d.line(944,py+86,1224,py+86,C.darkGrid);
    });
    d.t("第 0 月仅扣启动付现，第 1 月计入筹备工时。现金持续回正："+m.cashTurn,56,614,1168,14,{color:C.dim});
    d.reader(title,["前 90 天扣时 "+amount(m.months[2].after)+" · 首年扣时 "+amount(m.final.after),"年末未到账 "+money(m.final.pending)+" · 现金持续回正 "+m.cashTurn]);
    return d;
  }

  function assumptions(s,m) {
    const d = scene(4), has = active(m);
    const title = m.asset ? "先验证存量流入" : "先证报价、交付与到账";
    const delays = m.projects.map(p => p.delay);
    const fastest = Math.min(...delays);
    const latest = Math.max(...delays);
    const lag = !has ? "—" : fastest === latest ? fastest+" 天" : fastest+"–"+latest+" 天";
    const allAsset = m.asset && m.projects.length === 1;
    const priceGain = m.projects.reduce((sum,p) => sum + p.matureVolume*p.net*.10,0);
    const timeSaved = m.projects.reduce((sum,p) => sum + p.matureVolume*p.perUnitHours*.10,0);
    const rows = [
      [allAsset ? "流入假设" : "单量系数",pct(s.volume),m.asset ? "插件仍按一项资产，流入系数最多 100%。" : "倍数作用于计划，实际获客待验证。"],
      ["报价系数",pct(s.price),has ? "上调 10%，普通月约多留 "+money(priceGain)+"。" : "选中项目后估算报价变化。"],
      ["单笔工时系数",pct(s.work),allAsset ? "资产维护用固定工时，需核卖方工单。" : has ? "单笔工时降 10%，普通月约省 "+time(timeSaved)+"。" : "选中项目后估算交付工时。"],
      ["当前账期",lag,"本次统一顺延 "+s.delay+" 天，需核合同和到账凭证。"],
    ];
    d.head(title,"当前参数 · 提价与提效各按单因素估算");
    rows.forEach(([label,value,note],i) => {
      const x = 56+(i%2)*593, y = 228+Math.floor(i/2)*187;
      d.box(x,y,575,173,i===0 ? C.lime : C.white);
      d.t(label,x+25,y+21,525,19,{color:C.sub,bold:true});
      d.t(value,x+21,y+46,532,50,{bold:true,face:value.includes("天")?"cn":"latin"});
      d.line(x+25,y+111,x+550,y+111,i===0 ? C.green : C.grid);
      d.t(note,x+25,y+127,525,18,{color:C.sub});
    });
    d.t("提价与提效看普通月结余，账期看累计现金。",56,615,1168,16,{color:C.sub});
    d.reader(title,rows.map(([label,value,note]) => label+" "+value+"。"+note));
    return d;
  }

  function demonstration(_s,m) {
    const d = scene(5);
    const p04 = m.projects.find(p => p.id === "P04");
    const title = m.asset ? "先核实资产的三条证据链" : p04 ? "P04 已跑通样本核对" : "先拿到一份可复核样本";
    const description = m.asset ? "插件尽调 · 核对卖方材料和资产能否转移" :
      p04 ? "上新前新旧表核对 · 虚构商品样本" : "交付证据 · 在承诺报价之前验证";
    d.head(title,description);

    if (p04 && !m.asset) {
      const stages = [
        ["12","行虚构商品","原始表与旧主档"],
        ["8","组问题 / 涉及 9 行","AI 提出差异建议"],
        ["3","行进入变更预览","逐项由人确认"],
      ];
      stages.forEach(([value,label,note],i) => {
        const x = 56+i*395;
        d.box(x,229,378,214,i===1 ? C.lime : C.white);
        d.layer("focus");
        d.num(value,x+25,250,320,72);
        d.layer("");
        d.t(label,x+28,337,320,22,{bold:true});
        d.t(note,x+29,385,326,18,{color:C.sub});
      });
      d.box(56,467,1168,122,C.ink);
      d.num("100 / 100",79,496,340,56,{color:C.lime});
      d.t("稳定键换序检查一致",452,487,724,22,{color:C.paper,bold:true});
      d.t("省时与准确率待真实样本实测。AI 只建议，由人员确认。",453,534,730,19,{color:C.dim});
      d.reader(title,["虚构样本 12 行，8 组问题涉及 9 行，3 行进入预览。","按稳定键换序 100 次一致。AI 只建议，由人员确认。省时与准确率待实测。"]);
      return d;
    }

    const cards = m.asset ? [
      ["交易凭证","按月把支付账单和入账对齐","拆出退款、平台费和一次性收入"],
      ["续费留存","分开看续费、流失与新增","核对付费用户集中度和迁移条款"],
      ["维护与转移","核实工单、依赖、权属与权限","把维护工时和交接成本回填模型"],
    ] : [
      ["取得样本","用脱敏数据和买方约定验收","明确输入、输出和允许的变更"],
      ["独立复核","把遗漏和误报分别记下","涉及客户数据的修改交给人员确认"],
      ["记录成本","分开记录交付和返工时间","让真实耗时和实际报价进入复算"],
    ];
    cards.forEach(([label,a,b],i) => {
      const x=56+i*395;
      d.box(x,230,378,318,i===0 ? C.lime : C.white);
      d.num(folio(i+1),x+26,261,318,58,{color:C.green});
      d.t(label,x+27,349,323,30,{bold:true});
      d.line(x+28,404,x+347,404,i===0 ? C.green : C.grid);
      d.t(a,x+28,435,320,18,{color:C.sub});
      d.t(b,x+28,471,320,18,{color:C.sub});
    });
    d.t(m.asset ? "插件现金流单列复算，服务项目的利润不能替插件证明回本。" : "交付质量以复核记录为准，保留缺漏、误报和耗时。",56,601,1168,18,{color:C.sub});
    d.reader(title,cards.map(([label,a,b]) => label+"。"+a+"，"+b+"。"));
    return d;
  }

  function decision(s,m) {
    const d = scene(6,true), has=active(m);
    const p04 = m.projects.find(p => p.id === "P04");
    const first = p04 || m.projects[0];
    const asset = m.projects.find(p => p.id === "P18");
    const shortfall = asset && asset.months.at(-1).after < -.005;
    const blocked = has && (m.matureAfter < -.005 || m.room < -.001);
    const title = !has ? "选定一项，再安排验证" : asset ? "收购前，只推进尽调" : blocked ? "先改条件，再定试单" :
      m.final.after < -.005 ? "先压启动投入，再试首单" :
      m.projects.length>1 ? "先跑一项，再决定加码" : "限时验证，再决定扩单";
    d.head(title,"建议节奏 · 每步完成后再进入下一步");
    const steps = asset ? [
      ["第 1 周","核卖方账","查流水、退款和续费","要求逐月凭证可验"],
      ["第 2 周","复算插件","把购入价和维护成本单列","用交接实耗调整筹备工时"],
      ["尽调复盘","决定是否出价","按资产现金与扣时结余审","通过后再谈估值与条款"],
    ] : !has ? [
      ["第 1 周","选一项","按机会库筛选一个候选","设定工时和现金上限"],
      ["第 2 周","核数据","确认报价、账期与交付","用模型复算扣时和回款"],
      ["首轮复盘","定验证","约定样本验收和实耗记录","达到试单门槛再启动"],
    ] : [
      ["第 1 周",blocked ? "改价或缩范围" : "锁定验证范围",p04 ? "以 "+p04.id+" 为候选，核脱敏新旧表" : "以 "+first.id+" 为候选，核交付样本",blocked ? "扣时结余与工时都合格才运行" : "约定验收证据和实耗记录"],
      ["第 2 周","验证交付","计时交付、复核和返工","超出限额即停，重算月账"],
      ["首款到账后","判断复购","核实到账金额与耗时","第二次独立付费后再扩单"],
    ];
    steps.forEach(([when,heading,a,b],i) => {
      const x=56+i*395;
      d.box(x,236,378,231,i===0 ? C.lime : C.deep);
      const color=i===0 ? C.ink : C.paper, muted=i===0 ? C.green : C.dim;
      d.t(when,x+24,258,330,18,{color:muted});
      d.t(heading,x+22,295,331,29,{color,bold:true});
      d.line(x+24,352,x+354,352,i===0 ? C.green : C.darkGrid);
      d.t(a,x+24,375,330,17,{color});
      d.t(b,x+24,413,330,17,{color:muted});
    });

    let gate = "当前月工时上限 "+time(s.capacity)+" · 先选项目并核算启动投入";
    if (asset) {
      gate = "P18 · 启动付现 "+money(asset.setup)+"   /   首年扣时 "+amount(asset.months.at(-1).after);
    } else if (first) {
      gate = first.id+" · 建议筹备上限 "+time(first.prep)+"   /   启动付现上限 "+money(first.setup);
    }
    const next = shortfall ? "插件单项首年仍有缺口，先缓收购。" : asset ? "卖方凭证与维护成本核实后，再审收购。" :
      blocked ? "当前条件未过关，复算通过后再启动。" :
      has && m.final.after < -.005 ? "首年扣时仍为负，先压启动投入并复核到账时点。" :
      first ? (m.startOverflow ? "按峰值重排工时。每次只验证一项。" : "把真实到账和实耗回填模型，再审是否扩大。") : "项目选定后，才有可评审的试算。";
    d.line(56,501,1224,501);
    d.t(gate,56,528,1168,23,{color:C.lime,bold:true});
    d.t(next,56,579,1168,20,{color:C.dim});
    d.reader(title,[gate,next,...steps.map(([when,heading,a]) => when+" · "+heading+"。"+a+"。")]);
    return d;
  }

  const sections = [summary,waterfall,capacity,timeline,assumptions,demonstration,decision];

  function asSvg(scene) {
    const alignMap = {left:"start",center:"middle",right:"end"};
    const items = scene.items.map(item => {
      const col = "#"+item.color;
      const style = item.motion ? ' class="board09-'+item.motion+'"' : "";
      if (item.kind==="box") return '<rect'+style+' x="'+item.x+'" y="'+item.y+'" width="'+item.w+'" height="'+item.h+'" fill="'+col+'"/>';
      if (item.kind==="line") return '<line'+style+' x1="'+item.x1+'" y1="'+item.y1+'" x2="'+item.x2+'" y2="'+item.y2+'" stroke="'+col+'" stroke-width="'+item.weight+'"/>';
      if (item.kind==="dot") return '<circle'+style+' cx="'+item.x+'" cy="'+item.y+'" r="'+item.r+'" fill="'+col+'"/>';
      const pos = item.align==="right" ? item.x+item.w : item.align==="center" ? item.x+item.w/2 : item.x;
      const font = item.face==="cn" ? "PingFang SC, Microsoft YaHei, sans-serif" : "Arial, sans-serif";
      return '<text'+style+' x="'+pos+'" y="'+(item.y+item.fs*.87)+'" font-family="'+font+'" text-anchor="'+(alignMap[item.align]||"start")+'" font-size="'+item.fs+'" font-weight="'+(item.bold?700:400)+'" fill="'+col+'">'+safe(item.value)+'</text>';
    }).join("");
    return '<svg role="img" aria-label="'+safe(scene.title)+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" fill="#'+scene.bg+'"/>'+items+'</svg>';
  }

  function draw(force = false) {
    const deck = el("deck");
    if (deck.hidden) {
      lastDrawn = null;
      return;
    }
    const {state,model} = app.read();
    if (!force && lastDrawn === model) return;
    lastDrawn = model;
    const slide = sections[position](state,model);
    el("deck-art").innerHTML = asSvg(slide);
    el("board09-reader").innerHTML = '<strong>'+safe(slide.title)+'</strong>'+slide.lines.map(line=>'<p>'+safe(line)+'</p>').join("");
    el("prev-slide").disabled = position === 0;
    el("next-slide").disabled = position === chapters.length-1;
    el("slide-tabs").querySelectorAll("button").forEach((b,i) => {
      if (i === position) b.setAttribute("aria-current","page");
      else b.removeAttribute("aria-current");
    });
  }

  function show(index, moveFocus = false) {
    const next = Math.max(0,Math.min(chapters.length-1,index));
    if (next === position) return;
    position = next;
    draw(true);
    if (moveFocus) el("deck-art").focus({preventScroll:true});
  }

  function loadPptx() {
    if (window.businessPptx) return Promise.resolve(window.businessPptx);
    if (!pptxLoader) pptxLoader = new Promise((resolve,reject) => {
      const script = document.createElement("script");
      const unavailable = () => {
        pptxLoader = null;
        script.remove();
        reject(new Error("export unavailable"));
      };
      script.src = "business-pptx.js";
      script.onload = () => window.businessPptx ? resolve(window.businessPptx) : unavailable();
      script.onerror = unavailable;
      document.head.append(script);
    });
    return pptxLoader;
  }

  async function exportDeck() {
    const button = el("export-deck");
    const status = el("export-status");
    button.disabled = true;
    status.textContent = "正在生成 "+chapters.length+" 页简报…";
    const {state,model} = app.read();
    try {
      const scenes = sections.map(build => build(state,model));
      const write = await loadPptx();
      await write(scenes,{ids:model.projects.map(p=>p.id),rate:state.rate,
        input:"单量 "+pct(state.volume)+"｜报价 "+pct(state.price)+"｜每单工时 "+pct(state.work)+"｜账期加 "+state.delay+" 天｜月工时上限 "+time(state.capacity)});
      status.textContent = "已生成 "+chapters.length+" 页可编辑 PPTX。";
    } catch (error) {
      console.error(error);
      status.textContent = "导出未成功。请检查 business-pptx.js 是否在同一目录。";
    } finally {
      button.disabled = false;
    }
  }

  const css = document.createElement("style");
  css.textContent = `
    #deck.board09 .deck-controls{gap:0}
    #deck.board09 #slide-tabs{grid-template-columns:repeat(7,minmax(0,1fr));min-width:0}
    #deck.board09 #slide-tabs button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:7px 5px}
    #deck.board09 #slide-tabs span{font-family:Arial,sans-serif;color:#aba898;font-size:10px}
    #deck.board09 .deck-controls button[aria-current=page]{background:#253126;color:#dcfa97;box-shadow:inset 0 -2px #dcfa97}
    #deck.board09 #slide-tabs button[aria-current=page] span{color:#dcfa97}
    #deck.board09 #deck-art:focus-visible,#deck.board09 button:focus-visible{outline:2px solid #dcfa97;outline-offset:3px}
    #deck.board09 #board09-reader{display:none}
    @media(max-width:650px){
      #deck.board09 #slide-tabs{grid-template-columns:repeat(4,minmax(0,1fr))}
      #deck.board09 #slide-tabs button{min-height:39px;gap:4px;border:1px solid #3e3a30;margin:-1px 0 0 -1px}
      #deck.board09 .deck-controls>button{min-width:31px}
      #deck.board09 #deck-art{box-shadow:0 8px 35px #0005}
      #deck.board09 #board09-reader{display:block;margin-top:14px;padding:14px;color:#e1e1d4;background:#1d241e;border-left:2px solid #dcfa97;font-size:13px;line-height:1.6}
      #deck.board09 #board09-reader strong{display:block;color:#dcfa97}
      #deck.board09 #board09-reader p{margin:4px 0 0}
    }
    @keyframes board09-rise{from{opacity:.08;transform:translateY(10px)}to{opacity:1;transform:none}}
    @keyframes board09-reveal{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
    @media(prefers-reduced-motion:no-preference){
      #deck.board09 #deck-art svg{animation:board09-rise .38s cubic-bezier(.22,.74,.35,1) both}
      #deck.board09 .board09-focus{animation:board09-rise .57s .12s cubic-bezier(.22,.74,.35,1) both}
      #deck.board09 .board09-plot{animation:board09-reveal .85s .15s cubic-bezier(.22,.74,.35,1) both}
    }
  `;
  document.head.append(css);
  el("deck").classList.add("board09");
  const reader = document.createElement("div");
  reader.id = "board09-reader";
  el("deck").querySelector(".deck-controls").after(reader);

  el("slide-tabs").innerHTML = chapters.map(([label],i) =>
    '<button type="button" data-slide="'+i+'"><span aria-hidden="true">'+folio(i+1)+'</span>'+safe(label)+'</button>').join("");
  el("slide-tabs").addEventListener("click",e => {
    const button = e.target.closest("[data-slide]");
    if (button) show(Number(button.dataset.slide));
  });
  el("prev-slide").addEventListener("click",e => show(position-1,e.detail===0));
  el("next-slide").addEventListener("click",e => show(position+1,e.detail===0));
  el("deck-art").addEventListener("keydown",e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      show(position+(e.key==="ArrowRight"?1:-1));
      e.preventDefault();
    }
  });
  el("deck-art").addEventListener("pointerdown",e => {
    pointerStart = e.pointerType==="touch" ? {id:e.pointerId,x:e.clientX,y:e.clientY} : null;
  });
  el("deck-art").addEventListener("pointerup",e => {
    if (pointerStart?.id !== e.pointerId) return;
    const dx = e.clientX-pointerStart.x, dy = e.clientY-pointerStart.y;
    if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4) show(position+(dx<0?1:-1));
    pointerStart = null;
  });
  el("deck-art").addEventListener("pointercancel",() => {pointerStart = null;});
  el("export-deck").addEventListener("click",exportDeck);
  document.addEventListener("business:update",() => draw());
  draw();
})();
