/* ===================== 工具函数 ===================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ===================== 多语言（默认中文，可切英文） ===================== */
let siteLang = "zh";
function L(zh, en) { return siteLang === "en" ? en : zh; }

// 静态文案：带 data-en 的元素按语言切换（data-zh 在首次时从 textContent 保存）
function applyStaticI18n() {
  $$("[data-en]").forEach((el) => {
    if (!el.dataset.zh) el.dataset.zh = el.textContent;
    el.textContent = siteLang === "en" ? el.dataset.en : el.dataset.zh;
  });
  $$("[data-en-html]").forEach((el) => {
    if (!el.dataset.zhHtml) el.dataset.zhHtml = el.innerHTML;
    el.innerHTML = siteLang === "en" ? el.dataset.enHtml : el.dataset.zhHtml;
  });
  $$("[data-placeholder-en]").forEach((el) => {
    if (!el.dataset.placeholderZh) el.dataset.placeholderZh = el.getAttribute("placeholder") || "";
    el.setAttribute("placeholder", siteLang === "en" ? el.dataset.placeholderEn : el.dataset.placeholderZh);
  });
  $$("[data-title-en]").forEach((el) => {
    if (!el.dataset.titleZh) el.dataset.titleZh = el.getAttribute("title") || "";
    el.setAttribute("title", siteLang === "en" ? el.dataset.titleEn : el.dataset.titleZh);
  });
  // 规则页：英文模式直接展开 GM 英文原文（中文翻译块由 CSS 隐藏）
  $$("details.gm-rules").forEach((d) => { d.open = siteLang === "en"; });
}

function setLang(lang) {
  siteLang = lang === "en" ? "en" : "zh";
  localStorage.setItem("da-lang", siteLang);
  document.documentElement.setAttribute("lang", siteLang === "en" ? "en" : "zh-CN");
  const btn = $("#langToggle");
  if (btn) btn.textContent = siteLang === "en" ? "中文" : "EN";
  applyStaticI18n();
  // 地图下拉框的战役/地图名按语言重建
  try { fillMapSelect(); } catch (e) { /* 初始化顺序下可能尚未填充 */ }
  rerenderCurrentView();
}

function initLang() {
  const saved = localStorage.getItem("da-lang");
  siteLang = saved === "en" ? "en" : "zh";
  document.documentElement.setAttribute("lang", siteLang === "en" ? "en" : "zh-CN");
  const btn = $("#langToggle");
  if (btn) {
    btn.textContent = siteLang === "en" ? "中文" : "EN";
    btn.title = L("切换到英文", "Switch to Chinese");
    btn.addEventListener("click", () => setLang(siteLang === "en" ? "zh" : "en"));
  }
  applyStaticI18n();
}

// 切换语言后重渲染当前视图（hash 路由 → 当前详情 → 当前导航页）
function rerenderCurrentView() {
  if (applyRoute()) return;
  if (typeof currentDetailId !== "undefined" && currentDetailId != null) {
    const dv = $("#view-detail");
    if (dv && !dv.classList.contains("hidden")) { openDetail(currentDetailId); return; }
  }
  const active = document.querySelector(".nav-item.active");
  const view = active ? active.dataset.view : "archive";
  if (view === "archive") renderArchive();
  else if (view === "leaderboard") renderLeaderboard();
  else if (view === "abilities") renderAbilities();
  else if (view === "stats") renderStats();
  else if (view === "history") renderHistory();
  else if (view === "honours") renderHonours();
  else if (view === "servers") renderServers();
  else if (view === "rules") renderRules();
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// U:1:xxx -> SteamID64；连接摘要 timeline 用 U:1，旁观者 steam 用 64 位
function u1ToSteam64(steam) {
  const m = /^U:1:(\d+)$/.exec(String(steam || ""));
  if (!m) return "";
  try {
    return (BigInt("76561197960265728") + BigInt(m[1])).toString();
  } catch (e) {
    return "";
  }
}

// 数字显示：整数显示整数（避免 100.0000），小数保留 4 位
function fmtNum(v) {
  if (typeof v !== "number" || !isFinite(v)) return "-";
  return Number.isInteger(v) ? String(v) : v.toFixed(2);
}

function mapById(id) {
  for (const c of MAPS) {
    const m = c.maps.find((x) => x.id === id);
    if (m) return { campaign: L(c.campaign, c.campaignEn || c.campaign), name: L(m.name, m.nameEn || m.name), id: m.id };
  }
  return { campaign: L("未知", "Unknown"), name: id, id };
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
  const zh = { "full-team": "满编", trio: "三人", duo: "双人", solo: "单人" }[c] || c;
  const en = { "full-team": "Full Team", trio: "Trio", duo: "Duo", solo: "Solo" }[c] || c;
  return L(zh, en);
}

function playerLinks(players, demo) {
  let html = (players || [])
    .map((p) => {
      if (p.bot) return `${esc(p.name)}<span class="ptag ptag-bot" title="${esc(L("机器人（BOT）", "Bot"))}">BOT</span>`;
      if (!p.steam) return esc(p.name);
      return `<a class="player-link" href="#player=${encodeURIComponent(p.steam)}" data-player="${esc(p.steam)}">${esc(p.name)}</a>`;
    })
    .join(", ");
  // 满编 + BOT 补位但 BOT 没进 players 的旧数据：补一句说明，避免“满编只有两个人”
  if (demo && demo.category === "full-team" && demo.bots && demo.bots.length &&
      !(players || []).some((p) => p.bot)) {
    html += ` <span class="muted">${L(`（含 ${demo.bots.length} BOT 补位）`, ` (${demo.bots.length} BOT filling)`)}</span>`;
  }
  return html;
}

// SteamID 各种格式 -> SteamID64（支持 64 位、U:1:xxx、STEAM_x:y:z、个人资料 /profiles/ 链接）
const STEAM64_BASE = 76561197960265728n;
function steamIdToSteam64(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  let m = s.match(/steamcommunity\.com\/profiles\/(\d{6,20})/i);
  if (m) return m[1];
  if (/^\d{6,20}$/.test(s)) return s;
  m = s.match(/^\[?U:1:(\d+)\]?$/i);
  if (m) return (STEAM64_BASE + BigInt(m[1])).toString();
  m = s.match(/^STEAM_[0-5]:([01]):(\d+)$/i);
  if (m) return (STEAM64_BASE + BigInt(Number(m[2]) * 2 + Number(m[1]))).toString();
  return "";
}
function playerMatchesQuery(p, q) {
  const raw = String(q || "").trim();
  if (!raw) return true;
  const low = raw.toLowerCase();
  if (low === "bot" && p.bot) return true;
  if (String(p.name || "").toLowerCase().includes(low)) return true;
  const sid = steamIdToSteam64(raw);
  if (sid && p.steam) {
    if (p.steam === sid) return true;
    if (/^\d{6,20}$/.test(raw) && p.steam.startsWith(sid)) return true;
  }
  return false;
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
    // 排行榜有多个入口（服务器/各区域），active 由点击时具体指定，这里只处理单入口视图
    if (name !== "leaderboard") {
      $$('.nav-item[data-view="' + name + '"]').forEach((n) => n.classList.add("active"));
    }
  }
  window.scrollTo({ top: 0 });
  // 存档页每次显示都重渲染：保证筛选状态、排序和当前语言（切换语言后回到存档页不会残留旧文案）
  if (name === "archive") renderArchive();
}

/* ===================== Archive ===================== */
const archiveState = { server: "", map: "", category: "", min: "", max: "", sort: "newest", player: "", view: "grouped", hasDownload: false };

function fillMapSelect() {
  for (const sel of [$("#filterMap"), $("#historyMap")]) {
    if (!sel) continue;
    const prev = sel.value;
    // 重建（保留第一个「全部地图 / 选择地图」选项），语言切换时同步地图名
    while (sel.children.length > 1) sel.removeChild(sel.children[1]);
    for (const c of MAPS) {
      const og = document.createElement("optgroup");
      og.label = L(c.campaign, c.campaignEn || c.campaign);
      for (const m of c.maps) {
        const o = document.createElement("option");
        o.value = m.id;
        o.textContent = L(m.name, m.nameEn || m.name);
        og.appendChild(o);
      }
      sel.appendChild(og);
    }
    if (prev) sel.value = prev;
  }
}

function fillServerSelect() {
  const sel = $("#filterServer");
  if (!sel) return;
  const prev = sel.value;
  // 保留第一个「全部服务器」选项；服务器列表与服务器榜同一口径和顺序
  while (sel.children.length > 1) sel.removeChild(sel.children[1]);
  for (const s of leaderboardServers()) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    sel.appendChild(o);
  }
  if (prev && Array.from(sel.options).some((o) => o.value === prev)) sel.value = prev;
}

function filteredDemos() {
  let list = DEMOS.slice();
  if (archiveState.server) list = list.filter((d) => d.server === archiveState.server);
  if (archiveState.map) list = list.filter((d) => d.map === archiveState.map);
  if (archiveState.category) list = list.filter((d) => d.category === archiveState.category);
  if (archiveState.hasDownload) list = list.filter((d) => !!d.demoUrl);
  if (archiveState.player) {
    list = list.filter((d) => (d.players || []).some((p) => playerMatchesQuery(p, archiveState.player)));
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

function serverBackupsFor(d) {
  if (d.demoUrl) return [];
  const key = lbServerKey(d.server);
  const s = SERVERS.find((x) => lbServerKey(x.name) === key);
  return (s && s.backups) || [];
}

function backupLinksHtml(d) {
  const backups = serverBackupsFor(d);
  if (!backups.length) return "";
  const title = L("低门槛录像存档：到文件夹里找同名 demo", "Below-threshold demo archive: find the same-named demo in the folder");
  return backups.map((b) => {
    const code = b.code ? ` <span class="muted">${L("提取码", "code")} ${esc(b.code)}</span>` : "";
    return `<a class="download-link" href="${esc(b.url)}" target="_blank" rel="noopener" title="${esc(title)}">${esc(b.label)}</a>${code}`;
  }).join(L(" · ", " · "));
}

function downloadCell(d) {
  if (!d.demoUrl) return "";
  return `<a class="download-link" href="${esc(d.demoMirror || d.demoUrl)}" target="_blank" rel="noopener">${L("下载", "Download")}</a>`;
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
      html += `<div class="map-block"><h3 class="map-title" data-map="${esc(mapId)}" style="cursor:pointer" title="${esc(L("查看地图页", "View map page"))}">${esc(map.name)}</h3>`;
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
        html += `<th class="rank">#</th><th>${L("玩家", "Player")}</th><th class="num">${L("最终时间", "Time")}</th><th class="num">SI/min</th><th>${L("日期", "Date")}</th><th>${L("下载", "Download")}</th>`;
        html += "</tr></thead><tbody>";
        rows.forEach((d, i) => {
          html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
          html += `<td class="rank">${i + 1}</td>`;
          html += `<td>${playerLinks(d.players, d)}</td>`;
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
  html += `<th class="rank">#</th><th>${L("地图", "Map")}</th><th>${L("阵容", "Category")}</th><th>${L("玩家", "Player")}</th><th class="num">${L("最终时间", "Time")}</th><th class="num">SI/min</th><th>${L("日期", "Date")}</th><th>${L("下载", "Download")}</th>`;
  html += "</tr></thead><tbody>";
  list.forEach((d, i) => {
    const m = mapById(d.map);
    html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
    html += `<td class="rank">${i + 1}</td>`;
    html += `<td data-map="${esc(d.map)}" style="cursor:pointer" title="${esc(L("查看地图页", "View map page"))}">${esc(m.name)}</td>`;
    html += `<td>${esc(catLabel(d.category))}</td>`;
    html += `<td>${playerLinks(d.players, d)}</td>`;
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
    box.innerHTML = `<div class="panel empty-state">${L("暂无数据，等待第一份提交", "No data yet — waiting for the first submission")}</div>`;
    return;
  }
  const list = filteredDemos();
  if (!list.length) {
    box.innerHTML = `<div class="panel empty-state">${L("没有匹配的记录", "No matching records")}</div>`;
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
      alert(L("该记录暂无 demo 文件。", "This record has no demo file.") + "\n" + L("记录 ID: ", "Record ID: ") + a.dataset.id);
    });
  });
}

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(siteLang === "en" ? "en-US" : "zh-CN", { year: "numeric", month: "long", day: "numeric" });
}

function bindFilters() {
  const filterServer = $("#filterServer");
  if (filterServer) {
    filterServer.addEventListener("change", (e) => { archiveState.server = e.target.value; renderArchive(); });
  }
  $("#filterMap").addEventListener("change", (e) => { archiveState.map = e.target.value; renderArchive(); });
  $("#filterCategory").addEventListener("change", (e) => { archiveState.category = e.target.value; renderArchive(); });
  $("#filterHasDownload").addEventListener("change", (e) => { archiveState.hasDownload = e.target.checked; renderArchive(); });
  $("#filterMin").addEventListener("input", (e) => { archiveState.min = e.target.value; renderArchive(); });
  $("#filterMax").addEventListener("input", (e) => { archiveState.max = e.target.value; renderArchive(); });
  $("#filterSort").addEventListener("change", (e) => { archiveState.sort = e.target.value; renderArchive(); });
  $("#filterPlayer").addEventListener("input", (e) => { archiveState.player = e.target.value; renderArchive(); });
  $("#filterView").addEventListener("change", (e) => { archiveState.view = e.target.value; renderArchive(); });
  $("#filterReset").addEventListener("click", () => {
    archiveState.server = "";
    archiveState.map = "";
    archiveState.category = "";
    archiveState.min = "";
    archiveState.max = "";
    archiveState.sort = "newest";
    archiveState.player = "";
    archiveState.hasDownload = false;
    if ($("#filterServer")) $("#filterServer").value = "";
    $("#filterMap").value = "";
    $("#filterCategory").value = "";
    $("#filterMin").value = "";
    $("#filterMax").value = "";
    $("#filterSort").value = "newest";
    $("#filterPlayer").value = "";
    $("#filterHasDownload").checked = false;
    renderArchive();
  });
}

/* ===================== 详情 ===================== */
let currentDetailId = null;

// 玩家单元格：名字 + 身份标识（BOT / 中途加入时间 / 重连时间 / 中途离开时间）
function playerCell(p) {
  if (!p) return "-";
  let s = esc(p.name || "-");
  if (p.bot) s += ` <span class="ptag ptag-bot" title="${esc(L("机器人（BOT）", "Bot"))}">BOT</span>`;
  if (p.mid) s += ` <span class="ptag ptag-mid" title="${esc(L("中途加入的生还者", "Joined the survivors mid-game"))}">${L("中途加入", "Joined")} ${esc(p.mid)}</span>`;
  if (p.reconnect) s += ` <span class="ptag ptag-reconnect" title="${esc(L("断线重连（中途回来）", "Reconnected mid-game"))}">${L("重连", "Reconnected")} ${esc(p.reconnect)}</span>`;
  if (p.left) s += ` <span class="ptag ptag-left" title="${esc(L("中途离开生还者阵营", "Left the survivors mid-game"))}">${L("中途离开", "Left")} ${esc(p.left)}</span>`;
  return s;
}

// 该记录的地图/阵容最低 SI/min 要求（来自规则页同一张 SI_REQUIREMENTS 表）
function siRequirementFor(d) {
  const row = (typeof SI_REQUIREMENTS !== "undefined" && SI_REQUIREMENTS[d.map]) || null;
  const fallback = d.category === "trio" ? 4 : d.category === "duo" ? 3 : d.category === "solo" ? 2 : null;
  if (!row) return fallback;
  const key = d.category === "full-team" ? "full" : d.category;
  return typeof row[key] === "number" ? row[key] : fallback;
}

async function openDetail(id) {
  const d = DEMOS.find((x) => x.id === id);
  if (!d) return;
  currentDetailId = id;
  // 详情数据（events + connections）按需加载：首页 data-list.js 里不含这些字段
  if (!d._detailLoaded) {
    try {
      const r = await fetch("data/detail/" + id + ".json");
      if (r.ok) {
        const det = await r.json();
        d.events = det.events || null;
        d.stats = d.stats || {};
        d.stats.connections = det.connections || {};
        d.spectators = det.spectators || [];
      }
    } catch (e) { /* 失败时事件时间线与连接摘要为空 */ }
    d._detailLoaded = true;
  }
  if (currentDetailId !== id) return; // 等待期间已点开别的记录
  const map = mapById(d.map);
  const s = d.stats;
  const siReq = siRequirementFor(d);
  const siPass = siReq !== null && typeof d.siMin === "number" && d.siMin >= siReq;

  let html = "";
  html += `<div class="detail-head">`;
  html += `<div><div class="big-time">${esc(d.time)}</div>`;
  // 满编场的 BOT = 该杀没杀（补位）；单人/双人/三人的 BOT 正常应被处死，
  // 但若 BOT 统计非零（botsAlive），说明它活着参战了（违规），要提示出来。
  let botNote = "";
  if (d.bots && d.bots.length) {
    if (d.category === "full-team") {
      botNote = L(`（含 ${d.bots.length} BOT 补位）`, ` (${d.bots.length} BOT filling)`);
    } else if (d.botsAlive && d.botsAlive.length) {
      botNote = `（<span class="text-warn">⚠ ${L("BOT 未处死", "BOT not executed")}：${d.botsAlive.map((x) => esc(x)).join(L("、", ", "))}</span>）`;
    }
  }
  // 中途换人：Survivor(s) 名单与统计报告实际参与者不一致
  const sub = d.substitution || {};
  let subNote = "";
  if ((sub.left && sub.left.length) || (sub.joined && sub.joined.length)) {
    const parts = [];
    if (sub.left && sub.left.length) parts.push(L(`${sub.left.map((x) => esc(x)).join("、")} 离开`, `${sub.left.map((x) => esc(x)).join(", ")} left`));
    if (sub.joined && sub.joined.length) parts.push(L(`${sub.joined.map((x) => esc(x)).join("、")} 加入`, `${sub.joined.map((x) => esc(x)).join(", ")} joined`));
    subNote = `（<span class="text-warn">⚠ ${L("中途换人", "Mid-game substitution")}：${parts.join(L("，", "; "))}${L("（按规则本局无效）", " (invalid under the rules)")}</span>）`;
  }
  html += `<div class="detail-meta"><span class="map-link" data-map="${esc(d.map)}" style="cursor:pointer" title="${esc(L("查看地图页", "View map page"))}">${esc(map.campaign)} / ${esc(map.name)}</span> · ${esc(catLabel(d.category))}${botNote}${subNote} · SI/min ${fmtNum(d.siMin)} · ${L("录制时间", "Recorded")} ${formatDateTime(d)}</div>`;
  html += `<div class="detail-meta">${L("服务器", "Server")}：${esc(d.server)} · ID：${d.id}${d.demoUrl ? ` · <a class="download-link" href="${esc(d.demoMirror || d.demoUrl)}" target="_blank" rel="noopener">${L("下载 demo", "Download demo")}</a>${d.demoMirror && d.demoMirror !== d.demoUrl ? ` / <a class="download-link" href="${esc(d.demoUrl)}" target="_blank" rel="noopener" title="${esc(L("GitHub 原始链接（可能较慢）", "GitHub direct link (may be slow)"))}">${L("原始链接", "Direct link")}</a>` : ""}` : (backupLinksHtml(d) ? ` · ${L("低门槛存档", "Below-threshold archive")}：${backupLinksHtml(d)}` : "")}</div></div>`;
  html += `</div>`;
  if (siReq !== null && typeof d.siMin === "number") {
    const siPrefix = L(
      `SI/min 达标判定：本局 ${fmtNum(d.siMin)} / ${map.name} · ${catLabel(d.category)} 最低要求 ${fmtNum(siReq)} → `,
      `SI/min requirement: this run ${fmtNum(d.siMin)} / minimum ${fmtNum(siReq)} for ${catLabel(d.category)} on ${map.name} → `
    );
    const siVerdict = siPass ? L("达标", "Pass") : L("未达标", "Fail");
    html += `<div class="si-judge ${siPass ? "ok" : "bad"}">${esc(siPrefix)}<b class="${siPass ? "si-pass" : "si-fail"}">${esc(siVerdict)}</b></div>`;
  }
  html += mapImageHtml(d.map);

  html += '<div class="detail-grid">';
  // 玩家统计
  html += `<div class="panel"><h3>${L("玩家统计", "Player stats")}（SI% / CI% / Tank%）</h3><div class="table-wrap"><table><thead><tr><th>${L("玩家", "Player")}</th><th class="num">SI%</th><th class="num">CI%</th><th class="num">Tank%</th></tr></thead><tbody>`;
  d.players.forEach((p, i) => {
    const estTitle = p.estimated ? ` title="${esc(L("该玩家终局前离开、统计报告无个人段落；数值按统计缺口估算", "This player left before the round ended, so there is no personal report entry; values are estimated from the remaining share"))}"` : "";
    html += `<tr><td>${playerCell(p)}</td><td class="num"${estTitle}>${(s.si && s.si[i] !== undefined ? fmtNum(s.si[i]) : "-")}%</td><td class="num"${estTitle}>${(s.ci && s.ci[i] !== undefined ? fmtNum(s.ci[i]) : "-")}%</td><td class="num"${estTitle}>${(s.tank && s.tank[i] !== undefined ? fmtNum(s.tank[i]) : "-")}%</td></tr>`;
  });
  // 统计报告之外的剩余份额（挂机/统计口径取整等）：显著剩余时才补一行，避免表格列加和差太多
  const sumOf = (arr) => (arr || []).reduce((acc, v) => acc + (typeof v === "number" ? v : 0), 0);
  const siRest = 100 - sumOf(s.si), ciRest = 100 - sumOf(s.ci), tankRest = 100 - sumOf(s.tank);
  if (siRest > 1.5 || ciRest > 1.5 || tankRest > 1.5) {
    const restCell = (rest) => (rest > 1.5 ? fmtNum(rest) + "%" : "-");
    html += `<tr class="row-dim"><td>${L("未统计（报告外）", "Unaccounted (outside report)")}</td><td class="num">${restCell(siRest)}</td><td class="num">${restCell(ciRest)}</td><td class="num">${restCell(tankRest)}</td></tr>`;
  }
  html += "</tbody></table></div></div>";

  // 旁观者（不计入玩家统计）：不在开局 Survivor(s) 名单、统计报告全 0 的真人
  const specs = d.spectators || [];
  if (specs.length) {
    html += `<div class="panel"><h3>${L("旁观者（不计入统计）", "Spectators (not counted)")}</h3><div class="table-wrap"><table><thead><tr><th>${L("玩家", "Player")}</th><th class="num">${L("加入", "Joined")}</th><th class="num">${L("离开", "Left")}</th></tr></thead><tbody>`;
    for (const sp of specs) {
      const joinText = sp.join || L("开局在场", "Present at start");
      const roundEnd = d.time || "-";
      const leaveText = sp.leave || L(`回合结束（${roundEnd}）`, `Round end (${roundEnd})`);
      html += `<tr><td>${esc(sp.name || "-")}</td><td class="num">${esc(joinText)}</td><td class="num">${esc(leaveText)}</td></tr>`;
    }
    html += "</tbody></table></div></div>";
  }

  // 敌怪击杀（特感细分 + 普通感染者 + 坦克）
  if (d.players.some((p) => p.kills && p.kills.total)) {
    html += `<div class="panel"><h3>${L("敌怪击杀", "Infected kills")}</h3><div class="table-wrap"><table><thead><tr><th>${L("玩家", "Player")}</th><th class="num">Hunter</th><th class="num">Smoker</th><th class="num">Boomer</th><th class="num">Charger</th><th class="num">Jockey</th><th class="num">Spitter</th><th class="num">${L("特感", "SI")}</th><th class="num">${L("小僵尸", "Commons")}</th><th class="num">${L("坦克", "Tanks")}</th><th class="num">${L("坦克伤害", "Tank dmg")}</th><th class="num">${L("合计", "Total")}</th></tr></thead><tbody>`;
    d.players.forEach((p) => {
      const k = p.kills || {};
      html += `<tr><td>${playerCell(p)}</td><td class="num">${k.hunter || 0}</td><td class="num">${k.smoker || 0}</td><td class="num">${k.boomer || 0}</td><td class="num">${k.charger || 0}</td><td class="num">${k.jockey || 0}</td><td class="num">${k.spitter || 0}</td><td class="num">${k.si || 0}</td><td class="num">${k.common || 0}</td><td class="num">${k.tank || 0}</td><td class="num">${p.tankDmg ? p.tankDmg.toLocaleString() : 0}</td><td class="num"><b>${k.total || 0}</b></td></tr>`;
    });
    html += `</tbody></table></div></div>`;
  }

  // 事件时间线（物品使用/治疗/倒地/三倒/死亡/BOT）
  const ev = d.events;
  if (ev && ((ev.items || []).length || (ev.states || []).length || (ev.deaths || []).length || (ev.bots || []).length)) {
    const ITEM_LABEL = {
      kit: L("医疗包", "Medkit"), pill: L("药丸", "Pills"), adrenaline: L("肾上腺素", "Adrenaline"),
      defibrillator: L("电击器", "Defibrillator"), molotov: L("燃烧瓶", "Molotov"),
      pipebomb: L("土制炸弹", "Pipe bomb"), bile: L("胆汁", "Bile"),
    };
    const STATE_LABEL = {
      incap: L("倒地", "incapacitated"), revive: L("被救起", "revived"),
      thirdstrike: L("进入三倒", "entered third strike"), thirdstrike_clear: L("三倒解除", "third strike cleared"),
      hang: L("挂边", "hanging on ledge"), hang_release: L("挂边解除", "ledge released"),
      death: L("死亡", "died"), respawn: L("复活", "respawned"), charSwitch: L("换角色", "switched character"),
    };
    const WEAPON_LABEL = {
      infected: L("被感染者", "by infected"), tank_claw: L("被坦克", "by Tank"),
      charger_claw: L("被 Charger", "by Charger"), hunter_claw: L("被 Hunter", "by Hunter"),
      smoker_claw: L("被 Smoker", "by Smoker"), spitter_claw: L("被 Spitter", "by Spitter"),
      jockey_claw: L("被 Jockey", "by Jockey"), boomer_claw: L("被 Boomer", "by Boomer"),
      world: L("环境/摔死", "environment/fall"), worldspawn: L("环境", "environment"),
    };
    const rows = [];
    for (const it of ev.items || []) {
      let desc = L(`<b>${esc(it.user)}</b> 使用了${ITEM_LABEL[it.item] || it.item}`, `<b>${esc(it.user)}</b> used ${ITEM_LABEL[it.item] || it.item}`);
      if (it.target) desc += ` → <b>${esc(it.target)}</b>`;
      if (it.before != null && it.after != null) desc += L(`（${Math.round(it.before)} → ${Math.round(it.after)} 血）`, ` (${Math.round(it.before)} → ${Math.round(it.after)} HP)`);
      rows.push({ t: it.t, desc, cls: "ev-item" });
    }
    for (const st of ev.states || []) {
      rows.push({ t: st.t, desc: `<b>${esc(st.player)}</b> ${STATE_LABEL[st.event] || st.event}`, cls: "ev-state" });
    }
    const KIND_LABEL = {
      smoker: L("被 Smoker 缠住", "grabbed by Smoker"), hunter: L("被 Hunter 扑倒", "pounced by Hunter"),
      charger: L("被 Charger 抓住", "grabbed by Charger"), jockey: L("被 Jockey 骑住", "ridden by Jockey"),
    };
    for (const c of ev.control || []) {
      let desc = `<b>${esc(c.player)}</b> ${KIND_LABEL[c.kind] || c.kind}`;
      if (c.rescuer) desc += L(` → <b>${esc(displayPlayerName(c.rescuer))}</b> 救出`, ` → rescued by <b>${esc(displayPlayerName(c.rescuer))}</b>`);
      else desc += L("（自行脱困/未记录）", " (self-rescued / not recorded)");
      rows.push({ t: c.t, desc, cls: "ev-control" });
    }
    for (const r of ev.revives || []) {
      rows.push({ t: r.t, desc: `<b>${esc(r.rescuer)}</b> ${r.success ? L("救起", "revived") : L("尝试救起（中断）", "revive attempt (interrupted)")} <b>${esc(r.target)}</b>`, cls: "ev-revive" });
    }
    for (const x of ev.deaths || []) {
      rows.push({ t: x.t, desc: `<b>${esc(x.player)}</b> ${L("死亡", "died")}（${WEAPON_LABEL[x.weapon] || x.weapon}${x.headshot ? L("，爆头", ", headshot") : ""}）`, cls: "ev-death" });
    }
    for (const b of ev.bots || []) {
      rows.push({ t: b.t, desc: b.takeover ? L(`BOT 接管 <b>${esc(b.owner)}</b>`, `BOT takeover: <b>${esc(b.owner)}</b>`) : L("BOT 释放（玩家回来）", "BOT released (player returned)"), cls: "ev-bot" });
    }
    // 时间线排序必须按数值（"M:SS.SS"），不能用字符串比较——超过 10 分钟后
    // 字符串顺序会错（如 "102:08.80" 会排在 "11:03.53" 前面）
    rows.sort((a, b) => timeToSeconds(a.t) - timeToSeconds(b.t));
    html += `<div class="panel"><h3>${L("事件时间线", "Event timeline")}</h3><div class="event-list">`;
    for (const r of rows) html += `<div class="event-row ${r.cls}"><span class="event-time">${r.t}</span><span class="event-desc">${r.desc}</span></div>`;
    html += `</div></div>`;
  }

  // 武器统计
  html += `<div class="panel"><h3>${L("武器统计", "Weapon stats")}</h3><div class="table-wrap"><table><thead><tr><th>${L("玩家", "Player")}</th><th class="num">${L("命中", "Accuracy")}</th><th class="num">${L("爆头", "Headshot")}</th><th class="num">${L("友伤出", "FF dealt")}</th><th class="num">${L("友伤受", "FF taken")}</th></tr></thead><tbody>`;
  d.players.forEach((p, i) => {
    // estimated = 统计报告无个人段落（结算前离开/退出），命中/爆头/友伤没有数据，显示 -
    const missing = !!p.estimated;
    const acc = !missing && s.acc && s.acc[i] !== undefined ? fmtNum(s.acc[i]) + "%" : "-";
    const hs = !missing && s.hs && s.hs[i] !== undefined ? fmtNum(s.hs[i]) + "%" : "-";
    const fg = !missing && s.ffGiven && s.ffGiven[i] !== undefined ? s.ffGiven[i] : "-";
    const ft = !missing && s.ffTaken && s.ffTaken[i] !== undefined ? s.ffTaken[i] : "-";
    html += `<tr><td>${playerCell(p)}</td><td class="num">${acc}</td><td class="num">${hs}</td><td class="num">${fg}</td><td class="num">${ft}</td></tr>`;
  });
  html += "</tbody></table></div></div>";

  // 物品统计
  const medArr = s.med || [];
  const thrArr = s.throwables || [];
  const cell = (v) => (v === undefined || v === null ? "-" : v);
  html += `<div class="panel"><h3>${L("物品统计", "Item usage")}</h3><div class="table-wrap"><table><thead><tr><th>${L("玩家", "Player")}</th><th class="num">${L("医疗包", "Medkit")}</th><th class="num">${L("药丸", "Pills")}</th><th class="num">${L("肾上腺素", "Adrenaline")}</th><th class="num">${L("除颤仪", "Defib")}<br><small>${L("用/救", "used/revived")}</small></th><th class="num">${L("燃烧瓶", "Molotov")}</th><th class="num">${L("土雷", "Pipe")}</th><th class="num">${L("胆汁", "Bile")}</th></tr></thead><tbody>`;
  d.players.forEach((p, i) => {
    const m = medArr[i] || {};
    const t = thrArr[i] || {};
    html += `<tr><td>${playerCell(p)}</td><td class="num">${cell(m.kits)}</td><td class="num">${cell(m.pills)}</td><td class="num">${cell(m.adr)}</td><td class="num">${cell(m.defibUsed)}/${cell(m.defibs)}</td><td class="num">${cell(t.m)}</td><td class="num">${cell(t.p)}</td><td class="num">${cell(t.b)}</td></tr>`;
  });
  html += "</tbody></table></div></div>";

  // Team Kill Stats
  const tk = s.teamKills || {};
  html += `<div class="panel"><h3>${L("击杀统计", "Team kills")}</h3><div class="kv">`;
  const items = [
    ["Boomer", tk.boomers], ["Smoker", tk.smokers], ["Hunter", tk.hunters],
    ["Jockey", tk.jockeys], ["Charger", tk.chargers], ["Spitter", tk.spitters],
    [L("特感总数", "SI total"), tk.totalSI], ["SI/min", tk.siMin], [L("坦克", "Tanks"), tk.tanks],
    [L("坦克/min", "Tanks/min"), tk.tankMin], [L("普通感染者", "Commons"), tk.commons], ["CI/min", tk.ciMin]
  ];
  for (const [k, v] of items) {
    if (v === undefined) continue;
    html += `<div class="item">${k}: <b>${typeof v === "number" ? (fmtNum(v)) : esc(v)}</b></div>`;
  }
  html += `</div></div>`;

  // 存活时间
  const ta = s.timeAlive || {};
  html += `<div class="panel"><h3>${L("存活时间", "Survival time")}</h3><div class="kv">`;
  html += `<div class="item">${L("满编", "Full Team")}：<b>${esc(ta.full || "-")}</b></div>`;
  html += `<div class="item">${L("三人", "Trio")}：<b>${esc(ta.trio || "-")}</b></div>`;
  html += `<div class="item">${L("双人", "Duo")}：<b>${esc(ta.duo || "-")}</b></div>`;
  html += `<div class="item">${L("单人", "Solo")}：<b>${esc(ta.solo || "-")}</b></div>`;
  html += `</div><div class="table-wrap" style="margin-top:10px"><table><thead><tr><th>${L("玩家", "Player")}</th><th class="num">${L("存活时间", "Survival time")}</th><th class="num">${L("阵亡", "Deaths")}</th></tr></thead><tbody>`;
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
  const specSteams = new Set((d.spectators || []).map((sp) => String(sp.steam || "")));
  html += `<div class="panel"><h3>${L("连接摘要", "Connection summary")}</h3><div class="kv">`;
  for (const [k, zh, en] of [["joins", "加入", "Joins"], ["disconnects", "断线", "Disconnects"], ["reconnects", "重连", "Reconnects"], ["subs", "替补", "Subs"], ["charSwitches", "换角色", "Character switches"], ["teamSwitches", "换队", "Team switches"]]) {
    html += `<div class="item">${L(zh, en)}: <b>${cn[k] !== undefined && cn[k] !== null ? cn[k] : "-"}</b></div>`;
  }
  html += `</div>`;
  const timeline = cn.timeline || [];
  if (timeline.length) {
    html += `<div class="table-wrap" style="margin-top:10px"><table><thead><tr><th>${L("时间", "Time")}</th><th>${L("玩家", "Player")}</th><th>${L("事件", "Event")}</th></tr></thead><tbody>`;
    for (const ev of timeline) {
      const act = ev.action === "leave" ? L("离开", "Left") : ev.action === "switch" ? L("换队", "Switched team") : L("加入", "Joined");
      const isSpec = specSteams.has(u1ToSteam64(ev.steam));
      const who = esc(ev.name || "-") + (isSpec ? ` <span class="ptag ptag-spec" title="${esc(L("旁观者（不计入玩家统计）", "Spectator (not counted)"))}">${L("旁观者", "Spectator")}</span>` : "");
      html += `<tr><td class="num">${esc(ev.time || "-")}</td><td>${who}</td><td>${act}</td></tr>`;
    }
    html += `</tbody></table></div>`;
  }
  html += `</div>`;

  // Misc Events
  if (s.miscEvents && s.miscEvents.length) {
    html += `<div class="panel" style="grid-column: 1 / -1"><h3>${L("杂项事件", "Misc events")}</h3><ul class="event-list">`;
    for (const ev of s.miscEvents) html += `<li>${esc(ev)}</li>`;
    html += `</ul></div>`;
  }

  html += `</div>`;
  $("#detailContent").innerHTML = html;
  showView("detail");
}

/* ===================== Leaderboard ===================== */
let lbRegion = "all"; // all = 服务器榜（按服务器分类）；其余值是区域榜
let lbCategory = "full-team";
let lbServer = "";

// 服务器榜的服务器顺序：优先按服务器页 SERVERS 的顺序，其它出现的服务器补在后面
function lbServerKey(s) {
  return String(s || "").toLowerCase()
    .replace(/^\s*\[css\]\s*/, "")
    .replace(/^\s*css\s+/, "")
    .replace(/\s+/g, " ").trim();
}

function leaderboardServers() {
  const present = [];
  for (const d of DEMOS) {
    const s = d.server || "";
    if (s && !present.includes(s)) present.push(s);
  }
  const ordered = [];
  for (const s of SERVERS) {
    const key = lbServerKey(s.name);
    for (const p of present) {
      if (lbServerKey(p) === key && !ordered.includes(p)) ordered.push(p);
    }
  }
  for (const p of present) if (!ordered.includes(p)) ordered.push(p);
  return ordered;
}

function renderLeaderboardServers(servers, show) {
  const row = $("#lbServerRow");
  const tabs = $("#lbServerTabs");
  if (!row || !tabs) return;
  if (!show || !servers.length) {
    row.hidden = true;
    tabs.innerHTML = "";
    return;
  }
  row.hidden = false;
  tabs.innerHTML = servers
    .map((s) => `<button class="tab${s === lbServer ? " active" : ""}" data-server="${esc(s)}" title="${esc(L("只看此服务器的记录", "Show records from this server only"))}">${esc(s)}</button>`)
    .join("");
  $$("#lbServerTabs .tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      lbServer = btn.dataset.server;
      renderLeaderboard();
    });
  });
}

function renderLeaderboard() {
  const title = $("#lbTitle");
  const regionEN = { "North America": "North America", "South America": "South America", "Europe": "Europe", "Asia & Oceania": "Asia & Oceania" };
  const regionCN = { "North America": "北美", "South America": "南美", "Europe": "欧洲", "Asia & Oceania": "亚洲及大洋洲" };
  const isServerBoard = lbRegion === "all";
  const servers = isServerBoard ? leaderboardServers() : [];
  if (isServerBoard && !servers.includes(lbServer)) lbServer = servers[0] || "";
  renderLeaderboardServers(servers, isServerBoard);
  if (isServerBoard) title.textContent = L("服务器排行榜", "Server Leaderboard");
  else title.textContent = L(`${regionCN[lbRegion] || lbRegion} 排行榜`, `${regionEN[lbRegion] || lbRegion} Leaderboard`);
  let list = DEMOS.filter((d) => d.category === lbCategory);
  if (isServerBoard) {
    if (lbServer) list = list.filter((d) => d.server === lbServer);
  } else {
    list = list.filter((d) => d.region === lbRegion);
  }

  const box = $("#lbContent");
  if (!DEMOS.length) {
    box.innerHTML = `<div class="panel empty-state">${L("暂无数据，等待第一份提交", "No data yet — waiting for the first submission")}</div>`;
    return;
  }
  if (!list.length) {
    box.innerHTML = `<div class="panel empty-state">${L("该筛选下暂无记录", "No records under this filter")}</div>`;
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
    html += `<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>${L("玩家", "Player")}</th><th class="num">${L("最终时间", "Time")}</th><th class="num">SI/min</th><th>${L("日期", "Date")}</th><th>${L("下载", "Download")}</th></tr></thead><tbody>`;
    rows.slice(0, 5).forEach((d, i) => {
      html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
      html += `<td class="rank">${i + 1}</td>`;
      html += `<td>${playerLinks(d.players, d)}</td>`;
      html += `<td class="num time">${esc(d.time)}</td>`;
      html += `<td class="num">${fmtNum(d.siMin)}</td>`;
      html += `<td>${formatDate(d.date)}</td>`;
    html += `<td>${downloadCell(d)}</td>`;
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
      alert(L("该记录暂无 demo 文件。", "This record has no demo file.") + "\n" + L("记录 ID: ", "Record ID: ") + a.dataset.id);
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
      { label: L("总玩家数", "Total players"), value: "0" },
      { label: L("坦克击杀", "Tanks killed"), value: "0" },
      { label: L("普通感染者击杀", "Common infected killed"), value: "0" },
      { label: L("特感击杀", "Special infected killed"), value: "0" }
    ].map((c) => `<div class="stat-card"><div class="value">${c.value}</div><div class="label">${c.label}</div></div>`).join("");
    $("#mapPopularity").innerHTML = `<div class="empty-state">${L("暂无数据", "No data")}</div>`;
    $("#siAverages").innerHTML = `<div class="empty-state">${L("暂无数据", "No data")}</div>`;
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
    { label: L("总玩家数", "Total players"), value: playerSet.size.toLocaleString() },
    { label: L("坦克击杀", "Tanks killed"), value: totalTanks.toLocaleString() },
    { label: L("普通感染者击杀", "Commons killed"), value: totalCommons.toLocaleString() },
    { label: L("特感击杀", "SI killed"), value: totalSI.toLocaleString() }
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
        `<div class="bar-row"><span>${esc(catLabel(a.cat))} (${a.n})</span><div class="bar-track"><div class="bar-fill" style="width:${(a.val / maxAvg) * 100}%"></div></div><span class="bar-val">${fmtNum(a.val)}</span></div>`
    )
    .join("");
}

/* ===================== 规则页 ===================== */
function renderRules() {
  const maps = [];
  for (const c of MAPS) for (const m of c.maps) maps.push(m);
  let html = `<table><thead><tr><th>${L("地图", "Map")}</th><th class="num">${L("满编", "Full Team")}</th><th class="num">${L("三人", "Trio")}</th><th class="num">${L("双人", "Duo")}</th><th class="num">${L("单人", "Solo")}</th></tr></thead><tbody>`;
  for (const m of maps) {
    const req = SI_REQUIREMENTS[m.id];
    if (!req) continue;
    html += `<tr><td>${esc(mapById(m.id).name)}</td><td class="num">${req.full}</td><td class="num">${req.trio}</td><td class="num">${req.duo}</td><td class="num">${req.solo}</td></tr>`;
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
    box.innerHTML = `<div class="panel empty-state">${L("请选择地图和阵容后点搜索", "Select a map and category, then click Search")}</div>`;
    return;
  }
  const rows = DEMOS.filter((d) => d.map === mapId && d.category === cat).sort(
    (a, b) => demoInstant(a) - demoInstant(b) || a.id - b.id
  );
  if (!rows.length) {
    box.innerHTML = `<div class="panel empty-state">${L("该地图 + 阵容暂无记录", "No records for this map + category")}</div>`;
    return;
  }
  const map = mapById(mapId);
  let html = `<div class="panel"><h2>${esc(map.name)} · ${esc(catLabel(cat))}${L(`（${rows.length} 条）`, ` (${rows.length} records)`)}</h2>`;
  html += `<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>${L("玩家", "Player")}</th><th class="num">${L("最终时间", "Time")}</th><th class="num">SI/min</th><th>${L("日期", "Date")}</th><th>${L("下载", "Download")}</th></tr></thead><tbody>`;
  rows.forEach((d, i) => {
    html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer">`;
    html += `<td class="rank">${i + 1}</td>`;
    html += `<td>${playerLinks(d.players, d)}</td>`;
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
    box.innerHTML = `<div class="panel empty-state">${L("暂无记录", "No records")}</div>`;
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
    const title = b === 0 ? L("10 分钟以下", "Under 10 minutes") : L(`${b}s（${b}~${b + 9} 分钟）`, `${b}s (${b}–${b + 9} min)`);
    html += `<div class="panel"><h3>${esc(title)}</h3><div class="kv">`;
    for (const x of list) {
      html += `<div class="item"><a class="player-link" href="#player=${encodeURIComponent(x.steam)}" data-player="${esc(x.steam)}">${esc(x.name)}</a> <span class="muted">${L("最高", "Best")} ${esc(secondsToTimeStr(x.secs))}</span></div>`;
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
    mode: "Survival / SourceTV recording",
    desc: "Chinese survival server (official rules server). Demos are recorded by the server and archived here.",
    backups: [{ label: "百度网盘", url: "https://pan.baidu.com/s/1EnM_bTsLyXhV2burmiPs0w", code: "1111" }]
  },
  {
    name: "CSS Nanjing 2",
    region: "Asia & Oceania",
    mode: "Survival / SourceTV recording",
    desc: "Chinese survival server. Demos are recorded by the server and archived here.",
    backups: [{ label: "百度网盘", url: "https://pan.baidu.com/s/1EDePdJ88vcOPUKezfhO38A", code: "1111" }]
  },
  {
    name: "friendship club",
    region: "Asia & Oceania",
    mode: "Survival / SourceTV recording",
    desc: "Chinese survival server. Demos are recorded by the server and archived here."
  },
  {
    name: "CSS Singapore 2",
    region: "Asia & Oceania",
    mode: "Survival / SourceTV recording",
    desc: "Chinese survival server. Demos are recorded by the server and archived here.",
    backups: [{ label: "Google Drive", url: "https://drive.google.com/drive/folders/1Pj775do7s5vr5zMlR6lEIGvOsNGgHmG-?usp=sharing" }]
  },
  {
    name: "CSS Hong Kong 2",
    region: "Asia & Oceania",
    mode: "Survival / SourceTV recording",
    desc: "Chinese survival server. Demos are recorded by the server and archived here.",
    backups: [{ label: "Google Drive", url: "https://drive.google.com/drive/folders/16Rke5mC0AqJpmmxNxncRQrXiSbUvhY0t?usp=sharing" }]
  }
];

function renderServers() {
  let html = "";
  for (const s of SERVERS) {
    html += `<div class="panel"><h2>${esc(s.name)}</h2><div class="kv">`;
    html += `<div class="item">${L("地区", "Region")}：<b>${esc(s.region)}</b></div>`;
    html += `<div class="item">${L("模式", "Mode")}：<b>${esc(s.mode)}</b></div>`;
    html += `<div class="item">${L("说明", "Description")}：${esc(s.desc)}</div>`;
    if (s.archive) {
      html += `<div class="item">${L("网盘存档", "Baidu Netdisk archive")}：<a href="${esc(s.archive)}" target="_blank" rel="noopener">${esc(s.archive)}</a>${L(`（提取码 ${esc(s.archivePwd || "")}）`, ` (code: ${esc(s.archivePwd || "")})`)}</div>`;
    }
    html += `</div></div>`;
  }
  $("#serverList").innerHTML = html || `<div class="panel empty-state">${L("暂无服务器", "No servers")}</div>`;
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
  // GitHub Pages 对图片有 10 分钟浏览器缓存；换头像后要能立刻看到新图，这里带缓存戳。
  return `<img class="${cls}" src="img/avatars/${esc(steam64)}.jpg?v=${Date.now()}" alt="${esc(name)}" onerror="this.onerror=null;this.src='${fallback}';" loading="lazy">`;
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
const ABILITY_MIN_GAMES = 5; // 上榜门槛：该类别达到时长门槛的场次至少 5 场

// 发布时长门槛（由 build_site_data.py 从 auto_update_config.json 写入 data-list.js）
function releaseThresholdSummary() {
  if (typeof RELEASE_MIN_SECONDS === "undefined" || !RELEASE_MIN_SECONDS) return "";
  return ABILITY_CATS.map((c) => {
    const t = RELEASE_MIN_SECONDS[c];
    if (typeof t !== "number") return "";
    return `${catLabel(c)} >${fmtNum(t / 60)} ${L("分钟", "min")}`;
  }).filter(Boolean).join(L("，", ", "));
}

// 玩家能力原始值：读取 build_site_data.py 预计算的能力数据（按阵容类别；cat 为空/「all」为达标场次合计）
function playerAbilityRaw(steam64, cat) {
  if (typeof PLAYER_ABILITIES === "undefined") return null;
  const all = PLAYER_ABILITIES[steam64];
  if (!all) return null;
  return all[cat || "all"] || null;
}

const ABILITY_META = [
  ["firepower", "火力", "平均每分钟命中（Hit/min）", "Firepower", "Average hits per minute (Hit/min)"],
  ["precision", "精准", "平均命中率", "Precision", "Average accuracy"],
  ["headshot", "爆头", "平均爆头率", "Headshot", "Average headshot rate"],
  ["survival", "生存", "平均存活时长", "Survival", "Average survival time"],
  ["support", "支援", "给队友治疗/药/电击 + 解控救援（每场次数）", "Support", "Heals / pills / defibs for teammates + control rescues (per game)"],
  ["utility", "投掷", "投掷物使用量", "Utility", "Throwables used"],
  ["form", "状态", "个人平均每分钟特感击杀（SI/min）", "Form", "Personal special infected kills per minute (SI/min)"],
  ["steady", "稳健", "平均每分钟掉血量（越少越好）", "Steady", "Average damage taken per minute (lower is better)"],
];

// 能力基准/归一化样本：与该阵容排行榜同门槛（时长已在构建时过滤，这里再过滤场数）
const _abilityEligibleRowsCache = new Map();
function abilityEligibleRows(cat) {
  const ck = cat || "all";
  if (_abilityEligibleRowsCache.has(ck)) return _abilityEligibleRowsCache.get(ck);
  const rows = playerIndex()
    .map((p) => playerAbilityRaw(p.steam, cat))
    .filter((r) => r && (r.n || 0) >= ABILITY_MIN_GAMES);
  _abilityEligibleRowsCache.set(ck, rows);
  return rows;
}

// 能力条实际值格式化 + 全站最大/最小值（条宽与评分用；按阵容类别分别统计）
const _abilityMaxCache = new Map();
function abilityMax(cat) {
  const ck = cat || "all";
  if (_abilityMaxCache.has(ck)) return _abilityMaxCache.get(ck);
  const rows = abilityEligibleRows(cat);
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
  const rows = abilityEligibleRows(cat);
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
    case "survival": return fmtNum(v / 60) + L(" 分钟", " min");
    case "support": return v.toFixed(2) + L(" 次/场", " /game");
    case "utility": return v.toFixed(2) + L(" 个/场", " /game");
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
  const rows = abilityEligibleRows(cat);
  const avg = {};
  for (const [key] of ABILITY_META) {
    // 无该能力数据的玩家（如稳健无伤血数据 → null）不参与平均，避免占位值污染
    const vals = rows.map((r) => r[key]).filter((v) => v != null);
    avg[key] = vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : null;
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
  const items = ABILITY_META.map(([key, zhLabel, , enLabel]) => {
    const label = L(zhLabel, enLabel);
    const v = ab ? ab[key] : null;
    const score = v == null ? 0 : abilityScore(key, v, min[key], max[key]);
    return { key, label, score };
  });
  const n = items.length;
  const cx = 180, cy = 160, R = 118;
  let s = `<svg viewBox="0 0 360 330" class="radar-svg" role="img" aria-label="${esc(L("能力雷达图", "Ability radar chart"))}">`;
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
  for (const [key, zhLabel, zhDesc, enLabel, enDesc] of ABILITY_META) {
    const label = L(zhLabel, enLabel), desc = L(zhDesc, enDesc);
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
  box.innerHTML = ABILITY_META.map(([key, zhLabel, zhDesc, enLabel, enDesc]) => {
    const label = L(zhLabel, enLabel), desc = L(zhDesc, enDesc);
    const valid = players.filter((p) => p.a[key] != null);
    const rows = valid
      .slice()
      .sort((x, y) => (key === "steady" ? x.a[key] - y.a[key] : y.a[key] - x.a[key]))
      .slice(0, 10);
    const list = rows.length
      ? rows.map((p, i) =>
        `<li class="ar-row"><span class="ar-rank">${i + 1}</span><a class="ar-name" href="#player=${encodeURIComponent(p.steam)}" data-player="${esc(p.steam)}">${esc(p.name)}</a><span class="ar-games">${p.a.n || 0} ${L("场", "games")}</span><span class="ar-val">${esc(fmtAbility(key, p.a[key]))}</span></li>`
      ).join("")
      : `<li class="ar-row muted">${L(`该类别暂无至少 ${ABILITY_MIN_GAMES} 场达标记录的玩家`, `No players with at least ${ABILITY_MIN_GAMES} qualified games in this category`)}</li>`;
    return `<div class="ar-card"><div class="ar-head"><div class="ar-head-row"><a class="ar-title-link" href="#ability=${key}" data-ability="${esc(key)}" title="${esc(L(`查看${label}完整榜单`, `View full ${label} ranking`))}">${esc(label)}</a><a class="ar-more" href="#ability=${key}" data-ability="${esc(key)}">${L("完整榜单 →", "Full ranking →")}</a></div><span class="ar-desc">${esc(desc)}</span></div><ol class="ar-list">${list}</ol><div class="ar-foot">${esc(catLabel(cat))} · ${L(`共 ${valid.length} 位玩家上榜（≥${ABILITY_MIN_GAMES} 场有数据）`, `${valid.length} ranked players (${ABILITY_MIN_GAMES}+ games with data)`)}</div></div>`;
  }).join("");
}

// 单项能力完整榜单（点击能力名进入；按阵容类别过滤）
function renderAbilityDetail(key) {
  const box = $("#abilityDetailContent");
  if (!box) return;
  const meta = ABILITY_META.find((x) => x[0] === key);
  if (!meta) {
    box.innerHTML = `<div class="panel empty-state">${L("未知能力", "Unknown ability")}</div>`;
    return;
  }
  const label = L(meta[1], meta[3]), desc = L(meta[2], meta[4]);
  const cat = abilityCat;
  const players = playerIndex()
    .map((p) => ({ steam: p.steam, name: p.name, a: playerAbilityRaw(p.steam, cat) }))
    .filter((p) => p.a && p.a.n >= ABILITY_MIN_GAMES);
  const valid = players.filter((p) => p.a[key] != null);
  const reverse = key === "steady";
  valid.sort((x, y) => (reverse ? x.a[key] - y.a[key] : y.a[key] - x.a[key]));
  const avgs = abilityAvg(cat);
  const avgVal = avgs[key];

  let html = `<h1 class="page-title">${esc(label)} ${L("排行榜", "Ranking")} · ${esc(catLabel(cat))}</h1>`;
  html += `<div class="lb-tabs" id="abilityDetailTabs">${abilityCatTabsHtml()}</div>`;
  html += `<p class="page-desc">${esc(desc)}　${esc(L(`${catLabel(cat)}类别共 ${valid.length} 位玩家上榜（≥${ABILITY_MIN_GAMES} 场有数据；按该类别生涯平均，${reverse ? "越低越好" : "越高越好"}）。达标玩家平均：`, `${valid.length} ranked players in ${catLabel(cat)} (${ABILITY_MIN_GAMES}+ games with data; category average, ${reverse ? "lower is better" : "higher is better"}). Qualified average: `))}<b>${esc(fmtAbility(key, avgVal))}</b></p>`;
  if (!valid.length) {
    html += `<div class="panel empty-state">${L(`该类别暂无至少 ${ABILITY_MIN_GAMES} 场达标记录的玩家`, `No players with at least ${ABILITY_MIN_GAMES} qualified games in this category`)}</div>`;
    box.innerHTML = html;
    const tabs = $("#abilityDetailTabs");
    if (tabs) bindAbilityCatTabs(tabs, () => renderAbilityDetail(key));
    return;
  }
  html += `<div class="panel"><div class="table-wrap"><table><thead><tr><th class="num">#</th><th>${L("玩家", "Player")}</th><th class="num">${L("场次", "Games")}</th><th class="num">${esc(label)}</th></tr></thead><tbody>`;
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
  if (!p) { box.innerHTML = `<div class="panel empty-state">${L("没有找到该玩家的记录", "No records found for this player")}</div>`; return; }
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
  html += `<div class="player-name-row"><h1>${esc(name)}</h1><a class="btn ghost" href="https://steamcommunity.com/profiles/${esc(steam64)}" target="_blank" rel="noopener">${L("Steam 主页", "Steam Profile")}</a></div>`;
  html += `<div class="player-meta-grid">`;
  html += `<div class="pm"><span>${L("总场次", "Games")}</span><b>${recs.length}</b></div>`;
  html += `<div class="pm"><span>${L("最高成绩", "Best time")}</span><b class="time">${bestRec ? esc(bestRec.time) : "-"}</b></div>`;
  html += `<div class="pm"><span>${L("荣誉段位", "Honour tier")}</span><b>${tier ? tier.medal + " " + tier.label : "-"}</b></div>`;
  html += `<div class="pm"><span>${L("全站排名", "Site rank")}</span><b>${rank ? "#" + rank : "-"}</b></div>`;
  html += `<div class="pm"><span>${L("参与地图", "Maps played")}</span><b>${new Set(recs.map((d) => d.map)).size}</b></div>`;
  html += `<div class="pm"><span>${L("最近活跃", "Last active")}</span><b>${esc(formatDateTime(recs[0]))}</b></div>`;
  html += `</div></div>`;
  html += `<div class="player-badges">`;
  if (tier) html += `<div class="pbadge ${tier.cls}" title="${esc(L(`最高成绩 ${tier.label} 段`, `Best time: ${tier.label} tier`))}">${tier.medal}<span>${tier.label}</span></div>`;
  for (const cat of catOrder) {
    const b = bestByCat[cat];
    if (!b) continue;
    const t = rankTier(b.secs);
    html += `<div class="pbadge ${t.cls}" title="${esc(L(`${catLabel(cat)}最佳 ${b.d.time}`, `${catLabel(cat)} best ${b.d.time}`))}">${t.medal}<span>${esc(catLabel(cat))} ${t.label}</span></div>`;
  }
  html += `</div></div>`;
  // 页签
  html += `<div class="player-tabs">`;
  html += `<button class="ptab ${tab === "profile" ? "active" : ""}" data-ptab="profile">${L("资料", "Profile")}</button>`;
  html += `<button class="ptab ${tab === "stats" ? "active" : ""}" data-ptab="stats">${L("统计", "Stats")}</button>`;
  html += `<button class="ptab ${tab === "records" ? "active" : ""}" data-ptab="records">${L("记录", "Records")}</button>`;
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
    let html = `<div class="panel"><h3>${L(`全部记录（${recs.length}）`, `All records (${recs.length})`)}</h3><div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>${L("日期", "Date")}</th><th>${L("地图", "Map")}</th><th>${L("阵容", "Category")}</th><th class="num">${L("最终时间", "Time")}</th><th class="num">SI/min</th><th>${L("下载", "Download")}</th></tr></thead><tbody>`;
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
  html += `<div class="panel"><h3>${L("各阵容最佳", "Best per category")}</h3><div class="kv">`;
  let anyCat = false;
  for (const cat of catOrder) {
    const b = bestByCat[cat];
    if (!b) continue;
    anyCat = true;
    html += `<div class="item">${esc(catLabel(cat))}：<b class="time">${esc(b.d.time)}</b> <span class="muted">${L(`（${esc(mapById(b.d.map).name)} · ${formatDate(b.d.date)}）`, ` (${esc(mapById(b.d.map).name)} · ${formatDate(b.d.date)})`)}</span></div>`;
  }
  if (!anyCat) html += `<div class="item muted">${L("暂无", "None")}</div>`;
  html += `</div></div>`;
  html += `<div class="panel recent-panel"><h3>${L("最近比赛", "Recent games")}</h3><div class="recent-list">`;
  for (const d of recs.slice(0, 10)) {
    const m = mapById(d.map);
    html += `<div class="recent-row" data-id="${d.id}"><span class="rm-time">${esc(d.time)}</span><span class="rm-map">${esc(m.name)}</span><span class="rm-cat">${esc(catLabel(d.category))}</span><span class="rm-date">${esc(formatDate(d.date))}</span></div>`;
  }
  html += `</div></div></div>`;
  html += `<div class="panel"><h3>${L("各地图最佳", "Best per map")}</h3><div class="table-wrap"><table><thead><tr><th>${L("地图", "Map")}</th><th class="num">${L("最佳时间", "Best time")}</th><th>${L("阵容", "Category")}</th><th>${L("日期", "Date")}</th></tr></thead><tbody>`;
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
    `<button class="tab ${c === cat ? "active" : ""}" data-stats-cat="${esc(c)}">${esc(catLabel(c))} · ${catCount[c] || 0} ${L("场", "games")}</button>`
  ).join("") + `</div>`;
  if (!use.length) {
    return html + `<div class="panel empty-state">${L(`${catLabel(cat)}暂无记录（该玩家没有这个阵容的有 demo 记录）`, `No ${catLabel(cat)} records (no demo games in this category)`)}</div>`;
  }
  const ab = playerAbilityRaw(steam64, cat);
  const abCount = ab ? (ab.n || 0) : 0;
  const thresholdText = releaseThresholdSummary();
  const qualifyNote = L(
    `能力数据仅统计达到发布时长门槛的场次${thresholdText ? `（${thresholdText}）` : ""}；全站平均与 0-100 归一化只使用该阵容 ≥${ABILITY_MIN_GAMES} 场达标玩家${abCount < ABILITY_MIN_GAMES ? `（你当前达标 ${abCount} 场，未达上榜门槛，能力分供参考）` : ""}；下方详细数据 / 事件统计仍统计全部场次。当前阵容：达标 ${abCount} 场 / 全部 ${use.length} 场。`,
    `Ability data counts only rounds above the release duration threshold${thresholdText ? ` (${thresholdText})` : ""}; site averages and 0-100 normalization only use players with at least ${ABILITY_MIN_GAMES} qualified games in this category${abCount < ABILITY_MIN_GAMES ? ` (you have ${abCount}, below the ranking threshold; scores are for reference only)` : ""}; detailed stats / events below still cover all rounds. This category: ${abCount} qualified / ${use.length} total.`
  );
  html += `<p class="muted" style="margin:8px 0 12px">${esc(qualifyNote)}</p>`;
  const max = abilityMax(cat);
  const min = abilityMin(cat);
  const avgs = abilityAvg(cat);
  const eligibleCount = abilityEligibleRows(cat).length;
  // 以全站最好玩家为基准的 min-max 映射（稳健反向）
  const toRatio = (key, v) => {
    if (v == null) return 0;
    const span = max[key] - min[key];
    if (!(span > 0)) return v >= max[key] ? 100 : 0;
    const r = key === "steady" ? (100 * (max[key] - v)) / span : (100 * (v - min[key])) / span;
    return Math.max(0, Math.min(100, r));
  };
  if (abCount > 0) {
  if (eligibleCount >= 2) {
  html += `<div class="panel"><h3>${L("能力（实际数据，仅达标场次）", "Abilities (raw values, qualified rounds only)")}</h3><div class="ability-list">`;
  for (const [key, zhLabel, zhDesc, enLabel, enDesc] of ABILITY_META) {
    const label = L(zhLabel, enLabel), desc = L(zhDesc, enDesc);
    const v = ab ? ab[key] : null;
    const ratio = toRatio(key, v);
    const avg = avgs[key] || 0;
    const avgRatio = toRatio(key, avg);
    html += `<div class="ability-row" title="${esc(desc)} ${L("达标玩家平均", "Qualified-player average")}：${esc(fmtAbility(key, avg))}"><span class="a-label">${esc(label)}</span><div class="ability-bar"><div style="width:${ratio}%"></div><i class="ability-avg" style="left:${avgRatio}%"></i></div><span class="a-val">${esc(fmtAbility(key, v))}</span></div>`;
  }
  html += `</div><div class="ability-legend">${L(`竖线 = 该阵容 ≥${ABILITY_MIN_GAMES} 场达标玩家的平均值（对照标准）`, `White line = average of players with ${ABILITY_MIN_GAMES}+ qualified games in this category (reference)`)}</div></div>`;

  // 能力雷达图（参考对战资料五边形/多边形）
  html += `<div class="panel"><h3>${L("能力雷达图", "Ability radar")}</h3><div class="radar-wrap">${abilityRadarSvg(steam64, cat)}</div><div class="ability-legend">${L(`各轴 0-100 分（该阵容 ≥${ABILITY_MIN_GAMES} 场达标玩家中最好 = 100）`, `Each axis 0–100 (best player with ${ABILITY_MIN_GAMES}+ qualified games in this category = 100)`)}</div></div>`;
  // 能力卡片（参考统计卡：图标 + 名称 + 分数/100）
  html += `<div class="panel"><h3>${L("能力卡片（0-100 分）", "Ability cards (0–100)")}</h3>${abilityCardsHtml(steam64, cat)}</div>`;
  } else {
    html += `<div class="panel"><h3>${L("能力（原始数据，仅达标场次）", "Abilities (raw values, qualified rounds only)")}</h3><div class="ability-list">`;
    for (const [key, zhLabel, zhDesc, enLabel, enDesc] of ABILITY_META) {
      const label = L(zhLabel, enLabel), desc = L(zhDesc, enDesc);
      const v = ab ? ab[key] : null;
      html += `<div class="ability-row" style="justify-content:space-between" title="${esc(desc)}"><span class="a-label" style="width:auto">${esc(label)}</span><span class="a-val">${esc(fmtAbility(key, v))}</span></div>`;
    }
    const notEnough = L(
      `该阵容达到 ≥${ABILITY_MIN_GAMES} 场门槛的玩家只有 ${eligibleCount} 位，不足以生成有意义的 0-100 归一化基准（至少需要 2 位），因此暂不显示能力分和雷达图；上方为原始能力值。`,
      `Only ${eligibleCount} player(s) in this category meet the ${ABILITY_MIN_GAMES}+ qualified-games threshold, not enough for a meaningful 0-100 normalization baseline (at least 2 are needed), so ability scores and the radar are hidden; raw values are shown above.`
    );
    html += `</div><p class="muted" style="margin-top:10px">${esc(notEnough)}</p></div>`;
  }
  } else {
    html += `<div class="panel empty-state">${L("该阵容暂无达到时长门槛的场次，能力数据不统计；下方详细数据仍按全部场次统计。", "No qualified rounds in this category — ability data is not counted. Detailed stats below still cover all rounds.")}</div>`;
  }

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
  html += `<div class="panel"><h3>${L("详细数据（全部场次）", "Detailed stats (all games)")}</h3><div class="kv">`;
  html += `<div class="item">${L("参与记录", "Games played")}：<b>${nValid}</b> ${L("条", "records")}</div>`;
  html += `<div class="item">${L("总存活时长", "Total survival time")}：<b>${secondsToTimeStr(totalAlive)}</b></div>`;
  html += `<div class="item">${L("平均 SI/min", "Average SI/min")}：<b>${fmtNum(siMinSum / Math.max(nValid, 1))}</b>　${L("最高 SI/min", "Best SI/min")}：<b>${fmtNum(siMinMax)}</b></div>`;
  if (bestRec) html += `<div class="item">${L("最高成绩", "Best time")}：<b class="time">${esc(bestRec.time)}</b>${L(`（${esc(catLabel(bestRec.category))} · ${esc(mapById(bestRec.map).name)}）`, ` (${esc(catLabel(bestRec.category))} · ${esc(mapById(bestRec.map).name)})`)}</div>`;
  if (rankBand !== null) html += `<div class="item">${L("荣誉段位", "Honour tier")}：<b>${rankBand === 0 ? L("10 分钟以下", "Under 10 min") : L(rankBand + "s 段（" + rankBand + "~" + (rankBand + 9) + " 分钟）", rankBand + "s tier (" + rankBand + "–" + (rankBand + 9) + " min)")}</b></div>`;
  html += `<div class="item">${L("平均命中率", "Average accuracy")}：<b>${accCnt ? fmtNum(accSum / accCnt) : "-"}%</b>　${L("平均爆头率", "Average headshot rate")}：<b>${hsCnt ? fmtNum(hsSum / hsCnt) : "-"}%</b></div>`;
  html += `<div class="item">${L("友伤", "Friendly fire")}：${L("造成", "dealt")} <b>${ffGiven}</b>　${L("承受", "taken")} <b>${ffTaken}</b></div>`;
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
    html += `<div class="panel"><h3>${L(`敌怪击杀（${killRecs} 场有数据）`, `Kills (${killRecs} games with data)`)}</h3><div class="kv">`;
    html += `<div class="item">${L("特感击杀", "SI kills")}：<b>${killTotals.si}</b>　${L("小僵尸击杀", "Common kills")}：<b>${killTotals.common}</b>　${L("坦克击杀", "Tank kills")}：<b>${killTotals.tank}</b></div>`;
    html += `<div class="item">${L("总击杀", "Total kills")}：<b>${killTotals.total}</b>　${L("平均每场", "Average per game")} <b>${fmtNum(killTotals.total / killRecs)}</b></div>`;
    html += `<div class="item">${L("累计对坦克造成的伤害", "Total damage to tanks")}：<b>${tankDmgTotal.toLocaleString()}</b>${L(`（平均每场 ${fmtNum(tankDmgTotal / Math.max(use.length, 1))}）`, ` (avg ${fmtNum(tankDmgTotal / Math.max(use.length, 1))} per game)`)}</div>`;
    html += `<div class="item">Hunter <b>${killTotals.hunter}</b>　Smoker <b>${killTotals.smoker}</b>　Boomer <b>${killTotals.boomer}</b></div>`;
    html += `<div class="item">Charger <b>${killTotals.charger}</b>　Jockey <b>${killTotals.jockey}</b>　Spitter <b>${killTotals.spitter}</b></div>`;
    html += `</div></div>`;
  }

  // 事件统计（支援行为 + 状态）：读取构建时预计算的 PLAYER_EVENT_STATS（按阵容类别）
  const evStat = (typeof PLAYER_EVENT_STATS !== "undefined" && (PLAYER_EVENT_STATS[steam64] || {})[cat || "all"]) ||
    { rescueMate: 0, controlled: 0, rescued: 0, healMate: 0, healed: 0, givePill: 0, gotPill: 0, defib: 0, gotDefib: 0, incap: 0, revive: 0, thirdstrike: 0, death: 0, botTakeover: 0, reviveRescue: 0, reviveGot: 0 };
  if (evStat.healMate || evStat.healed || evStat.incap || evStat.revive || evStat.thirdstrike || evStat.death || evStat.rescueMate || evStat.controlled) {
    html += `<div class="panel"><h3>${L("事件统计（累计）", "Event stats (total)")}</h3><div class="kv">`;
    html += `<div class="item">${L("救起队友", "Teammates revived")}：<b>${evStat.reviveRescue}</b> ${L("次", "times")}　${L("被队友救起", "Revived by teammates")}：<b>${evStat.reviveGot}</b> ${L("次", "times")}</div>`;
    html += `<div class="item">${L("解控救援", "Control rescues")}：<b>${evStat.rescueMate}</b> ${L("次", "times")}　${L("被控制", "Times controlled")}：<b>${evStat.controlled}</b> ${L("次", "times")}${L(`（被救出 ${evStat.rescued}）`, ` (rescued ${evStat.rescued})`)}</div>`;
    html += `<div class="item">${L("治疗队友", "Teammates healed")}：<b>${evStat.healMate}</b> ${L("次", "times")}　${L("被队友治疗", "Healed by teammates")}：<b>${evStat.healed}</b> ${L("次", "times")}</div>`;
    html += `<div class="item">${L("给队友药", "Pills given")}：<b>${evStat.givePill}</b> ${L("次", "times")}　${L("被给药", "Pills received")}：<b>${evStat.gotPill}</b> ${L("次", "times")}</div>`;
    html += `<div class="item">${L("电击复活队友", "Teammates defibbed")}：<b>${evStat.defib}</b> ${L("次", "times")}　${L("被电击复活", "Defibbed by teammates")}：<b>${evStat.gotDefib}</b> ${L("次", "times")}</div>`;
    html += `<div class="item">${L("倒地", "Incapacitated")}：<b>${evStat.incap}</b> ${L("次", "times")}　${L("被救起", "Revived")}：<b>${evStat.revive}</b> ${L("次", "times")}　${L("三倒", "Third strike")}：<b>${evStat.thirdstrike}</b> ${L("次", "times")}</div>`;
    html += `<div class="item">${L("死亡", "Deaths")}：<b>${evStat.death}</b> ${L("次", "times")}${evStat.botTakeover ? `　${L("BOT 接管", "BOT takeovers")}：<b>${evStat.botTakeover}</b> ${L("次", "times")}` : ""}</div>`;
    html += `</div></div>`;
  }

  const cats = ["full-team", "trio", "duo", "solo"].filter((c) => catCount[c]);
  if (cats.length) {
    html += `<div class="panel"><h3>${L("阵容分布", "Category distribution")}</h3><div class="kv">`;
    for (const c of cats) html += `<div class="item">${esc(catLabel(c))}：<b>${catCount[c]}</b> ${L("场", "games")}</div>`;
    html += `</div></div>`;
  }
  html += `<div class="panel"><h3>${L("物品 / 投掷物使用", "Items / throwables used")}</h3><div class="kv">`;
  html += `<div class="item">${L("医疗包", "Medkits")}：<b>${med.kits}</b>　${L("药丸", "Pills")}：<b>${med.pills}</b>　${L("肾上腺素", "Adrenaline")}：<b>${med.adr}</b></div>`;
  html += `<div class="item">${L("电击器", "Defibrillator")}：${L("使用", "used")} <b>${med.defibUsed}</b>　${L("被救", "revived")} <b>${med.defibs}</b></div>`;
  html += `<div class="item">${L("投掷物", "Throwables")}：${L("燃烧瓶", "Molotov")} <b>${thr.m}</b>　${L("土制", "Pipe bomb")} <b>${thr.p}</b>　${L("胆汁", "Bile")} <b>${thr.b}</b></div>`;
  html += `</div></div>`;
  if (mapCount.size) {
    const maps = [...mapCount.entries()].sort((a, b) => b[1] - a[1]);
    html += `<div class="panel"><h3>${L("地图场次", "Games per map")}</h3><div class="kv">`;
    for (const [mapId, n] of maps.slice(0, 12)) {
      html += `<div class="item"><a class="map-link" href="#map=${encodeURIComponent(mapId)}" data-map="${esc(mapId)}">${esc(mapById(mapId).name)}</a>：<b>${n}</b> ${L("场", "games")}</div>`;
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
    box.innerHTML = mapImageHtml(mapId) + `<div class="panel empty-state">${L("该地图暂无记录", "No records for this map")}</div>`;
    return;
  }
  const catOrder = ["full-team", "trio", "duo", "solo"];
  let html = "";
  html += `<div class="page-title" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span>${esc(m.name)}</span>`;
  html += `<button class="btn ghost" data-archive-map="${esc(mapId)}">${L("在存档中筛选此地图", "Filter this map in the archive")}</button></div>`;
  html += mapImageHtml(mapId);
  html += `<div class="panel"><div class="kv"><div class="item">${L("战役", "Campaign")}：<b>${esc(m.campaign)}</b></div><div class="item">${L("记录数", "Records")}：<b>${recs.length}</b> ${L("条", "records")}</div></div></div>`;
  for (const cat of catOrder) {
    const rows = recs.filter((d) => d.category === cat);
    if (!rows.length) continue;
    html += `<div class="panel"><h2>${esc(catLabel(cat))} · ${L("最佳", "Best")} ${Math.min(rows.length, 10)}</h2>`;
    html += `<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th>${L("玩家", "Player")}</th><th class="num">${L("最终时间", "Time")}</th><th class="num">SI/min</th><th>${L("日期", "Date")}</th><th>${L("下载", "Download")}</th></tr></thead><tbody>`;
    rows.slice(0, 10).forEach((d, i) => {
      html += `<tr data-id="${d.id}" class="demo-row" style="cursor:pointer"><td class="rank">${i + 1}</td><td>${playerLinks(d.players, d)}</td><td class="num time">${esc(d.time)}</td><td class="num">${fmtNum(d.siMin)}</td><td>${formatDate(d.date)}</td><td>${downloadCell(d)}</td></tr>`;
    });
    html += "</tbody></table></div>";
    if (rows.length > 10) html += `<p class="muted">${L(`共 ${rows.length} 条，这里只列最佳 10 条。`, `${rows.length} records in total — showing the best 10.`)}</p>`;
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

// 支持：Steam 昵称（模糊）、SteamID64/U:1/STEAM_ 格式、Steam 个人资料链接
function searchPlayers(q) {
  const query = String(q || "").trim();
  if (!query) return [];
  return playerIndex().filter((p) => playerMatchesQuery(p, query));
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
  if (!p) { box.innerHTML = `<div class="panel empty-state">${L("没有找到该玩家的记录", "No records found for this player")}</div>`; return; }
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
  html += `<div class="item">${L("Steam", "Steam")}：<a class="player-link" href="https://steamcommunity.com/profiles/${esc(steam64)}" target="_blank" rel="noopener">${esc(steam64)}</a></div>`;
  html += `<div class="item">${L("参与记录", "Games played")}：<b>${p.recs.length}</b> ${L("条", "records")}</div>`;
  for (const cat of catOrder) {
    const b = bestByCat[cat];
    if (!b) continue;
    html += `<div class="item">${esc(catLabel(cat))} ${L("最佳", "best")}：<b class="time">${esc(b.d.time)}</b> <span class="muted">${L(`（${esc(mapById(b.d.map).name)} · ${formatDate(b.d.date)}）`, ` (${esc(mapById(b.d.map).name)} · ${formatDate(b.d.date)})`)}</span></div>`;
  }
  html += `<div class="item"><a class="player-link" href="#player=${encodeURIComponent(steam64)}">${L("查看完整玩家页（含全部记录）→", "View full player page (all records) →")}</a></div>`;
  html += `</div></div>`;
  html += `<div class="panel"><h2>${L("各地图最佳", "Best per map")}</h2><div class="table-wrap"><table><thead><tr><th>${L("地图", "Map")}</th><th class="num">${L("最佳时间", "Best time")}</th><th>${L("阵容", "Category")}</th><th>${L("日期", "Date")}</th><th>${L("下载", "Download")}</th></tr></thead><tbody>`;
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
      box.innerHTML = `<div class="panel empty-state">${L("没有找到匹配的玩家。可输入 Steam 昵称、SteamID64（17 位数字）或 Steam 个人资料链接（/profiles/数字）。", "No matching players. Enter a Steam nickname, SteamID64 (17 digits) or a Steam profile link (/profiles/number).")}</div>`;
      return;
    }
    if (results.length === 1) { renderer(box, results[0].steam); return; }
    results.sort((a, b) => b.recs.length - a.recs.length);
    let html = `<div class="panel"><h2>${L(`匹配到 ${results.length} 位玩家，点选查看`, `${results.length} players matched — click one`)}</h2><div class="kv">`;
    for (const r of results.slice(0, 50)) {
      html += `<div class="item"><a class="player-link" href="#" data-query-player="${esc(r.steam)}">${esc(r.name)}</a> <span class="muted">${r.recs.length} ${L("条记录", "records")} · ${esc(r.steam)}</span></div>`;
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

// 全局委托：玩家名/地图名等内部链接用捕获阶段处理，避免整行的点击监听先打开详情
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
}, true);

/* ===================== 导航绑定 ===================== */
function bindNav() {
  $$(".nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const view = item.dataset.view;
      $$(".nav-item").forEach((n) => n.classList.remove("active"));
      item.classList.add("active");
      if (view === "leaderboard") {
        lbRegion = item.dataset.region || "all";
        renderLeaderboard();
      }
      if (view === "abilities") renderAbilities();
      if (view === "stats") renderStats();
      if (view === "rules") renderRules();
      if (view === "history") renderHistory();
      if (view === "honours") renderHonours();
      if (view === "servers") renderServers();
      showView(view, true);    });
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
  safe(initLang, "initLang");
  safe(fillMapSelect, "fillMapSelect");
  safe(fillServerSelect, "fillServerSelect");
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
