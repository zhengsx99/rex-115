// ==================== 百度网盘自动匹配 + 全网盘搜聚合模块 v1.0.0 ====================
// 功能：
//   1. 本盘搜索 + 好搜库(haosouku.com)/TG 公开频道全网盘搜聚合
//   2. 自动创建并每 2 小时清理「/Rex临时转存」目录
//   3. 支持 M3U8 高清转码流 与 dlink 直链切换
//   4. 严格匹配当前片名与集数，电影自动拦截剧集文件

WidgetMetadata = {
  id: "movie_tv_baidu",
  title: "Baidu-Auto",
  description: "在电影/剧集详情页自动匹配百度网盘与全网百度分享，支持高清流与自动转存清理",
  author: "EL|Eric",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  site: "https://pan.baidu.com",
  detailCacheDuration: 60,

  globalParams: [
    {
      name: "cookie",
      title: "百度网盘 Cookie",
      type: "input",
      value: "",
      placeholder: "填入 pan.baidu.com 登录后的完整 Cookie（需含 BDUSS、STOKEN）"
    },
    {
      name: "playMode",
      title: "播放模式",
      description: "SVIP 推荐直链（dlink）；非会员或直链受限时选 M3U8 流畅流",
      type: "enumeration",
      value: "raw",
      enumOptions: [
        { title: "原画直链优先（SVIP 推荐）", value: "raw" },
        { title: "M3U8 高清流（1080P）", value: "m3u8" }
      ]
    },
    {
      name: "searchTier",
      title: "搜索档位",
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
      description: "开启后无论自己百度盘里有没有，都会聚合本盘 + 好搜库 + TG 频道一起返回",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（本盘 + 全网聚合返回）", value: "on" },
        { title: "关闭（本盘够数即止）", value: "off" }
      ]
    },
    {
      name: "enableNetSearch",
      title: "全网搜百度分享并自动转存",
      description: "开启后自动搜全网百度分享链接并转存到下方临时目录",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（自动建「/Rex临时转存」）", value: "on" },
        { title: "关闭（仅搜自己百度网盘）", value: "off" }
      ]
    },
    {
      name: "tgChannels",
      title: "TG 百度频道列表（逗号分隔）",
      description: "免自建直接搜公开 TG 频道网页",
      type: "input",
      value: "vip115hot,QukanMovie,bdwpzhuan",
      placeholder: "例如 vip115hot,QukanMovie"
    },
    {
      name: "pansouUrl",
      title: "盘搜 API 地址",
      description: "默认内置好搜库 haosouku.com 搜百度网盘",
      type: "input",
      value: "https://haosouku.com/api/search",
      placeholder: "https://haosouku.com/api/search"
    },
    {
      name: "autoClean",
      title: "网盘转存自动清理",
      description: "自动清理「/Rex临时转存」中超 2 小时的文件",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（每 2 小时自动清理）", value: "on" },
        { title: "关闭", value: "off" }
      ]
    },
    {
      name: "cleanPath",
      title: "临时转存目录路径（默认 /Rex临时转存）",
      description: "留空默认为 /Rex临时转存，禁止填 /",
      type: "input",
      value: "",
      placeholder: "/Rex临时转存"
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
      description: "匹配百度网盘与全网百度分享",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 30,
      params: []
    }
  ]
};

var VIDEO_EXT_RE = /\.(mp4|mkv|avi|wmv|mov|m4v|ts|flv|rmvb|webm|iso)$/i;
var BD_WEB_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
var BD_DL_UA = "netdisk;P2SP;3.0.10.22";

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
  if (/s0*\d+[._\- ]*e0*\d+|(?:^|[^0-9a-z])e(?:p)?0*\d+(?!\d)|第\s*0*\d+\s*[集期话話]/i.test(lower)) return false;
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

async function bdGet(url, cookie, timeoutMs) {
  var res = await Widget.http.get(url, {
    headers: { "User-Agent": BD_WEB_UA, "Referer": "https://pan.baidu.com/", "Cookie": cookie },
    timeout: timeoutMs || 10000
  });
  var data = res && res.data !== undefined ? res.data : res;
  if (typeof data === "string") {
    try { return JSON.parse(data); } catch (e) { return null; }
  }
  return data;
}

async function bdPostForm(url, cookie, formBody, referer, timeoutMs) {
  var res = await Widget.http.post(url, formBody, {
    headers: {
      "User-Agent": BD_WEB_UA,
      "Referer": referer || "https://pan.baidu.com/",
      "Origin": "https://pan.baidu.com",
      "Content-Type": "application/x-www-form-urlencoded",
      "Cookie": cookie
    },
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
          if (tr && tr.iso_639_1 === "en" && tr.data) {
            var en = tr.data.title || tr.data.name || "";
            if (en) out.push(en);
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

var _bdTokenCache = "";
var _bdTempReady = false;
var _lastCleanMs = 0;

async function getBdstoken(cookie, timeoutMs) {
  if (_bdTokenCache) return _bdTokenCache;
  try {
    var url = "https://pan.baidu.com/api/gettemplatevariable?fields=" + encodeURIComponent('["bdstoken"]');
    var data = await bdGet(url, cookie, timeoutMs);
    var tok = data && data.result && data.result.bdstoken ? String(data.result.bdstoken) : "";
    if (tok) _bdTokenCache = tok;
    return tok;
  } catch (e) {
    return "";
  }
}

function getTempPath(params) {
  var p = String((params && params.cleanPath) || "").trim();
  if (!p || p === "/") return "/Rex临时转存";
  if (p.charAt(0) !== "/") p = "/" + p;
  return p.replace(/\/+$/, "");
}

async function ensureTempDir(cookie, tempPath, timeoutMs) {
  if (_bdTempReady) return tempPath;
  try {
    var bdstoken = await getBdstoken(cookie, timeoutMs);
    var checkUrl = "https://pan.baidu.com/api/list?dir=" + encodeURIComponent(tempPath) + "&num=5";
    var check = await bdGet(checkUrl, cookie, timeoutMs);
    if (check && check.errno === 0) {
      _bdTempReady = true;
      return tempPath;
    }
    var mkUrl = "https://pan.baidu.com/api/create?a=commit" + (bdstoken ? ("&bdstoken=" + encodeURIComponent(bdstoken)) : "");
    await bdPostForm(mkUrl, cookie, "path=" + encodeURIComponent(tempPath) + "&isdir=1&block_list=%5B%5D", "https://pan.baidu.com/", timeoutMs);
    _bdTempReady = true;
  } catch (e) {}
  return tempPath;
}

async function maybeAutoClean(params, cookie, timeoutMs) {
  try {
    if (params.autoClean === "off") return;
    if (Date.now() - _lastCleanMs < 15 * 60 * 1000) return;
    var tempPath = getTempPath(params);
    if (!tempPath || tempPath === "/") return;
    _lastCleanMs = Date.now();
    var listUrl = "https://pan.baidu.com/api/list?dir=" + encodeURIComponent(tempPath) + "&num=100&order=time";
    var data = await bdGet(listUrl, cookie, timeoutMs);
    var rows = (data && Array.isArray(data.list)) ? data.list : [];
    var nowSec = Math.floor(Date.now() / 1000);
    var toDel = [];
    for (var i = 0; i < rows.length; i++) {
      var mt = Number(rows[i].server_mtime || rows[i].local_mtime || 0);
      if (rows[i].path && mt > 0 && (nowSec - mt) > 7200) {
        toDel.push(String(rows[i].path));
      }
    }
    if (toDel.length > 0) {
      var bdstoken = await getBdstoken(cookie, timeoutMs);
      var delUrl = "https://pan.baidu.com/api/filemanager?opera=delete&async=2" + (bdstoken ? ("&bdstoken=" + encodeURIComponent(bdstoken)) : "");
      await bdPostForm(delUrl, cookie, "filelist=" + encodeURIComponent(JSON.stringify(toDel)), "https://pan.baidu.com/", timeoutMs);
    }
  } catch (e) {}
}

async function getBaiduPlayback(cookie, fsId, filePath, playMode, timeoutMs) {
  if (playMode !== "m3u8" && fsId) {
    try {
      var metaUrl = "https://pan.baidu.com/api/filemetas?dlink=1&fsids=" + encodeURIComponent(JSON.stringify([Number(fsId)]));
      var meta = await bdGet(metaUrl, cookie, timeoutMs);
      var list = (meta && Array.isArray(meta.info)) ? meta.info : [];
      if (list[0] && list[0].dlink) {
        return {
          url: String(list[0].dlink),
          label: "原画直链",
          headers: { "User-Agent": BD_DL_UA, "Referer": "https://pan.baidu.com/", "Cookie": cookie }
        };
      }
    } catch (e) {}
  }
  if (filePath) {
    return {
      url: "https://pan.baidu.com/api/streaming?path=" + encodeURIComponent(filePath) + "&type=M3U8_AUTO_1080",
      label: "M3U8 1080P",
      headers: { "User-Agent": BD_WEB_UA, "Referer": "https://pan.baidu.com/", "Cookie": cookie }
    };
  }
  return null;
}

async function searchBaiduLocal(cookie, keyword, timeoutMs) {
  try {
    var url = "https://pan.baidu.com/api/search?key=" + encodeURIComponent(keyword) + "&recursion=1&page=1&num=50";
    var data = await bdGet(url, cookie, timeoutMs);
    return (data && Array.isArray(data.list)) ? data.list : [];
  } catch (e) {
    return [];
  }
}

async function searchPanSouBaidu(pansouUrl, keyword, timeoutMs) {
  try {
    if (!pansouUrl || !keyword) return [];
    var isHaosouku = pansouUrl.indexOf("haosouku.com") !== -1;
    var res;
    if (isHaosouku) {
      var sep = pansouUrl.indexOf("?") === -1 ? "?" : "&";
      res = await Widget.http.get(pansouUrl + sep + "kw=" + encodeURIComponent(keyword) + "&pan=baidu", {
        headers: { "User-Agent": BD_WEB_UA, "Accept": "application/json" },
        timeout: timeoutMs || 6500
      });
    } else {
      res = await Widget.http.post(pansouUrl, JSON.stringify({ kw: keyword, res: "merge", cloud_types: ["baidu"] }), {
        headers: { "User-Agent": BD_WEB_UA, "Content-Type": "application/json", "Accept": "application/json" },
        timeout: timeoutMs || 6500
      });
    }
    var data = res && res.data !== undefined ? res.data : res;
    if (typeof data === "string") {
      try { data = JSON.parse(data); } catch (e) { return []; }
    }
    var merged = data && data.data && data.data.merged_by_type ? data.data.merged_by_type : {};
    return Array.isArray(merged["baidu"]) ? merged["baidu"] : [];
  } catch (e) {
    return [];
  }
}

async function searchTgBaidu(channelsStr, keyword, timeoutMs) {
  var out = [];
  try {
    var channels = String(channelsStr || "").split(/[,，\s]+/).map(function (s) { return s.replace(/^@/, "").trim(); }).filter(function (s) { return !!s; }).slice(0, 6);
    if (!channels.length || !keyword) return [];
    var seen = {};
    var pages = await Promise.all(channels.map(function (ch) {
      return Widget.http.get("https://t.me/s/" + encodeURIComponent(ch) + "?q=" + encodeURIComponent(keyword), {
        headers: { "User-Agent": BD_WEB_UA },
        timeout: timeoutMs || 4500
      }).then(function (r) { return r && r.data !== undefined ? String(r.data) : String(r || ""); }).catch(function () { return ""; });
    }));
    for (var i = 0; i < pages.length; i++) {
      var html = pages[i];
      if (!html) continue;
      var blocks = html.split("tgme_widget_message_wrap");
      for (var b = 1; b < blocks.length; b++) {
        var blk = blocks[b];
        var ms = blk.match(/https?:\/\/pan\.baidu\.com\/s\/[A-Za-z0-9_-]+(?:\?[^"'\s<>]*)?/gi);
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

function parseBaiduShareUrl(rawUrl, fallbackPwd) {
  var m = String(rawUrl || "").match(/\/s\/([A-Za-z0-9_-]+)/);
  if (!m) return null;
  var pm = String(rawUrl || "").match(/[?&]pwd=([A-Za-z0-9]+)/i);
  var surl = m[1];
  if (surl.charAt(0) === "1") surl = surl.slice(1);
  return { surl: surl, rawSurl: m[1], pwd: (pm && pm[1]) ? pm[1] : String(fallbackPwd || "") };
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

async function saveAndResolveBaiduShare(cookie, shareItem, tempPath, qualityPref, season, episode, playMode, playerEngine, timeoutMs, targetTitles) {
  try {
    var parsed = parseBaiduShareUrl(shareItem.url, shareItem.password);
    if (!parsed || !tempPath || tempPath === "/") return null;
    var shareCookie = cookie;
    var shareUrl = "https://pan.baidu.com/s/" + parsed.rawSurl;
    var pageRes = await Widget.http.get(shareUrl, {
      headers: { "User-Agent": BD_WEB_UA, "Cookie": shareCookie },
      timeout: timeoutMs
    }).catch(function () { return null; });
    var html = pageRes && pageRes.data ? String(pageRes.data) : "";
    if (!html) return null;

    var ukM = html.match(/"uk"\s*:\s*(\d+)/) || html.match(/uk=(\d+)/);
    var sidM = html.match(/"shareid"\s*:\s*(\d+)/) || html.match(/shareid=(\d+)/);
    var uk = ukM ? ukM[1] : "";
    var shareid = sidM ? sidM[1] : "";

    if (parsed.pwd && (!uk || !shareid || html.indexOf("请输入提取码") !== -1)) {
      var vUrl = "https://pan.baidu.com/share/verify?surl=" + encodeURIComponent(parsed.surl) + "&t=" + Date.now();
      var vRes = await Widget.http.post(vUrl, "pwd=" + encodeURIComponent(parsed.pwd) + "&vcode=&vcode_str=", {
        headers: {
          "User-Agent": BD_WEB_UA,
          "Referer": shareUrl,
          "Origin": "https://pan.baidu.com",
          "Content-Type": "application/x-www-form-urlencoded",
          "Cookie": shareCookie
        },
        timeout: timeoutMs
      }).catch(function () { return null; });
      var bdclnd = "";
      if (vRes && vRes.headers) {
        var sc = vRes.headers["set-cookie"] || vRes.headers["Set-Cookie"] || "";
        var scStr = Array.isArray(sc) ? sc.join("; ") : String(sc);
        var bdm = scStr.match(/BDCLND=([^;\s]+)/i);
        if (bdm) bdclnd = bdm[1];
      }
      if (!bdclnd && vRes && vRes.data) {
        var vd = typeof vRes.data === "string" ? (function () { try { return JSON.parse(vRes.data); } catch (e) { return null; } })() : vRes.data;
        if (vd && vd.randsk) bdclnd = String(vd.randsk);
      }
      if (bdclnd) shareCookie = shareCookie + "; BDCLND=" + bdclnd;
      var page2 = await Widget.http.get(shareUrl, {
        headers: { "User-Agent": BD_WEB_UA, "Cookie": shareCookie },
        timeout: timeoutMs
      }).catch(function () { return null; });
      html = page2 && page2.data ? String(page2.data) : "";
      ukM = html.match(/"uk"\s*:\s*(\d+)/);
      sidM = html.match(/"shareid"\s*:\s*(\d+)/);
      uk = ukM ? ukM[1] : uk;
      shareid = sidM ? sidM[1] : shareid;
    }
    if (!uk || !shareid) return null;

    var listRes = await bdGet("https://pan.baidu.com/share/list?uk=" + encodeURIComponent(uk) + "&shareid=" + encodeURIComponent(shareid) + "&root=1&page=1&num=100&order=name", shareCookie, timeoutMs);
    var list = (listRes && Array.isArray(listRes.list)) ? listRes.list : [];
    var videos = [];
    var dirs = [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var fn = String(it.server_filename || "");
      if (Number(it.isdir) === 0 && VIDEO_EXT_RE.test(fn)) {
        videos.push({ fs_id: String(it.fs_id), name: fn, size: Number(it.size || 0), folderName: "" });
      } else if (Number(it.isdir) === 1 && it.path) {
        dirs.push({ path: String(it.path), name: fn });
      }
    }
    if (!videos.length && dirs.length > 0) {
      var subRes = await Promise.all(dirs.slice(0, 4).map(function (d) {
        return bdGet("https://pan.baidu.com/share/list?uk=" + encodeURIComponent(uk) + "&shareid=" + encodeURIComponent(shareid) + "&dir=" + encodeURIComponent(d.path) + "&page=1&num=100&order=name", shareCookie, timeoutMs)
          .then(function (r) { return { d: d.name, list: (r && Array.isArray(r.list)) ? r.list : [] }; })
          .catch(function () { return { d: d.name, list: [] }; });
      }));
      for (var s = 0; s < subRes.length; s++) {
        var sl = subRes[s].list;
        for (var j = 0; j < sl.length; j++) {
          var sit = sl[j];
          var sfn = String(sit.server_filename || "");
          if (Number(sit.isdir) === 0 && VIDEO_EXT_RE.test(sfn)) {
            videos.push({ fs_id: String(sit.fs_id), name: sfn, size: Number(sit.size || 0), folderName: subRes[s].d });
          }
        }
      }
    }

    var noteMatchesTitle = Boolean(shareItem && shareItem.note && targetTitles && targetTitles.length > 0 && matchesAnyTitle(shareItem.note, targetTitles));
    var filtered = [];
    for (var vi = 0; vi < videos.length; vi++) {
      var v = videos[vi];
      if (!noteMatchesTitle && targetTitles && targetTitles.length > 0 && !matchesAnyTitle(v.name + " " + (v.folderName || ""), targetTitles)) continue;
      if (!(episode > 0) && /s\d+e\d+|第\s*\d+\s*[集期话話]/i.test(v.name)) continue;
      filtered.push({ fs_id: v.fs_id, name: v.name, size: v.size, score: scoreCandidate(v.name, qualityPref, season, episode) });
    }
    if (!filtered.length) return null;
    filtered.sort(function (a, b) { return b.score - a.score; });
    var picked = filtered[0];
    if (episode > 0 && !matchesRequestedEpisode(picked.name, season, episode)) return null;

    var bdstoken = await getBdstoken(cookie, timeoutMs);
    var trUrl = "https://pan.baidu.com/share/transfer?shareid=" + encodeURIComponent(shareid) + "&from=" + encodeURIComponent(uk) + (bdstoken ? ("&bdstoken=" + encodeURIComponent(bdstoken)) : "");
    await bdPostForm(trUrl, shareCookie, "fsidlist=" + encodeURIComponent("[" + picked.fs_id + "]") + "&path=" + encodeURIComponent(tempPath), shareUrl, timeoutMs);

    var dirData = await bdGet("https://pan.baidu.com/api/list?dir=" + encodeURIComponent(tempPath) + "&num=20&order=time&desc=1", cookie, timeoutMs);
    var dirRows = (dirData && Array.isArray(dirData.list)) ? dirData.list : [];
    var savedFsId = "";
    var savedPath = "";
    for (var dr = 0; dr < dirRows.length; dr++) {
      if (String(dirRows[dr].server_filename || "") === picked.name) {
        savedFsId = String(dirRows[dr].fs_id || "");
        savedPath = String(dirRows[dr].path || "");
        break;
      }
    }
    if (!savedFsId && !savedPath) return null;

    var pb = await getBaiduPlayback(cookie, savedFsId, savedPath, playMode, timeoutMs);
    if (!pb || !pb.url) return null;

    return {
      name: picked.name,
      description: "百度 · 全网转存 · " + pb.label + (picked.size ? " · " + formatSize(picked.size) : ""),
      url: pb.url,
      playerType: playerEngine || "app",
      customHeaders: pb.headers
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
    var playMode = params.playMode || "raw";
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
    var tgChs = String(params.tgChannels || "vip115hot,QukanMovie,bdwpzhuan").trim();
    var pansouUrl = String(params.pansouUrl || "https://haosouku.com/api/search").trim();

    var localTask = Promise.all(searchKeywords.slice(0, 2).map(function (kw) {
      return searchBaiduLocal(cookie, kw, timeoutMs).catch(function () { return []; });
    }));
    var netTasks = needNet ? netKeywords.map(function (kw) {
      return searchPanSouBaidu(pansouUrl, kw, netTimeoutMs).catch(function () { return []; });
    }) : [];
    var tgTask = needNet ? searchTgBaidu(tgChs, searchQ, Math.min(netTimeoutMs, 4500)).catch(function () { return []; }) : Promise.resolve([]);

    var firstDone = await Promise.all([localTask, Promise.all(netTasks), tgTask]);

    var localRows = [];
    var seenFs = {};
    for (var lr = 0; lr < firstDone[0].length; lr++) {
      var arr = firstDone[0][lr] || [];
      for (var ai = 0; ai < arr.length; ai++) {
        var it = arr[ai];
        if (!it || !it.fs_id || Number(it.isdir) === 1 || seenFs[it.fs_id]) continue;
        seenFs[it.fs_id] = true;
        localRows.push(it);
      }
    }

    var localCands = [];
    var seenLocalKey = {};
    for (var lc = 0; lc < localRows.length; lc++) {
      var f = localRows[lc];
      var fname = String(f.server_filename || "");
      if (!VIDEO_EXT_RE.test(fname)) continue;
      if (!matchesAnyTitle(fname, searchKeywords)) continue;
      if (episodeNum > 0 && !matchesRequestedEpisode(fname, seasonNum, episodeNum)) continue;
      if (!(episodeNum > 0) && /s\d+e\d+|第\s*\d+\s*[集期话話]/i.test(fname)) continue;
      var lk = fname + "|" + String(f.size || 0);
      if (seenLocalKey[lk]) continue;
      seenLocalKey[lk] = true;
      localCands.push({
        fs_id: String(f.fs_id),
        path: String(f.path || ""),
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
      var pb = await getBaiduPlayback(cookie, c.fs_id, c.path, playMode, timeoutMs);
      if (!pb || !pb.url) return null;
      return {
        name: c.name,
        description: "百度 · " + pb.label + (c.size ? " · " + formatSize(c.size) : ""),
        url: pb.url,
        playerType: playerEngine,
        customHeaders: pb.headers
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
    var tempPath = await ensureTempDir(cookie, getTempPath(params), timeoutMs);

    if ((aggregateOn || out.length < tier.maxReturn) && out.length < maxTotal && needNet && tempPath && tempPath !== "/") {
      var shareItems = netPanSou.concat(netTg).filter(function (si) {
        if (!si || !si.url) return false;
        if (si.note && !matchesAnyTitle(si.note, searchKeywords)) return false;
        return scoreShareNote(si.note, seasonNum, episodeNum) >= 0;
      });
      shareItems.sort(function (a, b) {
        return scoreShareNote(b.note, seasonNum, episodeNum) - scoreShareNote(a.note, seasonNum, episodeNum);
      });
      var shareTimeoutMs = Math.min(timeoutMs, 5500);
      var batch = shareItems.slice(0, Math.min(15, shareItems.length));
      var shareRes = await Promise.all(batch.map(function (si) {
        return saveAndResolveBaiduShare(cookie, si, tempPath, qualityPref, seasonNum, episodeNum, playMode, playerEngine, shareTimeoutMs, searchKeywords);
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
