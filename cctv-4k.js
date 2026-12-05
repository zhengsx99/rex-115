WidgetMetadata = {
  id: "cctv_4k_hd",
  title: "央视高清 4K",
  description: "内置你的专属直播订阅 + APTV/IPv4/IPv6 聚合，支持 4K 超高清、央视、卫视及全部订阅频道多线切换",
  author: "zsx",
  site: "https://tv.cctv.com",
  version: "2.1.0",
  requiredVersion: "0.0.1",
  detailCacheDuration: 0,

  globalParams: [
    {
      name: "customM3uUrl",
      title: "专属订阅 M3U 地址",
      description: "已默认填入你的 gooodies 订阅（优先作为线路 1）；token 更新时可直接在此替换",
      type: "input",
      value: "https://tv.gooodies.bid/live?uid=y9qz2z&token=UQQ_MZa7y82KK3ItI5684IyH"
    },
    {
      name: "netMode",
      title: "网络源模式",
      description: "默认同时聚合 IPv4 + IPv6（APTV 源优先），播放器内可切线路",
      type: "enumeration",
      value: "both",
      enumOptions: [
        { title: "IPv4 + IPv6 全聚合（默认推荐）", value: "both" },
        { title: "仅 IPv4 源", value: "ipv4" },
        { title: "仅 IPv6 源", value: "ipv6" }
      ]
    },
    {
      name: "playerEngine",
      title: "播放器内核",
      description: "直播流建议内置播放器（app），部分 HTTPS 流也可切系统播放器",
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
      id: "uhd4k",
      title: "4K 超高清",
      description: "CCTV-4K / 8K、北京/东方/湖南/浙江/江苏/广东等 4K 超高清频道",
      functionName: "load4kChannels",
      cacheDuration: 60,
      params: []
    },
    {
      id: "cctv",
      title: "央视频道 HD",
      description: "CCTV-1 ~ CCTV-17、CGTN、CHC 电影等央视全套直播",
      functionName: "loadCctvChannels",
      cacheDuration: 60,
      params: []
    },
    {
      id: "satellite",
      title: "热门卫视 HD",
      description: "北京、东方、湖南、浙江、江苏、广东等省级卫视",
      functionName: "loadSatelliteChannels",
      cacheDuration: 60,
      params: []
    },
    {
      id: "all",
      title: "全部订阅频道",
      description: "你的订阅全部频道（含综合、港澳台、电影、体育、新闻、轮播等）",
      functionName: "loadAllSubscriptionChannels",
      cacheDuration: 60,
      params: []
    },
    {
      id: "loadResource",
      title: "央视高清播放线路",
      description: "按频道自带 User-Agent 与 Referer 解析直播流",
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
        description: "例如：CCTV-1、CCTV-5、4K、湖南卫视",
        placeholders: [
          { title: "CCTV-1", value: "CCTV-1" },
          { title: "CCTV-5", value: "CCTV-5" },
          { title: "4K", value: "4K" },
          { title: "湖南卫视", value: "湖南卫视" }
        ]
      }
    ]
  }
};

var SOURCES_IPV4 = [
  "https://raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u",
  "https://raw.githubusercontent.com/iptv-org/iptv/master/streams/cn.m3u"
];

var SOURCES_IPV6 = [
  "https://live.fanmingming.cn/tv/m3u/ipv6.m3u"
];

var DEFAULT_UA = "AptvPlayer-UA";

var CCTV_FALLBACK_LOGO = "https://gitee.com/mytv-android/myTVlogo/raw/main/img/CCTV1.png";

var _cache = { ts: 0, mode: "", channels: [] };

function normalizeChannelName(raw) {
  var s = String(raw || "").trim();
  s = s.replace(/^(央視|央视|衛視|卫视|綜合|综合|新聞|新闻|財經|财经|電影|电影|運動|运动|知性|知識|知识|兒少|儿少|國際|国际|戲劇|戏剧|音樂|音乐|免費|免费|在地|宗教|購物|购物)[｜|]\s*/i, "");
  s = s.replace(/\s*[\(\[（【][^\)\]）】]*[\)\]）】]\s*/g, " ").replace(/\s+/g, " ").trim();
  var m = s.match(/^CCTV[-\s]?(\d+\+?)(.*)$/i);
  if (m) {
    var num = m[1].toUpperCase();
    var rest = (m[2] || "").replace(/^\s*[-·｜|]\s*/, "").trim();
    if (/4K/i.test(rest) || /4K/i.test(s)) return "CCTV-" + num + " 4K";
    return "CCTV-" + num + (rest ? (" " + rest) : "");
  }
  if (/^CCTV[-\s]?4K/i.test(s)) return "CCTV-4K 超高清";
  if (/^CCTV[-\s]?8K/i.test(s)) return "CCTV-8K 超高清";
  return s;
}

function channelGroupKey(name) {
  var s = String(name || "").toUpperCase().replace(/\s+/g, "");
  var m = s.match(/^CCTV-?(\d+\+?|4K|8K)/);
  if (m) return "CCTV-" + m[1];
  return s.replace(/超高清|高清|HD|频道|综合|财经|综艺|中文国际|体育|电影|国防军事|电视剧|纪录|科教|戏曲|社会与法|新闻|少儿|音乐|奥林匹克|农业农村/g, "");
}

function guessLogo(name, rawLogo) {
  if (rawLogo && /^https?:\/\//i.test(rawLogo)) return rawLogo;
  var key = channelGroupKey(name).replace("-", "");
  if (/^CCTV\d+$/i.test(key)) {
    return "https://gitee.com/mytv-android/myTVlogo/raw/main/img/" + key.toUpperCase() + ".png";
  }
  return CCTV_FALLBACK_LOGO;
}

function is4kChannel(name, group) {
  return /4K|8K|超高清/i.test(name) || /4K|8K/i.test(group);
}

function isCctvChannel(name, group) {
  return /^(CCTV|CGTN|CHC|CETV)/i.test(name) || /央视|CCTV|CGTN/i.test(group);
}

function isSatelliteChannel(name, group) {
  return /卫视|衛視/i.test(name) || /卫视|衛視/i.test(group);
}

function parseExtinfAttr(line, attr) {
  var re = new RegExp(attr + '="([^"]*)"', "i");
  var m = line.match(re);
  return m ? m[1].trim() : "";
}

function parseM3u(text) {
  var lines = String(text || "").split(/\r?\n/);
  var out = [];
  var curMeta = null;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    if (line.indexOf("#EXTINF:") === 0) {
      var commaIdx = line.lastIndexOf(",");
      var rawName = commaIdx >= 0 ? line.slice(commaIdx + 1).trim() : "";
      var logo = parseExtinfAttr(line, "tvg-logo");
      var group = parseExtinfAttr(line, "group-title");
      var ua = parseExtinfAttr(line, "http-user-agent");
      var referer = parseExtinfAttr(line, "http-referer");
      var origin = "";
      curMeta = { rawName: rawName, logo: logo, group: group, ua: ua, referer: referer, origin: origin };
    } else if (line.indexOf("#EXTVLCOPT:http-referrer=") === 0 && curMeta) {
      curMeta.referer = curMeta.referer || line.slice("#EXTVLCOPT:http-referrer=".length).trim();
    } else if (line.indexOf("#EXTVLCOPT:http-user-agent=") === 0 && curMeta) {
      curMeta.ua = curMeta.ua || line.slice("#EXTVLCOPT:http-user-agent=".length).trim();
    } else if (line.indexOf("#EXTHTTP:") === 0 && curMeta) {
      try {
        var hdr = JSON.parse(line.slice("#EXTHTTP:".length).trim());
        if (hdr.Referer && !curMeta.referer) curMeta.referer = hdr.Referer;
        if (hdr.Origin && !curMeta.origin) curMeta.origin = hdr.Origin;
        if (hdr["User-Agent"] && !curMeta.ua) curMeta.ua = hdr["User-Agent"];
      } catch (e) {}
    } else if (line.charAt(0) !== "#" && /^https?:\/\//i.test(line)) {
      var isDeadHost = /zby\.130519\.xyz|\.edu\.cn\//i.test(line);
      if (curMeta && curMeta.rawName && !isDeadHost) {
        out.push({
          name: normalizeChannelName(curMeta.rawName),
          rawName: curMeta.rawName,
          logo: guessLogo(curMeta.rawName, curMeta.logo),
          group: curMeta.group || "",
          url: line,
          ua: curMeta.ua || "",
          referer: curMeta.referer || "",
          origin: curMeta.origin || ""
        });
      }
      curMeta = null;
    }
  }
  return out;
}

async function fetchOneM3u(url) {
  try {
    var resp = await Widget.http.get(url, {
      timeout: 8000,
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    var text = typeof resp.data === "string" ? resp.data : String(resp.data || "");
    if (text.indexOf("#EXTINF") === -1) return [];
    return parseM3u(text);
  } catch (e) {
    return [];
  }
}

function buildStreamHeaders(stream) {
  var h = {
    "User-Agent": (stream && stream.ua) ? stream.ua : DEFAULT_UA
  };
  if (stream && stream.referer) {
    var ref = stream.referer.replace(/^https:\/([^\/])/, "https://$1");
    h["Referer"] = ref;
  }
  if (stream && stream.origin) {
    h["Origin"] = stream.origin;
  }
  return h;
}

function sortStreams(streams) {
  var deadIpRe = /\/\/(69\.30\.245\.50|198\.204\.240\.250|74\.91\.26\.218|198\.204\.228\.26|173\.208\.234\.146|192\.151\.150\.154|204\.12\.221\.218|113\.90\.154\.189|221\.7\.175\.154|110\.72\.84\.44|175\.8\.28\.207|112\.27\.235\.94|38\.75\.136\.137|63\.141\.230\.178)[:\/]/;
  return streams.slice().sort(function (a, b) {
    function score(s) {
      var u = s.url || "";
      var sc = 0;
      var isV6 = u.indexOf("[") !== -1;
      if (u.indexOf("tv.gooodies.bid") !== -1) sc += 100;
      if (deadIpRe.test(u)) sc -= 80;
      if (s.ua && s.ua.indexOf("AptvPlayer") !== -1) sc += 60;
      if (u.indexOf("101.35.240.114") !== -1) sc += 50;
      if (!isV6 && /^https:\/\//i.test(u)) sc += 40;
      if (!isV6 && /\.m3u8(\?|$)/i.test(u)) sc += 20;
      if (isV6) sc += 10;
      if (/\.php(\?|$)/i.test(u) && u.indexOf("101.35.240.114") === -1) sc -= 10;
      return sc;
    }
    return score(b) - score(a);
  });
}

async function fetchAllChannels(params) {
  params = params || {};
  var netMode = params.netMode || "both";
  var customUrl = String(params.customM3uUrl || "https://tv.gooodies.bid/live?uid=y9qz2z&token=UQQ_MZa7y82KK3ItI5684IyH").trim();
  var cacheKey = netMode + "|" + customUrl;
  var now = Date.now();
  if (_cache.channels.length && _cache.mode === cacheKey && (now - _cache.ts) < 60000) {
    return _cache.channels;
  }

  var sourceUrls = [];
  if (customUrl && /^https?:\/\//i.test(customUrl)) {
    sourceUrls.push(customUrl);
  }
  if (netMode === "ipv4") {
    sourceUrls = sourceUrls.concat(SOURCES_IPV4);
  } else if (netMode === "ipv6") {
    sourceUrls = sourceUrls.concat(SOURCES_IPV6);
  } else {
    sourceUrls = sourceUrls.concat(SOURCES_IPV4).concat(SOURCES_IPV6);
  }

  var results = await Promise.all(sourceUrls.map(fetchOneM3u));
  var map = {};
  var order = [];

  for (var r = 0; r < results.length; r++) {
    var parsed = results[r];
    for (var i = 0; i < parsed.length; i++) {
      var ch = parsed[i];
      if (netMode === "ipv6" && ch.url.indexOf("[") === -1) continue;
      var gkey = channelGroupKey(ch.name);
      if (is4kChannel(ch.name, ch.group) && gkey.indexOf("4K") === -1 && gkey.indexOf("8K") === -1) {
        gkey = gkey + "_4K";
      }
      if (!map[gkey]) {
        map[gkey] = {
          key: gkey,
          name: ch.name,
          logo: ch.logo,
          group: ch.group,
          streams: [],
          urlSet: {}
        };
        order.push(gkey);
      }
      if (!map[gkey].urlSet[ch.url]) {
        map[gkey].urlSet[ch.url] = true;
        map[gkey].streams.push({
          url: ch.url,
          ua: ch.ua,
          referer: ch.referer,
          group: ch.group
        });
      }
      if (ch.name.length < map[gkey].name.length && /CCTV-\d+/.test(ch.name)) {
        map[gkey].name = ch.name;
      }
    }
  }

  var merged = [];
  for (var k = 0; k < order.length; k++) {
    var item = map[order[k]];
    if (item && item.streams.length) merged.push(item);
  }

  _cache = { ts: now, mode: cacheKey, channels: merged };
  return merged;
}

function cctvSortScore(name) {
  var m = name.match(/^CCTV-(\d+)/i);
  if (m) return parseInt(m[1], 10);
  if (/4K/i.test(name)) return 50;
  if (/8K/i.test(name)) return 51;
  if (/CGTN/i.test(name)) return 70;
  return 99;
}

function buildChannelCards(channels, playerEngine) {
  var engine = playerEngine === "system" ? "system" : "app";
  return channels.map(function (ch) {
    var sorted = sortStreams(ch.streams).slice(0, 4);
    var first = sorted[0];
    var headers = buildStreamHeaders(first);
    var payload = JSON.stringify({
      name: ch.name,
      logo: ch.logo,
      streams: sorted,
      engine: engine
    });
    var link = "cctv4k://channel/" + encodeURIComponent(payload);
    return {
      id: link,
      type: "url",
      mediaType: "other",
      title: ch.name,
      subtitle: "直播 · " + sorted.length + " 条线路",
      description: ch.group ? (ch.group + " · 共 " + sorted.length + " 条线路") : ("共 " + sorted.length + " 条线路"),
      posterPath: ch.logo,
      coverUrl: ch.logo,
      detailPoster: ch.logo,
      duration: 0,
      isLive: true,
      live: true,
      videoUrl: first.url,
      playerType: engine,
      headers: headers,
      customHeaders: headers,
      link: link,
      externalUrl: link
    };
  });
}

async function load4kChannels(params) {
  var all = await fetchAllChannels(params);
  var list = all.filter(function (ch) {
    return is4kChannel(ch.name, ch.group);
  });
  list.sort(function (a, b) {
    var aCctv = /CCTV/i.test(a.name) ? 0 : 1;
    var bCctv = /CCTV/i.test(b.name) ? 0 : 1;
    if (aCctv !== bCctv) return aCctv - bCctv;
    return a.name.localeCompare(b.name, "zh-CN");
  });
  return buildChannelCards(list, (params || {}).playerEngine);
}

async function loadCctvChannels(params) {
  var all = await fetchAllChannels(params);
  var list = all.filter(function (ch) {
    return isCctvChannel(ch.name, ch.group);
  });
  list.sort(function (a, b) {
    return cctvSortScore(a.name) - cctvSortScore(b.name);
  });
  return buildChannelCards(list, (params || {}).playerEngine);
}

async function loadSatelliteChannels(params) {
  var all = await fetchAllChannels(params);
  var list = all.filter(function (ch) {
    return isSatelliteChannel(ch.name, ch.group) && !is4kChannel(ch.name, ch.group);
  });
  return buildChannelCards(list, (params || {}).playerEngine);
}

async function loadAllSubscriptionChannels(params) {
  var all = await fetchAllChannels(params);
  return buildChannelCards(all.slice(0, 120), (params || {}).playerEngine);
}

async function searchChannels(params) {
  params = params || {};
  var kw = String(params.keyword || "").trim().toLowerCase();
  if (!kw) return [];
  var all = await fetchAllChannels(params);
  var matched = all.filter(function (ch) {
    return ch.name.toLowerCase().indexOf(kw) !== -1 ||
      ch.group.toLowerCase().indexOf(kw) !== -1;
  });
  return buildChannelCards(matched.slice(0, 40), params.playerEngine);
}

async function loadDetail(link) {
  try {
    var prefix = "cctv4k://channel/";
    var raw = String(link || "");
    if (raw.indexOf(prefix) !== 0) return null;
    var payload = JSON.parse(decodeURIComponent(raw.slice(prefix.length)));
    var streams = payload.streams || [];
    var engine = payload.engine === "system" ? "system" : "app";

    var episodes = streams.map(function (st, idx) {
      var headers = buildStreamHeaders(st);
      var lineToken = "cctv4k://line/" + encodeURIComponent(JSON.stringify({
        name: payload.name,
        idx: idx + 1,
        url: st.url,
        ua: st.ua || DEFAULT_UA,
        referer: st.referer || "",
        origin: st.origin || "",
        engine: engine
      }));
      return {
        id: lineToken,
        type: "url",
        mediaType: "other",
        title: "线路 " + (idx + 1) + (st.url.indexOf("[") !== -1 ? " (IPv6)" : " (IPv4)"),
        duration: 0,
        isLive: true,
        live: true,
        videoUrl: st.url,
        playerType: engine,
        headers: headers,
        customHeaders: headers,
        link: lineToken,
        externalUrl: lineToken
      };
    });

    var first = streams[0] || { url: "" };
    var firstHeaders = buildStreamHeaders(first);
    return {
      id: raw,
      type: "url",
      mediaType: "other",
      title: payload.name,
      posterPath: payload.logo,
      coverUrl: payload.logo,
      detailPoster: payload.logo,
      description: "共 " + episodes.length + " 条备用线路（APTV + IPv4 + IPv6），无法播放时点右下角「选集」切线",
      duration: 0,
      isLive: true,
      live: true,
      videoUrl: first.url,
      playerType: engine,
      headers: firstHeaders,
      customHeaders: firstHeaders,
      link: raw,
      externalUrl: raw,
      episodeItems: episodes
    };
  } catch (e) {
    return null;
  }
}

async function loadResource(params) {
  params = params || {};
  var raw = String(params.link || params.id || params.externalUrl || "");
  if (raw.indexOf("cctv4k://line/") === 0) {
    try {
      var lineObj = JSON.parse(decodeURIComponent(raw.slice("cctv4k://line/".length)));
      var headers = buildStreamHeaders(lineObj);
      return [{
        name: (lineObj.name || "直播") + " · 线路 " + (lineObj.idx || 1),
        description: "UA: " + headers["User-Agent"] + (headers.Referer ? (" · Ref: " + headers.Referer) : ""),
        url: lineObj.url,
        duration: 0,
        isLive: true,
        live: true,
        customHeaders: headers,
        headers: headers,
        playerType: lineObj.engine === "system" ? "system" : "app"
      }];
    } catch (e) {}
  }

  if (raw.indexOf("cctv4k://channel/") === 0) {
    try {
      var chObj = JSON.parse(decodeURIComponent(raw.slice("cctv4k://channel/".length)));
      var engine = chObj.engine === "system" ? "system" : "app";
      return (chObj.streams || []).slice(0, 12).map(function (st, idx) {
        var headers = buildStreamHeaders(st);
        return {
          name: (chObj.name || "直播") + " · 线路 " + (idx + 1) + (st.url.indexOf("[") !== -1 ? " (IPv6)" : " (IPv4)"),
          description: "UA: " + headers["User-Agent"],
          url: st.url,
          duration: 0,
          isLive: true,
          live: true,
          customHeaders: headers,
          headers: headers,
          playerType: engine
        };
      });
    } catch (e) {}
  }

  if (params.videoUrl && /^https?:\/\//i.test(params.videoUrl)) {
    var h = { "User-Agent": DEFAULT_UA };
    return [{
      name: "默认直播线路",
      url: params.videoUrl,
      duration: 0,
      isLive: true,
      live: true,
      customHeaders: h,
      headers: h,
      playerType: "app"
    }];
  }

  return [];
}
