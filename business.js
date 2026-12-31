(() => {
  "use strict";
  const data = window.businessData;
  const el = id => document.getElementById(id);
  const cashFmt = new Intl.NumberFormat("zh-CN", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const wholeFmt = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 0});
  const fmt = v => cashFmt.format(Math.abs(v) < .005 ? 0 : v).replace("-", "−");
  const money = (v, signed = false) => (v < -.005 ? "−" : signed && v >= .005 ? "+" : "") + "¥" + fmt(Math.abs(v));
  const wholeMoney = v => (v < -.5 ? "−" : "") + "¥" + wholeFmt.format(Math.abs(v));
  const time = v => {
    const minutes = Math.round(Math.abs(v) * 60);
    return Math.floor(minutes / 60) + "h" + (minutes % 60 ? String(minutes % 60).padStart(2, "0") + "m" : "");
  };
  const total = nums => nums.reduce((a, b) => a + b, 0);
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const safe = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const controls = [
    {key:"volume", label:"单量", max:200, step:5, suffix:"%", scale:100},
    {key:"price", label:"报价", max:150, step:5, suffix:"%", scale:100},
    {key:"work", label:"每单工时", max:200, step:5, suffix:"%", scale:100},
    {key:"delay", label:"账期顺延", max:15, step:1, suffix:" 天", scale:1},
    {key:"capacity", label:"每月时间上限", max:80, step:1, suffix:"h", scale:1},
  ];
  const defaultState = () => ({ids:new Set(data.defaults), rate:data.rate, capacity:data.capacity, ...data.presets[0], month:2});
  let state = defaultState(), model;
  const graphs = [
    "M1","M2","M3","M4","M5","M6","M7","M8","M9","M10","M11","M12"
  ];

  function evaluateProject(p, s) {
    const asset = p.id === "P18";
    const adjustedPrice = p.price * s.price * (asset ? Math.min(s.volume, 1) : 1);
    const net = adjustedPrice * p.retention;
    const perUnitHours = p.minutes * s.work / 60;
    const delay = p.delay + s.delay;
    const fractions = Array.from({length:4}, (_, i) => Math.max(0, 1 - Math.abs(delay/30 - i)));
    let orderPlan = 0, ordered = 0, cumCash = -p.setup, cumHours = p.prep, pending = 0;
    const receivables = [];
    const months = p.plan.map(qty => {
      orderPlan += qty * s.volume;
      const n = asset ? qty : Math.floor(orderPlan + 1e-8) - ordered;
      ordered += n;
      const due = n * net;
      receivables.push(due);
      const paid = total(fractions.map((f, idx) => f * (receivables[receivables.length - 1 - idx] ?? 0)));
      const outlay = n * p.variable + p.fixed;
      const hours = n * perUnitHours + p.admin;
      cumCash += paid - outlay;
      cumHours += hours;
      pending += due - paid;
      return {n, due, paid, outlay, hours, cash:cumCash, after:cumCash - cumHours*s.rate, pending};
    });
    const matureVolume = total(months.slice(6).map(m => m.n)) / 6;
    const matureHours = matureVolume * perUnitHours + p.admin;
    const matureCash = matureVolume * (net - p.variable) - p.fixed;
    return {...p, net, adjustedPrice, perUnitHours, delay, months, matureVolume, matureHours,
      matureCash, matureAfter:matureCash - matureHours*s.rate};
  }

  function breakMonth(series) {
    const idx = series.findIndex((_, i) => series.slice(i).every(y => y >= -.005));
    return idx < 0 ? "年内未回正" : "第 " + (idx + 1) + " 月";
  }

  function evaluate(s) {
    const projects = data.projects.filter(p => s.ids.has(p.id)).map(p => evaluateProject(p, s));
    const sum = key => total(projects.map(p => p[key]));
    const matureHours = sum("matureHours");
    const matureCash = sum("matureCash");
    const matureAfter = matureCash - matureHours * s.rate;
    const startup = sum("setup"), prep = sum("prep");
    const critical = matureHours > 0 && matureCash >= 0 ? matureCash/matureHours : null;
    const months = graphs.map((_, i) => Object.fromEntries(
      ["n", "due", "paid", "outlay", "hours", "cash", "after", "pending"].map(key => [key, total(projects.map(p => p.months[i][key]))])));
    const final = months[11];
    const room = s.capacity - matureHours;
    const maxPeak = Math.max(...months.map((m, i) => m.hours + (i === 0 ? prep : 0)));
    const startOverflow = projects.length && maxPeak > s.capacity + .001;
    let headline = "先选一项生意";
    let verdict = "选中项目，再试不同的时间单价和回款条件。";
    if (projects.length) {
      if (matureAfter < -.005) {
        headline = "这组条件下，先别接";
        verdict = "普通月扣时后为负。先改价、缩交付或减少固定投入。";
      } else if (room < -.001) {
        headline = "先减项目，再谈接单";
        verdict = "普通月已超工时上限。先拿掉低贡献项目，或重新约定交付范围。";
      } else if (matureAfter < .005 || final.after < -.005) {
        headline = "先验证，再扩单";
        verdict = "普通月账面站住，首年扣时仍薄。先用小单验证到账和交付时间。";
      } else {
        headline = "值得试单，先分开做";
        verdict = startOverflow
          ? "普通月有结余，含筹备工时的峰值超限。建议先跑通一项。"
          : "现金与扣时口径均为正。先拿一笔实收，把复购和耗时记清。";
        if (projects.length === 1) headline = "留好止损线，可以试单";
      }
    }
    const asset=projects.some(p=>p.id==="P18"),shortfall=final.after<-.005;
    const low=Math.min(...months.map(m=>m.cash),-startup);
    const peakAt=months.findIndex((m,i)=>Math.abs(maxPeak-m.hours-(i===0?prep:0))<.0001)+1;
    if(projects.length){
      if(asset){
       headline=shortfall?"首年未回本，先缓收购":"先核卖方流水，再谈收购"
       verdict=(shortfall?"首年扣时后还差 "+money(-final.after)+"。":"首年扣时后 "+money(final.after,true)+"。")+"单核插件的交易凭证、续费和维护。"
      }else if(shortfall&&matureAfter>=0){
       headline="普通月有余，首年没回本";verdict="首年扣时后差 "+money(-final.after)+"。先压低启动投入，复核到账时点。"
      }else if(startOverflow&&room>=0&&matureAfter>.005){
       headline=projects.length===1?"启动月需留出时间":"同月启动会超时"
       verdict="第 "+peakAt+" 月峰值 "+time(maxPeak)+"，超出 "+time(maxPeak-s.capacity)+"。"+(projects.length>1?"试试只接一项。":"先另排筹备。")
      }else if(!shortfall&&matureAfter>=.005&&room>=0)headline="可以小范围试单"
    }
    return {asset,low,peakAt,projects, matureHours, matureCash, matureAfter, startup, prep, critical, months,
      final, room, maxPeak, startOverflow, verdict, headline,
      yearHours:total(months.map(m => m.hours)) + prep,
      cashTurn:projects.length ? breakMonth(months.map(m => m.cash)) : "—",
      afterTurn:projects.length ? breakMonth(months.map(m => m.after)) : "—"};
  }

  function tickCash(n) {
    if (Math.abs(n) >= 1000) {
      return (n < 0 ? "−" : "") + (Math.abs(n) / 1000).toLocaleString("en", {maximumFractionDigits:1}) + "k";
    }
    return String(Math.round(n)).replace("-", "−");
  }
  function scaleLevels(list, rows) {
    const min = Math.min(0, ...list), max = Math.max(0, ...list);
    const step = Math.pow(10, Math.floor(Math.log10(Math.max(1, (max-min)/rows))));
    const gap = [1,2,2.5,5,10].map(n => n*step).find(n => n >= (max-min)/rows) || step;
    const bottom = min === 0 && max === 0 ? -1 : Math.floor(min/gap)*gap;
    const top = min === 0 && max === 0 ? 1 : Math.ceil(max/gap)*gap;
    return {bottom, top, ticks:Array.from({length: Math.round((top-bottom)/gap)+1}, (_, i) => bottom+i*gap)};
  }

  function renderSensitivity() {
    const W = 570, H = 295, L = 52, R = 551, T = 17, B = 257, maxRate = 500;
    const x = v => L + v/maxRate*(R-L);
    const a = model.matureCash, b = a - model.matureHours * maxRate;
    const {bottom,top,ticks} = scaleLevels([a,b], 5);
    const y = v => B - (v-bottom)/(top-bottom) * (B-T);
    const sX = x(state.rate), sY = y(model.matureAfter);
    const hatches = '<defs><pattern id="loss-lines" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#ff5a2b" stroke-width="1.1" opacity=".28"/></pattern><linearGradient id="profit-fade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#e8dfc6" stop-opacity=".26"/><stop offset="1" stop-color="#e8dfc6" stop-opacity=".03"/></linearGradient></defs>';
    const grids = ticks.map(v => '<g><line x1="'+L+'" x2="'+R+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="'+(v === 0 ? "#999284" : "#393830")+'" '+(v === 0 ? 'stroke-dasharray="4 4"' : '')+'/><text x="'+(L-9)+'" y="'+(y(v)+4)+'" text-anchor="end" fill="#a8a396">'+tickCash(v)+'</text></g>').join("");
    const axes = [0,100,200,300,400,500].map(v => '<g><line x1="'+x(v)+'" x2="'+x(v)+'" y1="'+T+'" y2="'+B+'" stroke="#36362f"/><text x="'+x(v)+'" y="'+(B+24)+'" text-anchor="middle" fill="#a8a396">'+v+'</text></g>').join("");
    const cross = model.critical != null && model.critical <= maxRate ? x(model.critical) : null;
    const posEnd = cross ?? (a > 0 ? R : L);
    const negStart = cross ?? (a >= 0 && b >= 0 ? R : L);
    const labelWidth = 70;
    const labelX = clamp(sX - labelWidth/2, L, R-labelWidth);
    const labelY = clamp(sY-35, T+2, B-23);
    const marker = model.projects.length ? '<line x1="'+sX+'" y1="'+B+'" x2="'+sX+'" y2="'+T+'" stroke="#ff633c" stroke-dasharray="3 4"/><circle cx="'+sX+'" cy="'+sY+'" r="7" fill="#1b1b19" stroke="#ff6d44" stroke-width="3"/><rect x="'+labelX+'" y="'+labelY+'" width="'+labelWidth+'" height="19" fill="#ff622e"/><text x="'+(labelX+labelWidth/2)+'" y="'+(labelY+13)+'" text-anchor="middle" fill="#181511" font-weight="750">¥'+state.rate+'/h</text>' : '';
    const segment = cross == null ? '<line x1="'+L+'" y1="'+y(a)+'" x2="'+R+'" y2="'+y(b)+'" stroke="'+(b < 0 ? "#ff663e" : "#e7dfc8")+'" stroke-width="2.4"/>' :
      '<polyline points="'+L+','+y(a)+' '+cross+','+y(0)+'" fill="none" stroke="#eee8d4" stroke-width="2.5"/><polyline points="'+cross+','+y(0)+' '+R+','+y(b)+'" fill="none" stroke="#ff6439" stroke-width="2.5"/><circle cx="'+cross+'" cy="'+y(0)+'" r="3" fill="#e9e1cf"/>';
    el("sensitivity").innerHTML = '<svg role="img" aria-label="'+safe("当前时薪 " + state.rate + " 元，扣时月结余 " + fmt(model.matureAfter) + " 元")+'" viewBox="0 0 '+W+' '+H+'" font-family="Space, Arial, sans-serif" font-size="12">'+hatches+axes+grids+
      (a > 0 ? '<path fill="url(#profit-fade)" d="M'+L+' '+y(0)+' V'+y(a)+' L'+posEnd+' '+y(Math.max(0,b))+' V'+y(0)+' Z"/>' : '')+
      (b < 0 ? '<path fill="url(#loss-lines)" d="M'+negStart+' '+y(0)+' L'+negStart+' '+y(Math.min(0,a))+' L'+R+' '+y(b)+' V'+y(0)+' Z"/>' : '')+
      segment+marker+'<text x="'+R+'" y="'+(B+39)+'" text-anchor="end" fill="#aaa698" font-family="sans-serif" font-size="10">时间单价 · 元/h</text></svg>';
  }

  function renderSelected() {
    const open = new Set([...el("selected").querySelectorAll("details[open]")].map(d => d.dataset.project));
    el("selected-count").textContent = model.projects.length + " / 20";
    el("selected").innerHTML = model.projects.length ? model.projects.map(p => '<details class="project" data-project="'+p.id+'" '+(open.has(p.id) ? "open" : "")+'><summary><span>'+p.id+'</span><strong>'+safe(p.label)+'</strong><span>'+money(p.matureAfter,true)+'</span></summary><p>计费单位 · '+safe(p.unit)+'</p><dl>'+[
      ["当前报价", money(p.adjustedPrice)],["单笔净应收", money(p.net)],["普通月单量", fmt(p.matureVolume)],["普通月工时",time(p.matureHours)],
      ["净现金/月",money(p.matureCash)],["每单工时",time(p.perUnitHours)],["账期",p.delay+" 天"],["启动现金",money(p.setup)],["首年净现金",money(p.months[11].cash)],["首年扣时后",money(p.months[11].after)]
    ].map(([k,v])=>'<div><dt>'+safe(k)+'</dt><dd>'+safe(v)+'</dd></div>').join("")+'</dl></details>').join("") : '<p>尚未选择项目。可从下方机会库挑选。</p>';
    el("project-list").querySelectorAll("input").forEach(input => {input.checked = state.ids.has(input.value);});
    el("portfolio-presets").querySelectorAll("button").forEach(b => {
      const ids = b.dataset.pick.split(" ");
      b.setAttribute("aria-pressed", ids.length === state.ids.size && ids.every(id => state.ids.has(id)));
    });
  }

  function renderInputs() {
    el("rate").value = state.rate;
    if (document.activeElement !== el("rate-num")) el("rate-num").value = state.rate;
    controls.forEach(c => {
      el("in-"+c.key).value = state[c.key]*c.scale;
      el("out-"+c.key).textContent = Math.round(state[c.key]*c.scale)+c.suffix;
    });
    el("scenario-presets").querySelectorAll("button").forEach((b, i) => {
      const p = data.presets[i];
      b.setAttribute("aria-pressed", ["volume","price","work","delay"].every(k => state[k] === p[k]));
    });
    el("rate-cues").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", state.rate === Number(b.dataset.rate)));
    const cap = el("capacity-track"), capMax = Math.max(25, state.capacity*1.15, model.matureHours*1.05);
    cap.setAttribute("aria-label", "普通月用量 " + time(model.matureHours) + "，时间上限 " + time(state.capacity));
    cap.classList.toggle("is-over", model.room < -.001);
    cap.firstElementChild.style.width = (model.matureHours/capMax*100)+"%";
    cap.lastElementChild.style.left = (state.capacity/capMax*100)+"%";
    el("capacity-max").textContent = Math.ceil(capMax)+"h";
    el("capacity-status").textContent = model.room < -.001 ? "超额 " + time(model.room) : "还可用 " + time(model.room);
  }

  function renderVerdict() {
    const u = model.projects.length > 0;
    const net = el("net");
    const title = model.projects.length === 1 ? "这项生意，" : model.projects.length === 2 ? "这两项生意，" : "这组生意，";
    el("report-title").innerHTML = title + "<br>值得接吗？";
    const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
    const target=u?model.matureAfter:0, prior=net._show??0
    cancelAnimationFrame(net._ticker);const now=performance.now()
    net.textContent=u?money(target,true):"—"
    if(!reduced&&u&&Math.abs(prior-target)>0.01){
      const roll=t=>{let f=Math.min(1,(t-now)/520);net._show=f===1?target:prior+(target-prior)*(1-Math.pow(1-f,3))
       net.textContent=money(net._show,true)
       net.classList.toggle('loss',net._show<-.005)
       if(f<1)net._ticker=requestAnimationFrame(roll)
      }
      net._ticker=requestAnimationFrame(roll)
    }else net._show=target
    const notice=el('risk-line')
    if(notice){
     notice.innerHTML=u?'<div><span>最深现金缺口</span><b>'+money(-Math.min(0,model.low))+'</b></div><div><span>第 '+model.peakAt+' 月 · 峰值工时</span><b>'+time(model.maxPeak)+'</b></div><div><span>首年扣时结余</span><b>'+money(model.final.after,true)+'</b></div>':''
     notice.classList.toggle('over',!!model.startOverflow)
     notice.classList.toggle('under',model.final.after<-.005)
     notice.hidden=!u
    }
    net.classList.toggle("long", net.textContent.length >= 11);
    net.classList.toggle("loss", model.matureAfter < -.005);
    el("hours").textContent = u ? time(model.matureHours) : "—";
    el("cash").textContent = u ? money(model.matureCash) : "—";
    el("critical").textContent = u && model.critical != null ? money(model.critical)+"/h" : "—";
    el("verdict").textContent = model.verdict;
  }

  function renderTimeline() {
    const W = 760, H = 252, L = 69, R = 744, T = 12, B = 235;
    const x = i => L + (i+.5)/12*(R-L);
    const {bottom,top,ticks} = scaleLevels(model.months.flatMap(m => [m.cash,m.after]),5);
    const y = v => B - (v-bottom)/(top-bottom)*(B-T);
    const active = model.months[state.month];
    const markX = x(state.month);
    const chosen = '<rect x="'+(markX-(R-L)/24)+'" y="'+T+'" width="'+((R-L)/12)+'" height="'+(B-T)+'" fill="#b2a996" opacity=".28"/>';
    const grids = ticks.map(v => '<g><line x1="'+L+'" x2="'+R+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="'+(v === 0 ? "#736b58" : "#b5ad98")+'" stroke-dasharray="'+(v === 0 ? "3 3" : "1 2")+'"/><text x="'+(L-10)+'" y="'+(y(v)+4)+'" text-anchor="end" fill="#514b3e">'+tickCash(v)+'</text></g>').join("");
    const lines = [["cash","#2a2922"],["after","#ba3e1d"]].map(([k,c]) => {
      const line = model.months.map((m,i) => x(i)+","+y(m[k])).join(" ");
      return '<polyline points="'+line+'" stroke="'+c+'" stroke-width="2.6" fill="none"/>'+
        model.months.map((m,i) => '<circle cx="'+x(i)+'" cy="'+y(m[k])+'" r="'+(i === state.month ? 5 : 2.5)+'" fill="'+c+'"/>').join("");
    }).join("");
    const clicks = graphs.map((_,i) => '<rect aria-hidden="true" data-month="'+i+'" x="'+(L+i/12*(R-L))+'" y="'+T+'" width="'+((R-L)/12)+'" height="'+(B-T)+'" fill="transparent" style="cursor:pointer"/>').join("");
    el("timeline").innerHTML = '<svg role="img" aria-label="十二个月累计现金和扣时后两条曲线" viewBox="0 0 '+W+' '+H+'" font-family="Space, Arial, sans-serif" font-size="13">'+chosen+grids+lines+clicks+'</svg>';
    el("months").querySelectorAll("button").forEach((b,i) => b.setAttribute("aria-pressed", i === state.month));
    el("month-heading").textContent = "第 "+(state.month+1)+" 月";
    const hours = active.hours + (state.month === 0 ? model.prep : 0);
    el("month-detail").innerHTML = [["交付量",wholeFmt.format(active.n)+" 单"],["本月模拟到账",money(active.paid)],["本月工时"+(state.month === 0 ? "（含筹备）" : ""),time(hours)],["未到账金额",money(active.pending)],["累计现金",money(active.cash,true)],["扣时后结余",money(active.after,true)]]
      .map(([k,v]) => '<div><dt>'+safe(k)+'</dt><dd>'+safe(v)+'</dd></div>').join("");
    el("ledger-tail").innerHTML = [["前 90 天 · 扣时后",money(model.months[2].after,true)],["首年 · 扣时后",money(model.final.after,true)],
      ["现金持续回正",model.cashTurn],["扣时后持续回正",model.afterTurn]].map(([k,v])=>'<div><span>'+safe(k)+'</span><strong>'+safe(model.projects.length ? v : "—")+'</strong></div>').join("");
  }

  function refresh() {
    model = evaluate(state);
    const oldGraph=el("sensitivity").querySelector("circle")
    const coord=oldGraph?[Number(oldGraph.getAttribute('cx')),Number(oldGraph.getAttribute('cy'))]:null
    const timeline=Array.from(el("timeline").querySelectorAll("polyline")).map(a=>a.getAttribute('points'))
    renderVerdict();
    renderSensitivity();
    renderSelected();
    renderInputs();
    renderTimeline();
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
      const cursor=el("sensitivity").querySelector("circle");
      if(cursor&&coord){let dx=coord[0]-cursor.getAttribute("cx"),dy=coord[1]-cursor.getAttribute("cy")
        if(Math.hypot(dx,dy)>13)cursor.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate(0,0)'}],{duration:335,easing:'ease-out'})
      }
      el("timeline").querySelectorAll("polyline").forEach((p,i)=>{
        const before=timeline[i],after=p.getAttribute("points")
        if(before&&before!==after){let a=document.createElementNS('http://www.w3.org/2000/svg','animate');a.setAttribute('attributeName','points');a.setAttribute('from',before);a.setAttribute('to',after);a.setAttribute('dur','.33s');p.append(a);a.beginElement()}
      })
    }
    document.dispatchEvent(new Event("business:update"));
  }

  function viewMode() {
    const deck = location.hash === "#deck";
    el("report").hidden = deck;
    el("deck").hidden = !deck;
    el("open-report").toggleAttribute("aria-current", !deck);
    if (!deck) el("open-report").setAttribute("aria-current", "page");
    el("open-deck").toggleAttribute("aria-current", deck);
    if (deck) el("open-deck").setAttribute("aria-current", "page");
    window.scrollTo(0,0);
    document.dispatchEvent(new Event("business:update"));
  }

  el("project-list").innerHTML = data.projects.map(p => '<label><input type="checkbox" value="'+p.id+'"><strong>'+p.id+'</strong><span>'+safe(p.label)+'</span></label>').join("");
  el("scenario-presets").innerHTML = data.presets.map((p,i) => '<button type="button" data-case="'+i+'">'+safe(p.name)+'</button>').join("");
  el("drivers").innerHTML = controls.map(c => '<div class="driver"><label for="in-'+c.key+'">'+c.label+' <output id="out-'+c.key+'" aria-hidden="true"></output></label><input type="range" min="0" max="'+c.max+'" step="'+c.step+'" id="in-'+c.key+'"></div>').join("");
  el("months").innerHTML = graphs.map((_,i) => '<button type="button" data-month="'+i+'" aria-label="第 '+(i+1)+' 月">'+(i+1)+'</button>').join("");
  el("portfolio-presets").addEventListener("click", e => {
    const pick = e.target.closest("[data-pick]");
    if (!pick) return;
    state.ids = new Set(pick.dataset.pick.split(" "));
    refresh();
  });
  el("project-list").addEventListener("change", e => {
    if (e.target.checked) state.ids.add(e.target.value);
    else state.ids.delete(e.target.value);
    refresh();
  });
  el("scenario-presets").addEventListener("click", e => {
    const pick = e.target.closest("[data-case]");
    if (!pick) return;
    Object.assign(state, data.presets[Number(pick.dataset.case)]);
    refresh();
  });
  controls.forEach(c => el("in-"+c.key).addEventListener("input", e => {
    state[c.key] = Number(e.target.value)/c.scale;
    refresh();
  }));
  el("rate").addEventListener("input", e => {state.rate = Number(e.target.value); refresh();});
  el("rate-num").addEventListener("input", e => {
    if (e.target.value === "" || !Number.isFinite(e.target.valueAsNumber)) return;
    state.rate = clamp(Math.round(e.target.valueAsNumber),0,500);
    refresh();
  });
  el("rate-num").addEventListener("blur", e => {e.target.value = state.rate;});
  el("rate-cues").addEventListener("click", e => {
    const pick = e.target.closest("[data-rate]");
    if (!pick) return;
    state.rate = Number(pick.dataset.rate);
    refresh();
  });
  el("reset").addEventListener("click", () => {state = defaultState(); refresh(); el("all-projects").open = false;});
  function setMonth(e) {
    const b = e.target.closest("[data-month]");
    if (!b) return;
    state.month = Number(b.dataset.month);
    renderTimeline();
  }
  el("months").addEventListener("click", setMonth);
  el("timeline").addEventListener("click", setMonth);
  addEventListener("hashchange", viewMode);
  window.BusinessRoom = {read: () => ({state,model}), helpers:{safe,money,fmt,time,wholeMoney,wholeFmt,scaleLevels}};
  if(location.search.includes('model=p18'))state.ids=new Set(['P18'])
  refresh();
  viewMode();
})();
