WidgetMetadata = {
  id: "souju_ai_vod",
  title: "搜剧AI",
  description: "搜剧AI (baipiaozhe2.com) 在线点播模块：支持首页推荐、电影/剧集/动漫/综艺分类、搜剧与多线路 1080P 秒播",
  author: "zsx",
  site: "https://baipiaozhe2.com",
  version: "1.2.1",
  requiredVersion: "0.0.1",
  detailCacheDuration: 60,

  globalParams: [
    {
      name: "siteOrigin",
      title: "站点域名",
      description: "默认 https://baipiaozhe2.com，如以后换域名可在此修改",
      type: "input",
      value: "https://baipiaozhe2.com"
    },
    {
      name: "playerEngine",
      title: "播放器内核",
      description: "建议内置播放器（app）",
      type: "enumeration",
      value: "app",
      enumOptions: [
        { title: "内置播放器（推荐）", value: "app" },
        { title: "系统播放器", value: "system" }
      ]
    },
    {
      name: "searchTier",
      title: "搜索档位",
      description: "极速最多 2 条、均衡 4 条、优选 6 条、全面 10 条",
      type: "enumeration",
      value: "balanced",
      enumOptions: [
        { title: "均衡（默认 · 4条）", value: "balanced" },
        { title: "极速（2条）", value: "fast" },
        { title: "优选（6条）", value: "quality" },
        { title: "全面（10条）", value: "full" }
      ]
    },
    {
      name: "qualityPref",
      title: "画质分类开关",
      description: "默认只留 4K 和 1080P（自动过滤 720P / 360P / 其他）；选「全部不过滤」才会显示全部",
      type: "enumeration",
      value: "4K",
      enumOptions: [
        { title: "仅 4K + 1080P（4K 优先 · 推荐）", value: "4K" },
        { title: "仅 1080P + 4K（1080P 优先）", value: "1080P" },
        { title: "仅看 4K", value: "only4k" },
        { title: "全部不过滤（含 720P / 360P / 其他）", value: "auto" }
      ]
    }
  ],

  modules: [
    {
      id: "homeHot",
      title: "热门推荐",
      description: "大家都在看 / 韩剧 / 日剧 / 国漫等首页精选",
      functionName: "loadHomeFeed",
      cacheDuration: 180,
      params: []
    },
    {
      id: "browseTv",
      title: "电视剧",
      description: "最新更新剧集",
      functionName: "loadCategory",
      cacheDuration: 180,
      params: [
        { name: "kind", title: "类型", type: "enumeration", value: "tv", enumOptions: [{ title: "电视剧", value: "tv" }] },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      id: "browseMovie",
      title: "电影",
      description: "热门电影片库",
      functionName: "loadCategory",
      cacheDuration: 180,
      params: [
        { name: "kind", title: "类型", type: "enumeration", value: "movie", enumOptions: [{ title: "电影", value: "movie" }] },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      id: "browseAnime",
      title: "动漫",
      description: "国漫 / 日漫连载与全集",
      functionName: "loadCategory",
      cacheDuration: 180,
      params: [
        { name: "kind", title: "类型", type: "enumeration", value: "anime", enumOptions: [{ title: "动漫", value: "anime" }] },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      id: "browseVariety",
      title: "综艺",
      description: "热门综艺节目",
      functionName: "loadCategory",
      cacheDuration: 180,
      params: [
        { name: "kind", title: "类型", type: "enumeration", value: "variety", enumOptions: [{ title: "综艺", value: "variety" }] },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      id: "loadResource",
      title: "搜剧AI 播放线路",
      description: "自动解析当前剧集全部高清线路",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
    }
  ],

  search: {
    title: "搜剧",
    functionName: "searchCatalog",
    cacheDuration: 60,
    params: [
      {
        name: "keyword",
        title: "片名",
        type: "input",
        description: "输入电影、电视剧、动漫或综艺名称",
        placeholders: [
          { title: "仙逆", value: "仙逆" },
          { title: "两京十五日", value: "两京十五日" },
          { title: "长安二十四计", value: "长安二十四计" }
        ]
      }
    ]
  }
};

var DEFAULT_ORIGIN = "https://baipiaozhe2.com";
var SIGN_KEY = "f39d73aa7a6426203cdee1ef17b31d3b7ea8c23f4c59c62a3a8aa0f39ee5e79d";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
var _sessionCookie = "";

// Pure JS SHA-256 + HMAC-SHA256 for Rex JSCore compatibility
var K256 = [
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
];

function strToBytes(str) {
  var utf8 = unescape(encodeURIComponent(str));
  var arr = new Array(utf8.length);
  for (var i = 0; i < utf8.length; i++) arr[i] = utf8.charCodeAt(i);
  return arr;
}

function sha256Bytes(bytes) {
  var b = bytes.slice();
  var bitLen = b.length * 8;
  b.push(0x80);
  while ((b.length % 64) !== 56) b.push(0);
  var hi = Math.floor(bitLen / 0x100000000);
  var lo = bitLen >>> 0;
  b.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
  b.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);

  var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var w = new Array(64);
  for (var i = 0; i < b.length; i += 64) {
    for (var j = 0; j < 16; j++) {
      w[j] = ((b[i + j * 4] << 24) | (b[i + j * 4 + 1] << 16) | (b[i + j * 4 + 2] << 8) | b[i + j * 4 + 3]) >>> 0;
    }
    for (var j = 16; j < 64; j++) {
      var s0 = ((w[j - 15] >>> 7) | (w[j - 15] << 25)) ^ ((w[j - 15] >>> 18) | (w[j - 15] << 14)) ^ (w[j - 15] >>> 3);
      var s1 = ((w[j - 2] >>> 17) | (w[j - 2] << 15)) ^ ((w[j - 2] >>> 19) | (w[j - 2] << 13)) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
    }
    var a = H[0], bb = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (var j = 0; j < 64; j++) {
      var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      var ch = (e & f) ^ ((~e) & g);
      var temp1 = (h + S1 + ch + K256[j] + w[j]) >>> 0;
      var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      var maj = (a & bb) ^ (a & c) ^ (bb & c);
      var temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = bb; bb = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + bb) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  var out = [];
  for (var i = 0; i < 8; i++) {
    out.push((H[i] >>> 24) & 0xff, (H[i] >>> 16) & 0xff, (H[i] >>> 8) & 0xff, H[i] & 0xff);
  }
  return out;
}

function hmacSha256Hex(keyStr, msgStr) {
  var key = strToBytes(keyStr);
  if (key.length > 64) key = sha256Bytes(key);
  while (key.length < 64) key.push(0);
  var oPad = new Array(64), iPad = new Array(64);
  for (var i = 0; i < 64; i++) {
    oPad[i] = key[i] ^ 0x5c;
    iPad[i] = key[i] ^ 0x36;
  }
  var inner = sha256Bytes(iPad.concat(strToBytes(msgStr)));
  var outer = sha256Bytes(oPad.concat(inner));
  var hex = "";
  for (var i = 0; i < outer.length; i++) {
    hex += (outer[i] < 16 ? "0" : "") + outer[i].toString(16);
  }
  return hex;
}

function randNonce() {
  var chars = "0123456789abcdef";
  var s = "";
  for (var i = 0; i < 16; i++) s += chars[Math.floor(Math.random() * 16)];
  return s;
}

function getOrigin(params) {
  var u = params && params.siteOrigin ? String(params.siteOrigin).trim() : DEFAULT_ORIGIN;
  return (u || DEFAULT_ORIGIN).replace(/\/+$/, "");
}

function parseSetCookie(headers) {
  if (!headers) return "";
  var sc = headers["set-cookie"] || headers["Set-Cookie"] || "";
  if (Array.isArray(sc)) sc = sc.join("; ");
  var m = String(sc).match(/ai_movie_session=([^;,\s]+)/);
  return m ? ("ai_movie_session=" + m[1]) : "";
}

async function apiReq(origin, method, path, body) {
  var ts = String(Date.now());
  var nonce = randNonce();
  var payload = method.toUpperCase() + "\n" + path + "\n" + ts + "\n" + nonce;
  var sig = hmacSha256Hex(SIGN_KEY, payload);
  var headers = {
    "User-Agent": UA,
    "Accept": "application/json",
    "x-ai-movie-timestamp": ts,
    "x-ai-movie-nonce": nonce,
    "x-ai-movie-signature": sig
  };
  if (_sessionCookie) headers["Cookie"] = _sessionCookie;

  var url = origin + path;
  var resp;
  if (method.toUpperCase() === "POST") {
    headers["Content-Type"] = "application/json";
    resp = await Widget.http.post(url, body || {}, { timeout: 10000, headers: headers });
  } else {
    resp = await Widget.http.get(url, { timeout: 10000, headers: headers });
  }

  var ck = parseSetCookie(resp && resp.headers);
  if (ck) _sessionCookie = ck;

  var data = resp && resp.data;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch (e) {}
  }
  return data || {};
}

async function ensureSession(origin) {
  if (_sessionCookie) return;
  try {
    await apiReq(origin, "POST", "/v1/users/anonymous", {});
  } catch (e) {}
}

function toCardItem(c, engine, origin) {
  var vid = c.selected_variant_id || c.default_variant_id || c.id || "";
  var link = "souju://" + encodeURIComponent(origin) + "/variant/" + encodeURIComponent(vid);
  var title = c.title || "未知影片";
  var year = c.year ? String(c.year) : "";
  var sub = [];
  if (year) sub.push(year);
  if (c.episode_progress_text) sub.push(c.episode_progress_text);
  else if (c.available_episode_count) sub.push(c.available_episode_count + "集");
  if (c.area) sub.push(c.area);
  var kind = c.content_kind === "movie" ? "movie" : "tv";
  return {
    id: link,
    type: "url",
    mediaType: kind,
    title: title,
    subtitle: sub.join(" · "),
    description: c.description || c.remarks || sub.join(" · "),
    posterPath: c.poster_url || "",
    coverUrl: c.poster_url || "",
    backdropPath: c.backdrop_url || c.carousel_url || "",
    releaseDate: year,
    genreTitle: Array.isArray(c.genres) ? c.genres.slice(0, 3).join(" / ") : "",
    link: link,
    externalUrl: link,
    playerType: engine || "app"
  };
}

async function loadHomeFeed(params) {
  params = params || {};
  var origin = getOrigin(params);
  var engine = params.playerEngine === "system" ? "system" : "app";
  var data = await apiReq(origin, "GET", "/v1/feed/home");
  var sections = Array.isArray(data.sections) ? data.sections : [];
  var out = [];
  var seen = {};
  for (var i = 0; i < sections.length; i++) {
    var cards = sections[i].cards || sections[i].items || [];
    for (var j = 0; j < cards.length; j++) {
      var c = cards[j];
      var vid = c.selected_variant_id || c.default_variant_id || c.id;
      if (!vid || seen[vid]) continue;
      seen[vid] = true;
      out.push(toCardItem(c, engine, origin));
    }
  }
  return out.slice(0, 60);
}

async function loadCategory(params) {
  params = params || {};
  var origin = getOrigin(params);
  var engine = params.playerEngine === "system" ? "system" : "app";
  var kind = params.kind || "tv";
  var page = Number(params.page) || 1;
  var path = "/v1/browse/catalog?content_kind=" + encodeURIComponent(kind) + "&page=" + page + "&limit=24";
  var data = await apiReq(origin, "GET", path);
  var cards = Array.isArray(data.cards) ? data.cards : [];
  return cards.map(function (c) {
    return toCardItem(c, engine, origin);
  });
}

async function searchCatalog(params) {
  params = params || {};
  var kw = String(params.keyword || "").trim();
  if (!kw) return [];
  var origin = getOrigin(params);
  var engine = params.playerEngine === "system" ? "system" : "app";
  var path = "/v1/browse/catalog?q=" + encodeURIComponent(kw) + "&page=1&limit=24";
  var data = await apiReq(origin, "GET", path);
  var cards = Array.isArray(data.cards) ? data.cards : [];
  return cards.map(function (c) {
    return toCardItem(c, engine, origin);
  });
}

function parseSoujuLink(raw) {
  var s = String(raw || "");
  if (s.indexOf("souju://") !== 0) return null;
  var rest = s.slice("souju://".length);
  var parts = rest.split("/");
  if (parts.length < 3) return null;
  return {
    origin: decodeURIComponent(parts[0]),
    kind: parts[1],
    id: decodeURIComponent(parts.slice(2).join("/"))
  };
}

async function fetchAllEpisodes(origin, vid) {
  var all = [];
  var offset = 0;
  var limit = 100;
  for (var round = 0; round < 10; round++) {
    var data = await apiReq(origin, "GET", "/v1/catalog/" + encodeURIComponent(vid) + "/episodes?limit=" + limit + "&offset=" + offset + "&fallback=default");
    var eps = Array.isArray(data.episodes) ? data.episodes : [];
    for (var i = 0; i < eps.length; i++) all.push(eps[i]);
    var pg = data.episode_pagination;
    if (!pg || !pg.has_more || eps.length < limit) break;
    offset += eps.length;
  }
  return all;
}

async function loadDetail(link) {
  var parsed = parseSoujuLink(link);
  if (!parsed || parsed.kind !== "variant") return null;
  var origin = parsed.origin || DEFAULT_ORIGIN;
  var vid = parsed.id;

  var detail = await apiReq(origin, "GET", "/v1/catalog/" + encodeURIComponent(vid));
  var eps = await fetchAllEpisodes(origin, vid);
  if (!eps.length && Array.isArray(detail.episodes)) eps = detail.episodes;

  var episodeItems = eps.map(function (ep, idx) {
    var epLink = "souju://" + encodeURIComponent(origin) + "/ep/" + encodeURIComponent(ep.token || ep.id);
    var epTitle = ep.title || ("第" + (ep.number || (idx + 1)) + "集");
    return {
      id: epLink,
      type: "url",
      title: epTitle,
      name: epTitle,
      episode: ep.number || (idx + 1),
      posterPath: detail.poster_url || "",
      link: epLink,
      externalUrl: epLink,
      playerType: "app"
    };
  });

  return {
    id: link,
    type: "url",
    mediaType: detail.content_kind === "movie" ? "movie" : "tv",
    title: detail.title || "未知影片",
    posterPath: detail.poster_url || "",
    coverUrl: detail.poster_url || "",
    backdropPath: detail.backdrop_url || detail.carousel_url || "",
    description: detail.description || detail.episode_progress_text || "",
    releaseDate: detail.year ? String(detail.year) : "",
    genreTitle: Array.isArray(detail.genres) ? detail.genres.slice(0, 3).join(" / ") : "",
    link: link,
    playerType: "app",
    episodeItems: episodeItems
  };
}

async function resolveTitleFromParams(params) {
  var direct = String(params.seriesName || params.movieName || params.title || params.name || "").trim();
  if (direct) return direct;
  try {
    if (typeof Widget !== "undefined" && Widget.tmdb && typeof Widget.tmdb.get === "function") {
      var rawId = String(params.tmdbId || params.id || "").trim();
      var m = rawId.match(/(?:^|\D)(\d{3,})$/);
      var tid = m ? m[1] : "";
      if (tid) {
        var epType = (params.type === "movie" || rawId.indexOf("movie") === 0) ? "movie" : "tv";
        var res = await Widget.tmdb.get(epType + "/" + tid, { params: { language: "zh-CN" } });
        var data = res && res.data ? res.data : res;
        if (data) return String(data.name || data.title || data.original_name || data.original_title || "").trim();
      }
    }
  } catch (e) {}
  return "";
}

function normMatchTitle(s) {
  return String(s || "").toLowerCase().replace(/[\s·:：\-—_.,!！?？'"“”‘’()（）\[\]【】《》]/g, "");
}

async function resolveEpisodeTokenBySearch(origin, params) {
  var title = await resolveTitleFromParams(params);
  if (!title) return "";
  var data = await apiReq(origin, "GET", "/v1/browse/catalog?q=" + encodeURIComponent(title) + "&page=1&limit=10");
  var cards = Array.isArray(data.cards) ? data.cards : [];
  if (!cards.length) return "";

  var wantNorm = normMatchTitle(title);
  var wantSeason = Number(params.season) || 1;
  var wantEp = Number(params.episode) || 1;

  cards.sort(function (a, b) {
    var ta = normMatchTitle(a.title);
    var tb = normMatchTitle(b.title);
    var ea = (ta === wantNorm) ? 2 : (ta.indexOf(wantNorm) !== -1 || wantNorm.indexOf(ta) !== -1 ? 1 : 0);
    var eb = (tb === wantNorm) ? 2 : (tb.indexOf(wantNorm) !== -1 || wantNorm.indexOf(tb) !== -1 ? 1 : 0);
    if (ea !== eb) return eb - ea;
    return (b.playback_count || 0) - (a.playback_count || 0);
  });

  var picked = cards[0];
  var vid = picked.selected_variant_id || picked.default_variant_id || picked.id;
  if (wantSeason > 1 && Array.isArray(picked.seasons)) {
    for (var s = 0; s < picked.seasons.length; s++) {
      var st = String(picked.seasons[s].title || "");
      if (st.indexOf("第" + wantSeason + "季") !== -1 || new RegExp("S0?" + wantSeason + "\\b", "i").test(st)) {
        vid = picked.seasons[s].variant_id || vid;
        break;
      }
    }
  }
  if (!vid) return "";

  var offset = Math.max(0, wantEp - 1);
  var epData = await apiReq(origin, "GET", "/v1/catalog/" + encodeURIComponent(vid) + "/episodes?limit=50&offset=" + Math.floor(offset / 50) * 50 + "&fallback=default");
  var eps = Array.isArray(epData.episodes) ? epData.episodes : [];
  if (!eps.length) {
    epData = await apiReq(origin, "GET", "/v1/catalog/" + encodeURIComponent(vid) + "/episodes?limit=50&offset=0&fallback=default");
    eps = Array.isArray(epData.episodes) ? epData.episodes : [];
  }
  if (!eps.length) return "";

  for (var i = 0; i < eps.length; i++) {
    if (Number(eps[i].number) === wantEp) return eps[i].token || eps[i].id || "";
  }
  return (eps[0] && (eps[0].token || eps[0].id)) || "";
}

function detectLineQuality(label) {
  var s = String(label || "").toLowerCase();
  if (/4k|2160|uhd|hdr|杜比|dv/.test(s)) return "4K";
  if (/1080|fhd|蓝光|超清/.test(s)) return "1080P";
  if (/720|hd|高清/.test(s)) return "720P";
  return "";
}

function scoreLineOption(opt, pref) {
  var q = detectLineQuality((opt.label || "") + " " + (opt.url_kind || ""));
  if (pref === "4K" || pref === "only4k") {
    return q === "4K" ? 30 : (q === "1080P" ? 20 : (q === "720P" ? 10 : 5));
  }
  if (pref === "1080P") {
    return q === "1080P" ? 30 : (q === "4K" ? 20 : (q === "720P" ? 10 : 5));
  }
  return 0;
}

async function loadResource(params) {
  params = params || {};
  var raw = String(params.link || params.id || params.externalUrl || "");
  var parsed = parseSoujuLink(raw);
  var origin = (parsed && parsed.origin) ? parsed.origin : getOrigin(params);
  var engine = params.playerEngine === "system" ? "system" : "app";
  var tier = params.searchTier || "balanced";
  var limitMap = { fast: 2, balanced: 4, quality: 6, full: 10 };
  var maxLines = limitMap[tier] || 4;
  var qualityPref = params.qualityPref || "4K";

  var tok = "";
  if (parsed && parsed.kind === "ep") {
    tok = parsed.id;
  } else {
    tok = await resolveEpisodeTokenBySearch(origin, params);
  }
  if (!tok) return [];

  await ensureSession(origin);
  var pb = await apiReq(origin, "GET", "/v1/playback/resolve/" + encodeURIComponent(tok) + "?view=compact");
  var options = Array.isArray(pb.line_options) ? pb.line_options.slice() : [];
  if (!options.length) return [];

  if (qualityPref === "only4k") {
    options = options.filter(function (o) { return detectLineQuality(o.label) === "4K"; });
  } else if (qualityPref !== "auto") {
    options = options.filter(function (o) {
      var q = detectLineQuality(o.label);
      return q === "4K" || q === "1080P";
    });
  }
  if (!options.length) return [];
  if (qualityPref !== "auto") {
    options.sort(function (a, b) {
      return scoreLineOption(b, qualityPref) - scoreLineOption(a, qualityPref);
    });
  }

  var epTitle = (pb.current_episode && pb.current_episode.display_name) || "";
  var results = await Promise.all(options.slice(0, maxLines).map(async function (opt) {
    try {
      var finalUrl = "";
      var finalLabel = opt.label || "在线线路";
      var urlKind = opt.url_kind || "直链";
      var url = String(opt.url || "");
      if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) {
        finalUrl = url;
      } else {
        var ticket = url.indexOf("resolve://") === 0 ? url.slice("resolve://".length) : url;
        if (!ticket) return null;
        var res = await apiReq(origin, "POST", "/v1/playback/resolve-line?view=compact", { ticket: ticket });
        var line = res && res.line;
        if (!line || !line.url) return null;
        finalUrl = line.url;
        finalLabel = line.label || finalLabel;
        urlKind = line.url_kind || urlKind;
      }
      var qTag = qualityPref !== "auto" ? detectLineQuality(finalLabel) : "";
      var prefix = qTag ? ("[" + (qTag === "4K" ? "官方 4K" : qTag) + "] ") : "";
      return {
        name: prefix + finalLabel + (epTitle ? (" · " + epTitle) : ""),
        description: "搜剧AI · " + urlKind,
        url: finalUrl,
        playerType: engine
      };
    } catch (e) {
      return null;
    }
  }));

  return results.filter(Boolean);
}
