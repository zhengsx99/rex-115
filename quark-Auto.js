// ==================== 夸克网盘自动匹配 + 全网盘搜聚合模块 v1.0.0 ====================
// 功能：
//   1. 本盘搜索 + 好搜库(haosouku.com)/TG 公开频道全网盘搜聚合
//   2. 自动创建并每 2 小时清理「Rex临时转存」目录
//   3. 夸克官方下载直链（真 4K 原画，带完整 Cookie / Referer / UA）
//   4. 严格匹配当前片名与集数，电影自动拦截剧集文件

WidgetMetadata = {
  id: "movie_tv_quark",
  title: "Quark-Auto",
  description: "在电影/剧集详情页自动匹配夸克网盘与全网夸克分享，支持原画直链与自动转存清理",
  author: "EL|Eric",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  site: "https://pan.quark.cn",
  detailCacheDuration: 60,

  globalParams: [
    {
      name: "cookie",
      title: "夸克网盘 Cookie",
      type: "input",
      value: "",
      placeholder: "填入 pan.quark.cn 登录后的完整 Cookie"
    },
    {
      name: "searchTier",
      title: "搜索档位",
      description: "极速：最多返回 1 条；均衡：2 条；优选：3 条；全面：5 条",
      type: "enumeration",
      value: "balanced",
      enumOptions: [
        { title: "均衡（推荐 · 最多 2 条）", value: "balanced" },
        { title: "极速（最多 1 条）", value: "fast" },
        { title: "优选（最多 3 条）", value: "quality" },
        { title: "全面（最多 5 条）", value: "full" }
      ]
    },
    {
      name: "matchTimeout",
      title: "资源匹配超时（秒）",
      description: "请输入 资源匹配超时（秒），默认 12 秒",
      type: "input",
      value: "",
      placeholder: "请输入 资源匹配超时（秒）"
    },
    {
      name: "qualityPref",
      title: "画质分类（优先）",
      type: "enumeration",
      value: "4K",
      enumOptions: [
        { title: "4K 优先", value: "4K" },
        { title: "1080P 优先", value: "1080P" },
        { title: "默认排序", value: "auto" }
      ]
    },
    {
      name: "aggregateSearch",
      title: "资源搜索聚合",
      description: "开启后无论自己夸克盘里有没有，都会聚合本盘 + 好搜库 + TG 频道一起返回",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（本盘 + 全网聚合返回）", value: "on" },
        { title: "关闭（本盘够数即止）", value: "off" }
      ]
    },
    {
      name: "enableNetSearch",
      title: "全网搜夸克分享并自动转存",
      description: "开启后自动搜全网夸克分享链接并转存到下方「临时转存目录」",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（自动建「Rex临时转存」）", value: "on" },
        { title: "关闭（仅搜自己夸克网盘）", value: "off" }
      ]
    },
    {
      name: "tgChannels",
      title: "TG 夸克频道列表（逗号分隔）",
      description: "免自建直接搜公开 TG 频道网页",
      type: "input",
      value: "vip115hot,QukanMovie,Quark_Movies,zyfb123",
      placeholder: "例如 vip115hot,QukanMovie"
    },
    {
      name: "pansouUrl",
      title: "盘搜 API 地址",
      description: "默认内置好搜库 haosouku.com 搜夸克",
      type: "input",
      value: "https://haosouku.com/api/search",
      placeholder: "https://haosouku.com/api/search"
    },
    {
      name: "autoClean",
      title: "网盘转存自动清理",
      description: "自动清理「临时转存目录」中超 2 小时的文件；留空 FID 会自动建「Rex临时转存」",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（每 2 小时自动清理）", value: "on" },
        { title: "关闭", value: "off" }
      ]
    },
    {
      name: "cleanCid",
      title: "临时转存目录 FID（留空自动创建）",
      description: "留空会自动在根目录建「Rex临时转存」并只清理它；禁止填 0",
      type: "input",
      value: "",
      placeholder: "留空自动创建「Rex临时转存」"
    },
    {
      name: "playerEngine",
      title: "播放器内核",
      type: "enumeration",
      value: "app",
      enumOptions: [
        { title: "App 内置播放器（推荐）", value: "app" },
        { title: "系统播放器", value: "system" }
      ]
    }
  ],

  modules: [
    {
      id: "loadResource",
      title: "电影电视剧",
      description: "匹配夸克网盘与全网夸克分享，提供原画直链",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 30,
      params: []
    }
  ]
};

var VIDEO_EXT_RE = /\.(mp4|mkv|avi|wmv|mov|m4v|ts|flv|rmvb|webm|iso)$/i;
var QUARK_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) quark-cloud-drive/2.5.20 Chrome/100.0.4896.160 Electron/18.3.5.4-b478491100 Safari/537.36 Channel/pckk_other_ch";
var QUARK_HEADERS = {
  "User-Agent": QUARK_UA,
  "Referer": "https://pan.quark.cn/",
  "Origin": "https://pan.quark.cn"
};

var TIER_CONFIG = {
  fast: { maxReturn: 1 },
  balanced: { maxReturn: 2 },
  quality: { maxReturn: 3 },
  full: { maxReturn: 5 }
};

function getTier(params) {
  var k = (params && params.searchTier) || "balanced";
  return TIER_CONFIG[k] || TIER_CONFIG.balanced;
}

function getTimeoutMs(params) {
  var sec = parseFloat(params && params.matchTimeout);
  if (!isNaN(sec) && sec > 0) return Math.max(4000, Math.min(30000, Math.round(sec * 1000)));
  return 12000;
}

function formatSize(bytes) {
  var b = Number(bytes || 0);
  if (!b || b <= 0) return "";
  if (b >= 1073741824) return (b / 1073741824).toFixed(2) + " GB";
  if (b >= 1048576) return (b / 1048576).toFixed(1) + " MB";
  return Math.round(b / 1024) + " KB";
}

function pad2(n) {
  var s = String(n || 0);
  return s.length < 2 ? "0" + s : s;
}

function cleanSearchTitle(t) {
  return String(t || "")
    .replace(/[！!？?：:·\-—（）()《》【】\[\]「」『』""''.,，。]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeForMatch(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[！!？?：:·\-—（）()《》【】\[\]「」『』""''.\s_]+/g, "");
}

function matchesAnyTitle(filename, targetTitles) {
  var normFile = normalizeForMatch(filename);
  if (!normFile) return false;
  for (var i = 0; i < targetTitles.length; i++) {
    var nt = normalizeForMatch(targetTitles[i]);
    if (nt.length >= 2 && normFile.indexOf(nt) !== -1) return true;
  }
  return false;
}

function matchesRequestedEpisode(name, season, episode) {
  if (!(episode > 0)) return true;
  var ep = Number(episode);
  var lower = String(name || "").toLowerCase();
  var s2 = season > 0 ? Number(season) : 0;
  var exactSe = s2 > 0 ? new RegExp("s0*" + s2 + "[._\\- ]*e0*" + ep + "(?!\\d)", "i") : null;
  var epOnly = new RegExp("(?:^|[^0-9a-z])e(?:p)?0*" + ep + "(?!\\d)|第\\s*0*" + ep + "\\s*[集期话話]", "i");
  if (exactSe && exactSe.test(lower)) return true;
  if (epOnly.test(lower)) return true;
  var bareEp = new RegExp("(?:^|[\\s._\\-\\[\\(【])0*" + ep + "(?=\\.(?:mp4|mkv|ts|mov|avi|rmvb|flv)|[\\s._\\-\\]\\)】]|$)", "i");
  var cleaned = lower.replace(/\b(2160p|1080p|720p|480p|540p|4k|8k|h264|h265|x264|x265|10bit|8bit|aac|ac3|ddp\d*(?:\.\d+)?|dts|19\d\d|20\d\d)\b/g, " ");
  return bareEp.test(cleaned);
}

function scoreCandidate(name, qualityPref, season, episode) {
  var lower = String(name || "").toLowerCase();
  var s = 0;
  if (lower.indexOf("2160") !== -1 || lower.indexOf("4k") !== -1) s += (qualityPref === "1080P" ? 5 : 20);
  else if (lower.indexOf("1080") !== -1) s += (qualityPref === "1080P" ? 20 : 10);
  if (lower.indexOf("remux") !== -1 || lower.indexOf("bluray") !== -1) s += 8;
  if (lower.indexOf("hdr") !== -1) s += 6;
  if (episode > 0) {
    if (matchesRequestedEpisode(name, season, episode)) s += 50;
    else s -= 50;
  }
  return s;
}

async function quarkGet(url, cookie, timeoutMs) {
  var res = await Widget.http.get(url, {
    headers: Object.assign({}, QUARK_HEADERS, { Cookie: cookie }),
    timeout: timeoutMs || 10000
  });
  var data = res && res.data !== undefined ? res.data : res;
  if (typeof data === "string") {
    try { return JSON.parse(data); } catch (e) { return null; }
  }
  return data;
}

async function quarkPost(url, cookie, bodyObj, timeoutMs) {
  var res = await Widget.http.post(url, JSON.stringify(bodyObj || {}), {
    headers: Object.assign({}, QUARK_HEADERS, {
      Cookie: cookie,
      "Content-Type": "application/json",
      "Accept": "application/json"
    }),
    timeout: timeoutMs || 10000
  });
  var data = res && res.data !== undefined ? res.data : res;
  if (typeof data === "string") {
    try { return JSON.parse(data); } catch (e) { return null; }
  }
  return data;
}

async function fetchTmdbTitles(params) {
  var out = [];
  try {
    if (params.tmdbInfo) {
      var ti = params.tmdbInfo;
      if (ti.title || ti.name) out.push(String(ti.title || ti.name).trim());
      if (ti.originalTitle || ti.originalName) out.push(String(ti.originalTitle || ti.originalName).trim());
    }
    if (typeof Widget !== "undefined" && Widget.tmdb && typeof Widget.tmdb.get === "function") {
      var rawId = String(params.tmdbId || params.id || "").trim();
      var m = rawId.match(/(?:^|\D)(\d{3,})$/);
      var tid = m ? m[1] : "";
      if (tid) {
        var epType = (params.type === "movie" || rawId.indexOf("movie") === 0) ? "movie" : "tv";
        var res = await Widget.tmdb.get(epType + "/" + tid, { params: { language: "zh-CN" } }).catch(function () { return null; });
        var data = res && res.data ? res.data : res;
        if (data && (data.title || data.name)) out.push(String(data.title || data.name).trim());
        var transRes = await Widget.tmdb.get(epType + "/" + tid + "/translations").catch(function () { return null; });
        var tdata = transRes && transRes.data ? transRes.data : transRes;
        var tlist = (tdata && Array.isArray(tdata.translations)) ? tdata.translations : [];
        for (var i = 0; i < tlist.length; i++) {
          var tr = tlist[i];
          if (tr && tr.iso_639_1 === "zh" && tr.iso_3166_1 === "CN" && tr.data) {
            var zn = tr.data.title || tr.data.name || "";
            if (zn) out.push(zn);
          }
        }
        if (data && (data.original_title || data.original_name)) out.push(String(data.original_title || data.original_name).trim());
      }
    }
  } catch (e) {}
  var uniq = [];
  for (var k = 0; k < out.length; k++) {
    var s = String(out[k] || "").trim();
    if (s && uniq.indexOf(s) === -1) uniq.push(s);
  }
  return uniq;
}

var _autoTempFidCache = "";
var _lastCleanMs = 0;

async function getOrCreateTempFid(cookie, rawCid, timeoutMs) {
  var cid = String(rawCid || "").trim();
  if (cid && cid !== "0") return cid;
  if (_autoTempFidCache) return _autoTempFidCache;
  try {
    var listUrl = "https://drive-pc.quark.cn/1/clouddrive/file/sort?pr=ucpro&fr=pc&pdir_fid=0&_page=1&_size=100&_sort=file_type:asc,updated_at:desc";
    var data = await quarkGet(listUrl, cookie, timeoutMs);
    var rows = (data && data.data && Array.isArray(data.data.list)) ? data.data.list : [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].dir && String(rows[i].file_name || "") === "Rex临时转存" && rows[i].fid) {
        _autoTempFidCache = String(rows[i].fid);
        return _autoTempFidCache;
      }
    }
    var mk = await quarkPost("https://drive-pc.quark.cn/1/clouddrive/file?pr=ucpro&fr=pc", cookie, {
      pdir_fid: "0",
      file_name: "Rex临时转存",
      dir_path: "",
      dir_init_lock: false
    }, timeoutMs);
    var newFid = mk && mk.data && mk.data.fid ? String(mk.data.fid) : "";
    if (newFid) {
      _autoTempFidCache = newFid;
      return newFid;
    }
  } catch (e) {}
  return "";
}

async function maybeAutoClean(params, cookie, timeoutMs) {
  try {
    if (params.autoClean === "off") return;
    if (Date.now() - _lastCleanMs < 15 * 60 * 1000) return;
    var cid = await getOrCreateTempFid(cookie, params.cleanCid, timeoutMs);
    if (!cid || cid === "0") return;
    _lastCleanMs = Date.now();
    var listUrl = "https://drive-pc.quark.cn/1/clouddrive/file/sort?pr=ucpro&fr=pc&pdir_fid=" + encodeURIComponent(cid) + "&_page=1&_size=100&_sort=updated_at:asc";
    var data = await quarkGet(listUrl, cookie, timeoutMs);
    var rows = (data && data.data && Array.isArray(data.data.list)) ? data.data.list : [];
    var nowMs = Date.now();
    var toDel = [];
    for (var i = 0; i < rows.length; i++) {
      var ut = Number(rows[i].updated_at || rows[i].created_at || 0);
      if (ut > 0 && ut < 1e12) ut = ut * 1000;
      if (rows[i].fid && ut > 0 && (nowMs - ut) > 7200 * 1000) {
        toDel.push(String(rows[i].fid));
      }
    }
    if (toDel.length > 0) {
      await quarkPost("https://drive-pc.quark.cn/1/clouddrive/file/delete?pr=ucpro&fr=pc", cookie, {
        action_type: 2,
        filelist: toDel,
        exclude_fids: []
      }, timeoutMs);
    }
  } catch (e) {}
}

async function getQuarkDownloadUrl(cookie, fid, timeoutMs) {
  try {
    var data = await quarkPost("https://drive-pc.quark.cn/1/clouddrive/file/download?pr=ucpro&fr=pc", cookie, { fids: [fid] }, timeoutMs);
    var list = (data && Array.isArray(data.data)) ? data.data : [];
    if (list[0] && list[0].download_url) return String(list[0].download_url);
  } catch (e) {}
  return "";
}

async function searchQuarkLocal(cookie, keyword, timeoutMs) {
  try {
    var url = "https://drive-pc.quark.cn/1/clouddrive/file/search?pr=ucpro&fr=pc&q=" + encodeURIComponent(keyword) + "&_page=1&_size=50&_fetch_total=1&_sort=file_type:desc,updated_at:desc";
    var data = await quarkGet(url, cookie, timeoutMs);
    return (data && data.data && Array.isArray(data.data.list)) ? data.data.list : [];
  } catch (e) {
    return [];
  }
}

async function searchPanSouQuark(pansouUrl, keyword, timeoutMs) {
  try {
    if (!pansouUrl || !keyword) return [];
    var isHaosouku = pansouUrl.indexOf("haosouku.com") !== -1;
    var res;
    if (isHaosouku) {
      var sep = pansouUrl.indexOf("?") === -1 ? "?" : "&";
      res = await Widget.http.get(pansouUrl + sep + "kw=" + encodeURIComponent(keyword) + "&pan=quark", {
        headers: { "User-Agent": QUARK_UA, "Accept": "application/json" },
        timeout: timeoutMs || 6500
      });
    } else {
      res = await Widget.http.post(pansouUrl, JSON.stringify({ kw: keyword, res: "merge", cloud_types: ["quark"] }), {
        headers: { "User-Agent": QUARK_UA, "Content-Type": "application/json", "Accept": "application/json" },
        timeout: timeoutMs || 6500
      });
    }
    var data = res && res.data !== undefined ? res.data : res;
    if (typeof data === "string") {
      try { data = JSON.parse(data); } catch (e) { return []; }
    }
    var merged = data && data.data && data.data.merged_by_type ? data.data.merged_by_type : {};
    return Array.isArray(merged["quark"]) ? merged["quark"] : [];
  } catch (e) {
    return [];
  }
}

async function searchTgQuark(channelsStr, keyword, timeoutMs) {
  var out = [];
  try {
    var channels = String(channelsStr || "").split(/[,，\s]+/).map(function (s) { return s.replace(/^@/, "").trim(); }).filter(function (s) { return !!s; }).slice(0, 6);
    if (!channels.length || !keyword) return [];
    var seen = {};
    var pages = await Promise.all(channels.map(function (ch) {
      return Widget.http.get("https://t.me/s/" + encodeURIComponent(ch) + "?q=" + encodeURIComponent(keyword), {
        headers: { "User-Agent": QUARK_UA },
        timeout: timeoutMs || 4500
      }).then(function (r) { return r && r.data !== undefined ? String(r.data) : String(r || ""); }).catch(function () { return ""; });
    }));
    for (var i = 0; i < pages.length; i++) {
      var html = pages[i];
      if (!html) continue;
      var blocks = html.split("tgme_widget_message_wrap");
      for (var b = 1; b < blocks.length; b++) {
        var blk = blocks[b];
        var ms = blk.match(/https?:\/\/pan\.quark\.cn\/s\/[A-Za-z0-9]+(?:\?[^"'\s<>]*)?/gi);
        if (!ms) continue;
        var note = blk.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 220);
        var pwdMatch = note.match(/(?:提取码|密码|码)\s*[:：]?\s*([A-Za-z0-9]{4})/i);
        var pwd = pwdMatch ? pwdMatch[1] : "";
        for (var u = 0; u < ms.length; u++) {
          var su = ms[u].replace(/&amp;/g, "&");
          if (!seen[su]) {
            seen[su] = true;
            out.push({ url: su, password: pwd, note: note });
          }
        }
      }
    }
  } catch (e) {}
  return out;
}

function parseQuarkShareUrl(rawUrl, fallbackPwd) {
  var m = String(rawUrl || "").match(/\/s\/([A-Za-z0-9]+)/);
  if (!m) return null;
  var pm = String(rawUrl || "").match(/[?&]pwd=([A-Za-z0-9]+)/i);
  return { pwdId: m[1], passcode: (pm && pm[1]) ? pm[1] : String(fallbackPwd || "") };
}

function scoreShareNote(note, season, episode) {
  var n = String(note || "").toUpperCase();
  var s = 0;
  if (episode > 0) {
    var ep = Number(episode);
    var ep2 = pad2(ep);
    var s2 = pad2(season > 0 ? season : 1);
    var isPack = n.indexOf("全") !== -1 || n.indexOf("合集") !== -1 || n.indexOf("更至") !== -1 || /\d+\s*[-~～ ]\s*\d+\s*集/.test(n);
    if (n.indexOf("S" + s2 + "E" + ep2) !== -1 || new RegExp("(?:^|[^A-Z0-9])E(?:P)?0*" + ep + "(?!\\d)").test(n) || n.indexOf("第" + ep + "集") !== -1) s += 50;
    else if (isPack) s += 35;
    else if (/S\d+E\d+/.test(n)) s -= 30;
  }
  if (n.indexOf("4K") !== -1 || n.indexOf("2160") !== -1) s += 10;
  return s;
}

async function collectQuarkShareVideos(cookie, pwdId, stoken, pdirFid, depth, timeoutMs, episode, parentName) {
  var videos = [];
  if (depth > 2) return videos;
  var url = "https://drive-pc.quark.cn/1/clouddrive/share/sharepage/detail?pr=ucpro&fr=pc&pwd_id=" + encodeURIComponent(pwdId) +
    "&stoken=" + encodeURIComponent(stoken) + "&pdir_fid=" + encodeURIComponent(pdirFid || "0") +
    "&force=0&_page=1&_size=200&_fetch_banner=0&_fetch_share=0&_fetch_total=1&_sort=file_type:asc,file_name:asc";
  var data = await quarkGet(url, cookie, timeoutMs);
  var list = (data && data.data && Array.isArray(data.data.list)) ? data.data.list : [];
  var folders = [];
  var hasEp = false;
  for (var i = 0; i < list.length; i++) {
    var it = list[i];
    var name = String(it.file_name || "");
    if (!it.dir && VIDEO_EXT_RE.test(name) && it.fid) {
      videos.push({
        fid: String(it.fid),
        fid_token: String(it.share_fid_token || ""),
        name: name,
        size: Number(it.size || 0),
        folderName: parentName || ""
      });
      if (episode > 0 && matchesRequestedEpisode(name, 0, episode)) hasEp = true;
    } else if (it.dir && it.fid) {
      folders.push({ fid: String(it.fid), name: name });
    }
  }
  if (folders.length > 0 && depth < 2 && !(episode > 0 && hasEp)) {
    var subRes = await Promise.all(folders.slice(0, 6).map(function (f) {
      var nextParent = ((parentName || "") + " " + (f.name || "")).trim();
      return collectQuarkShareVideos(cookie, pwdId, stoken, f.fid, depth + 1, timeoutMs, episode, nextParent).catch(function () { return []; });
    }));
    for (var s = 0; s < subRes.length; s++) videos = videos.concat(subRes[s]);
  }
  return videos;
}

async function saveAndResolveQuarkShare(cookie, shareItem, targetFid, qualityPref, season, episode, playerEngine, timeoutMs, targetTitles) {
  try {
    var parsed = parseQuarkShareUrl(shareItem.url, shareItem.password);
    if (!parsed || !targetFid || targetFid === "0") return null;

    var tokRes = await quarkPost("https://drive-pc.quark.cn/1/clouddrive/share/sharepage/token?pr=ucpro&fr=pc", cookie, {
      pwd_id: parsed.pwdId,
      passcode: parsed.passcode || ""
    }, timeoutMs);
    var stoken = tokRes && tokRes.data && tokRes.data.stoken ? String(tokRes.data.stoken) : "";
    if (!stoken) return null;

    var rawVideos = await collectQuarkShareVideos(cookie, parsed.pwdId, stoken, "0", 0, timeoutMs, episode, "");
    if (!rawVideos.length) return null;

    var videos = [];
    for (var i = 0; i < rawVideos.length; i++) {
      var v = rawVideos[i];
      if (targetTitles && targetTitles.length > 0 && !matchesAnyTitle(v.name + " " + (v.folderName || ""), targetTitles)) continue;
      if (!(episode > 0) && /s\d+e\d+|第\s*\d+\s*[集期话話]/i.test(v.name)) continue;
      videos.push({
        fid: v.fid,
        fid_token: v.fid_token,
        name: v.name,
        size: v.size,
        score: scoreCandidate(v.name, qualityPref, season, episode)
      });
    }
    if (!videos.length) return null;
    videos.sort(function (a, b) { return b.score - a.score; });
    var picked = videos[0];
    if (episode > 0 && !matchesRequestedEpisode(picked.name, season, episode)) return null;

    var saveRes = await quarkPost("https://drive-pc.quark.cn/1/clouddrive/share/sharepage/save?pr=ucpro&fr=pc", cookie, {
      fid_list: [picked.fid],
      fid_token_list: [picked.fid_token],
      to_pdir_fid: targetFid,
      pwd_id: parsed.pwdId,
      stoken: stoken,
      pdir_fid: "0",
      scene: "link"
    }, timeoutMs);

    var taskId = saveRes && saveRes.data && saveRes.data.task_id ? String(saveRes.data.task_id) : "";
    var savedFid = "";
    if (taskId) {
      for (var t = 0; t < 4; t++) {
        var taskRes = await quarkGet("https://drive-pc.quark.cn/1/clouddrive/task?pr=ucpro&fr=pc&task_id=" + encodeURIComponent(taskId) + "&retry_index=" + t, cookie, timeoutMs);
        var saveAs = taskRes && taskRes.data && taskRes.data.save_as && Array.isArray(taskRes.data.save_as.save_as_top_fids)
          ? taskRes.data.save_as.save_as_top_fids : [];
        if (saveAs.length > 0) {
          savedFid = String(saveAs[0]);
          break;
        }
      }
    }
    if (!savedFid) {
      var dirData = await quarkGet("https://drive-pc.quark.cn/1/clouddrive/file/sort?pr=ucpro&fr=pc&pdir_fid=" + encodeURIComponent(targetFid) + "&_page=1&_size=20&_sort=updated_at:desc", cookie, timeoutMs);
      var rows = (dirData && dirData.data && Array.isArray(dirData.data.list)) ? dirData.data.list : [];
      for (var r = 0; r < rows.length; r++) {
        if (String(rows[r].file_name || "") === picked.name && rows[r].fid) {
          savedFid = String(rows[r].fid);
          break;
        }
      }
    }
    if (!savedFid) return null;

    var dlUrl = await getQuarkDownloadUrl(cookie, savedFid, timeoutMs);
    if (!dlUrl) return null;

    return {
      name: picked.name,
      description: "夸克 · 全网转存 · 原画直链" + (picked.size ? " · " + formatSize(picked.size) : ""),
      url: dlUrl,
      playerType: playerEngine || "app",
      customHeaders: Object.assign({}, QUARK_HEADERS, { Cookie: cookie })
    };
  } catch (e) {
    return null;
  }
}

async function loadResource(params) {
  params = params || {};
  try {
    var cookie = String(params.cookie || "").trim();
    if (!cookie) return [];
    var timeoutMs = getTimeoutMs(params);
    await maybeAutoClean(params, cookie, timeoutMs);

    var tier = getTier(params);
    var qualityPref = params.qualityPref || "4K";
    var playerEngine = params.playerEngine === "system" ? "system" : "app";
    var seasonNum = Number(params.season || 0);
    var episodeNum = Number(params.episode || 0);

    var rawTitle = String(
      (params.tmdbInfo && (params.tmdbInfo.title || params.tmdbInfo.name)) ||
      params.seriesName || params.title || params.name || params.keyword || ""
    ).trim();
    var extraTitles = await fetchTmdbTitles(params);
    var searchKeywords = [];
    function pushKw(k) {
      k = String(k || "").trim();
      if (k && searchKeywords.indexOf(k) === -1) searchKeywords.push(k);
    }
    for (var i = 0; i < extraTitles.length; i++) pushKw(extraTitles[i]);
    pushKw(rawTitle);
    if (!searchKeywords.length) return [];

    var netTimeoutMs = Math.min(timeoutMs, 6500);
    var netKeywords = [];
    for (var n = 0; n < searchKeywords.length; n++) {
      var ck = cleanSearchTitle(searchKeywords[n]);
      if (ck && netKeywords.indexOf(ck) === -1) netKeywords.push(ck);
      var nsk = ck.replace(/\s+/g, "");
      if (nsk && netKeywords.indexOf(nsk) === -1) netKeywords.push(nsk);
    }
    netKeywords = netKeywords.slice(0, 2);
    var searchQ = netKeywords[0] || cleanSearchTitle(searchKeywords[0]);

    var needNet = params.enableNetSearch !== "off";
    var tgChs = String(params.tgChannels || "vip115hot,QukanMovie,Quark_Movies,zyfb123").trim();
    var pansouUrl = String(params.pansouUrl || "https://haosouku.com/api/search").trim();

    var localTask = Promise.all(searchKeywords.slice(0, 2).map(function (kw) {
      return searchQuarkLocal(cookie, kw, timeoutMs).catch(function () { return []; });
    }));
    var netTasks = needNet ? netKeywords.map(function (kw) {
      return searchPanSouQuark(pansouUrl, kw, netTimeoutMs).catch(function () { return []; });
    }) : [];
    var tgTask = needNet ? searchTgQuark(tgChs, searchQ, Math.min(netTimeoutMs, 4500)).catch(function () { return []; }) : Promise.resolve([]);

    var firstDone = await Promise.all([localTask, Promise.all(netTasks), tgTask]);

    var localRows = [];
    var seenFid = {};
    for (var lr = 0; lr < firstDone[0].length; lr++) {
      var arr = firstDone[0][lr] || [];
      for (var ai = 0; ai < arr.length; ai++) {
        var it = arr[ai];
        if (!it || !it.fid || it.dir || seenFid[it.fid]) continue;
        seenFid[it.fid] = true;
        localRows.push(it);
      }
    }

    var localCands = [];
    var seenLocalKey = {};
    for (var lc = 0; lc < localRows.length; lc++) {
      var f = localRows[lc];
      var fname = String(f.file_name || "");
      if (!VIDEO_EXT_RE.test(fname)) continue;
      if (!matchesAnyTitle(fname, searchKeywords)) continue;
      if (episodeNum > 0 && !matchesRequestedEpisode(fname, seasonNum, episodeNum)) continue;
      if (!(episodeNum > 0) && /s\d+e\d+|第\s*\d+\s*[集期话話]/i.test(fname)) continue;
      var lk = fname + "|" + String(f.size || 0);
      if (seenLocalKey[lk]) continue;
      seenLocalKey[lk] = true;
      localCands.push({
        fid: String(f.fid),
        name: fname,
        size: Number(f.size || 0),
        score: scoreCandidate(fname, qualityPref, seasonNum, episodeNum)
      });
    }
    localCands.sort(function (a, b) { return b.score - a.score; });

    var aggregateOn = params.aggregateSearch !== "off";
    var maxTotal = aggregateOn ? Math.max(tier.maxReturn, 6) : tier.maxReturn;
    var out = [];
    var seenOutKey = {};
    function pushUniqueOut(item) {
      if (!item || !item.url) return false;
      var k = String(item.name || "") + "|" + String(item.description || "").replace("全网转存 · ", "");
      if (seenOutKey[k]) return false;
      seenOutKey[k] = true;
      out.push(item);
      return true;
    }

    var localLinks = await Promise.all(localCands.slice(0, tier.maxReturn).map(async function (c) {
      var u = await getQuarkDownloadUrl(cookie, c.fid, timeoutMs);
      if (!u) return null;
      return {
        name: c.name,
        description: "夸克 · 原画直链" + (c.size ? " · " + formatSize(c.size) : ""),
        url: u,
        playerType: playerEngine,
        customHeaders: Object.assign({}, QUARK_HEADERS, { Cookie: cookie })
      };
    }));
    for (var li = 0; li < localLinks.length; li++) {
      if (localLinks[li]) pushUniqueOut(localLinks[li]);
      if (out.length >= maxTotal) break;
    }

    var netPanSou = [];
    var seenShare = {};
    for (var np = 0; np < (firstDone[1] || []).length; np++) {
      var parr = firstDone[1][np] || [];
      for (var pi = 0; pi < parr.length; pi++) {
        var su = String(parr[pi] && parr[pi].url || "");
        if (su && !seenShare[su]) { seenShare[su] = true; netPanSou.push(parr[pi]); }
      }
    }
    var netTg = firstDone[2] || [];
    var cleanFid = await getOrCreateTempFid(cookie, params.cleanCid, timeoutMs);

    if ((aggregateOn || out.length < tier.maxReturn) && out.length < maxTotal && needNet && cleanFid && cleanFid !== "0") {
      var shareItems = netPanSou.concat(netTg).filter(function (si) {
        return scoreShareNote(si && si.note, seasonNum, episodeNum) >= 0;
      });
      shareItems.sort(function (a, b) {
        return scoreShareNote(b.note, seasonNum, episodeNum) - scoreShareNote(a.note, seasonNum, episodeNum);
      });
      var shareTimeoutMs = Math.min(timeoutMs, 5500);
      var batch = shareItems.slice(0, Math.min(10, shareItems.length));
      var shareRes = await Promise.all(batch.map(function (si) {
        return saveAndResolveQuarkShare(cookie, si, cleanFid, qualityPref, seasonNum, episodeNum, playerEngine, shareTimeoutMs, searchKeywords);
      }));
      for (var sr = 0; sr < shareRes.length; sr++) {
        if (shareRes[sr]) pushUniqueOut(shareRes[sr]);
        if (out.length >= maxTotal) break;
      }
    }

    return out;
  } catch (e) {
    return [];
  }
}
