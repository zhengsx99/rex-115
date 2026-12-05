WidgetMetadata = {
  id: "gooodies_live_tv",
  title: "Gooodies 直播",
  description: "专属海外直播订阅模块：支持全部 35 个频道分类、港澳台/4K/电影/体育/央视/卫视及搜台，自动加载多备用线路与请求头",
  author: "zsx",
  site: "https://tv.gooodies.bid",
  version: "1.0.2",
  requiredVersion: "0.0.1",
  detailCacheDuration: 0,

  globalParams: [
    {
      name: "source_url",
      title: "订阅 M3U 地址",
      description: "已预填你的 Gooodies 订阅地址；以后 token 更新可在此直接替换",
      type: "input",
      value: "https://tv.gooodies.bid/live?uid=y9qz2z&token=UQQ_MZa7y82KK3ItI5684IyH"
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
    }
  ],

  modules: [
    {
      id: "channelGroups",
      title: "直播分类",
      description: "按綜合、新聞、電影、運動、央視、衛視、輪播等全部分组浏览",
      functionName: "loadChannelGroups",
      cacheDuration: 60,
      params: []
    },
    {
      id: "overseasHot",
      title: "港澳台 · 4K · 影视体育",
      description: "綜合、新聞、電影、運動、知性及 4K 频道精选",
      functionName: "loadOverseasHot",
      cacheDuration: 60,
      params: []
    },
    {
      id: "cctvSat",
      title: "央视 · 卫视",
      description: "订阅内的央视频道与省级卫视",
      functionName: "loadCctvSat",
      cacheDuration: 60,
      params: []
    },
    {
      id: "loadResource",
      title: "Gooodies 播放线路",
      description: "自动读取频道主备线路及自带 Referer / Origin / User-Agent",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
    }
  ],

  search: {
    title: "搜频道",
    functionName: "searchChannels",
    cacheDuration: 60,
    params: [
      {
        name: "keyword",
        title: "频道名",
        type: "input",
        description: "例如：TVBS、民視、4K、BBC、CCTV、NBA",
        placeholders: [
          { title: "TVBS", value: "TVBS" },
          { title: "4K", value: "4K" },
          { title: "電影", value: "電影" },
          { title: "CCTV", value: "CCTV" }
        ]
      }
    ]
  }
};

var DEFAULT_URL = "https://tv.gooodies.bid/live?uid=y9qz2z&token=UQQ_MZa7y82KK3ItI5684IyH";
var APTV_M3U_URL = "https://raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u";
var DEFAULT_UA = "AptvPlayer-UA";
var _cache = { ts: 0, url: "", channels: [] };
var _aptvCache = { ts: 0, channels: [] };

function normCctvKey(name) {
  var s = String(name || "").toUpperCase();
  var m = s.match(/CCTV[-\s]*(\d+\+?|\d+[K]|CGTN[A-Z]*)/);
  if (m) return "CCTV" + m[1].replace(/[-\s]/g, "");
  var m2 = s.match(/CGTN[A-Z]*/);
  if (m2) return m2[0];
  return "";
}

async function fetchAptvChannels() {
  var now = Date.now();
  if (_aptvCache.channels.length && (now - _aptvCache.ts < 600000)) {
    return _aptvCache.channels;
  }
  try {
    var resp = await Widget.http.get(APTV_M3U_URL, {
      timeout: 8000,
      headers: { "User-Agent": DEFAULT_UA }
    });
    var text = typeof resp.data === "string" ? resp.data : String(resp.data || "");
    var list = parseM3u(text);
    if (list.length) {
      _aptvCache = { ts: now, channels: list };
    }
    return list;
  } catch (e) {
    return _aptvCache.channels || [];
  }
}

function parseAttr(line, attr) {
  var re = new RegExp(attr + '="([^"]*)"', "i");
  var m = line.match(re);
  return m ? m[1].trim() : "";
}

function parseM3u(text) {
  var lines = String(text || "").split(/\r?\n/);
  var out = [];
  var cur = null;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    if (line.indexOf("#EXTINF:") === 0) {
      var commaIdx = line.lastIndexOf(",");
      var rawName = commaIdx >= 0 ? line.slice(commaIdx + 1).trim() : "";
      cur = {
        idx: out.length,
        key: "ch_" + out.length,
        name: rawName,
        logo: parseAttr(line, "tvg-logo"),
        group: parseAttr(line, "group-title") || "其他",
        sourcesUrl: parseAttr(line, "gooodies-sources"),
        ua: parseAttr(line, "http-user-agent"),
        referer: parseAttr(line, "http-referer"),
        origin: ""
      };
    } else if (line.indexOf("#EXTVLCOPT:http-referrer=") === 0 && cur) {
      cur.referer = cur.referer || line.slice("#EXTVLCOPT:http-referrer=".length).trim();
    } else if (line.indexOf("#EXTVLCOPT:http-user-agent=") === 0 && cur) {
      cur.ua = cur.ua || line.slice("#EXTVLCOPT:http-user-agent=".length).trim();
    } else if (line.indexOf("#EXTHTTP:") === 0 && cur) {
      try {
        var hdr = JSON.parse(line.slice("#EXTHTTP:".length).trim());
        if (hdr.Referer && !cur.referer) cur.referer = hdr.Referer;
        if (hdr.Origin && !cur.origin) cur.origin = hdr.Origin;
        if (hdr["User-Agent"] && !cur.ua) cur.ua = hdr["User-Agent"];
      } catch (e) {}
    } else if (line.charAt(0) !== "#" && /^https?:\/\//i.test(line)) {
      if (cur && cur.name) {
        cur.url = line;
        out.push(cur);
      }
      cur = null;
    }
  }
  return out;
}

async function fetchChannels(params) {
  params = params || {};
  var url = String(params.source_url || DEFAULT_URL).trim() || DEFAULT_URL;
  var now = Date.now();
  if (_cache.channels.length && _cache.url === url && (now - _cache.ts) < 60000) {
    return _cache.channels;
  }
  var resp = await Widget.http.get(url, {
    timeout: 15000,
    headers: { "User-Agent": DEFAULT_UA }
  });
  var text = typeof resp.data === "string" ? resp.data : String(resp.data || "");
  if (text.indexOf("#EXTINF") === -1) {
    throw new Error(text.slice(0, 120) || "订阅内容无效或 token 已失效");
  }
  var parsed = parseM3u(text);
  _cache = { ts: now, url: url, channels: parsed };
  return parsed;
}

function buildHeaders(ch) {
  var h = {
    "User-Agent": (ch && ch.ua) ? ch.ua : DEFAULT_UA
  };
  if (ch && ch.referer) h["Referer"] = ch.referer;
  if (ch && ch.origin) h["Origin"] = ch.origin;
  return h;
}

function toChannelCard(ch, engine, includeHeaders) {
  var token = "gooodies://channel/" + encodeURIComponent(ch.key);
  var item = {
    id: token,
    type: "url",
    mediaType: "other",
    title: ch.name,
    subtitle: ch.group,
    description: ch.group + " · Gooodies 直播",
    posterPath: ch.logo,
    coverUrl: ch.logo,
    detailPoster: ch.logo,
    genreTitle: ch.group,
    duration: 0,
    isLive: true,
    live: true,
    playerType: engine || "app",
    link: token,
    externalUrl: token
  };
  if (includeHeaders) {
    var headers = buildHeaders(ch);
    item.headers = headers;
    item.customHeaders = headers;
  }
  return item;
}

async function loadChannelGroups(params) {
  params = params || {};
  var engine = params.playerEngine === "system" ? "system" : "app";
  var all = await fetchChannels(params);
  var groupMap = {};
  var order = [];
  for (var i = 0; i < all.length; i++) {
    var g = all[i].group || "其他";
    if (!groupMap[g]) {
      groupMap[g] = [];
      order.push(g);
    }
    groupMap[g].push(all[i]);
  }
  return order.map(function (g) {
    var list = groupMap[g];
    var firstLogo = (list[0] && list[0].logo) ? list[0].logo : "";
    var link = "gooodies://group/" + encodeURIComponent(g);
    return {
      id: link,
      type: "url",
      mediaType: "other",
      title: g,
      subtitle: list.length + " 个频道",
      description: g + " · 共 " + list.length + " 个频道（点击进入选台播放）",
      posterPath: firstLogo,
      coverUrl: firstLogo,
      detailPoster: firstLogo,
      duration: 0,
      isLive: true,
      live: true,
      link: link,
      externalUrl: link,
      playerType: engine
    };
  });
}

async function loadOverseasHot(params) {
  params = params || {};
  var engine = params.playerEngine === "system" ? "system" : "app";
  var all = await fetchChannels(params);
  var hotGroups = ["綜合", "新聞", "電影", "運動", "知性", "國際", "財經"];
  var list = all.filter(function (ch) {
    return hotGroups.indexOf(ch.group) !== -1 || /4K/i.test(ch.name);
  });
  return list.slice(0, 100).map(function (ch) {
    return toChannelCard(ch, engine, false);
  });
}

async function loadCctvSat(params) {
  params = params || {};
  var engine = params.playerEngine === "system" ? "system" : "app";
  var all = await fetchChannels(params);
  var list = all.filter(function (ch) {
    return ch.group === "央視" || ch.group === "衛視" || /CCTV|衛視|卫视/i.test(ch.name);
  });
  return list.map(function (ch) {
    return toChannelCard(ch, engine, false);
  });
}

async function searchChannels(params) {
  params = params || {};
  var kw = String(params.keyword || "").trim().toLowerCase();
  if (!kw) return [];
  var engine = params.playerEngine === "system" ? "system" : "app";
  var all = await fetchChannels(params);
  return all.filter(function (ch) {
    return ch.name.toLowerCase().indexOf(kw) !== -1 || ch.group.toLowerCase().indexOf(kw) !== -1;
  }).slice(0, 50).map(function (ch) {
    return toChannelCard(ch, engine, false);
  });
}

async function loadDetail(link) {
  var raw = String(link || "");
  if (raw.indexOf("gooodies://group/") === 0) {
    var groupName = decodeURIComponent(raw.slice("gooodies://group/".length));
    var all = await fetchChannels({});
    var list = all.filter(function (ch) { return ch.group === groupName; });
    if (!list.length) return null;
    return {
      id: raw,
      type: "url",
      mediaType: "other",
      title: groupName,
      posterPath: list[0].logo || "",
      coverUrl: list[0].logo || "",
      description: groupName + " · 共 " + list.length + " 个频道",
      duration: 0,
      isLive: true,
      live: true,
      playerType: "app",
      link: raw,
      episodeItems: list.map(function (ch) {
        return toChannelCard(ch, "app", true);
      })
    };
  }

  if (raw.indexOf("gooodies://channel/") === 0) {
    var key = decodeURIComponent(raw.slice("gooodies://channel/".length));
    var allCh = await fetchChannels({});
    var ch = null;
    for (var i = 0; i < allCh.length; i++) {
      if (allCh[i].key === key) { ch = allCh[i]; break; }
    }
    return ch ? toChannelCard(ch, "app", true) : null;
  }
  return null;
}

async function loadResource(params) {
  params = params || {};
  var engine = params.playerEngine === "system" ? "system" : "app";
  var raw = String(params.link || params.id || params.externalUrl || "");
  if (raw.indexOf("gooodies://channel/") !== 0) return [];

  var key = decodeURIComponent(raw.slice("gooodies://channel/".length));
  var all = await fetchChannels(params);
  var ch = null;
  for (var i = 0; i < all.length; i++) {
    if (all[i].key === key) { ch = all[i]; break; }
  }
  if (!ch) return [];

  var streams = [];
  var seen = {};
  function pushStream(item, label) {
    if (!item || !item.url || seen[item.url]) return;
    seen[item.url] = true;
    var headers = buildHeaders(item);
    streams.push({
      name: ch.name + " · " + label,
      description: ch.group + (headers.Referer ? (" · Ref: " + headers.Referer) : ""),
      url: item.url,
      duration: 0,
      isLive: true,
      live: true,
      headers: headers,
      customHeaders: headers,
      playerType: engine
    });
  }

  var isCctv = ch.group === "央視" || /CCTV|CGTN/i.test(ch.name);
  if (isCctv) {
    var targetKey = normCctvKey(ch.name);
    if (targetKey) {
      var aptvList = await fetchAptvChannels();
      for (var a = 0; a < aptvList.length; a++) {
        var ak = normCctvKey(aptvList[a].name) || normCctvKey(aptvList[a].tvgId);
        if (ak === targetKey) {
          pushStream(aptvList[a], "APTV 线路");
        }
      }
    }
  }

  pushStream(ch, isCctv ? "Gooodies ysp 备用" : "主线路");

  if (ch.sourcesUrl) {
    try {
      var sResp = await Widget.http.get(ch.sourcesUrl, {
        timeout: 6000,
        headers: { "User-Agent": DEFAULT_UA }
      });
      var sText = typeof sResp.data === "string" ? sResp.data : String(sResp.data || "");
      var extra = parseM3u(sText);
      for (var j = 0; j < extra.length; j++) {
        var mSrc = extra[j].url.match(/[?&]source=([^&]+)/);
        var srcTag = mSrc ? mSrc[1] : ("备用" + (j + 1));
        pushStream(extra[j], srcTag);
      }
    } catch (e) {}
  }

  return streams;
}
