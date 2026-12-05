WidgetMetadata = {
  id: "movie_tv_115",
  title: "115-磁力",
  description: "在电影/剧集详情页自动匹配 115 网盘文件，支持 proapi 真 4K 原画直链与全网盘搜自动转存",
  author: "EL|Eric",
  version: "2.1.0",
  requiredVersion: "0.0.1",
  site: "https://115.com",
  detailCacheDuration: 60,

  globalParams: [
    {
      name: "cookie",
      title: "115 Cookie",
      type: "input",
      value: "",
      placeholder: "填入 115.com 登录后的完整 Cookie"
    },
    {
      name: "playMode",
      title: "播放模式",
      description: "通过 115 proapi 加密接口直取不限大小的真 4K 原画直链",
      type: "enumeration",
      value: "raw",
      enumOptions: [
        { title: "原画直链优先（推荐·真4K）", value: "raw" },
        { title: "HLS 主列表（云端转码）", value: "hls" }
      ]
    },
    {
      name: "playerEngine",
      title: "播放器内核",
      description: "播杜比视界(DV)发绿发紫时可切到「系统原生播放器」尝试",
      type: "enumeration",
      value: "app",
      enumOptions: [
        { title: "Rex 内置播放器 (app)", value: "app" },
        { title: "系统原生播放器 (system)", value: "system" }
      ]
    },
    {
      name: "dvPolicy",
      title: "杜比视界 (DV) 策略",
      description: "自动匹配时降权纯 DV 片源（保留 HDR10+DV 双层与普通 4K），防止绿紫屏",
      type: "enumeration",
      value: "deprioritize",
      enumOptions: [
        { title: "降权纯 DV（推荐，防绿紫屏）", value: "deprioritize" },
        { title: "不过滤（正常参与评分）", value: "allow" }
      ]
    },
    {
      name: "searchTier",
      title: "搜索档位",
      description: "每模块最多返回极速 1 份、均衡 2 份、优选 3 份、全面 5 份；候选基础预算为 3、4、6、8，按候选评分并发竞速。",
      type: "enumeration",
      value: "balanced",
      enumOptions: [
        { title: "均衡（默认）", value: "balanced" },
        { title: "极速", value: "fast" },
        { title: "优选", value: "quality" },
        { title: "全面", value: "full" }
      ]
    },
    {
      name: "matchTimeout",
      title: "资源匹配超时（秒）",
      description: "单次请求超时时间，留空使用推荐值（15 秒）",
      type: "input",
      value: "",
      placeholder: "请输入 资源匹配超时（秒）"
    },
    {
      name: "qualityPref",
      title: "画质分类（仅展示/优先）",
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
      description: "开启后无论自己 115 盘里有没有，都会聚合本盘 + 好搜库 + 252035 + TG 频道一起返回",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（本盘 + 全网聚合返回）", value: "on" },
        { title: "关闭（本盘够数即止）", value: "off" }
      ]
    },
    {
      name: "enableNetSearch",
      title: "全网搜 115 分享并自动转存",
      description: "自己盘里没搜到或不够时，自动搜全网 115 分享链接并转存到下方「临时转存目录」",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（需填临时转存目录 CID）", value: "on" },
        { title: "关闭（仅搜自己 115 网盘）", value: "off" }
      ]
    },
    {
      name: "tgChannels",
      title: "TG 115 频道列表（逗号分隔）",
      description: "免自建直接搜公开 TG 频道网页，可自行增删频道用户名",
      type: "input",
      value: "QukanMovie,Channel_Shares_115,taoxgzy,Lsp115",
      placeholder: "例如 QukanMovie,Channel_Shares_115,taoxgzy,Lsp115"
    },
    {
      name: "pansouUrl",
      title: "盘搜 API 地址",
      description: "默认内置好搜库 haosouku.com 与 so.252035.xyz 并发搜 115",
      type: "input",
      value: "https://haosouku.com/api/search",
      placeholder: "https://haosouku.com/api/search"
    },
    {
      name: "autoClean",
      title: "网盘转存自动清理",
      description: "自动清理「临时转存目录」中超 2 小时的文件；留空 CID 会自动建「Rex临时转存」",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（每 2 小时自动清理）", value: "on" },
        { title: "关闭", value: "off" }
      ]
    },
    {
      name: "cleanCid",
      title: "临时转存目录 CID（留空自动创建）",
      description: "留空会自动在根目录建「Rex临时转存」并只清理它；也可填专用空目录 CID，禁止填 0",
      type: "input",
      value: "",
      placeholder: "留空自动创建「Rex临时转存」"
    },
    {
      name: "emptyRecycle",
      title: "清理时清空回收站",
      description: "开启后会在清理时一并清空 115 回收站（谨慎开启）",
      type: "enumeration",
      value: "off",
      enumOptions: [
        { title: "关闭（仅移入回收站）", value: "off" },
        { title: "开启（清空回收站）", value: "on" }
      ]
    },
    {
      name: "verboseDebug",
      title: "未匹配时显示调试信息",
      description: "排查搜不到片时开启，平时保持关闭",
      type: "enumeration",
      value: "off",
      enumOptions: [
        { title: "关闭", value: "off" },
        { title: "开启（排查用）", value: "on" }
      ]
    }
  ],
  modules: [
    {
      id: "loadResource",
      title: "电影电视剧",
      description: "匹配 115 网盘与全网分享，提供 proapi 原画直链",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 30,
      params: []
    }
  ]
};


console.log("[movie-tv] version: " + WidgetMetadata.version);

// ==================== 全局状态 ====================
var COOKIE_115 = "";

// ==================== 常量 ====================
var API_115 = "https://115.com";
var WEB_API_115 = "https://webapi.115.com";
var TIMEOUT = 15000;

var REF_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15",
  "Accept": "application/json, text/plain, */*",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
  "Referer": "https://115.com/",
  "Origin": "https://115.com"
};

var VIDEO_EXTS = new Set([
  "mp4", "mkv", "avi", "wmv", "mov", "m4v",
  "ts", "flv", "rmvb", "webm", "3gp"
]);

var QUALITY_MAP = {
  BD: { label: "4K",    priority: 4 },
  UD: { label: "1080P", priority: 3 },
  HD: { label: "720P",  priority: 2 },
  SD: { label: "480P",  priority: 1 },
  LD: { label: "360P",  priority: 0 }
};

// ==================== 噪声词表 ====================

var NOISE_WORDS = [
  // 分辨率
  "2160p", "1080p", "720p", "480p", "360p", "4k", "2k", "8k",
  // 编码
  "x264", "x265", "h264", "h265", "hevc", "avc", "av1", "vp9",
  // 来源
  "bluray", "blu-ray", "web-dl", "webdl", "webrip", "hdtv", "dvdrip",
  "bdrip", "brrip", "dvdscr", "hdrip", "tvrip", "h264", "h265",
  // 标签
  "proper", "repack", "internal", "readnfo", "nfox", "remux",
  "complete", "subbed", "multi", "dual", "hardcoded",
  // 色彩/HDR
  "hdr", "sdr", "dolby", "vision", "dv", "hlg", "10bit", "8bit",
  // 音频
  "aac", "ac3", "dts", "flac", "mp3", "truehd", "atmos", "5.1", "7.1",
  // 通用
  "www", "com", "hd", "fhd", "uhd"
];

var NOISE_REGEX = new RegExp("\\b(?:" + NOISE_WORDS.join("|") + ")\\b", "gi");

// ==================== 工具函数 ====================

function getText(value) {
  return String(value || "").trim();
}

function isVideoFile(filename) {
  var ext = String(filename || "").split(".").pop().toLowerCase();
  return VIDEO_EXTS.has(ext);
}

function formatSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  var n = Number(bytes);
  if (isNaN(n) || n < 0) return "";
  if (n === 0) return "0 B";
  var units = ["B", "KB", "MB", "GB", "TB"];
  var i = Math.min(Math.floor(Math.log(n) / Math.log(1024)), units.length - 1);
  var v = (n / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0);
  return v + " " + units[i];
}

function guessQualityFromResolution(width, height) {
  var h = Number(height || 0);
  if (h >= 2160) return { quality: "BD", label: "4K", priority: 4 };
  if (h >= 1080) return { quality: "UD", label: "1080P", priority: 3 };
  if (h >= 720)  return { quality: "HD", label: "720P", priority: 2 };
  if (h >= 480)  return { quality: "SD", label: "480P", priority: 1 };
  if (h >= 360)  return { quality: "LD", label: "360P", priority: 0 };
  return { quality: "", label: h ? (h + "P") : "", priority: -1 };
}

// ==================== HTTP 封装 ====================

async function httpGet(url, options) {
  options = options || {};
  var finalOptions = {
    headers: Object.assign({}, REF_HEADERS, options.headers || {}),
    timeout: options.timeout || TIMEOUT
  };
  var resp = await Widget.http.get(url, finalOptions);
  if (!resp || resp.statusCode !== 200) {
    throw new Error("HTTP " + (resp && resp.statusCode || "unknown") + ": " + url.slice(0, 80));
  }
  return resp.data;
}

function cookieHeader(cookie) {
  if (!cookie) return {};
  return { "Cookie": cookie };
}

// ==================== 中文数字转换 ====================

/**
 * 中文数字转整数。"一"→1, "十二"→12, "二十一"→21, "一百"→100
 */
function chineseNumToInt(str) {
  var s = String(str || "").trim();
  // 如果已经是阿拉伯数字，直接转
  if (/^\d+$/.test(s)) return parseInt(s, 10);

  var chnNumChar = {
    零: 0, 一: 1, 二: 2, 三: 3, 四: 4,
    五: 5, 六: 6, 七: 7, 八: 8, 九: 9
  };
  var chnUnit = {
    十: 10, 百: 100, 千: 1000
  };

  var result = 0;
  var current = 0;
  for (var ci = 0; ci < s.length; ci++) {
    var ch = s[ci];
    if (chnNumChar[ch] !== undefined) {
      current = chnNumChar[ch];
    } else if (chnUnit[ch]) {
      if (current === 0) current = 1; // 十一 = 11 (十前面没数字时默认1)
      result += current * chnUnit[ch];
      current = 0;
    }
  }
  result += current;
  return result || 0;
}

// ==================== 文件名解析 ====================

/**
 * 从文件名或标题中提取影片/剧集关键信息。
 * 返回 { type, title, year, season, episode } 或 null。
 *
 * 支持的格式：
 *   电影:  "The.Matrix.1999.1080p.mkv" → { type:"movie", title:"The Matrix", year:1999 }
 *   剧集:  "Game.of.Thrones.S01E01.1080p.mkv" → { type:"tv", title:"Game of Thrones", season:1, episode:1 }
 *   纯季集: "s01e01.mkv" → { type:"tv", season:1, episode:1 } (无 title)
 *   剧集变体: "Breaking.Bad.1x01.mkv"、"Stranger Things S01E01"
 *   年份电影: "Inception.2010.mkv" → { type:"movie", title:"Inception", year:2010 }
 */
function extractMovieTVKey(text) {
  var s = getText(text);
  if (!s) return null;

  // 去掉扩展名
  s = s.replace(/\.[a-zA-Z0-9]{2,4}$/, "");

  // 替换常见分隔符为空格，方便正则匹配
  var normalized = s.replace(/[_.]/g, " ").replace(/\s+/g, " ").trim();

  // -------------------- TV 剧集模式 --------------------

  // 模式1: S01E01 / S01E01E02 / S01E01-E02 (标准格式)
  var seasonEpMatch = normalized.match(
    /\bS(\d{1,2})\s*E(\d{1,3})(?:\s*[E-]\s*(\d{1,3}))?\b/i
  );
  if (seasonEpMatch) {
    var tvSeason = parseInt(seasonEpMatch[1], 10);
    var tvEpisode = parseInt(seasonEpMatch[2], 10);
    // 提取标题：去掉季集部分及尾部残余
    var titleFrom = normalized.replace(
      /\s*S\d{1,2}\s*E\d{1,3}(?:\s*[E-]\s*\d{1,3})?\s*/i, " "
    ).trim();
    // 去噪声词
    titleFrom = removeNoise(titleFrom).trim();
    // 去尾部残余分隔符和纯数字/年份
    titleFrom = titleFrom.replace(/[-–—]\s*$/, "").trim();
    titleFrom = titleFrom.replace(/\s+\d{4}\s*$/, "").trim();

    var result = { type: "tv", season: tvSeason, episode: tvEpisode };
    if (titleFrom && titleFrom.length > 0) {
      result.title = titleFrom;
    }
    console.log("[movie-tv/extractMovieTVKey] TV S01E01:", JSON.stringify(result));
    return result;
  }

  // 模式2: 1x01 / 01x01 (欧洲格式)
  var xFormatMatch = normalized.match(
    /\b(\d{1,2})\s*x\s*(\d{1,3})(?:\s*[E-]\s*(\d{1,3}))?\b/i
  );
  if (xFormatMatch) {
    var xSeason = parseInt(xFormatMatch[1], 10);
    var xEpisode = parseInt(xFormatMatch[2], 10);
    var titleFromX = normalized.replace(
      /\s*\d{1,2}\s*x\s*\d{1,3}(?:\s*[E-]\s*\d{1,3})?\s*/i, " "
    ).trim();
    titleFromX = removeNoise(titleFromX).trim();
    titleFromX = titleFromX.replace(/[-–—]\s*$/, "").trim();
    titleFromX = titleFromX.replace(/\s+\d{4}\s*$/, "").trim();

    var resultX = { type: "tv", season: xSeason, episode: xEpisode };
    if (titleFromX && titleFromX.length > 0) {
      resultX.title = titleFromX;
    }
    console.log("[movie-tv/extractMovieTVKey] TV 1x01:", JSON.stringify(resultX));
    return resultX;
  }

  // 模式3: 中文 "第N季第N集" / "第N季N集" / "第N集"（N 支持中文数字 一二三）
  var cnNum = "[\\d一二三四五六七八九十百]+";
  var cnSeasonEpRegex = new RegExp("第(" + cnNum + ")[季](?:第?)\\s*(" + cnNum + ")[集话]?");
  var cnSeasonEpMatch = normalized.match(cnSeasonEpRegex);
  if (cnSeasonEpMatch) {
    var cnSeason = chineseNumToInt(cnSeasonEpMatch[1]);
    var cnEpisode = chineseNumToInt(cnSeasonEpMatch[2]);
    if (cnSeason > 0 && cnEpisode > 0) {
      var titleFromCn = normalized.replace(/第\d*[一二三四五六七八九十百]*季第\d*[一二三四五六七八九十百]*[集话]?/, "").trim();
      titleFromCn = titleFromCn.replace(/第\d*[一二三四五六七八九十百]*[集话]/, "").trim();
      titleFromCn = removeNoise(titleFromCn).trim();
      titleFromCn = titleFromCn.replace(/[-–—]\s*$/, "").trim();
      var resultCn = { type: "tv", season: cnSeason, episode: cnEpisode };
      if (titleFromCn && titleFromCn.length > 0) {
        resultCn.title = titleFromCn;
      }
      console.log("[movie-tv/extractMovieTVKey] Chinese TV 第N季第N集:", JSON.stringify(resultCn));
      return resultCn;
    }
  }

  // 模式4: 纯 S01 / Season 1 (无集数)— 先不处理，等有了剧名再说
  // 模式5: 纯 s01e01 / 1x01 (无剧名)
  var bareSeasonEp = normalized.match(/^s(\d{1,2})\s*e(\d{1,3})$/i);
  if (bareSeasonEp) {
    console.log("[movie-tv/extractMovieTVKey] bare S01E01 (no title):", bareSeasonEp[1], bareSeasonEp[2]);
    return {
      type: "tv",
      season: parseInt(bareSeasonEp[1], 10),
      episode: parseInt(bareSeasonEp[2], 10)
    };
  }

  var bareX = normalized.match(/^(\d{1,2})\s*x\s*(\d{1,3})$/i);
  if (bareX) {
    console.log("[movie-tv/extractMovieTVKey] bare 1x01 (no title):", bareX[1], bareX[2]);
    return {
      type: "tv",
      season: parseInt(bareX[1], 10),
      episode: parseInt(bareX[2], 10)
    };
  }

  // -------------------- 电影模式 --------------------

  // 去噪声词后，找 "标题.年份" 模式
  var cleaned = removeNoise(normalized).replace(/\s+/g, " ").trim();

  // 模式5: "Title YYYY" 结尾
  var movieYearMatch = cleaned.match(/^(.+?)\s+(\d{4})\s*$/);
  if (movieYearMatch) {
    var movieTitle = movieYearMatch[1].trim();
    var year = parseInt(movieYearMatch[2], 10);
    // 年份在合理范围内
    if (year >= 1900 && year <= 2100 && movieTitle.length >= 2) {
      console.log("[movie-tv/extractMovieTVKey] movie (Title Year):", movieTitle, year);
      return { type: "movie", title: movieTitle, year: year };
    }
  }

  // 如果没有年份，但去掉噪声词后还有有意义的文字，当作片名候选
  if (cleaned.length >= 3) {
    console.log("[movie-tv/extractMovieTVKey] raw title candidate:", cleaned);
    return { type: "movie", title: cleaned };
  }

  console.log("[movie-tv/extractMovieTVKey] no match for:", text);
  return null;
}

/**
 * 从字符串中移除常见的噪声词（分辨率、编码、来源等）
 */
function removeNoise(text) {
  var s = getText(text);
  if (!s) return "";
  // 先去掉域名前缀: hhd800.com@ 等
  s = s.replace(/^[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)+@/, "");
  // 去掉噪声词
  s = s.replace(NOISE_REGEX, "");
  // 去尾部残余分隔符
  s = s.replace(/[-–—]\s*$/, "").trim();
  s = s.replace(/^[-–—]\s*/, "").trim();
  // 合并空格
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

/**
 * 去掉标题中的括号内容（年份、备注等）和季集标记。
 * 用于匹配时获得纯片名。
 * "Game of Thrones (2024) [WEB-DL]" → "Game of Thrones"
 * "琅琊榜（2024）第1季" → "琅琊榜"
 */
function stripMeta(title) {
  var t = String(title || "");
  // 去掉中英文括号及其内容
  t = t.replace(/[\(（\[][^)）\]\]]*[\)）\]\]]/g, "");
  // 去掉季集标记: 第1季, 第01集, S01, Season 1 等
  t = t.replace(/第[\d一二三四五六七八九十百]+[季集话期]/g, "");
  t = t.replace(/\b[Ss]eason\s*\d+/g, "");
  t = t.replace(/\b[Ss]\d{1,2}\b/g, "");
  // 去掉尾部残余
  t = t.replace(/\s+[-–—]\s*$/, "").trim();
  t = t.replace(/^[-–—]\s+/, "").trim();
  return t;
}

/**
 * 归一化为匹配用字符串：去重音符号 + 去全部分隔符 + 转小写。
 * "Game of Thrones" → "gameofthrones"
 * "Amélie" → "amelie"
 * "Joséé" → "josee"
 */
function normalizeForMatch(title) {
  return String(title || "")
    .toLowerCase()
    // 去重音符号（é→e, ü→u 等）
    .replace(/[àáâãäåāăą]/g, "a")
    .replace(/[èéêëēĕėę]/g, "e")
    .replace(/[ìíîïĩīĭį]/g, "i")
    .replace(/[òóôõöōŏő]/g, "o")
    .replace(/[ùúûüũūŭů]/g, "u")
    .replace(/[ñńņňŉŋ]/g, "n")
    .replace(/[çĉčć]/g, "c")
    .replace(/[ğ]/g, "g")
    .replace(/[ř]/g, "r")
    .replace(/[šśşš]/g, "s")
    .replace(/[žźż]/g, "z")
    .replace(/[ýÿ]/g, "y")
    .replace(/[ðþ]/g, "th")
    .replace(/[æ]/g, "ae")
    .replace(/[œ]/g, "oe")
    // 去全部分隔符
    .replace(/[\s・\-\.!?\/_,:;~@#$%^&*+=<>'"]/g, "");
}

/**
 * 标题相似度评分（借鉴 PPnix 三级匹配）。
 *   exact (100) — 完全一致
 *   contains (75) — 一方包含另一方
 *   char-coverage (0-40) — 字符重叠比例 * 40
 * @param {string} normSearch - 搜索目标（已归一化）
 * @param {string} normItem - 候选标题（已归一化）
 * @returns {number} 0-100 的匹配分
 */
function matchScore(normSearch, normItem) {
  if (!normSearch || !normItem) return 0;
  if (normItem === normSearch) return 100;
  if (normItem.indexOf(normSearch) !== -1 || normSearch.indexOf(normItem) !== -1) return 75;
  var count = 0;
  for (var mi = 0; mi < normSearch.length; mi++) {
    if (normItem.indexOf(normSearch[mi]) !== -1) count++;
  }
  return Math.round((count / normSearch.length) * 40);
}

/**
 * 规范化影片标题：将分隔符统一为空格，去噪声，去元数据。
 */
function normalizeMovieTitle(raw) {
  var s = getText(raw);
  if (!s) return "";
  // 先去扩展名（在分隔符替换前做，保留 . 作为分隔标记）
  s = s.replace(/\.[a-zA-Z0-9]{2,4}$/, "");
  // 去域名前缀: hhd800.com@, hhb800.com@ 等
  s = s.replace(/^[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)+@/, "");
  // 分隔符统一
  s = s.replace(/[_.]/g, " ").replace(/\s+/g, " ").trim();
  // 去噪声
  s = removeNoise(s);
  // 去括号元数据
  s = stripMeta(s);
  return s;
}

// ==================== TMDB 辅助 ====================

/**
 * 通过 TMDB 搜索获取规范化的标题和元数据。
 * @param {string} keyword - 搜索关键词（取自 params.title 或文件名解析结果）
 * @param {string} mediaType - "movie" 或 "tv"
 * @returns {object|null} { title, originalTitle, year, seasonCount } 或 null
 */
async function lookupTMDB(keyword, mediaType) {
  var q = getText(keyword);
  if (!q || q.length < 2) return null;

  try {
    var apiPath = mediaType === "tv" ? "search/tv" : "search/movie";
    var res = await Widget.tmdb.get(apiPath, {
      params: { query: q, language: "zh-CN" }
    });

    // Widget.tmdb.get 直接返回 TMDB body（不是 .data）
    var results = res && res.results;
    if (!results || results.length === 0) return null;

    var first = results[0];
    var result = {
      title: first.title || first.name || first.original_title || first.original_name || "",
      originalTitle: first.original_title || first.original_name || "",
      year: "",
      overview: first.overview || ""
    };

    if (mediaType === "tv") {
      result.title = first.name || first.original_name || "";
      result.originalTitle = first.original_name || "";
      result.seasonCount = first.number_of_seasons || 0;
      // TV 取 first_air_date 的年份
      if (first.first_air_date) {
        result.year = String(first.first_air_date).slice(0, 4);
      }
    } else {
      result.title = first.title || first.original_title || "";
      result.originalTitle = first.original_title || "";
      // 电影取 release_date 的年份
      if (first.release_date) {
        result.year = String(first.release_date).slice(0, 4);
      }
    }

    console.log("[movie-tv/lookupTMDB] mediaType:", mediaType,
                "keyword:", keyword, "→ title:", result.title,
                "originalTitle:", result.originalTitle, "year:", result.year);
    return result;
  } catch (e) {
    console.warn("[movie-tv/lookupTMDB] failed:", e && e.message || e);
    return null;
  }
}

// ==================== 115 文件搜索（含 CID） ====================

/**
 * 搜索 115 文件，返回带 cid（上级文件夹 ID）的结果。
 * 比原始 searchFiles 多返回 cid 字段。
 */
async function searchFilesWithPath(cookie, keyword) {
  var url = WEB_API_115 + "/files/search?search_value=" + encodeURIComponent(keyword)
    + "&limit=30&offset=0";

  var data = await httpGet(url, { headers: cookieHeader(cookie) });

  var parsed = null;
  try { parsed = typeof data === "string" ? JSON.parse(data) : data; } catch (e) {}

  var lists = [
    parsed && parsed.data,
    parsed && parsed.data && parsed.data.list,
    parsed && parsed.data && parsed.data.files,
    parsed && parsed.data && parsed.data.items,
    parsed && parsed.files,
    parsed && parsed.list,
  ];

  var files = [];
  for (var i = 0; i < lists.length; i++) {
    if (Array.isArray(lists[i])) { files = lists[i]; break; }
  }

  return files.map(function (item) {
    return {
      pickcode: item.pc || item.pickcode || item.pick_code || item.pickCode || "",
      filename: item.n || item.name || item.file_name || item.filename || "",
      size: item.s || item.size || 0,
      cid: item.cid || item.fid || item.pid || ""   // ← 关键：上级文件夹 ID
    };
  }).filter(function (item) { return item.pickcode && item.filename; });
}

// ==================== 文件夹信息查询 ====================

/**
 * 获取文件夹的名称。利用 files/get_info 接口或 listFolder 降级。
 * 先尝试 get_info 接口（直接获取文件夹名），失败则用 listFolder 查找父文件夹中该 cid 的条目。
 */
async function getFolderName(cookie, cid) {
  if (!cid) return "";

  // 方式 1: 尝试 get_info 接口
  try {
    var infoUrl = WEB_API_115 + "/files/get_info?cid=" + encodeURIComponent(cid);
    var raw = await httpGet(infoUrl, { headers: cookieHeader(cookie) });
    var info = typeof raw === "string" ? JSON.parse(raw) : raw;
    // 可能有多种返回结构
    var folderName = (info && (info.name || info.folder_name || info.path || info.folderName))
      || (info.data && (info.data.name || info.data.folder_name))
      || "";
    if (folderName) {
      console.log("[movie-tv/getFolderName] via get_info, cid:", cid, "name:", folderName);
      return String(folderName).trim();
    }
  } catch (e) {
    console.warn("[movie-tv/getFolderName] get_info failed for cid:", cid, e && e.message || e);
  }

  // 方式 2: 从父文件夹中查找本文件夹的条目
  // listFolder 返回的文件列表含 isdir=true 的文件夹条目，其 filename 就是文件夹名
  // 但我们需要知道父 cid — 我们不知道。降级返回空。
  console.warn("[movie-tv/getFolderName] unable to resolve cid:", cid);
  return "";
}

/**
 * 根据 cid 向上回溯，获取完整的文件夹路径（从根到当前文件夹）。
 * 例如 cid = "S01的cid" → 返回 ["游戏文件夹", "Season 1"]
 * 不断向上查询父文件夹的父文件夹，直到根（cid = "0"）。
 *
 * 注意：files/get_info 可能返回上一级 cid（parent_id），以此递归。
 */
async function getFolderHierarchy(cookie, cid) {
  var pathParts = [];
  var currentCid = cid;
  var maxDepth = 10;
  var visited = {};

  while (currentCid && currentCid !== "0" && maxDepth > 0) {
    if (visited[currentCid]) break; // 防循环
    visited[currentCid] = true;

    maxDepth--;
    try {
      var infoUrl = WEB_API_115 + "/files/get_info?cid=" + encodeURIComponent(currentCid);
      var raw = await httpGet(infoUrl, { headers: cookieHeader(cookie) });
      var info = typeof raw === "string" ? JSON.parse(raw) : raw;

      var name = (info && (info.name || info.folder_name))
        || (info.data && (info.data.name || info.data.folder_name))
        || "";
      var parentId = (info && info.parent_id)
        || (info.data && info.data.parent_id)
        || "";

      if (name) {
        pathParts.unshift(String(name).trim());
      }

      // 向上递归
      if (parentId && parentId !== "0" && parentId !== currentCid) {
        currentCid = parentId;
      } else {
        break;
      }
    } catch (e) {
      console.warn("[movie-tv/getFolderHierarchy] failed for cid:", currentCid, e && e.message || e);
      break;
    }
  }

  console.log("[movie-tv/getFolderHierarchy] cid:", cid, "→ path:", pathParts.join(" / "));
  return pathParts;
}

// ==================== 剧名解析（含文件夹回溯） ====================

/**
 * 核心匹配逻辑：从 115 文件的文件名 + 上级文件夹路径中解析剧名/片名。
 *
 * 步骤：
 *   1. 优先从文件名提取（含剧名的完整文件名）
 *   2. 文件名只有 s01e01（无剧名）→ 回溯文件夹名
 *   3. 文件夹名可能只是 S01/Season 1 → 再往上一级
 *   4. 最终得到完整信息
 *
 * @param {string} cookie - 115 Cookie
 * @param {object} file - { filename, cid, pickcode, size }
 * @param {object} contextFromParams - 来自宿主 params 的上下文
 * @returns {object|null} { type, title, year, season, episode, source }
 */
async function resolveShowTitle(cookie, file, contextFromParams) {
  contextFromParams = contextFromParams || {};
  var filename = file.filename || "";

  // ---- 第 1 步：从文件名提取 ----
  var fromFile = extractMovieTVKey(filename);

  // 如果文件名已含完整剧名，直接返回
  if (fromFile && fromFile.type === "tv" && fromFile.title) {
    console.log("[movie-tv/resolveShowTitle] title from filename:", fromFile.title);
    return fromFile;
  }
  if (fromFile && fromFile.type === "movie" && fromFile.title) {
    console.log("[movie-tv/resolveShowTitle] movie from filename:", fromFile.title);
    return fromFile;
  }

  // ---- 第 2 步：文件名只有季集（无剧名），回溯文件夹 ----
  var folderTitle = "";
  if (fromFile && fromFile.type === "tv" && !fromFile.title) {
    // 需要从上级文件夹获取剧名
    if (file.cid) {
      var hierarchy = await getFolderHierarchy(cookie, file.cid);
      // hierarchy = ["剧名顶级文件夹", "Season 1"] 或 ["剧名"]
      // 过滤掉 "Season X" / "S01" 之类的季文件夹
      for (var hi = 0; hi < hierarchy.length; hi++) {
        var part = hierarchy[hi];
        // 如果是纯季文件夹名，跳过
        if (/^(?:Season|Saison|Stagione|Temporada)?\s*\d{1,2}$/i.test(part)) continue;
        if (/^S\d{1,2}$/i.test(part)) continue;
        folderTitle = part;
        break;
      }
      // 如果全部是季文件夹，拿最后一个
      if (!folderTitle && hierarchy.length > 0) {
        folderTitle = hierarchy[hierarchy.length - 1];
      }
    }

    if (folderTitle) {
      // 从文件夹名提取规范化标题
      var folderClean = normalizeMovieTitle(folderTitle);
      if (folderClean.length >= 2) {
        console.log("[movie-tv/resolveShowTitle] title from parent folder:", folderClean);
        return {
          type: "tv",
          title: folderClean,
          season: fromFile.season,
          episode: fromFile.episode,
          source: "folder"
        };
      }
    }
  }

  // ---- 第 3 步：仍然没找到剧名，用宿主 params 提供的上下文 ----
  // 检查 params 中的 title / seriesName / tmdbInfo
  var contextTitle = contextFromParams.title || contextFromParams.seriesName || "";
  if (contextTitle && filename) {
    var fileKey = extractMovieTVKey(filename);
    if (fileKey && fileKey.type === "tv") {
      // 用 params 的剧名 + 文件名的季集
      console.log("[movie-tv/resolveShowTitle] title from params context:", contextTitle);
      return {
        type: "tv",
        title: normalizeMovieTitle(contextTitle),
        season: fileKey.season,
        episode: fileKey.episode,
        source: "params"
      };
    }
    if (fileKey && fileKey.type === "movie") {
      return {
        type: "movie",
        title: normalizeMovieTitle(contextTitle),
        source: "params"
      };
    }
  }

  // ---- 第 4 步：尝试用文件名去噪后作为电影名 ----
  var cleanedFilename = normalizeMovieTitle(filename);
  if (cleanedFilename.length >= 3) {
    console.log("[movie-tv/resolveShowTitle] fallback to cleaned filename:", cleanedFilename);
    return { type: "movie", title: cleanedFilename };
  }

  console.log("[movie-tv/resolveShowTitle] unable to resolve for:", filename);
  return null;
}

// ==================== 文件评分 ====================

var BAD_FILENAME_WORDS = ["sample", "trailer", "preview", "behind", "bts", "extra", "featurette"];

// 合辑/合集关键词 — 匹配到就扣分（用户想要单部影片）
var COLLECTION_WORDS = ["collection", "complete", "box.set", "boxset", "全集", "合集", "合辑", "套装", "pack"];

// 画质格式加分 — BluRay / WEB-DL 优先于 HDTV / CAM
var FORMAT_QUALITY = {
  bluray: 10, "blu-ray": 10, "blu.ray": 10,
  "web-dl": 8, webdl: 8, "web.dl": 8, webrip: 5,
  remux: 8,
  hdtv: 0, tvrip: 0, dvdrip: -5, dvdscr: -10, cam: -20, hdcam: -20
};

/**
 * 对候选文件评分，选出最匹配的播放源。
 * 加分项：标题匹配、目标季集命中、年份吻合、画质格式、大小适中
 * 减分项：sample/trailer/合集、季集不匹配、文件过小或过大、标题弱匹配
 *
 * 设计原则：标题匹配度决定其他加分的"天花板"——弱匹配的文件无法靠体积取胜。
 *
 * @param {object} file - 候选文件 { filename, size }
 * @param {object} showInfo - 解析出的影片信息 { type, title, season, episode }
 * @param {number|null} targetSeason - 目标季（宿主传入，null 表示不限制）
 * @param {number|null} targetEpisode - 目标集（宿主传入，null 表示不限制）
 */
function scoreFile(file, showInfo, targetSeason, targetEpisode) {
  var fn = String(file.filename || "").toLowerCase();
  var score = 0;
  var titleMatchQuality = 0;  // 0-100，用于控制其他加成上限

  // =========================
  // 1. 非正片关键词扣分（强惩罚）
  // =========================
  for (var wi = 0; wi < BAD_FILENAME_WORDS.length; wi++) {
    if (fn.indexOf(BAD_FILENAME_WORDS[wi]) !== -1) score -= 80;
  }

  // =========================
  // 2. 合辑/合集扣分
  // =========================
  for (var ci = 0; ci < COLLECTION_WORDS.length; ci++) {
    if (fn.indexOf(COLLECTION_WORDS[ci]) !== -1) score -= 40;
  }

  // =========================
  // 3. 目标季集比对
  // =========================
  if (targetSeason != null && targetEpisode != null) {
    var fileSeason = showInfo ? showInfo.season : undefined;
    var fileEpisode = showInfo ? showInfo.episode : undefined;
    if (fileSeason !== undefined && fileEpisode !== undefined) {
      if (fileSeason === targetSeason && fileEpisode === targetEpisode) {
        score += 50;
        console.log("[movie-tv/score] exact episode match: S" + targetSeason + "E" + targetEpisode);
      } else {
        score -= 30;
      }
    }
  } else if (targetSeason != null && targetEpisode == null) {
    if (showInfo && showInfo.season !== undefined && showInfo.season !== targetSeason) {
      score -= 20;
    }
  }

  // =========================
  // 4. 标题匹配度（核心评分项）
  // =========================
  if (showInfo && showInfo.title) {
    var fnClean = stripMeta(String(file.filename || ""));
    fnClean = normalizeForMatch(fnClean);
    var titleNorm = normalizeForMatch(showInfo.title);
    var simScore = matchScore(titleNorm, fnClean);
    titleMatchQuality = simScore;

    if (simScore >= 75) {
      // 包含/精确匹配：正常加分
      score += Math.round(simScore * 0.4) + 10;
    } else if (simScore >= 30) {
      // 部分匹配：给分但要打折
      score += Math.round(simScore * 0.3);
    } else {
      // 弱匹配（< 30）：惩罚，防止大体积无关文件靠体积取胜
      score -= 25;
    }
  }

  // =========================
  // 5. 年份加分（仅当标题匹配度够高时给满分）
  // =========================
  if (showInfo && showInfo.year && titleMatchQuality >= 30) {
    var yearStr = String(showInfo.year);
    if (fn.indexOf(yearStr) !== -1) score += 10;
  }

  // =========================
  // 6. 季集在文件名中匹配加分
  // =========================
  if (showInfo && showInfo.season !== undefined && showInfo.episode !== undefined) {
    // 仅当标题匹配度够高时才给季集加分（防止跨剧集误匹配）
    if (titleMatchQuality >= 30) {
      var epPattern = "s" + String(showInfo.season).padStart(2, "0") + "e" + String(showInfo.episode).padStart(2, "0");
      if (fn.indexOf(epPattern) !== -1) score += 20;
      var xPattern = showInfo.season + "x" + String(showInfo.episode).padStart(2, "0");
      if (fn.indexOf(xPattern) !== -1) score += 20;
    }
  }

  // =========================
  // 7. 画质格式加分
  // =========================
  for (var fmt in FORMAT_QUALITY) {
    if (fn.indexOf(fmt) !== -1) {
      score += FORMAT_QUALITY[fmt];
      break;
    }
  }

  // =========================
  // 8. 大小加分（受标题匹配度约束）
  // =========================
  // 标题弱匹配时，大小加分打折 — 防止大体积无关文件碾压
  var sizeMultiplier = titleMatchQuality >= 50 ? 1.0
    : titleMatchQuality >= 25 ? 0.5
    : 0.25;

  var size = Number(file.size || 0);
  if (size >= 4 * 1024 * 1024 * 1024) score += Math.round(40 * sizeMultiplier);
  else if (size >= 2 * 1024 * 1024 * 1024) score += Math.round(30 * sizeMultiplier);
  else if (size >= 1024 * 1024 * 1024) score += Math.round(20 * sizeMultiplier);
  else if (size >= 500 * 1024 * 1024) score += Math.round(10 * sizeMultiplier);
  else if (size > 0 && size < 50 * 1024 * 1024) score -= 20;

  // =========================
  // 9. 分辨率加分
  // =========================
  if (fn.indexOf("2160") !== -1 || fn.indexOf("4k") !== -1) score += 15;
  else if (fn.indexOf("1080") !== -1) score += 10;
  else if (fn.indexOf("720") !== -1) score += 5;

  // =========================
  // 10. 额外标记词加分
  // =========================
  if (fn.indexOf("remux") !== -1) score += 5;  // 无损保留
  if (fn.indexOf("proper") !== -1) score += 3;   // 修正版

  return score;
}

// ==================== HLS 流解析 ====================

/**
 * 获取 115 文件 HLS 播放列表
 */
async function getMasterM3u8Text(cookie, pickcode) {
  var url = API_115 + "/api/video/m3u8/" + encodeURIComponent(pickcode) + ".m3u8";
  var data = await httpGet(url, { headers: cookieHeader(cookie) });
  return String(data || "");
}

/**
 * 解析 m3u8 master playlist，返回各分辨率子流
 */
function parseStreams(masterText) {
  if (!masterText || masterText.indexOf("#EXTM3U") !== 0) return [];

  var lines = masterText.split("\n");
  var streams = [];

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (line.indexOf("#EXT-X-STREAM-INF") === -1) continue;

    var url = "";
    if (i + 1 < lines.length) {
      url = lines[i + 1].trim();
    }

    // 从 #EXT-X-STREAM-INF 提取分辨率信息
    // #EXT-X-STREAM-INF:PROGRAM-ID=1,BANDWIDTH=5000000,RESOLUTION=1920x1080,NAME="BD"
    var width = 0; var height = 0; var name = "";
    var resMatch = line.match(/RESOLUTION\s*=\s*(\d+)x(\d+)/i);
    if (resMatch) {
      width = parseInt(resMatch[1], 10);
      height = parseInt(resMatch[2], 10);
    }
    var nameMatch = line.match(/NAME\s*=\s*"([^"]+)"/i);
    if (nameMatch) {
      name = nameMatch[1];
    }

    var quality = guessQualityFromResolution(width, height);

    // NAME 有值优先用 NAME，否则用分辨率推断
    var label = name || quality.label || (height ? height + "P" : "");

    streams.push({
      url: url,
      quality: quality.quality || "",
      label: label,
      width: width,
      height: height,
      priority: quality.priority
    });
  }

  // 按清晰度降序排列（4K 优先）
  streams.sort(function (a, b) {
    return (b.priority || 0) - (a.priority || 0);
  });

  console.log("[movie-tv/parseStreams] count:", streams.length);
  for (var si = 0; si < streams.length; si++) {
    var s = streams[si];
    console.log("[movie-tv/parseStreams]  ", s.label, "→", (s.url || "").slice(0, 60));
  }

  return streams;
}

/**
 * 构建 stream source 数组（Forward Widget 标准格式）
 */

var VIDEO_EXT_RE = /\.(mp4|mkv|avi|wmv|mov|m4v|ts|flv|rmvb|webm|iso)$/i;
var PRO_UA = "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/83.0.4103.61 Safari/537.36 115Browser/23.9.3.6";
var BASE_HEADERS = {
  "User-Agent": PRO_UA,
  "Referer": "https://115.com/",
  "Origin": "https://115.com"
};

var TIER_CONFIG = {
  fast: { maxReturn: 1, budget: 3 },
  balanced: { maxReturn: 2, budget: 4 },
  quality: { maxReturn: 3, budget: 6 },
  full: { maxReturn: 5, budget: 8 }
};

// ==================== 115 proapi 加解密 (Pure JS) ====================
var G_KTS = [
  240, 229, 105, 174, 191, 220, 191, 138, 26, 69, 232, 190, 125, 166, 115, 184,
  222, 143, 231, 196, 69, 218, 134, 196, 155, 100, 139, 20, 106, 180, 241, 170,
  56, 1, 53, 158, 38, 105, 44, 134, 0, 107, 79, 165, 54, 52, 98, 166,
  42, 150, 104, 24, 242, 74, 253, 189, 107, 151, 143, 77, 143, 137, 19, 183,
  108, 142, 147, 237, 14, 13, 72, 62, 215, 47, 136, 216, 254, 254, 126, 134,
  80, 149, 79, 209, 235, 131, 38, 52, 219, 102, 123, 156, 126, 157, 122, 129,
  50, 234, 182, 51, 222, 58, 169, 89, 52, 102, 59, 170, 186, 129, 96, 72,
  185, 213, 129, 156, 248, 108, 132, 119, 255, 84, 120, 38, 95, 190, 232, 30,
  54, 159, 52, 128, 92, 69, 44, 155, 118, 213, 27, 143, 204, 195, 184, 245
];
var G_KEY_S = [0x29, 0x23, 0x21, 0x5E];
var G_KEY_L = [120, 6, 173, 76, 51, 134, 93, 24, 76, 1, 63, 70];
var RSA_N = BigInt("0x8686980c0f5a24c4b9d43020cd2c22703ff3f450756529058b1cf88f09b8602136477198a6e2683149659bd122c33592fdb5ad47944ad1ea4d36c6b172aad6338c3bb6ac6227502d010993ac967d1aef00f0c8e038de2e4d3bc2ec368af2e9f10a6f1eda4f7262f136420c07c331b871bf139f74f3010e3c4fe57df3afb71683");
var RSA_E = BigInt("0x10001");

function modPow(base, exp, mod) {
  var res = BigInt(1);
  base = base % mod;
  while (exp > BigInt(0)) {
    if (exp % BigInt(2) === BigInt(1)) res = (res * base) % mod;
    exp = exp / BigInt(2);
    base = (base * base) % mod;
  }
  return res;
}

function md5Hex(str) {
  function cmn(q, a, b, x, s, t) {
    a = (((a + q) | 0) + ((x + t) | 0)) | 0;
    return (((a << s) | (a >>> (32 - s))) + b) | 0;
  }
  function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t); }
  function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t); }
  function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
  function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t); }
  var n = str.length, state = [1732584193, -271733879, -1732584194, 271733878], i;
  var tail = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
  var blks = [];
  for (i = 0; i < n; i++) {
    var idx = i >> 2;
    blks[idx] = (blks[idx] || 0) | (str.charCodeAt(i) << ((i % 4) * 8));
  }
  var total = Math.ceil((n + 9) / 64) * 16;
  while (blks.length < total) blks.push(0);
  blks[n >> 2] |= 0x80 << ((n % 4) * 8);
  blks[total - 2] = n * 8;
  for (var k = 0; k < total; k += 16) {
    var a = state[0], b = state[1], c = state[2], d = state[3];
    var x = blks.slice(k, k + 16);
    a=ff(a,b,c,d,x[0],7,-680876936);d=ff(d,a,b,c,x[1],12,-389564586);c=ff(c,d,a,b,x[2],17,606105819);b=ff(b,c,d,a,x[3],22,-1044525330);
    a=ff(a,b,c,d,x[4],7,-176418897);d=ff(d,a,b,c,x[5],12,1200080426);c=ff(c,d,a,b,x[6],17,-1473231341);b=ff(b,c,d,a,x[7],22,-45705983);
    a=ff(a,b,c,d,x[8],7,1770035416);d=ff(d,a,b,c,x[9],12,-1958414417);c=ff(c,d,a,b,x[10],17,-42063);b=ff(b,c,d,a,x[11],22,-1990404162);
    a=ff(a,b,c,d,x[12],7,1804603682);d=ff(d,a,b,c,x[13],12,-40341101);c=ff(c,d,a,b,x[14],17,-1502002290);b=ff(b,c,d,a,x[15],22,1236535329);
    a=gg(a,b,c,d,x[1],5,-165796510);d=gg(d,a,b,c,x[6],9,-1069501632);c=gg(c,d,a,b,x[11],14,643717713);b=gg(b,c,d,a,x[0],20,-373897302);
    a=gg(a,b,c,d,x[5],5,-701558691);d=gg(d,a,b,c,x[10],9,38016083);c=gg(c,d,a,b,x[15],14,-660478335);b=gg(b,c,d,a,x[4],20,-405537848);
    a=gg(a,b,c,d,x[9],5,568446438);d=gg(d,a,b,c,x[14],9,-1019803690);c=gg(c,d,a,b,x[3],14,-187363961);b=gg(b,c,d,a,x[8],20,1163531501);
    a=gg(a,b,c,d,x[13],5,-1444681467);d=gg(d,a,b,c,x[2],9,-51403784);c=gg(c,d,a,b,x[7],14,1735328473);b=gg(b,c,d,a,x[12],20,-1926607734);
    a=hh(a,b,c,d,x[5],4,-378558);d=hh(d,a,b,c,x[8],11,-2022574463);c=hh(c,d,a,b,x[11],16,1839030562);b=hh(b,c,d,a,x[14],23,-35309556);
    a=hh(a,b,c,d,x[1],4,-1530992060);d=hh(d,a,b,c,x[4],11,1272893353);c=hh(c,d,a,b,x[7],16,-155497632);b=hh(b,c,d,a,x[10],23,-1094730640);
    a=hh(a,b,c,d,x[13],4,681279174);d=hh(d,a,b,c,x[0],11,-358537222);c=hh(c,d,a,b,x[3],16,-722521979);b=hh(b,c,d,a,x[6],23,76029189);
    a=hh(a,b,c,d,x[9],4,-640364487);d=hh(d,a,b,c,x[12],11,-421815835);c=hh(c,d,a,b,x[15],16,530742520);b=hh(b,c,d,a,x[2],23,-995338651);
    a=ii(a,b,c,d,x[0],6,-198630844);d=ii(d,a,b,c,x[7],10,1126891415);c=ii(c,d,a,b,x[14],15,-1416354905);b=ii(b,c,d,a,x[5],21,-57434055);
    a=ii(a,b,c,d,x[12],6,1700485571);d=ii(d,a,b,c,x[3],10,-1894986606);c=ii(c,d,a,b,x[10],15,-1051523);b=ii(b,c,d,a,x[1],21,-2054922799);
    a=ii(a,b,c,d,x[8],6,1873313359);d=ii(d,a,b,c,x[15],10,-30611744);c=ii(c,d,a,b,x[6],15,-1560198380);b=ii(b,c,d,a,x[13],21,1309151649);
    a=ii(a,b,c,d,x[4],6,-145523070);d=ii(d,a,b,c,x[11],10,-1120210379);c=ii(c,d,a,b,x[2],15,718787259);b=ii(b,c,d,a,x[9],21,-343485551);
    state[0]=(state[0]+a)|0; state[1]=(state[1]+b)|0; state[2]=(state[2]+c)|0; state[3]=(state[3]+d)|0;
  }
  var hex = "0123456789abcdef", out = "";
  for (i = 0; i < 4; i++) {
    for (var j = 0; j < 4; j++) {
      out += hex.charAt((state[i] >> (j * 8 + 4)) & 15) + hex.charAt((state[i] >> (j * 8)) & 15);
    }
  }
  return out;
}

var B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function bytesToBase64(bytes) {
  var out = "", i = 0;
  while (i < bytes.length) {
    var b1 = bytes[i++];
    var hasB2 = i < bytes.length;
    var b2 = hasB2 ? bytes[i++] : 0;
    var hasB3 = i < bytes.length;
    var b3 = hasB3 ? bytes[i++] : 0;
    var trip = (b1 << 16) | (b2 << 8) | b3;
    out += B64_CHARS.charAt((trip >> 18) & 63);
    out += B64_CHARS.charAt((trip >> 12) & 63);
    out += hasB2 ? B64_CHARS.charAt((trip >> 6) & 63) : "=";
    out += hasB3 ? B64_CHARS.charAt(trip & 63) : "=";
  }
  return out;
}

function base64ToBytes(b64) {
  var clean = String(b64 || "").replace(/[^A-Za-z0-9+/=]/g, "");
  var bytes = [], i = 0;
  while (i < clean.length) {
    var e1 = B64_CHARS.indexOf(clean.charAt(i++));
    var e2 = B64_CHARS.indexOf(clean.charAt(i++));
    var c3 = clean.charAt(i++), c4 = clean.charAt(i++);
    var e3 = c3 === "=" ? 0 : B64_CHARS.indexOf(c3);
    var e4 = c4 === "=" ? 0 : B64_CHARS.indexOf(c4);
    var trip = (e1 << 18) | (e2 << 12) | (e3 << 6) | e4;
    bytes.push((trip >> 16) & 255);
    if (c3 !== "=") bytes.push((trip >> 8) & 255);
    if (c4 !== "=") bytes.push(trip & 255);
  }
  return bytes;
}

function strToBytes(s) {
  var arr = [];
  for (var i = 0; i < s.length; i++) arr.push(s.charCodeAt(i) & 255);
  return arr;
}

function bytesToStr(arr) {
  var s = "";
  for (var i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i] & 255);
  return s;
}

function m115GetKey(len, key) {
  if (key) {
    var res = [];
    for (var i = 0; i < len; i++) {
      res.push(((key[i] + G_KTS[len * i]) & 255) ^ G_KTS[len * (len - 1 - i)]);
    }
    return res;
  }
  return len === 12 ? G_KEY_L.slice() : G_KEY_S.slice();
}

function xor115Enc(src, key) {
  var srclen = src.length, keylen = key.length, mod4 = srclen % 4, ret = [];
  for (var i = 0; i < mod4; i++) ret.push(src[i] ^ key[i % keylen]);
  for (var j = mod4; j < srclen; j++) ret.push(src[j] ^ key[(j - mod4) % keylen]);
  return ret;
}

function m115SymEncode(src, key1, key2) {
  var k1 = m115GetKey(4, key1);
  var k2 = m115GetKey(12, key2);
  var ret = xor115Enc(src, k1);
  ret.reverse();
  return xor115Enc(ret, k2);
}

function m115SymDecode(src, key1, key2) {
  var k1 = m115GetKey(4, key1);
  var k2 = m115GetKey(12, key2);
  var ret = xor115Enc(src, k2);
  ret.reverse();
  return xor115Enc(ret, k1);
}

function rsaEncryptBlock(blockBytes) {
  var padLen = 128 - 3 - blockBytes.length;
  var padded = [0, 2];
  for (var i = 0; i < padLen; i++) padded.push(Math.floor(Math.random() * 254) + 1);
  padded.push(0);
  for (var j = 0; j < blockBytes.length; j++) padded.push(blockBytes[j]);
  var hex = "";
  for (var k = 0; k < padded.length; k++) hex += ("0" + padded[k].toString(16)).slice(-2);
  var c = modPow(BigInt("0x" + hex), RSA_E, RSA_N);
  var outHex = c.toString(16);
  while (outHex.length < 256) outHex = "0" + outHex;
  var out = [];
  for (var m = 0; m < 256; m += 2) out.push(parseInt(outHex.substr(m, 2), 16));
  return out;
}

function rsaDecryptBlock(blockBytes) {
  var hex = "";
  for (var k = 0; k < blockBytes.length; k++) hex += ("0" + blockBytes[k].toString(16)).slice(-2);
  var m = modPow(BigInt("0x" + hex), RSA_E, RSA_N);
  var outHex = m.toString(16);
  if (outHex.length % 2 !== 0) outHex = "0" + outHex;
  var out = [];
  for (var i = 0; i < outHex.length; i += 2) out.push(parseInt(outHex.substr(i, 2), 16));
  var sep = out.indexOf(0, 1);
  return sep >= 0 ? out.slice(sep + 1) : out;
}

function m115Encode(srcStr, tm) {
  var key = strToBytes(md5Hex("!@###@#" + tm + "DFDR@#@#"));
  var tmp = m115SymEncode(strToBytes(srcStr), key, null);
  var payload = key.slice(0, 16).concat(tmp);
  var enc = [];
  var m = 117;
  for (var i = 0; i < payload.length; i += m) {
    enc = enc.concat(rsaEncryptBlock(payload.slice(i, i + m)));
  }
  return { data: bytesToBase64(enc), key: key };
}

function m115Decode(b64Str, key) {
  var raw = base64ToBytes(b64Str);
  var dec = [];
  for (var i = 0; i < raw.length; i += 128) {
    dec = dec.concat(rsaDecryptBlock(raw.slice(i, i + 128)));
  }
  var key2 = dec.slice(0, 16);
  var body = dec.slice(16);
  return bytesToStr(m115SymDecode(body, key, key2));
}

// ==================== 业务工具函数 ====================
function getTier(params) {
  var key = (params && params.searchTier) || "balanced";
  return TIER_CONFIG[key] || TIER_CONFIG.balanced;
}

function getTimeoutMs(params) {
  var sec = Number(params && params.matchTimeout);
  if (sec > 0 && sec <= 120) return sec * 1000;
  return 15000;
}

function requireCookie(params) {
  var c = String((params && params.cookie) || "").trim();
  if (!c) throw new Error("请先在模块设置中填入 115 Cookie");
  return c;
}

async function apiGet(url, cookie, timeoutMs) {
  var headers = Object.assign({}, BASE_HEADERS, { Cookie: cookie });
  var res = await Widget.http.get(url, { headers: headers, timeout: timeoutMs || 15000 });
  var data = res && res.data !== undefined ? res.data : res;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch (e) {}
  }
  return data;
}

async function apiPostForm(url, cookie, bodyStr, timeoutMs) {
  var headers = Object.assign({}, BASE_HEADERS, {
    Cookie: cookie,
    "Content-Type": "application/x-www-form-urlencoded"
  });
  var res = await Widget.http.post(url, bodyStr, { headers: headers, timeout: timeoutMs || 15000 });
  var data = res && res.data !== undefined ? res.data : res;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch (e) {}
  }
  return data;
}


async function getProApiDownloadUrl(cookie, pickcode, timeoutMs) {
  try {
    var tm = Math.floor(Date.now() / 1000);
    var enc = m115Encode(JSON.stringify({ pickcode: pickcode }), tm);
    var url = "https://proapi.115.com/app/chrome/downurl?t=" + tm;
    var json = await apiPostForm(url, cookie, "data=" + encodeURIComponent(enc.data), timeoutMs);
    if (!json || !json.state || !json.data) return "";
    var decodedStr = m115Decode(json.data, enc.key);
    var decoded = JSON.parse(decodedStr);
    var keys = Object.keys(decoded || {});
    if (keys.length === 0) return "";
    var entry = decoded[keys[0]];
    if (entry && entry.url && entry.url.url) return String(entry.url.url);
  } catch (e) {
    console.warn("[115-proapi] failed:", e && e.message ? e.message : e);
  }
  return "";
}

async function getRawDownloadUrl(cookie, pickcode, timeoutMs) {
  var proUrl = await getProApiDownloadUrl(cookie, pickcode, timeoutMs);
  if (proUrl) return proUrl;

  try {
    var url = "https://webapi.115.com/files/download?pickcode=" + encodeURIComponent(pickcode);
    var data = await apiGet(url, cookie, timeoutMs);
    if (data && data.file_url) return String(data.file_url);
  } catch (e) {}
  return "";
}

function getMasterM3u8Url(pickcode) {
  return "https://115.com/api/video/m3u8/" + encodeURIComponent(pickcode) + ".m3u8";
}

async function getBestPlayback(cookie, pickcode, playMode, timeoutMs) {
  if (playMode !== "hls") {
    var rawUrl = await getRawDownloadUrl(cookie, pickcode, timeoutMs);
    if (rawUrl) return { url: rawUrl, label: "proapi 原画直链" };
  }
  return { url: getMasterM3u8Url(pickcode), label: "HLS主列表" };
}

var _autoTempCidCache = "";
var _lastCleanMs = 0;

async function getOrCreateTempCid(cookie, rawCid, timeoutMs) {
  var cid = String(rawCid || "").trim();
  if (cid && cid !== "0") return cid;
  if (_autoTempCidCache) return _autoTempCidCache;
  try {
    var listUrl = "https://webapi.115.com/files?aid=1&cid=0&o=user_ptime&asc=0&offset=0&show_dir=1&limit=100&format=json";
    var data = await apiGet(listUrl, cookie, timeoutMs);
    var rows = (data && Array.isArray(data.data)) ? data.data : [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (!r.fid && r.cid && String(r.n || "") === "Rex临时转存") {
        _autoTempCidCache = String(r.cid);
        return _autoTempCidCache;
      }
    }
    var addData = await apiPostForm("https://webapi.115.com/files/add", cookie, "pid=0&cname=" + encodeURIComponent("Rex临时转存"), timeoutMs);
    if (addData && addData.cid) {
      _autoTempCidCache = String(addData.cid);
      return _autoTempCidCache;
    }
  } catch (e) {}
  return "";
}

async function maybeAutoClean(params, cookie, timeoutMs) {
  try {
    if (!params || params.autoClean === "off") return;
    var nowMs = Date.now();
    if (_lastCleanMs > 0 && (nowMs - _lastCleanMs) < 900000) return;
    _lastCleanMs = nowMs;
    var cleanCid = await getOrCreateTempCid(cookie, params.cleanCid, timeoutMs);
    if (!cleanCid || cleanCid === "0") return;

    var url = "https://webapi.115.com/files?aid=1&cid=" + encodeURIComponent(cleanCid) +
      "&o=user_ptime&asc=1&offset=0&show_dir=1&limit=100&format=json";
    var data = await apiGet(url, cookie, timeoutMs);
    var rows = (data && Array.isArray(data.data)) ? data.data : [];
    if (rows.length === 0) return;

    var nowSec = Math.floor(Date.now() / 1000);
    var expireSec = 2 * 3600;
    var fids = [];

    for (var i = 0; i < rows.length; i++) {
      var it = rows[i];
      var ts = Number(it.te || it.tp || it.t || 0);
      if (!ts || (nowSec - ts) < expireSec) continue;
      var id = it.fid || it.cid;
      if (id) fids.push(String(id));
    }

    if (fids.length > 0) {
      var parts = ["pid=" + encodeURIComponent(cleanCid)];
      for (var j = 0; j < fids.length; j++) {
        parts.push("fid[" + j + "]=" + encodeURIComponent(fids[j]));
      }
      await apiPostForm("https://webapi.115.com/rb/delete", cookie, parts.join("&"), timeoutMs);
    }

    if (params.emptyRecycle === "on" && fids.length > 0) {
      await apiPostForm("https://webapi.115.com/rb/clean", cookie, "password=", timeoutMs);
    }
  } catch (e) {
    console.warn("[115-browser] autoClean skipped:", e && e.message ? e.message : e);
  }
}

async function loadList(params) {
  params = params || {};
  var cookie = requireCookie(params);
  var timeoutMs = getTimeoutMs(params);
  await maybeAutoClean(params, cookie, timeoutMs);

  var cid = String(params.cid || "0").trim() || "0";
  var pg = Math.max(1, Number(params.pg || 1));
  var limit = 50;
  var offset = (pg - 1) * limit;
  var playMode = params.playMode || "raw";
  var playerEngine = params.playerEngine === "system" ? "system" : "app";

  var url = "https://webapi.115.com/files?aid=1&cid=" + encodeURIComponent(cid) +
    "&o=user_ptime&asc=0&offset=" + offset + "&show_dir=1&limit=" + limit + "&format=json";
  var data = await apiGet(url, cookie, timeoutMs);
  var rows = (data && Array.isArray(data.data)) ? data.data : [];

  var items = [];
  for (var i = 0; i < rows.length; i++) {
    var it = rows[i];
    var isDir = !it.pc && (it.cid && it.fid === undefined || it.fc !== undefined || !it.sha);
    var name = String(it.n || "");
    if (!name) continue;

    if (isDir) {
      items.push({
        id: "dir_" + String(it.cid),
        type: "link",
        title: "📁 " + name,
        description: "115 文件夹 · 点击展开视频列表",
        link: JSON.stringify({ kind: "dir", cid: String(it.cid), name: name, cookie: cookie, playMode: playMode, playerEngine: playerEngine, timeoutMs: timeoutMs })
      });
    } else if (VIDEO_EXT_RE.test(name) && it.pc) {
      items.push({
        id: String(it.pc),
        type: "link",
        title: name,
        description: "115 视频 · " + formatSize(it.s),
        link: JSON.stringify({ kind: "file", pc: String(it.pc), name: name, size: it.s || 0, cookie: cookie, playMode: playMode, playerEngine: playerEngine, timeoutMs: timeoutMs })
      });
    }
  }
  return items;
}

async function search(params) {
  params = params || {};
  var cookie = requireCookie(params);
  var timeoutMs = getTimeoutMs(params);
  await maybeAutoClean(params, cookie, timeoutMs);

  var kw = String(params.keyword || "").trim();
  if (!kw) return [];
  var pg = Math.max(1, Number(params.pg || 1));
  var limit = 30;
  var offset = (pg - 1) * limit;
  var playMode = params.playMode || "raw";
  var playerEngine = params.playerEngine === "system" ? "system" : "app";

  var url = "https://webapi.115.com/files/search?search_value=" + encodeURIComponent(kw) +
    "&limit=" + limit + "&offset=" + offset + "&format=json";
  var data = await apiGet(url, cookie, timeoutMs);
  var rows = (data && Array.isArray(data.data)) ? data.data : [];

  var items = [];
  for (var i = 0; i < rows.length; i++) {
    var it = rows[i];
    var name = String(it.n || "");
    if (!it.pc || !VIDEO_EXT_RE.test(name)) continue;
    items.push({
      id: String(it.pc),
      type: "link",
      title: name,
      description: "115 搜索 · " + formatSize(it.s),
      link: JSON.stringify({ kind: "file", pc: String(it.pc), name: name, size: it.s || 0, cookie: cookie, playMode: playMode, playerEngine: playerEngine, timeoutMs: timeoutMs })
    });
  }
  return items;
}

async function loadDetail(link) {
  var payload = typeof link === "string" ? JSON.parse(link) : link;
  var cookie = payload.cookie;
  var playMode = payload.playMode || "raw";
  var playerEngine = payload.playerEngine === "system" ? "system" : "app";
  var timeoutMs = payload.timeoutMs || 15000;
  var headers = Object.assign({}, BASE_HEADERS, { Cookie: cookie });

  if (payload.kind === "dir") {
    var url = "https://webapi.115.com/files?aid=1&cid=" + encodeURIComponent(payload.cid) +
      "&o=file_name&asc=1&offset=0&show_dir=0&limit=100&format=json";
    var data = await apiGet(url, cookie, timeoutMs);
    var rows = (data && Array.isArray(data.data)) ? data.data : [];
    var episodes = [];
    for (var i = 0; i < rows.length; i++) {
      var it = rows[i];
      var name = String(it.n || "");
      if (!it.pc || !VIDEO_EXT_RE.test(name)) continue;
      var pb = null;
      try { pb = await getBestPlayback(cookie, it.pc, playMode, timeoutMs); } catch (e) {}
      if (pb && pb.url) {
        episodes.push({
          id: String(it.pc),
          type: "url",
          title: name,
          videoUrl: pb.url,
          playerType: playerEngine,
          customHeaders: headers
        });
      }
    }
    return {
      id: "dir_" + String(payload.cid),
      type: "url",
      title: payload.name || "115 文件夹",
      description: "共 " + episodes.length + " 个可播视频",
      videoUrl: episodes[0] ? episodes[0].videoUrl : "",
      playerType: playerEngine,
      customHeaders: headers,
      episodeItems: episodes
    };
  }

  var pbSingle = await getBestPlayback(cookie, payload.pc, playMode, timeoutMs);
  return {
    id: String(payload.pc),
    type: "url",
    title: payload.name || "115 视频",
    description: formatSize(payload.size) + (pbSingle ? (" · " + pbSingle.label) : ""),
    videoUrl: pbSingle ? pbSingle.url : "",
    playerType: playerEngine,
    customHeaders: headers
  };
}

async function getFolderNameCached(cookie, cid, cache, timeoutMs) {
  if (!cid || cid === "0") return "";
  if (cache[cid] !== undefined) return cache[cid];
  try {
    var url = "https://webapi.115.com/files/get_info?cid=" + encodeURIComponent(cid);
    var data = await apiGet(url, cookie, timeoutMs);
    var name = (data && (data.file_name || data.name || (data.data && (data.data.file_name || data.data.name)))) || "";
    cache[cid] = String(name).trim();
    return cache[cid];
  } catch (e) {
    cache[cid] = "";
    return "";
  }
}

function pad2(n) {
  var num = Number(n);
  return num < 10 ? ("0" + num) : String(num);
}

function normalizeNetMatch(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[！!？?：:·\-—（）()《》【】\[\]「」『』""''.\s_]+/g, "");
}

function matchesAnyTitle(filename, targetTitles) {
  var normFile = normalizeNetMatch(filename);
  if (!normFile) return false;
  for (var i = 0; i < targetTitles.length; i++) {
    var nt = normalizeNetMatch(targetTitles[i]);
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

function scoreCandidate(name, qualityPref, dvPolicy, season, episode) {
  var lower = String(name || "").toLowerCase();
  var s = 0;
  if (lower.indexOf("2160") !== -1 || lower.indexOf("4k") !== -1) s += (qualityPref === "1080P" ? 5 : 20);
  else if (lower.indexOf("1080") !== -1) s += (qualityPref === "1080P" ? 20 : 10);
  if (lower.indexOf("remux") !== -1 || lower.indexOf("bluray") !== -1) s += 8;
  if (lower.indexOf("hdr") !== -1) s += 6;

  if (episode > 0) {
    var ep2 = pad2(episode);
    var s2 = season > 0 ? pad2(season) : "";
    var exactSe = s2 ? new RegExp("s0*" + Number(season) + "[._\\- ]*e0*" + Number(episode) + "(?!\\d)", "i") : null;
    var epOnly = new RegExp("(?:^|[^0-9a-z])e0*" + Number(episode) + "(?!\\d)|第\\s*0*" + Number(episode) + "\\s*[集期]", "i");
    if (exactSe && exactSe.test(lower)) s += 60;
    else if (epOnly.test(lower)) s += 40;
    else s -= 50;
  }

  var isDv = /(?:^|[\s.\-_\[])(dv|dovi|dolby\.?vision)(?:$|[\s.\-_\]])/i.test(lower);
  var hasHdr = /hdr/i.test(lower);
  if (dvPolicy !== "allow" && isDv && !hasHdr) {
    s -= 30;
  }
  return s;
}

async function search115Files(cookie, keyword, limit, timeoutMs) {
  var url = "https://webapi.115.com/files/search?search_value=" + encodeURIComponent(keyword) +
    "&limit=" + (limit || 50) + "&offset=0&format=json";
  var data = await apiGet(url, cookie, timeoutMs);
  return (data && Array.isArray(data.data)) ? data.data : [];
}

function cleanSearchTitle(t) {
  return String(t || "")
    .replace(/[！!？?：:·\-—（）()《》【】\[\]「」『』""'']+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchTmdbTitles(params) {
  var out = [];
  try {
    if (typeof Widget === "undefined" || !Widget.tmdb) return out;
    var rawId = params.tmdbId || "";
    var inferredKind = "";
    if (!rawId && params.id) {
      var sid = String(params.id);
      var m = sid.match(/^(tv|movie)[.:](\d+)$/i);
      if (m) {
        inferredKind = m[1].toLowerCase();
        rawId = m[2];
      } else if (/^\d+$/.test(sid)) {
        rawId = sid;
      }
    }
    var info = null;
    if (rawId) {
      var kind = inferredKind || ((params.type === "tv" || Number(params.season) > 0 || Number(params.episode) > 0) ? "tv" : "movie");
      var res = null;
      var transRes = null;
      var pair = await Promise.all([
        Widget.tmdb.get(kind + "/" + encodeURIComponent(rawId) + "?language=zh-CN", { params: { language: "zh-CN" } }).catch(function () { return null; }),
        Widget.tmdb.get(kind + "/" + encodeURIComponent(rawId) + "/translations").catch(function () { return null; })
      ]);
      res = pair[0];
      transRes = pair[1];
      if (!res) {
        try { res = await Widget.tmdb.get(kind + "/" + encodeURIComponent(rawId)); } catch (e2) {}
      }
      info = (res && res.data) ? res.data : res;
      var tdata = (transRes && transRes.data) ? transRes.data : transRes;
      var tlist = (tdata && Array.isArray(tdata.translations)) ? tdata.translations : [];
      var zhCN = [];
      var zhOther = [];
      for (var ti = 0; ti < tlist.length; ti++) {
        var tr = tlist[ti];
        if (tr && tr.iso_639_1 === "zh" && tr.data) {
          var zhName = tr.data.title || tr.data.name || "";
          if (zhName) {
            if (tr.iso_3166_1 === "CN") zhCN.push(zhName);
            else zhOther.push(zhName);
          }
        }
      }
      out = out.concat(zhCN).concat(zhOther);
    } else if (params.imdbId) {
      try {
        var fres = await Widget.tmdb.get("find/" + encodeURIComponent(params.imdbId), { params: { external_source: "imdb_id", language: "zh-CN" } });
        var fdata = (fres && fres.data) ? fres.data : fres;
        if (fdata) {
          info = (fdata.tv_results && fdata.tv_results[0]) || (fdata.movie_results && fdata.movie_results[0]) || null;
        }
      } catch (e3) {}
    }
    if (info) {
      if (info.title) out.push(info.title);
      if (info.name) out.push(info.name);
      if (info.original_title) out.push(info.original_title);
      if (info.original_name) out.push(info.original_name);
    }
  } catch (e) {}
  return out;
}

async function searchTgChannels115(channelsStr, keyword, timeoutMs) {
  var out = [];
  var seen = {};
  try {
    var list = String(channelsStr || "QukanMovie,Channel_Shares_115,taoxgzy,Lsp115")
      .split(/[,，\s]+/)
      .map(function (s) { return s.replace(/^@/, "").replace(/^https?:\/\/t\.me\/(?:s\/)?/i, "").trim(); })
      .filter(Boolean)
      .slice(0, 6);
    if (list.length === 0 || !keyword) return out;

    var ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15";
    var pages = await Promise.all(list.map(function (ch) {
      var u = "https://t.me/s/" + encodeURIComponent(ch) + "?q=" + encodeURIComponent(keyword);
      return Widget.http.get(u, {
        headers: { "User-Agent": ua },
        timeout: timeoutMs || 15000
      }).then(function (res) {
        return res && res.data !== undefined ? String(res.data) : String(res || "");
      }).catch(function () { return ""; });
    }));

    var re115 = /https?:\/\/(?:115\.com|115cdn\.com|anxia\.com)\/s\/[A-Za-z0-9]+(?:\?password=[A-Za-z0-9]+)?/gi;
    var reTelegraph = /https?:\/\/telegra\.ph\/[^\s"'<>]+/gi;
    var telegraphUrls = [];
    var seenTg = {};

    function collect115(html) {
      if (!html) return;
      var matches = html.match(re115) || [];
      for (var j = 0; j < matches.length; j++) {
        var link = matches[j].replace(/&amp;/g, "&");
        if (!seen[link]) {
          seen[link] = true;
          out.push({ url: link, password: "" });
        }
      }
    }

    for (var i = 0; i < pages.length; i++) {
      var html = pages[i];
      if (!html) continue;
      collect115(html);
      var tgMatches = html.match(reTelegraph) || [];
      for (var k = 0; k < tgMatches.length; k++) {
        var tu = tgMatches[k].replace(/&amp;/g, "&");
        if (!seenTg[tu] && telegraphUrls.length < 4) {
          seenTg[tu] = true;
          telegraphUrls.push(tu);
        }
      }
    }

    if (telegraphUrls.length > 0 && out.length < 6) {
      var tgPages = await Promise.all(telegraphUrls.map(function (tu) {
        return Widget.http.get(tu, {
          headers: { "User-Agent": ua },
          timeout: timeoutMs || 15000
        }).then(function (res) {
          return res && res.data !== undefined ? String(res.data) : String(res || "");
        }).catch(function () { return ""; });
      }));
      for (var t = 0; t < tgPages.length; t++) {
        collect115(tgPages[t]);
      }
    }
  } catch (e) {}
  return out;
}

var PANSOU_CACHE = {};
var SNAP_CACHE = {};
var MEM_CACHE_TTL_MS = 10 * 60 * 1000;

function getMemCache(store, key) {
  var hit = store[key];
  if (!hit) return null;
  if (Date.now() - hit.ts > MEM_CACHE_TTL_MS) {
    delete store[key];
    return null;
  }
  return hit.val;
}

function setMemCache(store, key, val) {
  store[key] = { ts: Date.now(), val: val };
}

async function searchPanSou115(pansouUrl, keyword, timeoutMs) {
  try {
    if (!pansouUrl || !keyword) return [];
    var cacheKey = pansouUrl + "|" + keyword;
    var cached = getMemCache(PANSOU_CACHE, cacheKey);
    if (cached) return cached;
    var isHaosouku = pansouUrl.indexOf("haosouku.com") !== -1;
    var res;
    if (isHaosouku) {
      var sep = pansouUrl.indexOf("?") === -1 ? "?" : "&";
      var getUrl = pansouUrl + sep + "kw=" + encodeURIComponent(keyword) + "&pan=115";
      res = await Widget.http.get(getUrl, {
        headers: { "User-Agent": BASE_HEADERS["User-Agent"], "Accept": "application/json" },
        timeout: timeoutMs || 4500
      });
    } else {
      var headers = {
        "User-Agent": BASE_HEADERS["User-Agent"],
        "Content-Type": "application/json",
        "Accept": "application/json"
      };
      var body = JSON.stringify({ kw: keyword, res: "merge", cloud_types: ["115"] });
      res = await Widget.http.post(pansouUrl, body, { headers: headers, timeout: timeoutMs || 4500 });
    }
    var data = res && res.data !== undefined ? res.data : res;
    if (typeof data === "string") {
      try { data = JSON.parse(data); } catch (e) { return []; }
    }
    var merged = data && data.data && data.data.merged_by_type ? data.data.merged_by_type : {};
    var list = Array.isArray(merged["115"]) ? merged["115"] : [];
    if (list.length > 0) setMemCache(PANSOU_CACHE, cacheKey, list);
    return list;
  } catch (e) {
    return [];
  }
}

function parse115ShareUrl(rawUrl, fallbackPwd) {
  var u = String(rawUrl || "");
  var m = u.match(/\/s\/([A-Za-z0-9]+)/);
  if (!m) return null;
  var pwdMatch = u.match(/[?&]password=([A-Za-z0-9]+)/i);
  return {
    shareCode: m[1],
    receiveCode: (pwdMatch && pwdMatch[1]) ? pwdMatch[1] : String(fallbackPwd || "")
  };
}

async function collectShareVideos(cookie, shareCode, receiveCode, cid, depth, timeoutMs, episode, parentName) {
  var snapCacheKey = shareCode + "|" + (episode > 0 && episode <= 50 ? "asc" : "def");
  if (depth === 0) {
    var cachedSnap = getMemCache(SNAP_CACHE, snapCacheKey);
    if (cachedSnap) return cachedSnap;
  }
  var videos = [];
  var userId = "";
  if (depth > 2) return { videos: videos, userId: userId };
  var sortQuery = (episode > 0 && episode <= 50) ? "&o=file_name&asc=1" : "";
  var baseUrl = "https://webapi.115.com/share/snap?share_code=" + encodeURIComponent(shareCode) +
    "&receive_code=" + encodeURIComponent(receiveCode) +
    (cid ? ("&cid=" + encodeURIComponent(cid)) : "") + sortQuery;
  var snap = await apiGet(baseUrl + "&offset=0&limit=200", cookie, timeoutMs);
  if (snap && snap.data && snap.data.userinfo && snap.data.userinfo.user_id) {
    userId = String(snap.data.userinfo.user_id);
  }
  var totalCount = Number((snap && snap.data && snap.data.count) || 0);
  var list = (snap && snap.data && Array.isArray(snap.data.list)) ? snap.data.list : [];
  var folders = [];
  var hasMatchedEp = false;
  var ingestList = function (items) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var name = String(it.n || "");
      if (VIDEO_EXT_RE.test(name) && it.fid) {
        videos.push({ fid: String(it.fid), name: name, size: Number(it.s || 0), folderName: parentName || "" });
        if (episode > 0 && matchesRequestedEpisode(name, 0, episode)) hasMatchedEp = true;
      } else if (!it.fid && it.cid) {
        folders.push({ cid: String(it.cid), name: name });
      }
    }
  };
  ingestList(list);
  if (totalCount > 200 && list.length >= 200 && !(episode > 0 && hasMatchedEp)) {
    var pageOffsets = [];
    for (var off = 200; off < Math.min(totalCount, 1000); off += 200) pageOffsets.push(off);
    var extraSnaps = await Promise.all(pageOffsets.map(function (offVal) {
      return apiGet(baseUrl + "&offset=" + offVal + "&limit=200", cookie, timeoutMs).catch(function () { return null; });
    }));
    for (var p = 0; p < extraSnaps.length; p++) {
      var elist = (extraSnaps[p] && extraSnaps[p].data && Array.isArray(extraSnaps[p].data.list)) ? extraSnaps[p].data.list : [];
      ingestList(elist);
    }
  }
  if (folders.length > 0 && depth < 2 && !(episode > 0 && hasMatchedEp)) {
    var subLists = await Promise.all(folders.slice(0, 6).map(function (fobj) {
      var nextParent = ((parentName || "") + " " + (fobj.name || "")).trim();
      return collectShareVideos(cookie, shareCode, receiveCode, fobj.cid, depth + 1, timeoutMs, episode, nextParent).catch(function () { return { videos: [], userId: "" }; });
    }));
    for (var s = 0; s < subLists.length; s++) {
      videos = videos.concat(subLists[s].videos || []);
      if (!userId && subLists[s].userId) userId = subLists[s].userId;
    }
  }
  var resObj = { videos: videos, userId: userId };
  if (depth === 0 && videos.length > 0) {
    setMemCache(SNAP_CACHE, snapCacheKey, resObj);
  }
  return resObj;
}

function scoreShareNote(note, season, episode) {
  var n = String(note || "").toUpperCase();
  var s = 0;
  if (episode > 0) {
    var ep = Number(episode);
    var ep2 = pad2(ep);
    var s2 = pad2(season > 0 ? season : 1);
    var isRangeOrPack = n.indexOf("全") !== -1 || n.indexOf("合集") !== -1 || n.indexOf("更至") !== -1 || /E\d+\s*[-~～]\s*E?\d+/.test(n) || /\d+\s*[-~～ ]\s*\d+\s*集/.test(n);
    if (n.indexOf("S" + s2 + "E" + ep2) !== -1 || new RegExp("(?:^|[^A-Z0-9])E(?:P)?0*" + ep + "(?!\\d)").test(n) || n.indexOf("第" + ep + "集") !== -1) {
      s += 50;
    } else if (isRangeOrPack) {
      s += 35;
    } else if (/S\d+E\d+/.test(n)) {
      s -= 30;
    }
  }
  if (n.indexOf("4K") !== -1 || n.indexOf("2160") !== -1) s += 10;
  return s;
}

async function saveAndResolve115Share(cookie, shareItem, targetCid, qualityPref, dvPolicy, season, episode, playMode, playerEngine, timeoutMs, targetTitles, runtimeSec) {
  try {
    var parsed = parse115ShareUrl(shareItem.url, shareItem.password);
    if (!parsed || !targetCid || targetCid === "0") return { _failReason: "bad_url" };

    var collected = await collectShareVideos(cookie, parsed.shareCode, parsed.receiveCode, "", 0, timeoutMs, episode, "");
    var rawVideos = collected.videos || [];
    var shareUserId = collected.userId || "";
    if (rawVideos.length === 0) return { _failReason: "snap_0" };

    var noteMatchesTitle = Boolean(shareItem && shareItem.note && targetTitles && targetTitles.length > 0 && matchesAnyTitle(shareItem.note, targetTitles));
    var videos = [];
    for (var i = 0; i < rawVideos.length; i++) {
      var v = rawVideos[i];
      if (!noteMatchesTitle && targetTitles && targetTitles.length > 0 && !matchesAnyTitle(v.name + " " + (v.folderName || ""), targetTitles)) continue;
      if (!(episode > 0) && /s\d+e\d+|第\s*\d+\s*[集期话話]/i.test(v.name)) continue;
      videos.push({
        fid: v.fid,
        name: v.name,
        folderName: v.folderName || "",
        size: v.size,
        score: scoreCandidate(v.name, qualityPref, dvPolicy, season, episode)
      });
    }
    if (videos.length === 0) return { _failReason: "title_mismatch" };
    videos.sort(function (a, b) { return b.score - a.score; });
    var picked = videos[0];
    if (episode > 0 && !matchesRequestedEpisode(picked.name, season, episode)) return { _failReason: "ep_mismatch:" + picked.name.slice(0, 25) };

    var recvBody = "share_code=" + encodeURIComponent(parsed.shareCode) +
      "&receive_code=" + encodeURIComponent(parsed.receiveCode) +
      "&file_id=" + encodeURIComponent(picked.fid) +
      "&cid=" + encodeURIComponent(targetCid) +
      (shareUserId ? ("&user_id=" + encodeURIComponent(shareUserId)) : "");
    var recvRes = await apiPostForm("https://webapi.115.com/share/receive", cookie, recvBody, timeoutMs);

    var listUrl = "https://webapi.115.com/files?aid=1&cid=" + encodeURIComponent(targetCid) +
      "&o=user_ptime&asc=0&offset=0&show_dir=0&limit=20&format=json";
    var dirData = await apiGet(listUrl, cookie, timeoutMs);
    var dirRows = (dirData && Array.isArray(dirData.data)) ? dirData.data : [];
    var savedPc = "";
    for (var j = 0; j < dirRows.length; j++) {
      if (String(dirRows[j].n || "") === picked.name && dirRows[j].pc) {
        savedPc = String(dirRows[j].pc);
        break;
      }
    }
    if (!savedPc && dirRows.length > 0 && dirRows[0].pc) {
      savedPc = String(dirRows[0].pc);
    }
    if (!savedPc) return { _debugFail: true, share: parsed.shareCode, picked: picked.name, recv: recvRes };

    var pb = await getBestPlayback(cookie, savedPc, playMode, timeoutMs);
    if (!pb || !pb.url) return { _failReason: "no_pb:" + savedPc };

    var displayName = picked.name;
    var ctxTag = String((picked.folderName || "") + " " + (shareItem && shareItem.note || ""));
    if (!/(?:2160p|4k|uhd|1080p|720p)/i.test(displayName)) {
      if (/(?:2160p|4k|uhd)/i.test(ctxTag)) displayName = displayName.replace(/(\.[^.]+)$/, ".2160p$1");
      else if (/1080p/i.test(ctxTag)) displayName = displayName.replace(/(\.[^.]+)$/, ".1080p$1");
    }

    return {
      name: displayName,
      description: "115 · 全网转存 · " + pb.label + formatMediaMetaSuffix(displayName, picked.size, runtimeSec),
      url: pb.url,
      playerType: playerEngine,
      customHeaders: Object.assign({}, BASE_HEADERS, { Cookie: cookie }),
      _size: picked.size || 0
    };
  } catch (e) {
    return { _failReason: "err:" + (e && e.message ? e.message : String(e)) };
  }
}

function formatMediaMetaSuffix(filename, sizeBytes, runtimeSec) {
  var parts = [];
  if (sizeBytes > 0) parts.push(formatSize(sizeBytes));
  if (sizeBytes > 0 && runtimeSec > 0) {
    var mbps = (sizeBytes * 8) / (runtimeSec * 1000000);
    if (mbps > 0 && mbps < 500) parts.push("~" + mbps.toFixed(2) + "Mbps");
  }
  var fpsMatch = String(filename || "").match(/(?:^|[^0-9])(24|25|30|48|50|60|120)\s*(?:fps|帧|hz)(?![0-9a-z])/i);
  if (fpsMatch) parts.push(fpsMatch[1] + " fps");
  return parts.length > 0 ? (" · " + parts.join(" · ")) : "";
}

async function buildStreamSources(cookie, file, playMode, playerEngine, timeoutMs, runtimeSec) {
  if (!file || !file.pickcode) return [];
  var out = [];
  var filename = file.filename || "115-video";
  var metaSuffix = formatMediaMetaSuffix(filename, file.size, runtimeSec);
  var headers = Object.assign({}, BASE_HEADERS, { Cookie: cookie });

  if (playMode !== "hls") {
    try {
      var proUrl = await getProApiDownloadUrl(cookie, file.pickcode, timeoutMs || 10000);
      if (proUrl) {
        out.push({
          name: filename,
          description: "115 · proapi 原画直链" + metaSuffix,
          url: proUrl,
          playerType: playerEngine || "app",
          customHeaders: headers
        });
        return out;
      }
    } catch (e) {}
  }

  try {
    var masterText = await getMasterM3u8Text(cookie, file.pickcode);
    if (masterText) {
      var masterUrl = "https://115.com/api/video/m3u8/" + encodeURIComponent(file.pickcode) + ".m3u8";
      out.push({
        name: filename,
        description: "115 · HLS主列表(含音轨)" + metaSuffix,
        url: masterUrl,
        playerType: playerEngine || "app",
        customHeaders: headers
      });
    }
  } catch (e) {}
  return out;
}

async function fetchTmdbTitlesCompat(params) {
  var out = [];
  try {
    if (typeof Widget === "undefined" || !Widget.tmdb || typeof Widget.tmdb.get !== "function") return out;
    var rawId = String(params.tmdbId || params.id || "").trim();
    var m = rawId.match(/(?:^|\D)(\d{3,})$/);
    var tid = m ? m[1] : "";
    if (!tid) return out;
    var epType = (params.type === "movie" || rawId.indexOf("movie") === 0) ? "movie" : "tv";
    var res = await Widget.tmdb.get(epType + "/" + tid, { params: { language: "zh-CN" } }).catch(function () { return null; });
    var data = res && res.data ? res.data : res;
    if (data && (data.title || data.name)) out.push(String(data.title || data.name).trim());
    var transRes = await Widget.tmdb.get(epType + "/" + tid + "/translations").catch(function () { return null; });
    var tdata = transRes && transRes.data ? transRes.data : transRes;
    var tlist = (tdata && Array.isArray(tdata.translations)) ? tdata.translations : [];
    for (var ti = 0; ti < tlist.length; ti++) {
      var tr = tlist[ti];
      if (tr && tr.iso_639_1 === "zh" && tr.iso_3166_1 === "CN" && tr.data) {
        var zhName = tr.data.title || tr.data.name || "";
        if (zhName && out.indexOf(zhName) === -1) out.push(zhName);
      }
      if (tr && tr.iso_639_1 === "en" && tr.data) {
        var enName = tr.data.title || tr.data.name || "";
        if (enName && out.indexOf(enName) === -1) out.push(enName);
      }
    }
    if (data && (data.original_title || data.original_name)) {
      var orig = String(data.original_title || data.original_name).trim();
      if (orig && out.indexOf(orig) === -1) out.push(orig);
    }
  } catch (e) {}
  return out;
}

async function loadResource(params) {
  params = params || {};
  try {
    var cookie = getText(params.cookie);
    if (!cookie) return [];

    var timeoutMs = getTimeoutMs(params);
    await maybeAutoClean(params, cookie, timeoutMs);

    var tier = getTier(params);
    var qualityPref = params.qualityPref || "4K";
    var dvPolicy = params.dvPolicy || "deprioritize";
    var playMode = params.playMode || "raw";
    var playerEngine = params.playerEngine === "system" ? "system" : "app";
    var runtimeSec = Number(params.runtime || 0);
    if (runtimeSec > 0 && runtimeSec < 300) runtimeSec *= 60;

    var searchKeyword = "";
    var contextForMatch = {};

    if (params.tmdbInfo) {
      searchKeyword = params.tmdbInfo.title || params.tmdbInfo.name
        || params.tmdbInfo.originalTitle || params.tmdbInfo.originalName || "";
      contextForMatch.title = searchKeyword;
      contextForMatch.tmdbInfo = params.tmdbInfo;
    }
    if (!searchKeyword) {
      var link = getText(params.link);
      if (link) {
        var fromLink = extractMovieTVKey(link);
        if (fromLink && fromLink.title) {
          searchKeyword = fromLink.title;
          contextForMatch.title = searchKeyword;
          if (fromLink.type) contextForMatch.type = fromLink.type;
        }
      }
    }
    if (!searchKeyword) {
      searchKeyword = params.seriesName || params.title || params.name || params.keyword || "";
      contextForMatch.title = searchKeyword;
      if (params.seriesName) contextForMatch.seriesName = params.seriesName;
    }

    var extraCompat = await fetchTmdbTitlesCompat(params);
    if (!searchKeyword && extraCompat.length > 0) {
      searchKeyword = extraCompat[0];
      contextForMatch.title = searchKeyword;
    }

    var targetSeason = params.season !== undefined && params.season !== null && params.season !== ""
      ? parseInt(params.season, 10) : null;
    var targetEpisode = params.episode !== undefined && params.episode !== null && params.episode !== ""
      ? parseInt(params.episode, 10) : null;
    var seasonNum = Number(targetSeason || 0);
    var episodeNum = Number(targetEpisode || 0);

    var effectiveMediaType = params.tmdbInfo
      ? (params.tmdbInfo.mediaType || "movie")
      : (contextForMatch.type || (episodeNum > 0 ? "tv" : "movie"));
    var tmdbResult = null;
    if (!params.tmdbInfo && searchKeyword.length >= 2) {
      tmdbResult = await lookupTMDB(searchKeyword, effectiveMediaType).catch(function () { return null; });
      if (!tmdbResult) {
        var altType = effectiveMediaType === "tv" ? "movie" : "tv";
        tmdbResult = await lookupTMDB(searchKeyword, altType).catch(function () { return null; });
      }
    }

    var searchKeywords = [];
    function pushKw(k) {
      k = String(k || "").trim();
      if (k && searchKeywords.indexOf(k) === -1) searchKeywords.push(k);
    }
    for (var ei = 0; ei < extraCompat.length; ei++) pushKw(extraCompat[ei]);
    if (params.tmdbInfo) {
      pushKw(params.tmdbInfo.title || params.tmdbInfo.name);
      pushKw(params.tmdbInfo.originalTitle || params.tmdbInfo.originalName);
    } else if (tmdbResult) {
      pushKw(tmdbResult.title);
      pushKw(tmdbResult.originalTitle);
    }
    pushKw(searchKeyword);

    if (searchKeywords.length === 0) return [];

    var netTimeoutMs = Math.min(timeoutMs, 6500);
    var netKeywords = [];
    for (var nki = 0; nki < searchKeywords.length; nki++) {
      var ck = cleanSearchTitle(searchKeywords[nki]);
      if (ck && netKeywords.indexOf(ck) === -1) netKeywords.push(ck);
      var nsk = ck.replace(/\s+/g, "");
      if (nsk && netKeywords.indexOf(nsk) === -1) netKeywords.push(nsk);
    }
    netKeywords = netKeywords.slice(0, 2);
    var searchQ = netKeywords[0] || cleanSearchTitle(searchKeywords[0]);

    var tgChs = String(params.tgChannels || "QukanMovie,Channel_Shares_115,taoxgzy,Lsp115").trim();
    var pansouUrl = String(params.pansouUrl || "https://haosouku.com/api/search").trim();
    var needNet = params.enableNetSearch !== "off";

    var netTasks = [];
    var tgTasks = [];
    if (needNet) {
      for (var j = 0; j < netKeywords.length; j++) {
        netTasks.push(searchPanSou115(pansouUrl, netKeywords[j], netTimeoutMs).catch(function () { return []; }));
      }
      tgTasks.push(searchTgChannels115(tgChs, searchQ, Math.min(netTimeoutMs, 4500)).catch(function () { return []; }));
    }

    var localTask = (async function () {
      for (var ski = 0; ski < searchKeywords.length; ski++) {
        var kw = searchKeywords[ski];
        if (!kw) continue;
        try {
          var res = await searchFilesWithPath(cookie, kw);
          if (res && res.length > 0) return res;
        } catch (e) {}
      }
      return [];
    })();

    var firstDone = await Promise.all([localTask, Promise.all(netTasks), Promise.all(tgTasks)]);
    var files = firstDone[0] || [];

    var seenLocalKey = {};
    var filteredFiles = [];
    for (var fi = 0; fi < files.length; fi++) {
      var file = files[fi];
      if (!isVideoFile(file.filename)) continue;
      if (episodeNum > 0 && !matchesRequestedEpisode(file.filename, seasonNum, episodeNum)) continue;
      if (!(episodeNum > 0) && /s\d+e\d+|第\s*\d+\s*[集期话話]/i.test(String(file.filename || ""))) continue;
      var lkey = String(file.filename || "") + "|" + String(file.size || 0);
      if (seenLocalKey[lkey]) continue;
      seenLocalKey[lkey] = true;
      filteredFiles.push(file);
    }
    var scored = (await Promise.all(filteredFiles.slice(0, 20).map(async function (file) {
      var showInfo = await resolveShowTitle(cookie, file, contextForMatch);
      if (!showInfo || !showInfo.title) {
        var cleaned = normalizeMovieTitle(file.filename);
        if (cleaned.length >= 2) showInfo = { type: "movie", title: cleaned };
        else return null;
      }
      var titleCheckText = String(file.filename || "") + " " + String(showInfo.title || "");
      if (!matchesAnyTitle(titleCheckText, searchKeywords)) return null;
      var sc = scoreFile(file, showInfo, targetSeason, targetEpisode);
      return sc >= 0 ? { file: file, showInfo: showInfo, score: sc } : null;
    }))).filter(function (x) { return !!x; });
    scored.sort(function (a, b) { return b.score - a.score; });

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

    var localTop = scored.slice(0, tier.maxReturn);
    var localBuilt = await Promise.all(localTop.map(function (item) {
      return buildStreamSources(cookie, item.file, playMode, playerEngine, timeoutMs, runtimeSec);
    }));
    for (var lb = 0; lb < localBuilt.length; lb++) {
      var arr = localBuilt[lb] || [];
      for (var ai = 0; ai < arr.length; ai++) {
        pushUniqueOut(arr[ai]);
        if (out.length >= maxTotal) break;
      }
      if (out.length >= maxTotal) break;
    }

    var seenShareUrl = {};
    var netPanSou = [];
    var netResultsList = firstDone[1] || [];
    for (var nri = 0; nri < netResultsList.length; nri++) {
      var narr = netResultsList[nri] || [];
      for (var mp = 0; mp < narr.length; mp++) {
        var su = String(narr[mp] && narr[mp].url || "");
        if (su && !seenShareUrl[su]) {
          seenShareUrl[su] = true;
          netPanSou.push(narr[mp]);
        }
      }
    }
    var netTg = (firstDone[2] && firstDone[2][0]) ? firstDone[2][0] : [];

    var cleanCid = await getOrCreateTempCid(cookie, params.cleanCid, timeoutMs);
    if ((aggregateOn || out.length < tier.maxReturn) && out.length < maxTotal && needNet && cleanCid && cleanCid !== "0") {
      var shareItems = netPanSou.concat(netTg).filter(function (si) {
        if (!si || !si.url) return false;
        if (si.note && !matchesAnyTitle(si.note, searchKeywords)) return false;
        return scoreShareNote(si.note, seasonNum, episodeNum) >= 0;
      });
      shareItems.sort(function (a, b) {
        return scoreShareNote(b.note, seasonNum, episodeNum) - scoreShareNote(a.note, seasonNum, episodeNum);
      });
      var shareTimeoutMs = Math.min(timeoutMs, 5500);
      var maxTry = Math.min(15, shareItems.length);
      var batch = shareItems.slice(0, maxTry);
      var shareResolved = await Promise.all(batch.map(function (si) {
        return saveAndResolve115Share(cookie, si, cleanCid, qualityPref, dvPolicy, seasonNum, episodeNum, playMode, playerEngine, shareTimeoutMs, searchKeywords, runtimeSec);
      }));
      var validResolved = shareResolved.filter(function (sr) { return sr && sr.url; });
      validResolved.sort(function (a, b) {
        var sa = a._size || 0;
        var sb = b._size || 0;
        var aTiny4k = /(?:2160p|4k)/i.test(a.name) && sa > 0 && sa < 900 * 1024 * 1024;
        var bTiny4k = /(?:2160p|4k)/i.test(b.name) && sb > 0 && sb < 900 * 1024 * 1024;
        if (aTiny4k !== bTiny4k) return aTiny4k ? 1 : -1;
        return sb - sa;
      });
      for (var sk = 0; sk < validResolved.length; sk++) {
        var sr = validResolved[sk];
        delete sr._size;
        pushUniqueOut(sr);
        if (out.length >= maxTotal) break;
      }
    }

    return out;
  } catch (e) {
    return [];
  }
}
