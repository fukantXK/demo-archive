/* ===================== 工具函数 ===================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 数字显示：整数显示整数（避免 100.0000），小数保留 4 位
function fmtNum(v) {
  if (typeof v !== "number" || !isFinite(v)) return "-";
  return Number.isInteger(v) ? String(v) : v.toFixed(2);
}

function mapById(id) {
  for (const c of MAPS) {
    const m = c.maps.find((x) => x.id === id);
    if (m) return { campaign: c.campaign, name: m.name, id: m.id };
  }
  return { campaign: "未知", name: id, id };
}

// 地图缩略图（img/maps/<id>.jpg，缺失时回退 generic.jpg）
function mapImageHtml(mapId, extraClass = "") {
  const m = mapById(mapId);
  return `<div class="map-hero ${extraClass}"><img src="img/maps/${esc(mapId)}.jpg" alt="${esc(m.name)}" loading="lazy" onerror="this.onerror=null;this.src='img/maps/generic.jpg';"></div>`;
}

function timeToSeconds(t) {
  const m = String(t).match(/^(\d+):(\d+(?:\.\d+)?)$/);
  return m ? parseInt(m[1], 10) * 60 + parseFloat(m[2]) : 0;
}

// 记录的真实时间点：优先用 recorded 字段（录制时间戳，2026-12-12 起 data.js 已带），
// 其次 demo 文件名里的时间戳（auto-YYYYMMDD-HHMMSS-map.dem），
// 只有日期没有时刻时回退到 date + id，保证同一天内的前后顺序也正确。
function demoInstant(d) {
  if (d.recorded) {
    const t = new Date(d.recorded.replace(" ", "T") + "+08:00").getTime();
    if (!isNaN(t)) return t;
  }
  const m = (d.demoUrl || "").match(/auto-(\d{8})-(\d{6})/);
  if (m) {
    const iso = `${m[1].slice(0, 4)}-${m[1].slice(4, 6)}-${m[1].slice(6, 8)}T` +
      `${m[2].slice(0, 2)}:${m[2].slice(2, 4)}:${m[2].slice(4, 6)}`;
    const t = new Date(iso).getTime();
    if (!isNaN(t)) return t;
  }
  const base = new Date((d.date || "1970-01-01") + "T00:00:00").getTime();
  return isNaN(base) ? 0 : base + (d.id || 0) * 1000;
}

// 列表里的时间显示：有录制时间戳就显示到秒（同一天内也能分清先后），否则只显示日期。
function formatDateTime(d) {
  if (d.recorded) {
    const parts = d.recorded.split(" ");
    if (parts.length === 2) return `${formatDate(parts[0])} ${parts[1]}`;
  }
  return formatDate(d.date);
}

function catLabel(c) {
  return { "full-team": "满编", trio: "三人", duo: "双人", solo: "单人" }[c] || c;
}

function playerLinks(players) {
  return (players || [])
    .map((p) => {
      if (p.bot) return `${esc(p.name)}<span class="ptag ptag-bot" title="机器人（BOT）">BOT</span>`;
      if (!p.steam) return esc(p.name);
      return `<a class="player-link" href="#player=${encodeURIComponent(p.steam)}" data-player="${esc(p.steam)}">${esc(p.name)}</a>`;
    })
    .join(", ");
}

/* ===================== 主题 ===================== */
function initTheme() {
  const saved = localStorage.getItem("da-theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  $("#themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", cur);
    localStorage.setItem("da-theme", cur);
  });
}

/* ===================== 视图切换 ===================== */
let currentView = "archive";

/* 导航历史：记录来路，返回按钮按原路返回（详情→玩家页→存档 而不是一律回存档） */
let navStack = [];
let navSuppress = false;

function navSnapshot() {
  if (currentView === "detail" && currentDetailId != null) {
    return { view: "detail", detailId: currentDetailId };
  }
  if (currentView === "player" || currentView === "map") {
    return { view: currentView, hash: location.hash || "" };
  }
  return { view: currentView };
}

function navPush() {
  if (navSuppress) return;
  const st = navSnapshot();
  const top = navStack[navStack.length - 1];
  if (top && top.view === st.view && top.detailId === st.detailId && top.hash === st.hash) return;
  navStack.push(st);
  if (navStack.length > 80) navStack.shift();
}

function goBack() {
  if (!navStack.length) { showView("archive"); return; }
  const st = navStack.pop();
  navSuppress = true;
  try {
    if (st.view === "detail" && st.detailId != null) {
      openDetail(st.detailId);
    } else if (st.view === "player" || st.view === "map") {
      if (st.hash) {
        if (location.hash !== st.hash) location.hash = st.hash;
        applyRoute();
      } else {
        showView(st.view);
      }
    } else {
      showView(st.view);
    }
  } finally {
    navSuppress = false;
  }
}

function showView(name, keepNav = false) {
  if (currentView !== name) navPush();
  currentView = name;
  $$(".view").forEach((v) => v.classList.add("hidden"));
  $("#view-" + name).classList.remove("hidden");
  if (!keepNav) {
    $$(".nav-item").forEach((n) => n.classList.remove("active"));
    // 排行榜有多个入口（认证/服务器/各区域），active 由点击时具体指定，这里只处理单入口视图
    if (name !== "leaderboard") {
      $$('.nav-item[data-view="' + name + '"]').forEach((n) => n.classList.add("active"));
    }
  }
  window.scrollTo({ top: 0 });
}

/* ===================== Archive ===================== */
const archiveState = { map: "", category: "", min: "", max: "", sort: "newest", player: "", view: "grouped" };

function fillMapSelect() {
  for (const sel of [$("#filterMap"), $("#historyMap")]) {
    if (!sel) continue;
    for (const c of MAPS) {
      const og = document.createElement("optgroup");
      og.label = c.campaign;
      for (const m of c.maps) {
        const o = document.createElement("option");
        o.value = m.id;
        o.textContent = m.name;
        og.appendChild(o);
      }
      sel.appendChild(og);
    }
  }
}

function filteredDemos() {
  let list = DEMOS.slice();
  if (archiveState.map) list = list.filter((d) => d.map === archiveState.map);
  if (archiveState.category) list = list.filter((d) => d.category === archiveState.category);
  if (archiveState.player) {
    const q = archiveState.player.toLowerCase();
    list = list.filter((d) => d.players.some((p) => p.name.toLowerCase().includes(q)));
  }
  if (archiveState.min !== "") {
    const min = parseFloat(archiveState.min) * 60;
    list = list.filter((d) => timeToSeconds(d.time) >= min);
  }
  if (archiveState.max !== "") {
    const max = parseFloat(archiveState.max) * 60;
    list = list.filter((d) => timeToSeconds(d.time) <= max);
  }
  if (archiveState.sort === "newest") list.sort((a, b) => demoInstant(b) - demoInstant(a) || b.id - a.id);
  else if (archiveState.sort === "oldest") list.sort((a, b) => demoInstant(a) - demoInstant(b) || a.id - b.id);
  else if (archiveState.sort === "highest") list.sort((a, b) => timeToSeconds(b.time) - timeToSeconds(a.time));
  return list;
}

function downloadCell(d) {
  if (!d.demoUrl) return '<span class="muted">未存档</span>';
  return `<a class="download-link" href="${esc(d.demoMirror || d.demoUrl)}" target="_blank" rel="noopener">下载</a>`;
}

function groupedHtml(list) {
  // 分组：campaign -> map -> category
  const byCampaign = new Map();
  for (const d of list) {
    const m = mapById(d.map);
    if (!byCampaign.has(m.campaign)) byCampaign.set(m.campaign, new Map());
    const mapGroup = byCampaign.get(m.campaign);
    if (!mapGroup.has(m.id)) mapGroup.set(m.id, new Map());
    const catGroup = mapGroup.get(m.id);
    if (!catGroup.has(d.category)) catGroup.set(d.category, []);
    catGroup.get(d.category).push(d);
  }
  const catOrder = ["full-team", "trio", "duo", "solo"];
  let html = "";
  for (const [campaign, maps] of byCampaign) {
    html += `<h2 class="campaign-title">${esc(campaign)}</h2>`;
    for (const [mapId, cats] of maps) {
      const map = mapById(mapId);
      html += `<div class="map-block"><h3 class="map-title" data-map="${esc(mapId)}" style="cursor:pointer" title="查看地图页">${esc(map.name)}</h3>`;
      for (const cat of catOrder) {
        if (!cats.has(cat)) continue;
        const rows = cats.get(cat).sort((a, b) => {
          if (archiveState.sort === "newest") {
            return (demoInstant(b) - demoInstant(a)) || (b.id - a.id);
          }
          if (archiveState.sort === "oldest") {
            return (demoInstant(a) - demoInstant(b)) || (a.id - b.id);
          }
          return timeToSeconds(b.time) - timeToSeconds(a.time);
        });
        html += `<div class="cat-title">${esc(catLabel(cat))}</div>`;
        html += '<div class="table-wrap"><table><thead><tr>';
        html += '<th class="rank">#</th><th>玩家</th><th class="num">最终时间</th><th class="num">SI/min</th><th>日期</th><th>下载</th>';
        html += "</tr></thead><tbody>";
        rows.forEach((d, i) => {
          html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
          html += `<td class="rank">${i + 1}</td>`;
          html += `<td>${playerLinks(d.players)}</td>`;
          html += `<td class="num time">${esc(d.time)}</td>`;
          html += `<td class="num">${fmtNum(d.siMin)}</td>`;
          html += `<td>${formatDate(d.date)}</td>`;
          html += `<td>${downloadCell(d)}</td>`;
          html += "</tr>";
        });
        html += "</tbody></table></div>";
      }
      html += "</div>";
    }
  }
  return html;
}

function flatHtml(list) {
  let html = '<div class="table-wrap"><table><thead><tr>';
  html += '<th class="rank">#</th><th>地图</th><th>阵容</th><th>玩家</th><th class="num">最终时间</th><th class="num">SI/min</th><th>日期</th><th>下载</th>';
  html += "</tr></thead><tbody>";
  list.forEach((d, i) => {
    const m = mapById(d.map);
    html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
    html += `<td class="rank">${i + 1}</td>`;
    html += `<td data-map="${esc(d.map)}" style="cursor:pointer" title="查看地图页">${esc(m.name)}</td>`;
    html += `<td>${esc(catLabel(d.category))}</td>`;
    html += `<td>${playerLinks(d.players)}</td>`;
    html += `<td class="num time">${esc(d.time)}</td>`;
    html += `<td class="num">${fmtNum(d.siMin)}</td>`;
    html += `<td>${formatDate(d.date)}</td>`;
    html += `<td>${downloadCell(d)}</td>`;
    html += "</tr>";
  });
  html += "</tbody></table></div>";
  return html;
}

function renderArchive() {
  const box = $("#archiveResults");
  if (!DEMOS.length) {
    box.innerHTML = '<div class="panel empty-state">暂无数据，等待第一份提交</div>';
    return;
  }
  const list = filteredDemos();
  if (!list.length) {
    box.innerHTML = '<div class="panel empty-state">没有匹配的记录</div>';
    return;
  }
  box.innerHTML = archiveState.view === "flat" ? flatHtml(list) : groupedHtml(list);
  $$("#archiveResults .demo-row").forEach((row) => {
    row.addEventListener("click", () => openDetail(parseInt(row.dataset.id, 10)));
  });
  $$("#archiveResults .download-link").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!a.dataset.id) return;
      e.preventDefault();
      alert("该记录暂无 demo 文件。\n记录 ID: " + a.dataset.id);
    });
  });
}

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" });
}

function bindFilters() {
  $("#filterMap").addEventListener("change", (e) => { archiveState.map = e.target.value; renderArchive(); });
  $("#filterCategory").addEventListener("change", (e) => { archiveState.category = e.target.value; renderArchive(); });
  $("#filterMin").addEventListener("input", (e) => { archiveState.min = e.target.value; renderArchive(); });
  $("#filterMax").addEventListener("input", (e) => { archiveState.max = e.target.value; renderArchive(); });
  $("#filterSort").addEventListener("change", (e) => { archiveState.sort = e.target.value; renderArchive(); });
  $("#filterPlayer").addEventListener("input", (e) => { archiveState.player = e.target.value; renderArchive(); });
  $("#filterView").addEventListener("change", (e) => { archiveState.view = e.target.value; renderArchive(); });
  $("#filterReset").addEventListener("click", () => {
    archiveState.map = "";
    archiveState.category = "";
    archiveState.min = "";
    archiveState.max = "";
    archiveState.sort = "newest";
    archiveState.player = "";
    $("#filterMap").value = "";
    $("#filterCategory").value = "";
    $("#filterMin").value = "";
    $("#filterMax").value = "";
    $("#filterSort").value = "newest";
    $("#filterPlayer").value = "";
    renderArchive();
  });
}

/* ===================== 详情 ===================== */
let currentDetailId = null;

// 玩家单元格：名字 + 身份标识（BOT / 中途加入时间 / 重连时间 / 中途离开时间）
function playerCell(p) {
  if (!p) return "-";
  let s = esc(p.name || "-");
  if (p.bot) s += ' <span class="ptag ptag-bot" title="机器人（BOT）">BOT</span>';
  if (p.mid) s += ` <span class="ptag ptag-mid" title="中途加入的生还者">中途加入 ${esc(p.mid)}</span>`;
  if (p.reconnect) s += ` <span class="ptag ptag-reconnect" title="断线重连（中途回来）">重连 ${esc(p.reconnect)}</span>`;
  if (p.left) s += ` <span class="ptag ptag-left" title="中途离开生还者阵营">中途离开 ${esc(p.left)}</span>`;
  return s;
}

function openDetail(id) {
  const d = DEMOS.find((x) => x.id === id);
  if (!d) return;
  currentDetailId = id;
  const map = mapById(d.map);
  const s = d.stats;
  const rows = (arr, fmt) =>
    d.players
      .map((p, i) => {
        const v = arr && arr[i] !== undefined ? fmt(arr[i]) : "-";
        return `<tr><td>${esc(p.name)}</td><td class="num">${v}</td></tr>`;
      })
      .join("");

  let html = "";
  html += `<div class="detail-head">`;
  html += `<div><div class="big-time">${esc(d.time)}</div>`;
  // 满编场的 BOT = 该杀没杀（补位）；单人/双人/三人的 BOT 正常应被处死，
  // 但若 BOT 统计非零（botsAlive），说明它活着参战了（违规），要提示出来。
  let botNote = "";
  if (d.bots && d.bots.length) {
    if (d.category === "full-team") {
      botNote = `（含 ${d.bots.length} BOT 补位）`;
    } else if (d.botsAlive && d.botsAlive.length) {
      botNote = `（<span class="text-warn">⚠ BOT 未处死：${d.botsAlive.map((x) => esc(x)).join("、")}</span>）`;
    }
  }
  // 中途换人：Survivor(s) 名单与统计报告实际参与者不一致
  const sub = d.substitution || {};
  let subNote = "";
  if ((sub.left && sub.left.length) || (sub.joined && sub.joined.length)) {
    const parts = [];
    if (sub.left && sub.left.length) parts.push(`${sub.left.map((x) => esc(x)).join("、")} 离开`);
    if (sub.joined && sub.joined.length) parts.push(`${sub.joined.map((x) => esc(x)).join("、")} 加入`);
    subNote = `（<span class="text-warn">⚠ 中途换人：${parts.join("，")}（按规则本局无效）</span>）`;
  }
  html += `<div class="detail-meta"><span class="map-link" data-map="${esc(d.map)}" style="cursor:pointer" title="查看地图页">${esc(map.campaign)} / ${esc(map.name)}</span> · ${esc(catLabel(d.category))}${botNote}${subNote} · SI/min ${fmtNum(d.siMin)} · 录制时间 ${formatDateTime(d)}</div>`;
  html += `<div class="detail-meta">服务器：${esc(d.server)} · ID：${d.id} · <span class="badge ${d.verified ? "verified" : ""}">${d.verified ? "已认证" : "服务器榜"}</span>${d.demoUrl ? ` · <a class="download-link" href="${esc(d.demoMirror || d.demoUrl)}" target="_blank" rel="noopener">下载 demo</a>${d.demoMirror && d.demoMirror !== d.demoUrl ? ` / <a class="download-link" href="${esc(d.demoUrl)}" target="_blank" rel="noopener" title="GitHub 原始链接（可能较慢）">原始链接</a>` : ""}` : ""}</div></div>`;
  html += `</div>`;
  html += mapImageHtml(d.map);

  html += '<div class="detail-grid">';
  // 玩家统计
  html += `<div class="panel"><h3>玩家统计（SI% / CI% / Tank%）</h3><div class="table-wrap"><table><thead><tr><th>玩家</th><th class="num">SI%</th><th class="num">CI%</th><th class="num">Tank%</th></tr></thead><tbody>`;
  d.players.forEach((p, i) => {
    const estTitle = p.estimated ? ' title="该玩家终局前离开、统计报告无个人段落；数值按统计缺口估算"' : "";
    html += `<tr><td>${playerCell(p)}</td><td class="num"${estTitle}>${(s.si && s.si[i] !== undefined ? fmtNum(s.si[i]) : "-")}%</td><td class="num"${estTitle}>${(s.ci && s.ci[i] !== undefined ? fmtNum(s.ci[i]) : "-")}%</td><td class="num"${estTitle}>${(s.tank && s.tank[i] !== undefined ? fmtNum(s.tank[i]) : "-")}%</td></tr>`;
  });
  // 统计报告之外的剩余份额（挂机/统计口径取整等）：显著剩余时才补一行，避免表格列加和差太多
  const sumOf = (arr) => (arr || []).reduce((acc, v) => acc + (typeof v === "number" ? v : 0), 0);
  const siRest = 100 - sumOf(s.si), ciRest = 100 - sumOf(s.ci), tankRest = 100 - sumOf(s.tank);
  if (siRest > 1.5 || ciRest > 1.5 || tankRest > 1.5) {
    const restCell = (rest) => (rest > 1.5 ? fmtNum(rest) + "%" : "-");
    html += `<tr class="row-dim"><td>未统计（报告外）</td><td class="num">${restCell(siRest)}</td><td class="num">${restCell(ciRest)}</td><td class="num">${restCell(tankRest)}</td></tr>`;
  }
  html += "</tbody></table></div></div>";

  // 敌怪击杀（特感细分 + 普通感染者 + 坦克）
  if (d.players.some((p) => p.kills && p.kills.total)) {
    html += `<div class="panel"><h3>敌怪击杀</h3><div class="table-wrap"><table><thead><tr><th>玩家</th><th class="num">Hunter</th><th class="num">Smoker</th><th class="num">Boomer</th><th class="num">Charger</th><th class="num">Jockey</th><th class="num">Spitter</th><th class="num">特感</th><th class="num">小僵尸</th><th class="num">坦克</th><th class="num">坦克伤害</th><th class="num">合计</th></tr></thead><tbody>`;
    d.players.forEach((p) => {
      const k = p.kills || {};
      html += `<tr><td>${playerCell(p)}</td><td class="num">${k.hunter || 0}</td><td class="num">${k.smoker || 0}</td><td class="num">${k.boomer || 0}</td><td class="num">${k.charger || 0}</td><td class="num">${k.jockey || 0}</td><td class="num">${k.spitter || 0}</td><td class="num">${k.si || 0}</td><td class="num">${k.common || 0}</td><td class="num">${k.tank || 0}</td><td class="num">${p.tankDmg ? p.tankDmg.toLocaleString() : 0}</td><td class="num"><b>${k.total || 0}</b></td></tr>`;
    });
    html += `</tbody></table></div></div>`;
  }

  // 事件时间线（物品使用/治疗/倒地/三倒/死亡/BOT）
  const ev = d.events;
  if (ev && ((ev.items || []).length || (ev.states || []).length || (ev.deaths || []).length || (ev.bots || []).length)) {
    const ITEM_LABEL = { kit: "医疗包", pill: "药丸", adrenaline: "肾上腺素", defibrillator: "电击器", molotov: "燃烧瓶", pipebomb: "土制炸弹", bile: "胆汁" };
    const STATE_LABEL = { incap: "倒地", revive: "被救起", thirdstrike: "进入三倒", thirdstrike_clear: "三倒解除", hang: "挂边", hang_release: "挂边解除", death: "死亡", respawn: "复活", charSwitch: "换角色" };
    const WEAPON_LABEL = { infected: "被感染者", tank_claw: "被坦克", charger_claw: "被 Charger", hunter_claw: "被 Hunter", smoker_claw: "被 Smoker", spitter_claw: "被 Spitter", jockey_claw: "被 Jockey", boomer_claw: "被 Boomer", world: "环境/摔死", worldspawn: "环境" };
    const rows = [];
    for (const it of ev.items || []) {
      let desc = `<b>${esc(it.user)}</b> 使用了${ITEM_LABEL[it.item] || it.item}`;
      if (it.target) desc += ` → <b>${esc(it.target)}</b>`;
      if (it.before != null && it.after != null) desc += `（${Math.round(it.before)} → ${Math.round(it.after)} 血）`;
      rows.push({ t: it.t, desc, cls: "ev-item" });
    }
    for (const s of ev.states || []) {
      rows.push({ t: s.t, desc: `<b>${esc(s.player)}</b> ${STATE_LABEL[s.event] || s.event}`, cls: "ev-state" });
    }
    const KIND_LABEL = { smoker: "被 Smoker 缠住", hunter: "被 Hunter 扑倒", charger: "被 Charger 抓住", jockey: "被 Jockey 骑住" };
    for (const c of ev.control || []) {
      let desc = `<b>${esc(c.player)}</b> ${KIND_LABEL[c.kind] || c.kind}`;
      if (c.rescuer) desc += ` → <b>${esc(displayPlayerName(c.rescuer))}</b> 救出`;
      else desc += "（自行脱困/未记录）";
      rows.push({ t: c.t, desc, cls: "ev-control" });
    }
    for (const r of ev.revives || []) {
      rows.push({ t: r.t, desc: `<b>${esc(r.rescuer)}</b> ${r.success ? "救起" : "尝试救起（中断）"} <b>${esc(r.target)}</b>`, cls: "ev-revive" });
    }
    for (const x of ev.deaths || []) {
      rows.push({ t: x.t, desc: `<b>${esc(x.player)}</b> 死亡（${WEAPON_LABEL[x.weapon] || x.weapon}${x.headshot ? "，爆头" : ""}）`, cls: "ev-death" });
    }
    for (const b of ev.bots || []) {
      rows.push({ t: b.t, desc: b.takeover ? `BOT 接管 <b>${esc(b.owner)}</b>` : "BOT 释放（玩家回来）", cls: "ev-bot" });
    }
    rows.sort((a, b) => a.t.localeCompare(b.t));
    html += `<div class="panel"><h3>事件时间线</h3><div class="event-list">`;
    for (const r of rows) html += `<div class="event-row ${r.cls}"><span class="event-time">${r.t}</span><span class="event-desc">${r.desc}</span></div>`;
    html += `</div></div>`;
  }

  // 武器统计
  html += `<div class="panel"><h3>武器统计</h3><div class="table-wrap"><table><thead><tr><th>玩家</th><th class="num">命中</th><th class="num">爆头</th><th class="num">友伤出</th><th class="num">友伤受</th></tr></thead><tbody>`;
  d.players.forEach((p, i) => {
    const acc = s.acc && s.acc[i] !== undefined ? fmtNum(s.acc[i]) + "%" : "-";
    const hs = s.hs && s.hs[i] !== undefined ? fmtNum(s.hs[i]) + "%" : "-";
    const fg = s.ffGiven && s.ffGiven[i] !== undefined ? s.ffGiven[i] : "-";
    const ft = s.ffTaken && s.ffTaken[i] !== undefined ? s.ffTaken[i] : "-";
    html += `<tr><td>${playerCell(p)}</td><td class="num">${acc}</td><td class="num">${hs}</td><td class="num">${fg}</td><td class="num">${ft}</td></tr>`;
  });
  html += "</tbody></table></div></div>";

  // 物品统计
  const medArr = s.med || [];
  const thrArr = s.throwables || [];
  const cell = (v) => (v === undefined || v === null ? "-" : v);
  html += `<div class="panel"><h3>物品统计</h3><div class="table-wrap"><table><thead><tr><th>玩家</th><th class="num">医疗包</th><th class="num">药丸</th><th class="num">肾上腺素</th><th class="num">除颤仪<br><small>用/救</small></th><th class="num">燃烧瓶</th><th class="num">土雷</th><th class="num">胆汁</th></tr></thead><tbody>`;
  d.players.forEach((p, i) => {
    const m = medArr[i] || {};
    const t = thrArr[i] || {};
    html += `<tr><td>${playerCell(p)}</td><td class="num">${cell(m.kits)}</td><td class="num">${cell(m.pills)}</td><td class="num">${cell(m.adr)}</td><td class="num">${cell(m.defibUsed)}/${cell(m.defibs)}</td><td class="num">${cell(t.m)}</td><td class="num">${cell(t.p)}</td><td class="num">${cell(t.b)}</td></tr>`;
  });
  html += "</tbody></table></div></div>";

  // Team Kill Stats
  const tk = s.teamKills || {};
  html += `<div class="panel"><h3>击杀统计</h3><div class="kv">`;
  const items = [
    ["Boomer", tk.boomers], ["Smoker", tk.smokers], ["Hunter", tk.hunters],
    ["Jockey", tk.jockeys], ["Charger", tk.chargers], ["Spitter", tk.spitters],
    ["特感总数", tk.totalSI], ["SI/min", tk.siMin], ["坦克", tk.tanks],
    ["坦克/min", tk.tankMin], ["普通感染者", tk.commons], ["CI/min", tk.ciMin]
  ];
  for (const [k, v] of items) {
    if (v === undefined) continue;
    html += `<div class="item">${k}: <b>${typeof v === "number" ? (fmtNum(v)) : esc(v)}</b></div>`;
  }
  html += `</div></div>`;

  // 存活时间
  const ta = s.timeAlive || {};
  html += `<div class="panel"><h3>存活时间</h3><div class="kv">`;
  html += `<div class="item">满编：<b>${esc(ta.full || "-")}</b></div>`;
  html += `<div class="item">三人：<b>${esc(ta.trio || "-")}</b></div>`;
  html += `<div class="item">双人：<b>${esc(ta.duo || "-")}</b></div>`;
  html += `<div class="item">单人：<b>${esc(ta.solo || "-")}</b></div>`;
  html += `</div><div class="table-wrap" style="margin-top:10px"><table><thead><tr><th>玩家</th><th class="num">存活时间</th><th class="num">阵亡</th></tr></thead><tbody>`;
  d.players.forEach((p, i) => {
    const alive = (p && p.alive) || (s.alive && s.alive[i]) || "-";
    const finalAlive = p && p.aliveFinal && p.aliveFinal !== alive ? p.aliveFinal : null;
    const val = finalAlive ? `${alive} → ${finalAlive}` : alive;
    const deathsN = p && p.deaths !== undefined ? p.deaths : "-";
    html += `<tr><td>${playerCell(p)}</td><td class="num time">${esc(val)}</td><td class="num">${deathsN}</td></tr>`;
  });
  html += "</tbody></table></div></div>";

  // 连接摘要
  const cn = s.connections || {};
  html += `<div class="panel"><h3>连接摘要</h3><div class="kv">`;
  for (const [k, label] of [["joins", "加入"], ["disconnects", "断线"], ["reconnects", "重连"], ["subs", "替补"], ["charSwitches", "换角色"], ["teamSwitches", "换队"]]) {
    html += `<div class="item">${label}: <b>${cn[k] !== undefined && cn[k] !== null ? cn[k] : "-"}</b></div>`;
  }
  html += `</div>`;
  const timeline = cn.timeline || [];
  if (timeline.length) {
    html += `<div class="table-wrap" style="margin-top:10px"><table><thead><tr><th>时间</th><th>玩家</th><th>事件</th></tr></thead><tbody>`;
    for (const ev of timeline) {
      html += `<tr><td class="num">${esc(ev.time || "-")}</td><td>${esc(ev.name || "-")}</td><td>${ev.action === "leave" ? "离开" : ev.action === "switch" ? "换队" : "加入"}</td></tr>`;
    }
    html += `</tbody></table></div>`;
  }
  html += `</div>`;

  // Misc Events
  if (s.miscEvents && s.miscEvents.length) {
    html += `<div class="panel" style="grid-column: 1 / -1"><h3>杂项事件</h3><ul class="event-list">`;
    for (const ev of s.miscEvents) html += `<li>${esc(ev)}</li>`;
    html += `</ul></div>`;
  }

  html += `</div>`;
  $("#detailContent").innerHTML = html;
  showView("detail");
}

/* ===================== Leaderboard ===================== */
let lbRegion = "verified";
let lbCategory = "full-team";

function renderLeaderboard() {
  const title = $("#lbTitle");
  const regionCN = { "North America": "北美", "South America": "南美", "Europe": "欧洲", "Asia & Oceania": "亚洲及大洋洲" };
  title.textContent =
    lbRegion === "verified" ? "认证排行榜" :
    lbRegion === "all" ? "服务器排行榜" :
    `${regionCN[lbRegion] || lbRegion} 排行榜`;
  let list = DEMOS.filter((d) => d.category === lbCategory);
  if (lbRegion === "verified") list = list.filter((d) => d.verified);
  else if (lbRegion !== "all") list = list.filter((d) => d.region === lbRegion);

  const box = $("#lbContent");
  if (!DEMOS.length) {
    box.innerHTML = '<div class="panel empty-state">暂无数据，等待第一份提交</div>';
    return;
  }
  if (!list.length) {
    box.innerHTML = '<div class="panel empty-state">该筛选下暂无记录</div>';
    return;
  }
  // 按地图分组，每图取前 5
  const byMap = new Map();
  for (const d of list) {
    if (!byMap.has(d.map)) byMap.set(d.map, []);
    byMap.get(d.map).push(d);
  }
  let html = "";
  for (const [mapId, rows] of byMap) {
    const map = mapById(mapId);
    rows.sort((a, b) => timeToSeconds(b.time) - timeToSeconds(a.time));
    html += `<h2 class="campaign-title">${esc(map.campaign)} — ${esc(map.name)}</h2>`;
    html += '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>玩家</th><th class="num">最终时间</th><th class="num">SI/min</th><th>日期</th><th>下载</th></tr></thead><tbody>';
    rows.slice(0, 5).forEach((d, i) => {
      html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
      html += `<td class="rank">${i + 1}</td>`;
      html += `<td>${playerLinks(d.players)}</td>`;
      html += `<td class="num time">${esc(d.time)}</td>`;
      html += `<td class="num">${fmtNum(d.siMin)}</td>`;
      html += `<td>${formatDate(d.date)}</td>`;
      html += `<td>${d.demoUrl ? `<a class="download-link" href="${esc(d.demoMirror || d.demoUrl)}" target="_blank" rel="noopener">下载</a>` : `<a class="download-link" href="#" data-id="${d.id}">下载</a>`}</td>`;
      html += "</tr>";
    });
    html += "</tbody></table></div>";
  }
  box.innerHTML = html;
  $$("#lbContent .demo-row").forEach((row) => {
    row.addEventListener("click", () => openDetail(parseInt(row.dataset.id, 10)));
  });
  $$("#lbContent .download-link").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!a.dataset.id) return;
      e.preventDefault();
      alert("该记录暂无 demo 文件。\n记录 ID: " + a.dataset.id);
    });
  });
}

function bindLeaderboardTabs() {
  $$("#lbTabs .tab").forEach((t) => {
    t.addEventListener("click", () => {
      $$("#lbTabs .tab").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      lbCategory = t.dataset.cat;
      renderLeaderboard();
    });
  });
}

/* ===================== 统计页 ===================== */
function renderStats() {
  if (!DEMOS.length) {
    $("#statCards").innerHTML = [
      { label: "总玩家数", value: "0" },
      { label: "坦克击杀", value: "0" },
      { label: "普通感染者击杀", value: "0" },
      { label: "特感击杀", value: "0" }
    ].map((c) => `<div class="stat-card"><div class="value">${c.value}</div><div class="label">${c.label}</div></div>`).join("");
    $("#mapPopularity").innerHTML = '<div class="empty-state">暂无数据</div>';
    $("#siAverages").innerHTML = '<div class="empty-state">暂无数据</div>';
    return;
  }
  // 从全部记录动态聚合（原来读 data.js 里写死的 SITE_STATS 示例值）
  const playerSet = new Set();
  let totalTanks = 0, totalCommons = 0, totalSI = 0;
  for (const d of DEMOS) {
    for (const p of d.players || []) {
      if (p.steam) playerSet.add(p.steam);
    }
    const tk = (d.stats && d.stats.teamKills) || {};
    totalTanks += tk.tanks || 0;
    totalCommons += tk.commons || 0;
    totalSI += tk.totalSI || 0;
  }
  const cards = [
    { label: "总玩家数", value: playerSet.size.toLocaleString() },
    { label: "坦克击杀", value: totalTanks.toLocaleString() },
    { label: "普通感染者击杀", value: totalCommons.toLocaleString() },
    { label: "特感击杀", value: totalSI.toLocaleString() }
  ];
  $("#statCards").innerHTML = cards
    .map((c) => `<div class="stat-card"><div class="value">${c.value}</div><div class="label">${c.label}</div></div>`)
    .join("");

  // 地图热度（按记录数）
  const counts = new Map();
  for (const d of DEMOS) counts.set(d.map, (counts.get(d.map) || 0) + 1);
  const max = Math.max(...counts.values(), 1);
  let bars = "";
  for (const [mapId, n] of [...counts.entries()].sort((a, b) => b[1] - a[1])) {
    const map = mapById(mapId);
    bars += `<div class="bar-row"><span>${esc(map.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${(n / max) * 100}%"></div></div><span class="bar-val">${n}</div>`;
  }
  $("#mapPopularity").innerHTML = bars;

  // 各类别平均 SI/min
  const cats = ["full-team", "trio", "duo", "solo"];
  const avg = cats.map((c) => {
    const rows = DEMOS.filter((d) => d.category === c);
    return { cat: c, val: rows.length ? rows.reduce((s, d) => s + d.siMin, 0) / rows.length : 0, n: rows.length };
  });
  const maxAvg = Math.max(...avg.map((a) => a.val), 1);
  $("#siAverages").innerHTML = avg
    .map(
      (a) =>
        `<div class="bar-row"><span>${esc(a.cat)} (${a.n})</span><div class="bar-track"><div class="bar-fill" style="width:${(a.val / maxAvg) * 100}%"></div></div><span class="bar-val">${fmtNum(a.val)}</span></div>`
    )
    .join("");
}

/* ===================== 规则页 ===================== */
function renderRules() {
  const maps = [];
  for (const c of MAPS) for (const m of c.maps) maps.push(m);
  let html = '<table><thead><tr><th>地图</th><th class="num">满编</th><th class="num">三人</th><th class="num">双人</th><th class="num">单人</th></tr></thead><tbody>';
  for (const m of maps) {
    const req = SI_REQUIREMENTS[m.id];
    if (!req) continue;
    html += `<tr><td>${esc(m.name)}</td><td class="num">${req.full}</td><td class="num">${req.trio}</td><td class="num">${req.duo}</td><td class="num">${req.solo}</td></tr>`;
  }
  html += "</tbody></table>";
  $("#siReqTable").innerHTML = html;
}

/* ===================== 记录历史 ===================== */
function renderHistory() {
  const mapId = $("#historyMap").value;
  const cat = $("#historyCategory").value;
  const box = $("#historyResults");
  if (!mapId || !cat) {
    box.innerHTML = '<div class="panel empty-state">请选择地图和阵容后点搜索</div>';
    return;
  }
  const rows = DEMOS.filter((d) => d.map === mapId && d.category === cat).sort(
    (a, b) => demoInstant(a) - demoInstant(b) || a.id - b.id
  );
  if (!rows.length) {
    box.innerHTML = '<div class="panel empty-state">该地图 + 阵容暂无记录</div>';
    return;
  }
  const map = mapById(mapId);
  let html = `<div class="panel"><h2>${esc(map.name)} · ${esc(catLabel(cat))}（${rows.length} 条）</h2>`;
  html += '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>玩家</th><th class="num">最终时间</th><th class="num">SI/min</th><th>日期</th><th>下载</th></tr></thead><tbody>';
  rows.forEach((d, i) => {
    html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
    html += `<td class="rank">${i + 1}</td>`;
    html += `<td>${playerLinks(d.players)}</td>`;
    html += `<td class="num time">${esc(d.time)}</td>`;
    html += `<td class="num">${fmtNum(d.siMin)}</td>`;
    html += `<td>${formatDate(d.date)}</td>`;
    html += `<td>${downloadCell(d)}</td>`;
    html += "</tr>";
  });
  html += "</tbody></table></div></div>";
  box.innerHTML = html;
  $$("#historyResults .demo-row").forEach((row) => {
    row.addEventListener("click", () => openDetail(parseInt(row.dataset.id, 10)));
  });
  $$("#historyResults .download-link").forEach((a) => {
    a.addEventListener("click", (e) => e.stopPropagation());
  });
}

/* ===================== 荣誉榜 ===================== */
let honourCat = "full-team";

function secondsToTimeStr(secs) {
  const m = Math.floor(secs / 60);
  const s = secs - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, "0")}`;
}

function renderHonours() {
  // 玩家在该阵容下的最高参与成绩（按 steam 去重）
  const best = new Map();
  for (const d of DEMOS) {
    if (d.category !== honourCat) continue;
    const secs = timeToSeconds(d.time);
    for (const p of d.players || []) {
      if (!p.steam) continue;
      const cur = best.get(p.steam);
      if (!cur || secs > cur.secs) best.set(p.steam, { name: p.name, secs });
    }
  }
  const box = $("#honourContent");
  if (!best.size) {
    box.innerHTML = '<div class="panel empty-state">暂无记录</div>';
    return;
  }
  let maxSecs = 0;
  for (const v of best.values()) maxSecs = Math.max(maxSecs, v.secs);
  const top = Math.floor(maxSecs / 600) * 10;
  const buckets = new Map();
  for (const [steam, v] of best) {
    const b = Math.floor(v.secs / 600) * 10;
    if (!buckets.has(b)) buckets.set(b, []);
    buckets.get(b).push({ steam, name: v.name, secs: v.secs });
  }
  let html = "";
  for (let b = top; b >= 0; b -= 10) {
    const list = buckets.get(b);
    if (!list || !list.length) continue;
    list.sort((a, z) => z.secs - a.secs);
    const title = b === 0 ? "10 分钟以下" : `${b}s（${b}~${b + 9} 分钟）`;
    html += `<div class="panel"><h3>${esc(title)}</h3><div class="kv">`;
    for (const x of list) {
      html += `<div class="item"><a class="player-link" href="#player=${encodeURIComponent(x.steam)}" data-player="${esc(x.steam)}">${esc(x.name)}</a> <span class="muted">最高 ${esc(secondsToTimeStr(x.secs))}</span></div>`;
    }
    html += `</div></div>`;
  }
  box.innerHTML = html;
}

function bindHonourTabs() {
  $$("#honourTabs .tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#honourTabs .tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      honourCat = btn.dataset.cat;
      renderHonours();
    });
  });
}

/* ===================== 服务器 ===================== */
const SERVERS = [
  {
    name: "CSS Nanjing 1",
    region: "Asia & Oceania",
    mode: "Survival（生还者）/ SourceTV 录制",
    desc: "中文生还者服务器，官方规则服。demo 由服务器自动录制并归档到本站。",
    archive: "https://pan.baidu.com/s/1EnM_bTsLyXhV2burmiPs0w",
    archivePwd: "1111"
  },
  {
    name: "CSS Nanjing 2",
    region: "Asia & Oceania",
    mode: "Survival（生还者）/ SourceTV 录制",
    desc: "中文生还者服务器。demo 由服务器自动录制并归档到本站。",
    archive: "https://pan.baidu.com/s/1EDePdJ88vcOPUKezfhO38A",
    archivePwd: "1111"
  }
];

function renderServers() {
  let html = "";
  for (const s of SERVERS) {
    html += `<div class="panel"><h2>${esc(s.name)}</h2><div class="kv">`;
    html += `<div class="item">地区：<b>${esc(s.region)}</b></div>`;
    html += `<div class="item">模式：<b>${esc(s.mode)}</b></div>`;
    html += `<div class="item">说明：${esc(s.desc)}</div>`;
    if (s.archive) {
      html += `<div class="item">网盘存档：<a href="${esc(s.archive)}" target="_blank" rel="noopener">${esc(s.archive)}</a>（提取码 ${esc(s.archivePwd || "")}）</div>`;
    }
    html += `</div></div>`;
  }
  $("#serverList").innerHTML = html || '<div class="panel empty-state">暂无服务器</div>';
}

/* ===================== 玩家页（HLTV 风格资料卡） ===================== */
let _abilityPctCache = null;
let _globalRankCache = null;
let playerProfileTab = { steam: null, tab: "profile" };

// 头像：优先 img/avatars/<steam64>.jpg，失败回退到按名字生成的彩色首字头像
function avatarHtml(steam64, name, cls = "player-avatar") {
  const initial = String(name || "?").trim().charAt(0).toUpperCase() || "?";
  let h = 0;
  for (const ch of String(steam64 || name)) h = (h * 31 + ch.charCodeAt(0)) % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="hsl(${h},42%,34%)"/><text x="80" y="88" font-size="72" fill="#fff" font-family="sans-serif" text-anchor="middle" dominant-baseline="middle">${esc(initial)}</text></svg>`;
  const fallback = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  return `<img class="${cls}" src="img/avatars/${esc(steam64)}.jpg" alt="${esc(name)}" onerror="this.onerror=null;this.src='${fallback}';" loading="lazy">`;
}

// 段位：按最高成绩每 10 分钟一档
function rankTier(secs) {
  const band = Math.floor(secs / 600) * 10;
  if (band >= 100) return { label: "100s", medal: "🥇", cls: "tier-gold" };
  if (band >= 90) return { label: "90s", medal: "🥈", cls: "tier-silver" };
  if (band >= 80) return { label: "80s", medal: "🥉", cls: "tier-bronze" };
  if (band >= 60) return { label: "60s", medal: "🎖️", cls: "tier-iron" };
  return { label: band + "s", medal: "🎗️", cls: "tier-plain" };
}

// 全站排名（按每名玩家最高成绩）
function globalRankOf(steam64) {
  if (!_globalRankCache) {
    const best = new Map();
    for (const d of DEMOS) {
      const s = timeToSeconds(d.time);
      for (const p of d.players || []) if (p.steam && (!best.has(p.steam) || s > best.get(p.steam))) best.set(p.steam, s);
    }
    _globalRankCache = [...best.entries()].sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  }
  const i = _globalRankCache.indexOf(steam64);
  return i >= 0 ? i + 1 : null;
}

// 能力榜/玩家页统计的阵容类别（满编/三人/双人/单人分别计算，互不混合）
let abilityCat = "full-team";
let playerStatsCat = "full-team";
const ABILITY_CATS = ["full-team", "trio", "duo", "solo"];
const ABILITY_MIN_GAMES = 5; // 上榜门槛：该类别有 demo 的场次至少 5 场

// 玩家能力原始值（按阵容类别平均；cat 为空时按全部场次）
function playerAbilityRaw(steam64, cat) {
  const p = playerIndex().find((x) => x.steam === steam64);
  if (!p) return null;
  const recs = cat ? p.recs.filter((d) => d.category === cat) : p.recs;
  let n = 0, si = 0, acc = 0, accN = 0, hs = 0, hsN = 0, alive = 0, aliveN = 0, supportActs = 0, util = 0, formSum = 0, formN = 0, hit = 0, hitN = 0, dmgPerMin = 0, dmgN = 0;
  for (const d of recs) {
    const idx = (d.players || []).findIndex((x) => x.steam === steam64);
    if (idx < 0) continue;
    n++;
    const pl = d.players[idx];
    si += pl.si || 0;
    if (pl.acc) { acc += pl.acc; accN++; }
    if (pl.hs) { hs += pl.hs; hsN++; }
    if (pl.hitPerMin) { hit += pl.hitPerMin; hitN++; }
    // 中途加入/离开的玩家没有完整存活时间（"-"），不计入「生存」平均
    if (pl.alive && pl.alive !== "-") { alive += timeToSeconds(pl.alive); aliveN++; }
    const ev = d.events || {};
    // 支援行为：给队友治疗/给药/电击复活 + 解控救援
    for (const it of ev.items || []) {
      if (it.userSteam === steam64 && it.targetSteam && it.targetSteam !== steam64
          && ["kit", "pill", "adrenaline", "defibrillator"].includes(it.item)) supportActs++;
    }
    for (const c of ev.control || []) {
      if (c.rescuer === steam64) supportActs++;
    }
    for (const r of ev.revives || []) {
      if (r.rescuerSteam === steam64 && r.success) supportActs++;
    }
    // 稳健：平均每分钟掉血量（越低越好）
    const dmg = (ev.damage || {})[steam64];
    const tm = timeToSeconds(d.time);
    if (dmg != null && tm) { dmgPerMin += dmg / (tm / 60); dmgN++; }
    const th = (d.stats && d.stats.throwables && d.stats.throwables[idx]) || {};
    util += (th.m || 0) + (th.p || 0) + (th.b || 0);
    // 状态：个人每分钟特感击杀（个人 kills.si ÷ 场时长；只用有击杀数据的场次）
    const k = pl.kills;
    if (k && typeof k.si === "number" && tm > 0) { formSum += k.si / (tm / 60); formN++; }
  }
  const avg = (x) => (n ? x / n : 0);
  return {
    firepower: hitN ? hit / hitN : avg(si), precision: accN ? acc / accN : 0, headshot: hsN ? hs / hsN : 0,
    survival: aliveN ? alive / aliveN : null, support: avg(supportActs), utility: avg(util),
    form: formN ? formSum / formN : null,
    steady: dmgN ? dmgPerMin / dmgN : null,
    n,
  };
}

const ABILITY_META = [
  ["firepower", "火力", "平均每分钟命中（Hit/min）"],
  ["precision", "精准", "平均命中率"],
  ["headshot", "爆头", "平均爆头率"],
  ["survival", "生存", "平均存活时长"],
  ["support", "支援", "给队友治疗/药/电击 + 解控救援（每场次数）"],
  ["utility", "投掷", "投掷物使用量"],
  ["form", "状态", "个人平均每分钟特感击杀（SI/min）"],
  ["steady", "稳健", "平均每分钟掉血量（越少越好）"],
];

// 能力条实际值格式化 + 全站最大/最小值（条宽与评分用；按阵容类别分别统计）
const _abilityMaxCache = new Map();
function abilityMax(cat) {
  const ck = cat || "all";
  if (_abilityMaxCache.has(ck)) return _abilityMaxCache.get(ck);
  const rows = playerIndex().map((p) => playerAbilityRaw(p.steam, cat)).filter(Boolean);
  const max = {};
  for (const [key] of ABILITY_META) {
    const vals = rows.map((r) => r[key]).filter((v) => v != null);
    max[key] = vals.length ? Math.max(1, ...vals) : 1;
  }
  _abilityMaxCache.set(ck, max);
  return max;
}
const _abilityMinCache = new Map();
function abilityMin(cat) {
  const ck = cat || "all";
  if (_abilityMinCache.has(ck)) return _abilityMinCache.get(ck);
  const rows = playerIndex().map((p) => playerAbilityRaw(p.steam, cat)).filter(Boolean);
  const min = {};
  for (const [key] of ABILITY_META) {
    const vals = rows.map((r) => r[key]).filter((v) => v != null);
    min[key] = vals.length ? Math.min(...vals) : 0;
  }
  _abilityMinCache.set(ck, min);
  return min;
}
function fmtAbility(key, v) {
  if (v == null || !isFinite(v)) return "-";
  switch (key) {
    case "firepower": return v.toFixed(1) + " /min";
    case "precision": return v.toFixed(1) + "%";
    case "headshot": return v.toFixed(2) + "%";
    case "survival": return fmtNum(v / 60) + " 分钟";
    case "support": return v.toFixed(2) + " 次/场";
    case "utility": return v.toFixed(2) + " 个/场";
    case "form": return v.toFixed(2) + " SI/min";
    case "steady": return Math.round(v) + " HP/min";
    default: return fmtNum(v);
  }
}

// 全站平均（作为能力条对照标准；按阵容类别）
const _abilityAvgCache = new Map();
function abilityAvg(cat) {
  const ck = cat || "all";
  if (_abilityAvgCache.has(ck)) return _abilityAvgCache.get(ck);
  const rows = playerIndex().map((p) => playerAbilityRaw(p.steam, cat)).filter(Boolean);
  const avg = {};
  for (const [key] of ABILITY_META) {
    // 无该能力数据的玩家（如稳健无伤血数据 → null）不参与平均，避免占位值污染
    const vals = rows.map((r) => r[key]).filter((v) => v != null);
    avg[key] = vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : 0;
  }
  _abilityAvgCache.set(ck, avg);
  return avg;
}

// 能力 0-100 分（以全站最好玩家为基准的 min-max 线性映射；稳健反向）；无数据返回 null
function abilityScore(key, v, min, max) {
  if (v == null) return null;
  const span = max - min;
  if (!(span > 0)) return v >= max ? 100 : 0;
  const r = key === "steady" ? (100 * (max - v)) / span : (100 * (v - min)) / span;
  return Math.max(0, Math.min(100, Math.round(r)));
}

// 雷达图（8 轴 SVG；按阵容类别）
function abilityRadarSvg(steam64, cat) {
  const ab = playerAbilityRaw(steam64, cat);
  const max = abilityMax(cat);
  const min = abilityMin(cat);
  const items = ABILITY_META.map(([key, label]) => {
    const v = ab ? ab[key] : null;
    const score = v == null ? 0 : abilityScore(key, v, min[key], max[key]);
    return { key, label, score };
  });
  const n = items.length;
  const cx = 180, cy = 160, R = 118;
  let s = `<svg viewBox="0 0 360 330" class="radar-svg" role="img" aria-label="能力雷达图">`;
  for (let ring = 1; ring <= 4; ring++) {
    const r = (R * ring) / 4;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pts.push(`${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`);
    }
    s += `<polygon points="${pts.join(" ")}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;
  }
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
    const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
    s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;
    const lx = cx + Math.cos(ang) * (R + 22), ly = cy + Math.sin(ang) * (R + 22);
    s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="radar-label">${esc(items[i].label)}</text>`;
  }
  const dpts = items.map((it, i) => {
    const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
    const r = (R * it.score) / 100;
    return { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r };
  });
  s += `<polygon points="${dpts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ")}" fill="rgba(108,182,255,0.22)" stroke="#6cb6ff" stroke-width="2"/>`;
  for (const pt of dpts) s += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.5" fill="#6cb6ff"/>`;
  return s + `</svg>`;
}

// 能力卡片（图标 + 名称 + 说明 + 0-100 分）
const ABILITY_ICONS = { firepower: "🔫", precision: "🎯", headshot: "💥", survival: "🛡️", support: "🤝", utility: "🧨", form: "📊", steady: "❤️" };
function abilityCardsHtml(steam64, cat) {
  const ab = playerAbilityRaw(steam64, cat);
  const max = abilityMax(cat);
  const min = abilityMin(cat);
  let html = `<div class="ability-cards">`;
  for (const [key, label, desc] of ABILITY_META) {
    const v = ab ? ab[key] : null;
    const score = abilityScore(key, v, min[key], max[key]);
    const noData = score == null;
    const cls = noData ? "none" : score >= 70 ? "good" : score >= 40 ? "mid" : "bad";
    html += `<div class="ability-card"><span class="ac-icon">${ABILITY_ICONS[key] || "•"}</span><div class="ac-body"><div class="ac-title">${esc(label)}<span class="ac-real">${esc(fmtAbility(key, v))}</span></div><div class="ac-sub">${esc(desc)}</div><div class="ac-bar"><i class="${cls}" style="width:${noData ? 0 : score}%"></i></div></div><span class="ac-score">${noData ? "-" : score}<small>/100</small></span></div>`;
  }
  return html + `</div>`;
}

// 阵容类别切换条（能力排行页/完整榜单共用）
function abilityCatTabsHtml() {
  return ABILITY_CATS.map((c) =>
    `<button class="tab ${c === abilityCat ? "active" : ""}" data-ability-cat="${esc(c)}">${esc(catLabel(c))}</button>`
  ).join("");
}

function bindAbilityCatTabs(box, onChange) {
  box.querySelectorAll("[data-ability-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      abilityCat = btn.dataset.abilityCat;
      onChange();
    });
  });
}

// 能力排行：按阵容类别分别计算，8 项能力各 Top 10（点能力名进入完整榜单）
function renderAbilities() {
  const box = $("#abilityRankGrid");
  if (!box) return;
  const tabs = $("#abilityCatTabs");
  if (tabs) {
    tabs.innerHTML = abilityCatTabsHtml();
    bindAbilityCatTabs(tabs, renderAbilities);
  }
  const cat = abilityCat;
  const players = playerIndex()
    .map((p) => ({ steam: p.steam, name: p.name, a: playerAbilityRaw(p.steam, cat) }))
    .filter((p) => p.a && p.a.n >= ABILITY_MIN_GAMES);
  box.innerHTML = ABILITY_META.map(([key, label, desc]) => {
    const valid = players.filter((p) => p.a[key] != null);
    const rows = valid
      .slice()
      .sort((x, y) => (key === "steady" ? x.a[key] - y.a[key] : y.a[key] - x.a[key]))
      .slice(0, 10);
    const list = rows.length
      ? rows.map((p, i) =>
        `<li class="ar-row"><span class="ar-rank">${i + 1}</span><a class="ar-name" href="#player=${encodeURIComponent(p.steam)}" data-player="${esc(p.steam)}">${esc(p.name)}</a><span class="ar-games">${p.a.n || 0} 场</span><span class="ar-val">${esc(fmtAbility(key, p.a[key]))}</span></li>`
      ).join("")
      : `<li class="ar-row muted">该类别暂无满足 ${ABILITY_MIN_GAMES} 场门槛的玩家</li>`;
    return `<div class="ar-card"><div class="ar-head"><div class="ar-head-row"><a class="ar-title-link" href="#ability=${key}" data-ability="${esc(key)}" title="查看${esc(label)}完整榜单">${esc(label)}</a><a class="ar-more" href="#ability=${key}" data-ability="${esc(key)}">完整榜单 →</a></div><span class="ar-desc">${esc(desc)}</span></div><ol class="ar-list">${list}</ol><div class="ar-foot">${esc(catLabel(cat))} · 共 ${valid.length} 位玩家上榜（≥${ABILITY_MIN_GAMES} 场有数据）</div></div>`;
  }).join("");
}

// 单项能力完整榜单（点击能力名进入；按阵容类别过滤）
function renderAbilityDetail(key) {
  const box = $("#abilityDetailContent");
  if (!box) return;
  const meta = ABILITY_META.find((x) => x[0] === key);
  if (!meta) {
    box.innerHTML = '<div class="panel empty-state">未知能力</div>';
    return;
  }
  const label = meta[1], desc = meta[2];
  const cat = abilityCat;
  const players = playerIndex()
    .map((p) => ({ steam: p.steam, name: p.name, a: playerAbilityRaw(p.steam, cat) }))
    .filter((p) => p.a && p.a.n >= ABILITY_MIN_GAMES);
  const valid = players.filter((p) => p.a[key] != null);
  const reverse = key === "steady";
  valid.sort((x, y) => (reverse ? x.a[key] - y.a[key] : y.a[key] - x.a[key]));
  const avgs = abilityAvg(cat);
  const avgVal = avgs[key];

  let html = `<h1 class="page-title">${esc(label)}排行榜 · ${esc(catLabel(cat))}</h1>`;
  html += `<div class="lb-tabs" id="abilityDetailTabs">${abilityCatTabsHtml()}</div>`;
  html += `<p class="page-desc">${esc(desc)}　${esc(catLabel(cat))}类别共 ${valid.length} 位玩家上榜（≥${ABILITY_MIN_GAMES} 场有数据；按该类别生涯平均，${reverse ? "越低越好" : "越高越好"}）。全站平均：<b>${esc(fmtAbility(key, avgVal))}</b></p>`;
  if (!valid.length) {
    html += `<div class="panel empty-state">该类别暂无满足 ${ABILITY_MIN_GAMES} 场门槛的玩家</div>`;
    box.innerHTML = html;
    const tabs = $("#abilityDetailTabs");
    if (tabs) bindAbilityCatTabs(tabs, () => renderAbilityDetail(key));
    return;
  }
  html += `<div class="panel"><div class="table-wrap"><table><thead><tr><th class="num">#</th><th>玩家</th><th class="num">场次</th><th class="num">${esc(label)}</th></tr></thead><tbody>`;
  for (let i = 0; i < valid.length; i++) {
    const p = valid[i];
    html += `<tr><td class="num">${i + 1}</td><td><a class="player-link" href="#player=${encodeURIComponent(p.steam)}" data-player="${esc(p.steam)}">${esc(p.name)}</a></td><td class="num">${p.a.n || 0}</td><td class="num">${esc(fmtAbility(key, p.a[key]))}</td></tr>`;
  }
  html += `</tbody></table></div></div>`;
  box.innerHTML = html;
  const tabs = $("#abilityDetailTabs");
  if (tabs) bindAbilityCatTabs(tabs, () => renderAbilityDetail(key));
}

function openAbility(key) {
  location.hash = "ability=" + encodeURIComponent(key);
  applyRoute();
}

// 能力百分位（跨全站玩家）
function abilityPercentile(steam64) {
  if (!_abilityPctCache) {
    const rows = playerIndex().map((p) => ({ steam: p.steam, a: playerAbilityRaw(p.steam) })).filter((r) => r.a);
    const keys = ABILITY_META.map((x) => x[0]);
    const sorted = {};
    for (const k of keys) sorted[k] = rows.map((r) => r.a[k]).filter((v) => v != null).sort((x, y) => x - y);
    const pct = (k, v) => {
      if (v == null) return null;
      const arr = sorted[k];
      if (!arr.length) return 0;
      return Math.round((100 * arr.filter((x) => x < v).length) / Math.max(arr.length - 1, 1));
    };
    _abilityPctCache = {};
    for (const r of rows) {
      _abilityPctCache[r.steam] = {};
      for (const k of keys) _abilityPctCache[r.steam][k] = pct(k, r.a[k]);
      const sp = _abilityPctCache[r.steam].steady;
      _abilityPctCache[r.steam].steady = sp == null ? null : 100 - sp;
    }
  }
  return _abilityPctCache[steam64] || null;
}

// 玩家页（资料卡 + 页签），点击玩家名和「玩家统计」页共用
function renderPlayerProfile(box, steam64, tab = "profile") {
  const p = playerIndex().find((x) => x.steam === steam64);
  if (!p) { box.innerHTML = '<div class="panel empty-state">没有找到该玩家的记录</div>'; return; }
  playerProfileTab = { steam: steam64, tab: tab };
  const recs = p.recs.slice().sort((a, b) => demoInstant(b) - demoInstant(a) || b.id - a.id);
  const catOrder = ["full-team", "trio", "duo", "solo"];
  const bestByCat = {};
  let bestSecs = 0, bestRec = null;
  for (const d of recs) {
    const secs = timeToSeconds(d.time);
    if (secs > bestSecs) { bestSecs = secs; bestRec = d; }
    if (!bestByCat[d.category] || secs > bestByCat[d.category].secs) bestByCat[d.category] = { secs, d };
  }
  const latest = recs[0].players.find((x) => x.steam === steam64) || {};
  const name = latest.name || p.name || steam64;
  const rank = globalRankOf(steam64);
  const tier = bestRec ? rankTier(timeToSeconds(bestRec.time)) : null;

  let html = "";
  // 资料卡
  html += `<div class="player-card">`;
  html += avatarHtml(steam64, name);
  html += `<div class="player-card-main">`;
  html += `<div class="player-name-row"><h1>${esc(name)}</h1><a class="btn ghost" href="https://steamcommunity.com/profiles/${esc(steam64)}" target="_blank" rel="noopener">Steam 主页</a></div>`;
  html += `<div class="player-meta-grid">`;
  html += `<div class="pm"><span>总场次</span><b>${recs.length}</b></div>`;
  html += `<div class="pm"><span>最高成绩</span><b class="time">${bestRec ? esc(bestRec.time) : "-"}</b></div>`;
  html += `<div class="pm"><span>荣誉段位</span><b>${tier ? tier.medal + " " + tier.label : "-"}</b></div>`;
  html += `<div class="pm"><span>全站排名</span><b>${rank ? "#" + rank : "-"}</b></div>`;
  html += `<div class="pm"><span>参与地图</span><b>${new Set(recs.map((d) => d.map)).size}</b></div>`;
  html += `<div class="pm"><span>最近活跃</span><b>${esc(formatDateTime(recs[0]))}</b></div>`;
  html += `</div></div>`;
  html += `<div class="player-badges">`;
  if (tier) html += `<div class="pbadge ${tier.cls}" title="最高成绩 ${tier.label} 段">${tier.medal}<span>${tier.label}</span></div>`;
  for (const cat of catOrder) {
    const b = bestByCat[cat];
    if (!b) continue;
    const t = rankTier(b.secs);
    html += `<div class="pbadge ${t.cls}" title="${esc(catLabel(cat))}最佳 ${esc(b.d.time)}">${t.medal}<span>${esc(catLabel(cat))} ${t.label}</span></div>`;
  }
  html += `</div></div>`;
  // 页签
  html += `<div class="player-tabs">`;
  html += `<button class="ptab ${tab === "profile" ? "active" : ""}" data-ptab="profile">资料</button>`;
  html += `<button class="ptab ${tab === "stats" ? "active" : ""}" data-ptab="stats">统计</button>`;
  html += `<button class="ptab ${tab === "records" ? "active" : ""}" data-ptab="records">记录</button>`;
  html += `</div>`;
  html += `<div id="playerTabBody">${playerTabHtml(steam64, tab, recs)}</div>`;
  box.innerHTML = html;
  box.querySelectorAll("[data-ptab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      box.querySelectorAll("[data-ptab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      playerProfileTab.tab = btn.dataset.ptab;
      box.querySelector("#playerTabBody").innerHTML = playerTabHtml(steam64, btn.dataset.ptab, recs);
      bindStatsCatTabs(box, steam64, recs);
      bindQueryRows(box);
    });
  });
  bindStatsCatTabs(box, steam64, recs);
  bindQueryRows(box);
}

// 统计页的阵容类别切换按钮（满编/三人/双人/单人）
function bindStatsCatTabs(box, steam64, recs) {
  box.querySelectorAll("[data-stats-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playerStatsCat = btn.dataset.statsCat;
      const body = box.querySelector("#playerTabBody");
      if (body) body.innerHTML = playerStatsHtml(steam64, recs, playerStatsCat);
      bindStatsCatTabs(box, steam64, recs);
      bindQueryRows(box);
    });
  });
}

function playerTabHtml(steam64, tab, recs) {
  const catOrder = ["full-team", "trio", "duo", "solo"];
  if (tab === "stats") return playerStatsHtml(steam64, recs, playerStatsCat);
  if (tab === "records") {
    let html = `<div class="panel"><h3>全部记录（${recs.length}）</h3><div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>日期</th><th>地图</th><th>阵容</th><th class="num">最终时间</th><th class="num">SI/min</th><th>下载</th></tr></thead><tbody>`;
    recs.forEach((d, i) => {
      const m = mapById(d.map);
      html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer"><td class="rank">${i + 1}</td><td>${formatDate(d.date)}</td><td>${esc(m.name)}</td><td>${esc(catLabel(d.category))}</td><td class="num time">${esc(d.time)}</td><td class="num">${fmtNum(d.siMin)}</td><td>${downloadCell(d)}</td></tr>`;
    });
    html += `</tbody></table></div></div>`;
    return html;
  }
  // profile tab
  const bestByCat = {};
  const bestByMap = new Map();
  for (const d of recs) {
    const secs = timeToSeconds(d.time);
    if (!bestByCat[d.category] || secs > bestByCat[d.category].secs) bestByCat[d.category] = { secs, d };
    const cur = bestByMap.get(d.map);
    if (!cur || secs > cur.secs) bestByMap.set(d.map, { secs, d });
  }
  const maps = [...bestByMap.entries()].sort((a, b) => b[1].secs - a[1].secs);
  let html = `<div class="player-two-col">`;
  html += `<div class="panel"><h3>各阵容最佳</h3><div class="kv">`;
  let anyCat = false;
  for (const cat of catOrder) {
    const b = bestByCat[cat];
    if (!b) continue;
    anyCat = true;
    html += `<div class="item">${esc(catLabel(cat))}：<b class="time">${esc(b.d.time)}</b> <span class="muted">（${esc(mapById(b.d.map).name)} · ${formatDate(b.d.date)}）</span></div>`;
  }
  if (!anyCat) html += '<div class="item muted">暂无</div>';
  html += `</div></div>`;
  html += `<div class="panel recent-panel"><h3>最近比赛</h3><div class="recent-list">`;
  for (const d of recs.slice(0, 10)) {
    const m = mapById(d.map);
    html += `<div class="recent-row" data-id="${d.id}"><span class="rm-time">${esc(d.time)}</span><span class="rm-map">${esc(m.name)}</span><span class="rm-cat">${esc(catLabel(d.category))}</span><span class="rm-date">${esc(formatDate(d.date))}</span></div>`;
  }
  html += `</div></div></div>`;
  html += `<div class="panel"><h3>各地图最佳</h3><div class="table-wrap"><table><thead><tr><th>地图</th><th class="num">最佳时间</th><th>阵容</th><th>日期</th></tr></thead><tbody>`;
  for (const [mapId, b] of maps) {
    const m = mapById(mapId);
    html += `<tr><td><a class="map-link" href="#map=${encodeURIComponent(mapId)}" data-map="${esc(mapId)}">${esc(m.name)}</a></td><td class="num time">${esc(b.d.time)}</td><td>${esc(catLabel(b.d.category))}</td><td>${formatDate(b.d.date)}</td></tr>`;
  }
  html += `</tbody></table></div></div>`;
  return html;
}

// 统计 tab：能力条 + 详细数据（按阵容类别分别统计；成绩/排名不分类）
function playerStatsHtml(steam64, recs, cat) {
  cat = cat || playerStatsCat;
  const catCount = {};
  for (const d of recs) catCount[d.category] = (catCount[d.category] || 0) + 1;
  const use = cat ? recs.filter((d) => d.category === cat) : recs;
  let html = `<div class="lb-tabs" id="playerStatsCats">` + ABILITY_CATS.map((c) =>
    `<button class="tab ${c === cat ? "active" : ""}" data-stats-cat="${esc(c)}">${esc(catLabel(c))} · ${catCount[c] || 0} 场</button>`
  ).join("") + `</div>`;
  if (!use.length) {
    return html + `<div class="panel empty-state">${esc(catLabel(cat))}暂无记录（该玩家没有这个阵容的有 demo 记录）</div>`;
  }
  const ab = playerAbilityRaw(steam64, cat);
  const max = abilityMax(cat);
  const min = abilityMin(cat);
  const avgs = abilityAvg(cat);
  // 以全站最好玩家为基准的 min-max 映射（稳健反向）
  const toRatio = (key, v) => {
    if (v == null) return 0;
    const span = max[key] - min[key];
    if (!(span > 0)) return v >= max[key] ? 100 : 0;
    const r = key === "steady" ? (100 * (max[key] - v)) / span : (100 * (v - min[key])) / span;
    return Math.max(0, Math.min(100, r));
  };
  html += `<div class="panel"><h3>能力（实际数据）</h3><div class="ability-list">`;
  for (const [key, label, desc] of ABILITY_META) {
    const v = ab ? ab[key] : null;
    const ratio = toRatio(key, v);
    const avg = avgs[key] || 0;
    const avgRatio = toRatio(key, avg);
    html += `<div class="ability-row" title="${esc(desc)}　全站平均：${esc(fmtAbility(key, avg))}"><span class="a-label">${esc(label)}</span><div class="ability-bar"><div style="width:${ratio}%"></div><i class="ability-avg" style="left:${avgRatio}%"></i></div><span class="a-val">${esc(fmtAbility(key, v))}</span></div>`;
  }
  html += `</div><div class="ability-legend">竖线 = 全站玩家平均值（对照标准）</div></div>`;

  // 能力雷达图（参考对战资料五边形/多边形）
  html += `<div class="panel"><h3>能力雷达图</h3><div class="radar-wrap">${abilityRadarSvg(steam64, cat)}</div><div class="ability-legend">各轴 0-100 分（以全站最好玩家为基准）</div></div>`;
  // 能力卡片（参考统计卡：图标 + 名称 + 分数/100）
  html += `<div class="panel"><h3>能力卡片（0-100 分）</h3>${abilityCardsHtml(steam64, cat)}</div>`;

  let nValid = 0, totalAlive = 0, siMinSum = 0, siMinMax = 0, accSum = 0, accCnt = 0, hsSum = 0, hsCnt = 0;
  let ffGiven = 0, ffTaken = 0;
  const med = { kits: 0, pills: 0, defibs: 0, defibUsed: 0, adr: 0 };
  const thr = { m: 0, p: 0, b: 0 };
  const mapCount = new Map();
  let bestSecs = 0, bestRec = null;
  for (const d of use) {
    const idx = (d.players || []).findIndex((x) => x.steam === steam64);
    if (idx < 0) continue;
    nValid++;
    const pl = d.players[idx];
    totalAlive += timeToSeconds(pl.alive);
    siMinSum += d.siMin || 0;
    if ((d.siMin || 0) > siMinMax) siMinMax = d.siMin || 0;
    if (pl.acc) { accSum += pl.acc; accCnt++; }
    if (pl.hs) { hsSum += pl.hs; hsCnt++; }
    ffGiven += pl.ffGiven || 0;
    ffTaken += pl.ffTaken || 0;
    const m = (d.stats && d.stats.med && d.stats.med[idx]) || {};
    med.kits += m.kits || 0; med.pills += m.pills || 0; med.defibs += m.defibs || 0; med.defibUsed += m.defibUsed || 0; med.adr += m.adr || 0;
    const th = (d.stats && d.stats.throwables && d.stats.throwables[idx]) || {};
    thr.m += th.m || 0; thr.p += th.p || 0; thr.b += th.b || 0;
    mapCount.set(d.map, (mapCount.get(d.map) || 0) + 1);
    const secs = timeToSeconds(d.time);
    if (secs > bestSecs) { bestSecs = secs; bestRec = d; }
  }
  const rankBand = bestSecs > 0 ? Math.floor(bestSecs / 600) * 10 : null;
  html += `<div class="panel"><h3>详细数据</h3><div class="kv">`;
  html += `<div class="item">参与记录：<b>${nValid}</b> 条</div>`;
  html += `<div class="item">总存活时长：<b>${secondsToTimeStr(totalAlive)}</b></div>`;
  html += `<div class="item">平均 SI/min：<b>${fmtNum(siMinSum / Math.max(nValid, 1))}</b>　最高 SI/min：<b>${fmtNum(siMinMax)}</b></div>`;
  if (bestRec) html += `<div class="item">最高成绩：<b class="time">${esc(bestRec.time)}</b>（${esc(catLabel(bestRec.category))} · ${esc(mapById(bestRec.map).name)}）</div>`;
  if (rankBand !== null) html += `<div class="item">荣誉段位：<b>${rankBand === 0 ? "10 分钟以下" : rankBand + "s 段（" + rankBand + "~" + (rankBand + 9) + " 分钟）"}</b></div>`;
  html += `<div class="item">平均命中率：<b>${accCnt ? fmtNum(accSum / accCnt) : "-"}%</b>　平均爆头率：<b>${hsCnt ? fmtNum(hsSum / hsCnt) : "-"}%</b></div>`;
  html += `<div class="item">友伤：造成 <b>${ffGiven}</b>　承受 <b>${ffTaken}</b></div>`;
  html += `</div></div>`;

  // 敌怪击杀（有 kills 数据的场次）
  const killTotals = { hunter: 0, smoker: 0, boomer: 0, charger: 0, jockey: 0, spitter: 0, si: 0, common: 0, tank: 0, total: 0 };
  let killRecs = 0;
  let tankDmgTotal = 0;
  for (const d of use) {
    const idx = (d.players || []).findIndex((x) => x.steam === steam64);
    if (idx < 0) continue;
    const pl = d.players[idx];
    tankDmgTotal += pl.tankDmg || 0;
    const k = pl.kills;
    if (!k) continue;
    killRecs++;
    for (const key of ["hunter", "smoker", "boomer", "charger", "jockey", "spitter", "si", "common", "tank", "total"]) killTotals[key] += k[key] || 0;
  }
  if (killRecs) {
    html += `<div class="panel"><h3>敌怪击杀（${killRecs} 场有数据）</h3><div class="kv">`;
    html += `<div class="item">特感击杀：<b>${killTotals.si}</b>　小僵尸击杀：<b>${killTotals.common}</b>　坦克击杀：<b>${killTotals.tank}</b></div>`;
    html += `<div class="item">总击杀：<b>${killTotals.total}</b>　平均每场 <b>${fmtNum(killTotals.total / killRecs)}</b></div>`;
    html += `<div class="item">累计对坦克造成的伤害：<b>${tankDmgTotal.toLocaleString()}</b>（平均每场 ${fmtNum(tankDmgTotal / Math.max(use.length, 1))}）</div>`;
    html += `<div class="item">Hunter <b>${killTotals.hunter}</b>　Smoker <b>${killTotals.smoker}</b>　Boomer <b>${killTotals.boomer}</b></div>`;
    html += `<div class="item">Charger <b>${killTotals.charger}</b>　Jockey <b>${killTotals.jockey}</b>　Spitter <b>${killTotals.spitter}</b></div>`;
    html += `</div></div>`;
  }

  // 事件统计（支援行为 + 状态）
  const evStat = { rescueMate: 0, controlled: 0, rescued: 0, healMate: 0, healed: 0, givePill: 0, gotPill: 0, defib: 0, gotDefib: 0, incap: 0, revive: 0, thirdstrike: 0, death: 0, botTakeover: 0, reviveRescue: 0, reviveGot: 0 };
  for (const d of use) {
    const ev = d.events;
    if (!ev) continue;
    for (const it of ev.items || []) {
      const isMate = it.userSteam === steam64 && it.targetSteam && it.targetSteam !== steam64;
      const isTarget = it.targetSteam === steam64 && it.userSteam !== steam64;
      if (isMate) {
        if (it.item === "kit") evStat.healMate++;
        else if (it.item === "pill" || it.item === "adrenaline") evStat.givePill++;
        else if (it.item === "defibrillator") evStat.defib++;
      }
      if (isTarget) {
        if (it.item === "kit") evStat.healed++;
        else if (it.item === "pill" || it.item === "adrenaline") evStat.gotPill++;
        else if (it.item === "defibrillator") evStat.gotDefib++;
      }
    }
    for (const c of ev.control || []) {
      if (c.rescuer === steam64) evStat.rescueMate++;
      if (c.steam === steam64) {
        evStat.controlled++;
        if (c.rescuer) evStat.rescued++;
      }
    }
    for (const r of ev.revives || []) {
      if (r.rescuerSteam === steam64 && r.success) evStat.reviveRescue++;
      if (r.targetSteam === steam64 && r.success) evStat.reviveGot++;
    }
    for (const s of ev.states || []) {
      if (s.steam !== steam64) continue;
      if (s.event === "incap") evStat.incap++;
      else if (s.event === "revive") evStat.revive++;
      else if (s.event === "thirdstrike") evStat.thirdstrike++;
      else if (s.event === "death") evStat.death++;
    }
    for (const b of ev.bots || []) {
      if ((b.ownerSteam || "") === steam64 && b.takeover) evStat.botTakeover++;
    }
  }
  if (evStat.healMate || evStat.healed || evStat.incap || evStat.revive || evStat.thirdstrike || evStat.death || evStat.rescueMate || evStat.controlled) {
    html += `<div class="panel"><h3>事件统计（累计）</h3><div class="kv">`;
    html += `<div class="item">救起队友：<b>${evStat.reviveRescue}</b> 次　被队友救起：<b>${evStat.reviveGot}</b> 次</div>`;
    html += `<div class="item">解控救援：<b>${evStat.rescueMate}</b> 次　被控制：<b>${evStat.controlled}</b> 次（被救出 ${evStat.rescued}）</div>`;
    html += `<div class="item">治疗队友：<b>${evStat.healMate}</b> 次　被队友治疗：<b>${evStat.healed}</b> 次</div>`;
    html += `<div class="item">给队友药：<b>${evStat.givePill}</b> 次　被给药：<b>${evStat.gotPill}</b> 次</div>`;
    html += `<div class="item">电击复活队友：<b>${evStat.defib}</b> 次　被电击复活：<b>${evStat.gotDefib}</b> 次</div>`;
    html += `<div class="item">倒地：<b>${evStat.incap}</b> 次　被救起：<b>${evStat.revive}</b> 次　三倒：<b>${evStat.thirdstrike}</b> 次</div>`;
    html += `<div class="item">死亡：<b>${evStat.death}</b> 次${evStat.botTakeover ? `　BOT 接管：<b>${evStat.botTakeover}</b> 次` : ""}</div>`;
    html += `</div></div>`;
  }

  const cats = ["full-team", "trio", "duo", "solo"].filter((c) => catCount[c]);
  if (cats.length) {
    html += `<div class="panel"><h3>阵容分布</h3><div class="kv">`;
    for (const c of cats) html += `<div class="item">${esc(catLabel(c))}：<b>${catCount[c]}</b> 场</div>`;
    html += `</div></div>`;
  }
  html += `<div class="panel"><h3>物品 / 投掷物使用</h3><div class="kv">`;
  html += `<div class="item">医疗包：<b>${med.kits}</b>　药丸：<b>${med.pills}</b>　肾上腺素：<b>${med.adr}</b></div>`;
  html += `<div class="item">电击器：使用 <b>${med.defibUsed}</b>　被救 <b>${med.defibs}</b></div>`;
  html += `<div class="item">投掷物：燃烧瓶 <b>${thr.m}</b>　土制 <b>${thr.p}</b>　胆汁 <b>${thr.b}</b></div>`;
  html += `</div></div>`;
  if (mapCount.size) {
    const maps = [...mapCount.entries()].sort((a, b) => b[1] - a[1]);
    html += `<div class="panel"><h3>地图场次</h3><div class="kv">`;
    for (const [mapId, n] of maps.slice(0, 12)) {
      html += `<div class="item"><a class="map-link" href="#map=${encodeURIComponent(mapId)}" data-map="${esc(mapId)}">${esc(mapById(mapId).name)}</a>：<b>${n}</b> 场</div>`;
    }
    html += `</div></div>`;
  }
  return html;
}

function renderPlayer(steam64) {
  renderPlayerProfile($("#playerContent"), steam64);
}

/* ===================== 地图页 ===================== */
function renderMap(mapId) {
  const box = $("#mapContent");
  const m = mapById(mapId);
  const recs = DEMOS.filter((d) => d.map === mapId)
    .sort((a, b) => timeToSeconds(b.time) - timeToSeconds(a.time) || demoInstant(b) - demoInstant(a) || b.id - a.id);
  if (!recs.length) {
    box.innerHTML = mapImageHtml(mapId) + '<div class="panel empty-state">该地图暂无记录</div>';
    return;
  }
  const catOrder = ["full-team", "trio", "duo", "solo"];
  let html = "";
  html += `<div class="page-title" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span>${esc(m.name)}</span>`;
  html += `<button class="btn ghost" data-archive-map="${esc(mapId)}">在存档中筛选此地图</button></div>`;
  html += mapImageHtml(mapId);
  html += `<div class="panel"><div class="kv"><div class="item">战役：<b>${esc(m.campaign)}</b></div><div class="item">记录数：<b>${recs.length}</b> 条</div></div></div>`;
  for (const cat of catOrder) {
    const rows = recs.filter((d) => d.category === cat);
    if (!rows.length) continue;
    html += `<div class="panel"><h2>${esc(catLabel(cat))} · 最佳 ${Math.min(rows.length, 10)}</h2>`;
    html += '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>玩家</th><th class="num">最终时间</th><th class="num">SI/min</th><th>日期</th><th>下载</th></tr></thead><tbody>';
    rows.slice(0, 10).forEach((d, i) => {
      html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer"><td class="rank">${i + 1}</td><td>${playerLinks(d.players)}</td><td class="num time">${esc(d.time)}</td><td class="num">${fmtNum(d.siMin)}</td><td>${formatDate(d.date)}</td><td>${downloadCell(d)}</td></tr>`;
    });
    html += "</tbody></table></div>";
    if (rows.length > 10) html += `<p class="muted">共 ${rows.length} 条，这里只列最佳 10 条。</p>`;
    html += "</div>";
  }
  box.innerHTML = html;
  $$("#mapContent .demo-row").forEach((row) => {
    row.addEventListener("click", () => openDetail(parseInt(row.dataset.id, 10)));
  });
  $$("#mapContent .download-link").forEach((a) => {
    a.addEventListener("click", (e) => e.stopPropagation());
  });
}

/* ===================== 玩家查询（最佳时间/玩家统计） ===================== */
let _playerIndexCache = null;
function playerIndex() {
  if (_playerIndexCache) return _playerIndexCache;
  const map = new Map();
  for (const d of DEMOS) {
    for (const p of d.players || []) {
      // BOT 行不建玩家页：不参与全站能力排行/玩家索引（中途加入的真人照常参与）
      if (p.bot || !p.steam) continue;
      let item = map.get(p.steam);
      if (!item) { item = { steam: p.steam, name: p.name, lastKey: "", recs: [] }; map.set(p.steam, item); }
      item.recs.push(d);
      const key = (d.recorded || d.date || "") + "|" + String(d.id).padStart(6, "0");
      if (!item.lastKey || key > item.lastKey) { item.name = p.name; item.lastKey = key; }
    }
  }
  _playerIndexCache = [...map.values()];
  return _playerIndexCache;
}

// 事件里的 steam64 值显示为玩家名（历史数据的 control.rescuer 存的是 steam64）
function displayPlayerName(v) {
  if (!v) return "";
  const s = String(v);
  if (/^\d{15,17}$/.test(s)) {
    const p = playerIndex().find((x) => x.steam === s);
    return p ? p.name : s;
  }
  return s;
}

// 支持：Steam 昵称（模糊）、SteamID64（完整或前缀）、Steam 个人资料链接
function searchPlayers(q) {
  const query = String(q || "").trim();
  if (!query) return [];
  const url = query.match(/steamcommunity\.com\/profiles\/(\d{6,20})/i);
  if (url) return playerIndex().filter((p) => p.steam === url[1]);
  if (/^\d{6,20}$/.test(query)) {
    const exact = playerIndex().filter((p) => p.steam === query);
    return exact.length ? exact : playerIndex().filter((p) => p.steam.startsWith(query));
  }
  const low = query.toLowerCase();
  return playerIndex().filter((p) => (p.name || "").toLowerCase().includes(low));
}

function bindQueryRows(box) {
  box.querySelectorAll(".demo-row").forEach((row) => {
    row.addEventListener("click", () => openDetail(parseInt(row.dataset.id, 10)));
  });
  box.querySelectorAll(".recent-row").forEach((row) => {
    row.addEventListener("click", () => openDetail(parseInt(row.dataset.id, 10)));
  });
  box.querySelectorAll(".download-link").forEach((a) => {
    a.addEventListener("click", (e) => e.stopPropagation());
  });
}

// —— 最佳时间结果 ——
function renderBestTimesFor(box, steam64) {
  const p = playerIndex().find((x) => x.steam === steam64);
  if (!p) { box.innerHTML = '<div class="panel empty-state">没有找到该玩家的记录</div>'; return; }
  const catOrder = ["full-team", "trio", "duo", "solo"];
  const bestByCat = {};
  const bestByMap = new Map();
  for (const d of p.recs) {
    const secs = timeToSeconds(d.time);
    if (!bestByCat[d.category] || secs > bestByCat[d.category].secs) bestByCat[d.category] = { secs, d };
    const cur = bestByMap.get(d.map);
    if (!cur || secs > cur.secs) bestByMap.set(d.map, { secs, d });
  }
  const maps = [...bestByMap.entries()].sort((a, b) => b[1].secs - a[1].secs);
  let html = `<div class="panel"><h2>${esc(p.name)}</h2><div class="kv">`;
  html += `<div class="item">Steam：<a class="player-link" href="https://steamcommunity.com/profiles/${esc(steam64)}" target="_blank" rel="noopener">${esc(steam64)}</a></div>`;
  html += `<div class="item">参与记录：<b>${p.recs.length}</b> 条</div>`;
  for (const cat of catOrder) {
    const b = bestByCat[cat];
    if (!b) continue;
    html += `<div class="item">${esc(catLabel(cat))}最佳：<b class="time">${esc(b.d.time)}</b> <span class="muted">（${esc(mapById(b.d.map).name)} · ${formatDate(b.d.date)}）</span></div>`;
  }
  html += `<div class="item"><a class="player-link" href="#player=${encodeURIComponent(steam64)}">查看完整玩家页（含全部记录）→</a></div>`;
  html += `</div></div>`;
  html += `<div class="panel"><h2>各地图最佳</h2><div class="table-wrap"><table><thead><tr><th>地图</th><th class="num">最佳时间</th><th>阵容</th><th>日期</th><th>下载</th></tr></thead><tbody>`;
  for (const [mapId, b] of maps) {
    const m = mapById(mapId);
    html += `<tr data-id="${b.d.id}" class="demo-row" style="cursor:pointer"><td>${esc(m.name)}</td><td class="num time">${esc(b.d.time)}</td><td>${esc(catLabel(b.d.category))}</td><td>${formatDate(b.d.date)}</td><td>${downloadCell(b.d)}</td></tr>`;
  }
  html += `</tbody></table></div></div>`;
  box.innerHTML = html;
  bindQueryRows(box);
}

// —— 玩家统计结果 ——
function renderPlayerStatsFor(box, steam64) {
  renderPlayerProfile(box, steam64, "stats");
}

function bindPlayerQuery(inputId, btnId, resultId, renderer) {
  const input = $("#" + inputId), btn = $("#" + btnId), box = $("#" + resultId);
  if (!input || !btn || !box) return;
  const run = () => {
    const results = searchPlayers(input.value);
    if (!results.length) {
      box.innerHTML = '<div class="panel empty-state">没有找到匹配的玩家。可输入 Steam 昵称、SteamID64（17 位数字）或 Steam 个人资料链接（/profiles/数字）。</div>';
      return;
    }
    if (results.length === 1) { renderer(box, results[0].steam); return; }
    results.sort((a, b) => b.recs.length - a.recs.length);
    let html = `<div class="panel"><h2>匹配到 ${results.length} 位玩家，点选查看</h2><div class="kv">`;
    for (const r of results.slice(0, 50)) {
      html += `<div class="item"><a class="player-link" href="#" data-query-player="${esc(r.steam)}">${esc(r.name)}</a> <span class="muted">${r.recs.length} 条记录 · ${esc(r.steam)}</span></div>`;
    }
    html += `</div></div>`;
    box.innerHTML = html;
    box.querySelectorAll("[data-query-player]").forEach((a) => {
      a.addEventListener("click", (e) => { e.preventDefault(); renderer(box, a.dataset.queryPlayer); });
    });
  };
  btn.addEventListener("click", run);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
}

/* ===================== 玩家/地图路由 ===================== */
function applyRoute() {
  const h = (location.hash || "").replace(/^#/, "");
  if (h.startsWith("player=")) {
    const s = decodeURIComponent(h.slice(7));
    if (!s) return false;
    renderPlayer(s);
    showView("player");
    return true;
  }
  if (h.startsWith("map=")) {
    const s = decodeURIComponent(h.slice(4));
    if (!s) return false;
    renderMap(s);
    showView("map");
    return true;
  }
  if (h.startsWith("ability=")) {
    const s = decodeURIComponent(h.slice(8));
    if (!s) return false;
    renderAbilityDetail(s);
    showView("ability");
    return true;
  }
  return false;
}

function openPlayer(steam64) {
  location.hash = "player=" + encodeURIComponent(steam64);
  applyRoute();
}

function openMap(mapId) {
  location.hash = "map=" + encodeURIComponent(mapId);
  applyRoute();
}

// 全局委托：玩家名/地图名的点击（避免每处重复绑定）
document.addEventListener("click", (e) => {
  const pa = e.target.closest("a[data-player]");
  if (pa) {
    e.preventDefault();
    e.stopPropagation();
    openPlayer(pa.dataset.player);
    return;
  }
  const mp = e.target.closest("[data-map]");
  if (mp) {
    e.preventDefault();
    e.stopPropagation();
    openMap(mp.dataset.map);
    return;
  }
  const ab = e.target.closest("[data-ability]");
  if (ab) {
    e.preventDefault();
    e.stopPropagation();
    openAbility(ab.dataset.ability);
    return;
  }
  const am = e.target.closest("[data-archive-map]");
  if (am) {
    e.preventDefault();
    e.stopPropagation();
    archiveState.map = am.dataset.archiveMap;
    const sel = $("#filterMap");
    if (sel) sel.value = archiveState.map;
    renderArchive();
    showView("archive");
    return;
  }
});

/* ===================== 导航绑定 ===================== */
function bindNav() {
  $$(".nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const view = item.dataset.view;
      $$(".nav-item").forEach((n) => n.classList.remove("active"));
      item.classList.add("active");
      if (view === "leaderboard") {
        lbRegion = item.dataset.region || "verified";
        renderLeaderboard();
      }
      if (view === "abilities") renderAbilities();
      if (view === "stats") renderStats();
      if (view === "rules") renderRules();
      if (view === "history") renderHistory();
      if (view === "honours") renderHonours();
      if (view === "servers") renderServers();
      showView(view, true);
    });
  });
  $("#backToArchive").addEventListener("click", () => goBack());
}

/* ===================== 初始化 ===================== */
document.addEventListener("DOMContentLoaded", () => {
  // 分步执行：某一步（比如 data.js 加载慢/失败）报错也不影响其他功能，
  // 尤其是筛选器绑定，避免手机端/慢网络下「筛选点不了」。
  const safe = (fn, name) => {
    try {
      fn();
    } catch (e) {
      console.error("[CSS Demo Archive] " + name + " 失败:", e);
    }
  };
  safe(initTheme, "initTheme");
  safe(fillMapSelect, "fillMapSelect");
  safe(bindFilters, "bindFilters");
  safe(bindNav, "bindNav");
  safe(bindLeaderboardTabs, "bindLeaderboardTabs");
  safe(bindHonourTabs, "bindHonourTabs");
  safe(() => $("#historySearch").addEventListener("click", renderHistory), "bindHistorySearch");
  safe(renderArchive, "renderArchive");
  safe(renderRules, "renderRules");
  safe(renderStats, "renderStats");
  safe(renderLeaderboard, "renderLeaderboard");
  // 玩家页/地图页：hash 路由 + 返回按钮
  safe(() => window.addEventListener("hashchange", applyRoute), "bindHashRoute");
  safe(() => $("#backFromPlayer").addEventListener("click", () => goBack()), "bindBackPlayer");
  safe(() => $("#backFromMap").addEventListener("click", () => goBack()), "bindBackMap");
  safe(() => $("#backFromAbility").addEventListener("click", () => goBack()), "bindBackAbility");
  safe(applyRoute, "applyRoute");
  // 玩家查询（最佳时间/玩家统计）
  safe(() => bindPlayerQuery("bestTimesInput", "bestTimesSearch", "bestTimesResults", renderBestTimesFor), "bindBestTimes");
  safe(() => bindPlayerQuery("playerStatsInput", "playerStatsSearch", "playerStatsResults", renderPlayerStatsFor), "bindPlayerStats");
});
