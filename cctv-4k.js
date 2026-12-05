// ==================== 央视高清 & 4K 直播模块 v1.0.0 ====================
// 特性：
//   1. 动态拉取开源实时更新的央视 / 4K 超高清 / 热门卫视直播源（无需手动维护失效链接）
//   2. 支持「IPv4 通用」与「IPv4 + IPv6 聚合」切换（国内宽带/5G 开 IPv6 后 4K 极稳）
//   3. 同频道自动聚合多条备用线路，播卡或打不开时可在播放器里直接切线
//   4. 内置搜索入口，支持按频道名快速搜索

WidgetMetadata = {
  id: "cctv_4k_hd",
  title: "央视高清 4K",
  description: "央视 CCTV-1~17 高清、CCTV-4K/8K 及各大卫视 4K 超高清直播（多线路自动聚合）",
  author: "zsx",
  version: "1.0.6",
  requiredVersion: "0.0.1",
  site: "https://tv.cctv.com",
  detailCacheDuration: 30,

  globalParams: [
    {
      name: "netMode",
      title: "网络源模式",
      description: "默认同时聚合 IPv4 + IPv6 全部可用线路，播放器「选集」里可直接切",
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
      type: "enumeration",
      value: "app",
      enumOptions: [
        { title: "App 内置播放器（推荐）", value: "app" },
        { title: "系统原生播放器", value: "system" }
      ]
    },
    {
      name: "customM3u",
      title: "自定义 M3U 订阅（可选）",
      description: "留空使用内置实时源；也可填入你自己的 M3U 链接优先解析",
      type: "input",
      value: "",
      placeholder: "https://.../live.m3u"
    }
  ],

  search: {
    title: "搜频道",
    functionName: "searchChannels",
    params: [
      {
        name: "keyword",
        title: "频道名称",
        type: "input",
        value: "",
        placeholder: "例如：CCTV1、4K、体育、电影"
      }
    ]
  },

  modules: [
    {
      id: "uhd4k",
      title: "4K 超高清",
      description: "CCTV-4K / 8K 及各大卫视 4K 超高清直播",
      functionName: "load4kChannels",
      type: "video",
      cacheDuration: 60,
      params: []
    },
    {
      id: "cctv",
      title: "央视频道 HD",
      description: "CCTV-1 ~ CCTV-17、CGTN 等央视全套高清直播",
      functionName: "loadCctvChannels",
      type: "video",
      cacheDuration: 60,
      params: []
    },
    {
      id: "satellite",
      title: "热门卫视 HD",
      description: "北京、东方、湖南、浙江、江苏、广东等省级卫视",
      functionName: "loadSatelliteChannels",
      type: "video",
      cacheDuration: 60,
      params: []
    }
  ]
};

var SOURCES_IPV4 = [
  "https://raw.githubusercontent.com/iptv-org/iptv/master/streams/cn.m3u",
  "https://raw.githubusercontent.com/best-fan/iptv-sources/main/cn_cctv.m3u8",
  "https://raw.githubusercontent.com/best-fan/iptv-sources/main/cn_province.m3u8",
  "https://raw.githubusercontent.com/suxuang/myIPTV/main/ipv4.m3u",
  "https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv4/result.m3u",
  "https://live.zbds.org/tv/iptv4.m3u"
];

var PLAY_HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
};

var SOURCES_IPV6 = [
  "https://live.fanmingming.cn/tv/m3u/ipv6.m3u",
  "https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv6/result.m3u",
  "https://raw.githubusercontent.com/suxuang/myIPTV/main/ipv6.m3u",
  "https://m3u.ibert.me/fmml_ipv6.m3u"
];

var _playlistCache = { ts: 0, key: "", channels: [] };

function normalizeChannelName(raw) {
  var s = String(raw || "").trim();
  s = s.replace(/\s*[\(\[（【][^\)\]）】]*[\)\]）】]\s*/g, " ").replace(/\s+/g, " ").trim();
  // 统一常见 CCTV 命名，便于聚合同频道多条线路
  var m = s.match(/^CCTV[-\s]?(\d+\+?)(.*)$/i);
  if (m) {
    var num = m[1].toUpperCase();
    var rest = (m[2] || "").replace(/^\s*[-·]\s*/, "").trim();
    if (/4K/i.test(rest) || /4K/i.test(s)) return "CCTV-" + num + " 4K";
    return "CCTV-" + num + (rest ? (" " + rest) : "");
  }
  if (/^CCTV[-\s]?4K/i.test(s)) return "CCTV-4K 超高清";
  if (/^CCTV[-\s]?8K/i.test(s)) return "CCTV-8K 超高清";
  return s;
}

function channelGroupKey(name) {
  var u = String(name || "").toUpperCase().replace(/\s+/g, "");
  if (u.indexOf("CCTV4K") !== -1 || u.indexOf("CCTV-4K") !== -1) return "CCTV4K";
  if (u.indexOf("CCTV8K") !== -1 || u.indexOf("CCTV-8K") !== -1) return "CCTV8K";
  var m = u.match(/^CCTV[-]?(\d+\+?)/);
  if (m) {
    if (u.indexOf("4K") !== -1) return "CCTV" + m[1] + "4K";
    return "CCTV" + m[1];
  }
  return u.replace(/高清|超清|HD|FHD|1080P|频道/gi, "");
}

function guessLogo(name, tvgLogo) {
  if (tvgLogo && /^https?:\/\//i.test(tvgLogo)) return tvgLogo;
  var u = String(name || "").toUpperCase();
  var m = u.match(/CCTV[-\s]?(\d+\+?)/);
  if (m) {
    var code = m[1].replace("+", "plus");
    return "https://live.fanmingming.cn/tv/CCTV" + code + ".png";
  }
  if (u.indexOf("4K") !== -1 && u.indexOf("CCTV") !== -1) return "https://live.fanmingming.cn/tv/CCTV4K.png";
  if (u.indexOf("8K") !== -1 && u.indexOf("CCTV") !== -1) return "https://live.fanmingming.cn/tv/CCTV8K.png";
  var clean = String(name || "").replace(/\s*(4K|8K|HD|高清|超高清).*$/i, "").trim();
  return "https://live.fanmingming.cn/tv/" + encodeURIComponent(clean) + ".png";
}

function parseM3uText(text) {
  var out = [];
  if (!text) return out;
  var lines = String(text).split(/\r?\n/);
  var curMeta = null;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    if (line.indexOf("#EXTINF") === 0) {
      var commaIdx = line.lastIndexOf(",");
      var rawName = commaIdx !== -1 ? line.slice(commaIdx + 1).trim() : "";
      var logoM = line.match(/tvg-logo="([^"]+)"/i);
      var grpM = line.match(/group-title="([^"]+)"/i);
      curMeta = {
        rawName: rawName,
        logo: logoM ? logoM[1] : "",
        group: grpM ? grpM[1] : ""
      };
    } else if (line.charAt(0) !== "#" && /^https?:\/\//i.test(line)) {
      var isDeadHost = /zby\.130519\.xyz|\.edu\.cn\//i.test(line);
      if (curMeta && curMeta.rawName && !isDeadHost) {
        out.push({
          name: normalizeChannelName(curMeta.rawName),
          rawName: curMeta.rawName,
          logo: guessLogo(curMeta.rawName, curMeta.logo),
          group: curMeta.group || "",
          url: line
        });
      }
      curMeta = null;
    } else if (line.charAt(0) === "#") {
      // 跳过被注释掉的失效地址（例如 #http://...）
      if (/^#https?:\/\//i.test(line)) curMeta = null;
    }
  }
  return out;
}

async function fetchAllChannels(params) {
  params = params || {};
  var netMode = params.netMode || "both";
  var customM3u = String(params.customM3u || "").trim();
  var cacheKey = netMode + "|" + customM3u;
  if (_playlistCache.key === cacheKey && (Date.now() - _playlistCache.ts) < 5 * 60 * 1000 && _playlistCache.channels.length > 0) {
    return _playlistCache.channels;
  }

  var urls = [];
  if (customM3u && /^https?:\/\//i.test(customM3u)) urls.push(customM3u);
  if (netMode === "ipv4" || netMode === "both") urls = urls.concat(SOURCES_IPV4);
  if (netMode === "ipv6" || netMode === "both") urls = urls.concat(SOURCES_IPV6);

  var texts = await Promise.all(urls.map(function (u) {
    return Widget.http.get(u, {
      headers: { "User-Agent": "Mozilla/5.0" },
      timeout: 8000
    }).then(function (r) {
      return r && r.data ? String(r.data) : "";
    }).catch(function () { return ""; });
  }));

  var map = {};
  var orderedKeys = [];
  for (var t = 0; t < texts.length; t++) {
    var parsed = parseM3uText(texts[t]);
    for (var i = 0; i < parsed.length; i++) {
      var ch = parsed[i];
      if (netMode === "ipv6" && ch.url.indexOf("[") === -1) continue;
      var gkey = channelGroupKey(ch.name);
      if (!gkey) continue;
      if (!map[gkey]) {
        map[gkey] = {
          key: gkey,
          name: ch.name,
          logo: ch.logo,
          group: ch.group,
          urls: []
        };
        orderedKeys.push(gkey);
      }
      if (map[gkey].urls.indexOf(ch.url) === -1) {
        map[gkey].urls.push(ch.url);
      }
    }
  }

  var list = orderedKeys.map(function (k) { return map[k]; });
  _playlistCache = { ts: Date.now(), key: cacheKey, channels: list };
  return list;
}

function sortStreamUrls(urls) {
  var deadIpRe = /\/\/(69\.30\.245\.50|198\.204\.240\.250|74\.91\.26\.218|198\.204\.228\.26|173\.208\.234\.146|192\.151\.150\.154|204\.12\.221\.218|113\.90\.154\.189|221\.7\.175\.154|110\.72\.84\.44|175\.8\.28\.207|112\.27\.235\.94|38\.75\.136\.137|63\.141\.230\.178)[:\/]/;
  return urls.slice().sort(function (a, b) {
    function score(u) {
      var s = 0;
      var isV6 = u.indexOf("[") !== -1;
      if (deadIpRe.test(u)) s -= 50;
      if (!isV6 && /^https:\/\//i.test(u)) s += 40;
      if (!isV6 && /\.m3u8(\?|$)/i.test(u)) s += 20;
      if (isV6) s += 10;
      if (/\.php(\?|$)/i.test(u)) s -= 10;
      return s;
    }
    return score(b) - score(a);
  });
}

function buildChannelCards(channels, playerEngine) {
  var engine = playerEngine === "system" ? "system" : "app";
  return channels.map(function (ch) {
    var sorted = sortStreamUrls(ch.urls);
    var lineCount = sorted.length;
    var payload = JSON.stringify({
      name: ch.name,
      logo: ch.logo,
      urls: sorted.slice(0, 20),
      engine: engine
    });
    return {
      id: "tv_" + ch.key,
      type: "url",
      mediaType: "tv",
      title: ch.name,
      subtitle: "直播 · " + lineCount + " 条线路",
      description: ch.group ? (ch.group + " · 共 " + lineCount + " 条备用线路") : ("共 " + lineCount + " 条备用线路"),
      posterPath: ch.logo,
      coverUrl: ch.logo,
      videoUrl: sorted[0],
      playerType: engine,
      customHeaders: PLAY_HEADERS,
      link: "cctv4k://" + encodeURIComponent(payload)
    };
  });
}

function is4kChannel(ch) {
  var s = (ch.name + " " + ch.group).toUpperCase();
  return s.indexOf("4K") !== -1 || s.indexOf("8K") !== -1 || s.indexOf("超高清") !== -1;
}

function isCctvChannel(ch) {
  var s = (ch.name + " " + ch.group).toUpperCase();
  return s.indexOf("CCTV") !== -1 || s.indexOf("CGTN") !== -1 || s.indexOf("央视") !== -1;
}

function isSatelliteChannel(ch) {
  var s = ch.name + " " + ch.group;
  return s.indexOf("卫视") !== -1 && !is4kChannel(ch);
}

function sortCctv(a, b) {
  function rank(name) {
    var u = String(name || "").toUpperCase();
    if (u.indexOf("4K") !== -1) return -2;
    if (u.indexOf("8K") !== -1) return -1;
    var m = u.match(/CCTV[-\s]?(\d+)/);
    if (m) return Number(m[1]) + (u.indexOf("+") !== -1 ? 0.5 : 0);
    return 999;
  }
  return rank(a.name) - rank(b.name);
}

async function load4kChannels(params) {
  var all = await fetchAllChannels(params);
  var list = all.filter(is4kChannel);
  list.sort(sortCctv);
  return buildChannelCards(list, params && params.playerEngine);
}

async function loadCctvChannels(params) {
  var all = await fetchAllChannels(params);
  var list = all.filter(function (ch) { return isCctvChannel(ch) && !is4kChannel(ch); });
  list.sort(sortCctv);
  return buildChannelCards(list, params && params.playerEngine);
}

async function loadSatelliteChannels(params) {
  var all = await fetchAllChannels(params);
  var list = all.filter(isSatelliteChannel);
  return buildChannelCards(list, params && params.playerEngine);
}

async function searchChannels(params) {
  params = params || {};
  var kw = String(params.keyword || "").trim().toLowerCase();
  var all = await fetchAllChannels(params);
  var list = kw ? all.filter(function (ch) {
    return ch.name.toLowerCase().indexOf(kw) !== -1 || ch.group.toLowerCase().indexOf(kw) !== -1;
  }) : all;
  return buildChannelCards(list.slice(0, 60), params.playerEngine);
}

async function loadDetail(link) {
  try {
    if (!link || String(link).indexOf("cctv4k://") !== 0) return null;
    var payload = JSON.parse(decodeURIComponent(String(link).slice("cctv4k://".length)));
    var urls = Array.isArray(payload.urls) ? payload.urls : [];
    var engine = payload.engine === "system" ? "system" : "app";

    var episodes = urls.map(function (u, idx) {
      return {
        id: "line_" + (idx + 1),
        type: "url",
        title: "线路 " + (idx + 1) + (u.indexOf("[") !== -1 ? " (IPv6)" : " (IPv4)"),
        videoUrl: u,
        playerType: engine,
        customHeaders: PLAY_HEADERS
      };
    });
    return {
      id: "detail_" + payload.name,
      type: "url",
      mediaType: "tv",
      title: payload.name,
      posterPath: payload.logo,
      coverUrl: payload.logo,
      description: "共 " + episodes.length + " 条备用线路（含 IPv4+IPv6），无法播放时点右下角「选集」切线",
      videoUrl: urls[0] || "",
      playerType: engine,
      customHeaders: PLAY_HEADERS,
      episodeItems: episodes
    };
  } catch (e) {
    return null;
  }
}
