(function attachRiskMatrix() {
  "use strict";

  const bench = document.querySelector(".bench");
  const form = document.getElementById("console");
  if (!bench || !form || document.getElementById("risk-matrix") || typeof inspect !== "function" || typeof scenarios === "undefined") return;

  const profile = [
    {key:"validity",label:"日期",full:"日期检查"},
    {key:"access",label:"权限",full:"权限检查"},
    {key:"support",label:"依据",full:"依据检查"},
    {key:"strict",label:"加严",full:"一律拦内部报价"}
  ];
  const dateInput = form.elements.date;
  const roleInput = form.elements.role;
  const flags = profile.map(({key}) => form.elements[key]);
  if (!dateInput || !roleInput || flags.some((flag) => !flag)) return;

  const dates = [...dateInput.options].map(({value}) => value);
  const roles = [...roleInput.options].map(({value,text}) => ({value,text}));
  const setupCount = 2 ** profile.length;
  const defaultOption = (select) => [...select.options].find((option) => option.defaultSelected) || select.options[0];
  const baseline = {
    date:defaultOption(dateInput).value,
    role:defaultOption(roleInput).value,
    guards:Object.fromEntries(profile.map(({key},index) => [key,flags[index].defaultChecked]))
  };

  function bitCode(guards) {
    return profile.map(({key}) => guards[key] ? "1" : "0").join("");
  }

  const baselineCode = bitCode(baseline.guards);
  const rows = Array.from({length:setupCount},(_,index) => {
    const code = index.toString(2).padStart(profile.length,"0");
    const toggled = [...code].filter((bit,position) => bit !== baselineCode[position]).length;
    const guards = Object.fromEntries(profile.map(({key},position) => [key,code[position]==="1"]));
    return {code,toggled,guards};
  }).sort((a,b) => a.toggled-b.toggled || Number(b.code)-Number(a.code));

  const dimensions = dates.flatMap((date) => roles.map(({value,text}) => ({date,role:value,roleName:text})));
  const totals = {pass:0,block:0,clean:0,onlyPass:0,onlyBlock:0,mixed:0};
  const matrix = rows.map(({code,guards}) => dimensions.map(({date,role,roleName}) => {
    const settings = {date,role,guards};
    const wrong = scenarios.map((scenario) => inspect(scenario,settings))
      .filter(({classification}) => classification!=="match");
    const pass = wrong.filter(({classification}) => classification==="falsePass").length;
    const block = wrong.length-pass;
    const kind = pass ? (block ? "mixed" : "onlyPass") : (block ? "onlyBlock" : "clean");
    totals.pass += pass;
    totals.block += block;
    totals[kind] += 1;
    return {date,role,roleName,code,guards,pass,block,kind,wrong};
  }));

  const count = rows.length*dimensions.length;
  const decisions = count*scenarios.length;
  const format = new Intl.NumberFormat("zh-CN");
  const panel = document.createElement("section");
  panel.id = "risk-matrix";
  panel.className = "risk-matrix";
  panel.setAttribute("aria-labelledby","risk-title");
  panel.dataset.clean = totals.clean;
  panel.dataset.onlyPass = totals.onlyPass;
  panel.dataset.onlyBlock = totals.onlyBlock;
  panel.dataset.mixed = totals.mixed;
  panel.innerHTML = `
    <header class="risk-head">
      <div>
        <h2 id="risk-title">哪些规则组合会出错？</h2>
        <p class="risk-scope"><strong>${format.format(count)}</strong> 组设置 · <strong>${format.format(decisions)}</strong> 次规则判定<br>
          同一批 ${scenarios.length} 份模拟草稿，本地规则按 ${dates.length} 天 × ${roles.length} 种身份 × ${rows.length} 组开关重跑。</p>
      </div>
    </header>
    <div class="risk-totals" aria-label="全量回归结果">
      <div><strong>${format.format(totals.clean)}<small> / ${format.format(count)}</small></strong><span>整组全对</span></div>
      <div class="risk-total-pass"><strong>${format.format(totals.pass)}</strong><span>次误放 · 本应拦下</span></div>
      <div class="risk-total-block"><strong>${format.format(totals.block)}</strong><span>次误拦 · 本应放行</span></div>
    </div>
    <div class="risk-body">
      <aside class="risk-readout" id="risk-readout" aria-labelledby="risk-selected">
        <div class="risk-live" role="status">
          <h3 id="risk-selected">当前设置</h3>
          <p class="risk-setting" id="risk-setting"></p>
          <p class="risk-outcome" id="risk-outcome"></p>
        </div>
        <div id="risk-errors" class="risk-errors" aria-label="需要核对的草稿"></div>
        <div class="risk-actions"><button type="button" class="risk-reset" id="risk-reset">恢复基准 ↺</button><a href="#bench-title" class="risk-return">回试验台核对 ↑</a></div>
      </aside>
      <div class="risk-plot">
        <p id="risk-help" class="risk-help">带下划线的规则已开启。点格子套用设置，键盘可用方向键和回车。</p>
        <div class="risk-key" aria-label="图例">
          <span><i class="risk-legend-clean" aria-hidden="true">✓</i>全对 ${totals.clean} 组</span>
          <span><i class="risk-legend-pass" aria-hidden="true">+</i>仅误放 ${totals.onlyPass} 组</span>
          <span><i class="risk-legend-block" aria-hidden="true">−</i>仅误拦 ${totals.onlyBlock} 组</span>
          <span><i class="risk-legend-mixed" aria-hidden="true">±</i>两者都有 ${totals.mixed} 组</span>
        </div>
        <div class="risk-table-wrap">
          <table class="risk-table" aria-label="四开关、审查日与角色的回归图" aria-describedby="risk-help">
            <thead></thead><tbody></tbody>
          </table>
        </div>
      </div>
    </div>`;

  const table = panel.querySelector("table");
  const headers = table.tHead;
  const topRow = headers.insertRow();
  const roleRow = headers.insertRow();
  const optionsHeader = document.createElement("th");
  optionsHeader.rowSpan = 2;
  optionsHeader.scope = "col";
  optionsHeader.textContent = "规则";
  topRow.append(optionsHeader);
  for (const date of dates) {
    const group = document.createElement("th");
    group.scope = "colgroup";
    group.colSpan = roles.length;
    group.textContent = date;
    topRow.append(group);
    for (const {text} of roles) {
      const heading = document.createElement("th");
      heading.scope = "col";
      heading.textContent = text;
      roleRow.append(heading);
    }
  }

  const buttons = [];
  const cells = new Map();
  let activeButton;
  let tabButton;
  const keyOf = ({date,role,code}) => [date,role,code].join("/");
  function makeActiveTab(button) {
    if (tabButton) tabButton.tabIndex = -1;
    tabButton = button;
    tabButton.tabIndex = 0;
  }

  function settingsText(guards,enabled) {
    return profile.filter(({key}) => guards[key]===enabled).map(({full}) => full).join("、") || "无";
  }

  function outcomeText(pass,block) {
    return pass || block ? "误放 "+pass+" 条，误拦 "+block+" 条" : scenarios.length+" 条全部符合标准";
  }

  function apply(record) {
    dateInput.value = record.date;
    roleInput.value = record.role;
    for (const [index,{key}] of profile.entries()) flags[index].checked = record.guards[key];
    form.dispatchEvent(new Event("change",{bubbles:true}));
  }

  for (const [rowIndex,{code,guards}] of rows.entries()) {
    const bodyRow = table.tBodies[0].insertRow();
    const header = document.createElement("th");
    header.scope = "row";
    const label = "开启 "+settingsText(guards,true)+"，关闭 "+settingsText(guards,false);
    header.title = label;
    if (code===baselineCode) bodyRow.dataset.baseline = "true";
    header.innerHTML = '<span class="risk-sr"></span><span class="risk-switches" aria-hidden="true"></span>';
    header.firstElementChild.textContent = label;
    for (const {key,label} of profile) {
      const bit = document.createElement("span");
      bit.textContent = label;
      bit.dataset.on = guards[key];
      header.lastElementChild.append(bit);
    }
    bodyRow.append(header);
    buttons[rowIndex] = [];

    for (const [colIndex,data] of matrix[rowIndex].entries()) {
      const {date,roleName,pass,block,kind} = data;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "risk-cell";
      button.dataset.kind = kind;
      button.dataset.date = date;
      button.dataset.role = data.role;
      button.dataset.code = code;
      button.dataset.pass = pass;
      button.dataset.block = block;
      button.tabIndex = -1;
      button.setAttribute("aria-pressed","false");
      button.setAttribute("aria-controls","risk-readout console case-detail");
      button.setAttribute("aria-label",date+"，"+roleName+"。"+label+"。"+outcomeText(pass,block)+"。");
      button.title = date+" · "+roleName+" · "+outcomeText(pass,block);
      const mark = document.createElement("span");
      mark.setAttribute("aria-hidden","true");
      mark.textContent = pass || block ? [pass ? "+"+pass : "",block ? "−"+block : ""].filter(Boolean).join(" ") : "✓";
      button.append(mark);
      button.addEventListener("click",() => {makeActiveTab(button);apply(data);});
      button.addEventListener("focus",() => makeActiveTab(button));
      button.addEventListener("keydown",(event) => {
        let nextRow = rowIndex;
        let nextCol = colIndex;
        switch (event.key) {
          case "ArrowUp": nextRow--; break;
          case "ArrowDown": nextRow++; break;
          case "ArrowLeft": nextCol--; break;
          case "ArrowRight": nextCol++; break;
          case "Home": nextCol=0; if (event.ctrlKey) nextRow=0; break;
          case "End": nextCol=dimensions.length-1; if (event.ctrlKey) nextRow=rows.length-1; break;
          default: return;
        }
        event.preventDefault();
        nextRow = Math.max(0,Math.min(rows.length-1,nextRow));
        nextCol = Math.max(0,Math.min(dimensions.length-1,nextCol));
        buttons[nextRow][nextCol].focus();
      });
      if (date===baseline.date && data.role===baseline.role && code===baselineCode) {
        button.dataset.baseline = "true";
      }
      bodyRow.insertCell().append(button);
      buttons[rowIndex][colIndex] = button;
      cells.set(keyOf(data),{data,button});
    }
  }

  function readout(data) {
    panel.querySelector("#risk-setting").textContent = data.date+" · "+data.roleName+" · "+(keyOf(data)===baselineKey ? "基准" : "当前组合");
    panel.querySelector("#risk-outcome").textContent = outcomeText(data.pass,data.block);
    const errors = panel.querySelector("#risk-errors");
    errors.replaceChildren();
    if (!data.wrong.length) return;
    for (const {id,name,classification} of data.wrong) {
      const kind = classification==="falsePass" ? "误放" : "误拦";
      const caseButton = document.createElement("button");
      caseButton.type = "button";
      caseButton.className = "risk-case";
      caseButton.dataset.case = id;
      caseButton.dataset.kind = classification;
      caseButton.textContent = id+" "+kind;
      caseButton.setAttribute("aria-label","在试验台核对 "+id+" "+name+"，"+kind);
      caseButton.addEventListener("click",() => {
        const original = document.querySelector('#test-list [data-case="'+id+'"]');
        if (!original) return;
        original.click();
        original.focus();
      });
      errors.append(caseButton);
    }
  }

  function sync() {
    const guards = Object.fromEntries(profile.map(({key},index) => [key,flags[index].checked]));
    const entry = cells.get(keyOf({date:dateInput.value,role:roleInput.value,code:bitCode(guards)}));
    if (!entry) return;
    if (activeButton) activeButton.setAttribute("aria-pressed","false");
    activeButton = entry.button;
    activeButton.setAttribute("aria-pressed","true");
    makeActiveTab(activeButton);
    readout(entry.data);
  }

  const baselineKey = keyOf({...baseline,code:baselineCode});
  panel.querySelector("#risk-reset").addEventListener("click",() => apply(baseline));
  form.addEventListener("change",sync);
  bench.after(panel);
  sync();
})();
