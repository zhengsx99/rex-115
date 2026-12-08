WidgetMetadata = {
  id: "bitsearch_115_magnet",
  title: "Bitsearch-115磁力",
  description: "基于 bitsearch.eu 磁力搜索 + 115 网盘离线秒传 + proapi 真 4K 原画直链播放",
  author: "zsx",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  site: "https://bitsearch.eu",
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
      name: "siteOrigin",
      title: "Bitsearch 域名",
      description: "默认 https://bitsearch.eu，如域名更换可在此修改",
      type: "input",
      value: "https://bitsearch.eu"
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
      description: "每部片最多返回极速 1 份、均衡 2 份、优选 3 份、全面 5 份离线秒传直链",
      type: "enumeration",
      value: "balanced",
      enumOptions: [
        { title: "均衡（默认 · 2条）", value: "balanced" },
        { title: "极速（1条）", value: "fast" },
        { title: "优选（3条）", value: "quality" },
        { title: "全面（5条）", value: "full" }
      ]
    },
    {
      name: "qualityPref",
      title: "画质分类开关",
      description: "优先或仅筛选 4K / 1080P 磁力资源",
      type: "enumeration",
      value: "4K",
      enumOptions: [
        { title: "4K 优先（推荐）", value: "4K" },
        { title: "1080P 优先", value: "1080P" },
        { title: "仅看 4K", value: "only4k" },
        { title: "默认排序（不过滤）", value: "auto" }
      ]
    },
    {
      name: "cleanCid",
      title: "离线下载目录 CID（留空自动创建）",
      description: "留空会自动在根目录建「Rex临时转存」并只清理它；禁止填 0",
      type: "input",
      value: "",
      placeholder: "留空自动创建「Rex临时转存」"
    },
    {
      name: "autoClean",
      title: "离线文件自动清理",
      description: "自动清理「Rex临时转存」中超 2 小时的文件",
      type: "enumeration",
      value: "on",
      enumOptions: [
        { title: "开启（每 2 小时自动清理）", value: "on" },
        { title: "关闭", value: "off" }
      ]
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
      name: "matchTimeout",
      title: "资源匹配超时（秒）",
      description: "单次请求超时时间，留空使用推荐值（15 秒）",
      type: "input",
      value: "",
      placeholder: "15"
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
      id: "searchBitsearch",
      title: "Bitsearch 搜磁力",
      description: "直接搜索 bitsearch.eu 磁力资源并通过 115 离线秒传播放",
      functionName: "searchBitsearch",
      type: "search",
      cacheDuration: 60,
      params: [
        {
          name: "keyword",
          title: "关键词",
          type: "input",
          description: "英文片名、番号或 infohash 效果最佳",
          value: ""
        },
        {
          name: "sort",
          title: "排序",
          type: "enumeration",
          value: "seeders",
          enumOptions: [
            { title: "做种数优先", value: "seeders" },
            { title: "相关度优先", value: "relevance" },
            { title: "最新优先", value: "date" },
            { title: "体积优先", value: "size" }
          ]
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1"
        }
      ]
    },
    {
      id: "loadResource",
      title: "电影电视剧",
      description: "详情页自动匹配 bitsearch.eu 磁力，经 115 离线秒传后 proapi 原画直链播放",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 30,
      params: []
    }
  ]
};

console.log("[bitsearch-115] version: " + WidgetMetadata.version);

// ==================== 常量与配置 ====================
var VIDEO_EXT_RE = /\.(mp4|mkv|avi|wmv|mov|m4v|ts|flv|rmvb|webm|iso)$/i;
var PRO_UA = "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/83.0.4103.61 Safari/537.36 115Browser/23.9.3.6";
var WEB_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

var BASE_HEADERS = {
  "User-Agent": PRO_UA,
  "Referer": "https://115.com/",
  "Origin": "https://115.com"
};

var TIER_CONFIG = {
  fast: { maxReturn: 1, budget: 2 },
  balanced: { maxReturn: 2, budget: 4 },
  quality: { maxReturn: 3, budget: 5 },
  full: { maxReturn: 5, budget: 7 }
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

// ==================== 通用工具 ====================
function sleep(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

function getTier(params) {
  var key = (params && params.searchTier) || "balanced";
  return TIER_CONFIG[key] || TIER_CONFIG.balanced;
}

function getTimeoutMs(params) {
  var sec = Number(params && params.matchTimeout);
  if (sec > 0 && sec <= 120) return sec * 1000;
  return 15000;
}

function getSiteOrigin(params) {
  var s = String((params && params.siteOrigin) || "https://bitsearch.eu").trim().replace(/\/+$/, "");
  return s || "https://bitsearch.eu";
}

function requireCookie(params) {
  var c = String((params && params.cookie) || "").trim();
  if (!c) throw new Error("请先在模块设置中填入 115 Cookie");
  return c;
}

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&#x3D;/gi, "=")
    .replace(/&#61;/g, "=")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/&#x2F;/gi, "/");
}

function stripTags(str) {
  return decodeHtmlEntities(String(str || "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function parseSizeToBytes(sizeText) {
  var m = String(sizeText || "").match(/(\d+(?:\.\d+)?)\s*(TB|GB|MB|KB|B)/i);
  if (!m) return 0;
  var num = parseFloat(m[1]);
  var unit = m[2].toUpperCase();
  if (unit === "TB") return Math.round(num * 1099511627776);
  if (unit === "GB") return Math.round(num * 1073741824);
  if (unit === "MB") return Math.round(num * 1048576);
  if (unit === "KB") return Math.round(num * 1024);
  return Math.round(num);
}

function formatSize(bytes) {
  var b = Number(bytes) || 0;
  if (b <= 0) return "";
  if (b >= 1073741824) return (b / 1073741824).toFixed(2).replace(/\.00$/, "") + " GB";
  if (b >= 1048576) return Math.round(b / 1048576) + " MB";
  return Math.round(b / 1024) + " KB";
}

function estimateBitrateText(bytes, runtimeMin) {
  var b = Number(bytes) || 0;
  var min = Number(runtimeMin) || 0;
  if (b <= 0 || min <= 0) return "";
  var mbps = (b * 8) / (min * 60 * 1000000);
  if (mbps < 0.2 || mbps > 200) return "";
  return "~" + mbps.toFixed(1) + "Mbps";
}

function detectFps(name) {
  var m = String(name || "").match(/(?:^|[^0-9])(24|25|30|48|50|60|120)\s*fps/i);
  return m ? (m[1] + " fps") : "";
}

function detectQualityTag(name) {
  var s = String(name || "");
  if (/2160p|4k|uhd/i.test(s)) return "4K";
  if (/1080p|1080i|fhd|blu-?ray|bdrip|remux/i.test(s)) return "1080P";
  if (/720p/i.test(s)) return "720P";
  if (/480p|360p/i.test(s)) return "标清";
  return "其他";
}

function isPureDv(name) {
  var s = String(name || "");
  var hasDv = /\b(dv|dovi|dolby\.?vision)\b/i.test(s);
  var hasHdr = /\b(hdr10\+?|hdr)\b/i.test(s);
  return hasDv && !hasHdr;
}

function pad2(n) {
  var v = Number(n) || 0;
  return v < 10 ? "0" + v : String(v);
}

// ==================== 115 API & proapi ====================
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
    var oldFids = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var ptime = Number(r.tp || r.te || 0);
      if (ptime > 0 && (nowSec - ptime) > 7200) {
        var id = r.fid || r.cid;
        if (id) oldFids.push(String(id));
      }
    }
    if (oldFids.length === 0) return;
    var delBody = "pid=" + encodeURIComponent(cleanCid);
    for (var j = 0; j < oldFids.length; j++) {
      delBody += "&fid[" + j + "]=" + encodeURIComponent(oldFids[j]);
    }
    await apiPostForm("https://webapi.115.com/rb/delete", cookie, delBody, timeoutMs);
    if (params.emptyRecycle === "on") {
      await apiPostForm("https://webapi.115.com/rb/clean", cookie, "", timeoutMs);
    }
  } catch (e) {}
}

// ==================== 115 离线下载 (lixian) ====================
function extractUidFromCookie(cookie) {
  var m = String(cookie || "").match(/(?:^|;\s*)UID=([^_;\s]+)/i);
  return m ? m[1] : "";
}

async function get115OfflineAuth(cookie, timeoutMs) {
  var uid = extractUidFromCookie(cookie);
  if (!uid) {
    try {
      var nav = await apiGet("https://my.115.com/?ct=ajax&ac=nav", cookie, timeoutMs);
      if (nav && nav.data && nav.data.user_id) uid = String(nav.data.user_id);
    } catch (e) {}
  }
  var space = await apiGet("https://115.com/?ct=offline&ac=space", cookie, timeoutMs);
  if (!space || !space.sign || !space.time) {
    throw new Error("115 离线接口认证失败，请检查 115 Cookie 是否有效");
  }
  return {
    uid: uid || String(space.uid || ""),
    sign: String(space.sign),
    time: String(space.time)
  };
}

async function list115OfflineTasks(cookie, auth, timeoutMs) {
  var body = "page=1&uid=" + encodeURIComponent(auth.uid) +
    "&sign=" + encodeURIComponent(auth.sign) +
    "&time=" + encodeURIComponent(auth.time);
  var res = await apiPostForm("https://115.com/web/lixian/?ct=lixian&ac=task_lists", cookie, body, timeoutMs);
  return (res && Array.isArray(res.tasks)) ? res.tasks : [];
}

async function add115MagnetTask(cookie, auth, magnet, wpPathId, timeoutMs) {
  var body = "url=" + encodeURIComponent(magnet) +
    "&uid=" + encodeURIComponent(auth.uid) +
    "&sign=" + encodeURIComponent(auth.sign) +
    "&time=" + encodeURIComponent(auth.time) +
    "&wp_path_id=" + encodeURIComponent(wpPathId);
  return await apiPostForm("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", cookie, body, timeoutMs);
}

async function listDirFilesRecursive(cookie, cid, depth, timeoutMs) {
  var out = [];
  if (!cid || depth > 2) return out;
  var url = "https://webapi.115.com/files?aid=1&cid=" + encodeURIComponent(cid) +
    "&o=file_name&asc=1&offset=0&show_dir=1&limit=200&format=json";
  var data = await apiGet(url, cookie, timeoutMs);
  var rows = (data && Array.isArray(data.data)) ? data.data : [];
  var subDirs = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (r.fid && r.pc) {
      if (VIDEO_EXT_RE.test(String(r.n || ""))) {
        out.push({
          fid: String(r.fid),
          pc: String(r.pc),
          n: String(r.n || ""),
          s: Number(r.s || 0)
        });
      }
    } else if (r.cid && depth < 2) {
      subDirs.push(String(r.cid));
    }
  }
  if (subDirs.length > 0) {
    var nested = await Promise.all(subDirs.slice(0, 8).map(function (scid) {
      return listDirFilesRecursive(cookie, scid, depth + 1, timeoutMs).catch(function () { return []; });
    }));
    for (var j = 0; j < nested.length; j++) {
      out = out.concat(nested[j]);
    }
  }
  return out;
}

async function findFileInTaskResult(cookie, task, wpPathId, season, episode, timeoutMs) {
  var fileId = String(task.file_id || "");
  if (!fileId) return null;

  var files = await listDirFilesRecursive(cookie, fileId, 0, timeoutMs).catch(function () { return []; });
  if (files.length === 0) {
    // 可能是单文件而非目录，去父目录按 fid 或任务名匹配
    var parentUrl = "https://webapi.115.com/files?aid=1&cid=" + encodeURIComponent(wpPathId) +
      "&o=user_ptime&asc=0&offset=0&show_dir=0&limit=100&format=json";
    var pData = await apiGet(parentUrl, cookie, timeoutMs);
    var rows = (pData && Array.isArray(pData.data)) ? pData.data : [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (String(r.fid || "") === fileId || (task.name && String(r.n || "") === String(task.name))) {
        if (r.pc && VIDEO_EXT_RE.test(String(r.n || ""))) {
          files.push({ fid: String(r.fid), pc: String(r.pc), n: String(r.n || ""), s: Number(r.s || 0) });
          break;
        }
      }
    }
  }
  if (files.length === 0) return null;

  // 过滤花絮/预告样本
  var mainFiles = files.filter(function (f) {
    return !/\b(sample|trailer|featurette|bonus)\b/i.test(f.n) && f.s > 30 * 1048576;
  });
  var pool = mainFiles.length > 0 ? mainFiles : files;

  if (season > 0 && episode > 0) {
    var seRe = new RegExp("s0*" + season + "[\\s._-]*e0*" + episode + "(?!\\d)", "i");
    var epOnlyRe = new RegExp("(?:^|[^0-9])(?:e|ep)0*" + episode + "(?!\\d)", "i");
    var exact = pool.filter(function (f) { return seRe.test(f.n); });
    if (exact.length === 0) {
      exact = pool.filter(function (f) { return epOnlyRe.test(f.n); });
    }
    if (exact.length > 0) {
      exact.sort(function (a, b) { return b.s - a.s; });
      return exact[0];
    }
    if (pool.length > 1) return null;
  }

  pool.sort(function (a, b) { return b.s - a.s; });
  return pool[0];
}

async function resolveMagnetVia115(cookie, auth, wpPathId, item, season, episode, playMode, timeoutMs) {
  var hashLower = String(item.infoHash || "").toLowerCase();
  var tasks = await list115OfflineTasks(cookie, auth, timeoutMs).catch(function () { return []; });
  var matchedTask = null;

  for (var i = 0; i < tasks.length; i++) {
    if (String(tasks[i].info_hash || "").toLowerCase() === hashLower) {
      matchedTask = tasks[i];
      break;
    }
  }

  if (!matchedTask) {
    var addRes = await add115MagnetTask(cookie, auth, item.magnet, wpPathId, timeoutMs);
    console.log("[bitsearch-115] add_task_url:", JSON.stringify(addRes));
    if (!addRes || (!addRes.state && Number(addRes.errcode) !== 10008)) {
      return null;
    }
    // 轮询最多 3 次等待秒传完成
    for (var attempt = 0; attempt < 3; attempt++) {
      await sleep(attempt === 0 ? 700 : 900);
      var latest = await list115OfflineTasks(cookie, auth, timeoutMs).catch(function () { return []; });
      for (var j = 0; j < latest.length; j++) {
        if (String(latest[j].info_hash || "").toLowerCase() === hashLower) {
          matchedTask = latest[j];
          break;
        }
      }
      if (matchedTask && Number(matchedTask.status) === 2 && matchedTask.file_id) break;
    }
  }

  if (!matchedTask || Number(matchedTask.status) !== 2 || !matchedTask.file_id) {
    console.log("[bitsearch-115] task not instant:", matchedTask ? ("status=" + matchedTask.status + " file_id=" + matchedTask.file_id) : "none");
    return null;
  }

  var file = await findFileInTaskResult(cookie, matchedTask, wpPathId, season, episode, timeoutMs);
  if (!file || !file.pc) {
    console.log("[bitsearch-115] no video file in task:", matchedTask.file_id);
    return null;
  }

  var playback = await getBestPlayback(cookie, file.pc, playMode, timeoutMs);
  if (!playback || !playback.url) return null;

  return {
    file: file,
    playback: playback
  };
}

// ==================== Bitsearch 搜索与解析 ====================
function parseBitsearchHtml(html) {
  var items = [];
  if (!html) return items;

  // 按每个 data-listed-torrent 卡片块切分
  var blocks = String(html).split(/data-listed-torrent="/);
  for (var i = 1; i < blocks.length; i++) {
    var blk = blocks[i];
    var idMatch = blk.match(/^([a-f0-9]+)"/);
    if (!idMatch) continue;
    var torrentId = idMatch[1];

    // 限制扫描窗口避免异常大块（split 已按卡片切分）
    var headChunk = blk.slice(0, 12000);

    var titleMatch = headChunk.match(/^[a-f0-9]+"[^>]*>([\s\S]*?)<\/a>/);
    var title = titleMatch ? stripTags(titleMatch[1]) : "";
    if (!title) continue;

    var catMatch = headChunk.match(/torrent-result-meta[\s\S]*?<i class="fas [^"]+"><\/i>\s*<span>([^<]+)<\/span>/i);
    var category = catMatch ? stripTags(catMatch[1]) : "";

    var sizeMatch = headChunk.match(/<i class="fas fa-download"><\/i>\s*<span>([^<]+)<\/span>/i);
    var sizeText = sizeMatch ? stripTags(sizeMatch[1]) : "";
    var sizeBytes = parseSizeToBytes(sizeText);

    var dateMatch = headChunk.match(/<i class="fas fa-calendar"><\/i>\s*<span>([^<]+)<\/span>/i);
    var dateText = dateMatch ? stripTags(dateMatch[1]) : "";

    var seedMatch = headChunk.match(/data-swarm-field="seeders">(\d+)<\/span>/i);
    var seeders = seedMatch ? parseInt(seedMatch[1], 10) : 0;

    var leechMatch = headChunk.match(/data-swarm-field="leechers">(\d+)<\/span>/i);
    var leechers = leechMatch ? parseInt(leechMatch[1], 10) : 0;

    var magMatch = headChunk.match(/href="(magnet:\?xt(?:&#x3D;|=)urn:btih:[^"]+)"/i);
    if (!magMatch) continue;
    var magnet = decodeHtmlEntities(magMatch[1]);
    var hashMatch = magnet.match(/urn:btih:([a-fA-F0-9]{32,40}|[a-zA-Z2-7]{32})/i);
    var infoHash = hashMatch ? hashMatch[1].toUpperCase() : "";
    if (!infoHash) continue;

    items.push({
      torrentId: torrentId,
      title: title,
      category: category,
      sizeText: sizeText,
      sizeBytes: sizeBytes,
      date: dateText,
      seeders: seeders,
      leechers: leechers,
      magnet: magnet,
      infoHash: infoHash
    });
  }
  return items;
}

async function queryBitsearch(siteOrigin, query, sort, page, timeoutMs) {
  var q = String(query || "").trim();
  if (!q) return [];
  var url = siteOrigin + "/search?q=" + encodeURIComponent(q) +
    "&sort=" + encodeURIComponent(sort || "seeders") +
    (page > 1 ? "&page=" + page : "");
  var res = await Widget.http.get(url, {
    headers: {
      "User-Agent": WEB_UA,
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9"
    },
    timeout: timeoutMs || 12000
  });
  var html = res && res.data !== undefined ? String(res.data) : String(res || "");
  return parseBitsearchHtml(html);
}

// ==================== 标题与集数匹配 ====================
function normalizeTokens(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(function (t) { return t.length > 0; });
}

function isVideoCategory(cat) {
  if (!cat) return true;
  var c = cat.toLowerCase();
  if (/audio|music|software|app|game|book|ebook|image|xxx|adult/.test(c)) return false;
  return true;
}

function matchesTitle(torrentTitle, candidateTitles) {
  var normTitle = " " + normalizeTokens(torrentTitle).join(" ") + " ";
  for (var i = 0; i < candidateTitles.length; i++) {
    var tokens = normalizeTokens(candidateTitles[i]);
    if (tokens.length === 0) continue;
    var hit = 0;
    for (var j = 0; j < tokens.length; j++) {
      if (normTitle.indexOf(" " + tokens[j] + " ") >= 0) hit++;
    }
    if (tokens.length === 1 && hit === 1) return true;
    if (tokens.length >= 2 && hit >= Math.ceil(tokens.length * 0.75)) return true;
  }
  return false;
}

function matchesEpisodeOrPack(torrentTitle, season, episode) {
  if (!(season > 0 && episode > 0)) return true;
  var s = String(torrentTitle || "");
  var exactSe = new RegExp("s0*" + season + "[\\s._-]*e0*" + episode + "(?!\\d)", "i");
  if (exactSe.test(s)) return true;

  // 若包含其他具体单集标记则排除
  var anySe = s.match(/s0*(\d+)[\s._-]*e0*(\d+)/i);
  if (anySe) {
    return parseInt(anySe[1], 10) === season && parseInt(anySe[2], 10) === episode;
  }

  // 合集季包（S01 / Season 1 / Complete）
  var seasonPack = new RegExp("(?:\\bs0*" + season + "\\b|\\bseason\\s*0*" + season + "\\b|\\bcomplete\\b)", "i");
  return seasonPack.test(s);
}

function scoreTorrent(item, qualityPref, dvPolicy) {
  var q = detectQualityTag(item.title);
  var score = 0;
  if (qualityPref === "only4k") {
    if (q !== "4K") return -9999;
    score += 500;
  } else if (qualityPref === "1080P") {
    if (q === "1080P") score += 400;
    else if (q === "4K") score += 250;
    else if (q === "720P") score += 50;
  } else if (qualityPref === "4K") {
    if (q === "4K") score += 450;
    else if (q === "1080P") score += 260;
    else if (q === "720P") score += 50;
  } else {
    if (q === "4K") score += 300;
    else if (q === "1080P") score += 250;
  }

  if (dvPolicy !== "allow" && isPureDv(item.title)) {
    score -= 220;
  }
  if (/remux|web-dl|bluray|blu-ray|bdrip/i.test(item.title)) score += 40;
  if (/\bsample\b|\bcam\b|\bts\b|\bhdts\b/i.test(item.title)) score -= 500;
  score += Math.min(item.seeders || 0, 200);
  return score;
}

async function fetchTmdbInfo(params) {
  var info = { titles: [], year: "" };
  try {
    if (params && params.tmdbInfo) {
      var ti = params.tmdbInfo;
      if (ti.title) info.titles.push(String(ti.title));
      if (ti.name) info.titles.push(String(ti.name));
      if (ti.originalTitle) info.titles.push(String(ti.originalTitle));
      if (ti.originalName) info.titles.push(String(ti.originalName));
      if (ti.original_title) info.titles.push(String(ti.original_title));
      if (ti.original_name) info.titles.push(String(ti.original_name));
      var trd = ti.releaseDate || ti.release_date || ti.firstAirDate || ti.first_air_date || "";
      if (trd && String(trd).length >= 4) info.year = String(trd).slice(0, 4);
    }
    if (typeof Widget === "undefined" || !Widget.tmdb) return info;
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
    var kind = inferredKind || ((params.type === "tv" || Number(params.season) > 0 || Number(params.episode) > 0) ? "tv" : "movie");
    if (!rawId) {
      var qName = params.seriesName || params.title || params.name || params.keyword || "";
      if (qName) {
        var sRes = await Widget.tmdb.get("search/" + kind, { params: { query: qName, language: "zh-CN" } }).catch(function () { return null; });
        var sList = (sRes && sRes.results) ? sRes.results : ((sRes && sRes.data && sRes.data.results) ? sRes.data.results : []);
        if (sList.length > 0 && sList[0].id) {
          rawId = String(sList[0].id);
          if (sList[0].original_title) info.titles.push(String(sList[0].original_title));
          if (sList[0].original_name) info.titles.push(String(sList[0].original_name));
        }
      }
    }
    if (!rawId) return info;
    var pair = await Promise.all([
      Widget.tmdb.get(kind + "/" + encodeURIComponent(rawId) + "?language=en-US", { params: { language: "en-US" } }).catch(function () { return null; }),
      Widget.tmdb.get(kind + "/" + encodeURIComponent(rawId) + "/translations").catch(function () { return null; })
    ]);
    var enData = pair[0] && pair[0].data ? pair[0].data : pair[0];
    if (enData) {
      if (enData.title) info.titles.push(String(enData.title));
      if (enData.name) info.titles.push(String(enData.name));
      if (enData.original_title) info.titles.push(String(enData.original_title));
      if (enData.original_name) info.titles.push(String(enData.original_name));
      var rd = enData.release_date || enData.first_air_date || "";
      if (rd && rd.length >= 4 && !info.year) info.year = rd.slice(0, 4);
    }
    var tData = pair[1] && pair[1].data ? pair[1].data : pair[1];
    var tList = (tData && Array.isArray(tData.translations)) ? tData.translations : [];
    for (var i = 0; i < tList.length; i++) {
      var tr = tList[i];
      if (tr && (tr.iso_639_1 === "en" || tr.iso_639_1 === "zh") && tr.data) {
        var nm = tr.data.title || tr.data.name || "";
        if (nm && info.titles.indexOf(nm) < 0) info.titles.push(nm);
      }
    }
  } catch (e) {}
  return info;
}

// ==================== Rex 入口函数 ====================
async function searchBitsearch(params) {
  var keyword = String((params && params.keyword) || "").trim();
  if (!keyword) return [];
  var sort = String((params && params.sort) || "seeders");
  var page = Math.max(1, parseInt((params && params.page) || "1", 10) || 1);
  var siteOrigin = getSiteOrigin(params);
  var timeoutMs = getTimeoutMs(params);

  var list = await queryBitsearch(siteOrigin, keyword, sort, page, timeoutMs);
  return list.filter(function (it) { return isVideoCategory(it.category); }).map(function (it) {
    var qTag = detectQualityTag(it.title);
    var descParts = [];
    if (qTag !== "其他") descParts.push(qTag);
    if (it.sizeText) descParts.push(it.sizeText);
    descParts.push("做种 " + it.seeders);
    if (it.category) descParts.push(it.category);
    return {
      id: "bitsearch_" + it.infoHash,
      type: "url",
      title: it.title,
      description: descParts.join(" · "),
      genreTitle: qTag,
      releaseDate: it.date || "",
      link: "bitsearch://magnet/" + encodeURIComponent(it.infoHash) + "?magnet=" + encodeURIComponent(it.magnet) + "&title=" + encodeURIComponent(it.title) + "&seeders=" + it.seeders + "&size=" + it.sizeBytes
    };
  });
}

async function loadResource(params) {
  var cookie = requireCookie(params);
  var timeoutMs = getTimeoutMs(params);
  var playMode = (params && params.playMode) || "raw";
  var playerEngine = (params && params.playerEngine) || "app";
  var qualityPref = (params && params.qualityPref) || "4K";
  var dvPolicy = (params && params.dvPolicy) || "deprioritize";
  var siteOrigin = getSiteOrigin(params);
  var tier = getTier(params);
  var runtimeMin = Number(params && params.runtime) || 0;

  maybeAutoClean(params, cookie, timeoutMs);

  var auth = await get115OfflineAuth(cookie, timeoutMs);
  var wpPathId = await getOrCreateTempCid(cookie, params && params.cleanCid, timeoutMs);
  if (!wpPathId) throw new Error("无法创建或获取 115 临时目录，请检查 Cookie 权限");

  var link = String((params && params.link) || "");
  if (link.indexOf("bitsearch://magnet/") === 0) {
    var qs = link.split("?")[1] || "";
    var kv = {};
    qs.split("&").forEach(function (pair) {
      var idx = pair.indexOf("=");
      if (idx > 0) kv[pair.slice(0, idx)] = decodeURIComponent(pair.slice(idx + 1));
    });
    var singleHash = link.slice("bitsearch://magnet/".length).split("?")[0];
    var singleItem = {
      infoHash: singleHash,
      magnet: kv.magnet || ("magnet:?xt=urn:btih:" + singleHash),
      title: kv.title || "Bitsearch 磁力",
      seeders: parseInt(kv.seeders || "0", 10) || 0,
      sizeBytes: parseInt(kv.size || "0", 10) || 0
    };
    var singleRes = await resolveMagnetVia115(cookie, auth, wpPathId, singleItem, 0, 0, playMode, timeoutMs);
    if (!singleRes) {
      throw new Error("该磁力尚未在 115 秒传完成（已提交至 115 离线队列，可稍后再点）");
    }
    var sf = singleRes.file;
    var sSize = formatSize(sf.s);
    var sBitrate = estimateBitrateText(sf.s, runtimeMin);
    var sFps = detectFps(sf.n);
    var sSub = ["bitsearch · " + singleRes.playback.label, sSize, sBitrate, sFps].filter(Boolean).join(" · ");
    return [{
      name: "[" + detectQualityTag(sf.n) + "] " + sf.n,
      description: sSub,
      url: singleRes.playback.url,
      playerType: playerEngine
    }];
  }

  // 详情页自动匹配
  var season = Number(params && params.season) || 0;
  var episode = Number(params && params.episode) || 0;
  var isTv = (params && params.type === "tv") || (season > 0 && episode > 0);
  var tmdbInfo = await fetchTmdbInfo(params || {});
  var rawNames = [];
  if (params && params.seriesName) rawNames.push(String(params.seriesName));
  if (params && params.title) rawNames.push(String(params.title));
  if (params && params.name) rawNames.push(String(params.name));
  if (params && params.keyword) rawNames.push(String(params.keyword));
  for (var i = 0; i < tmdbInfo.titles.length; i++) {
    if (rawNames.indexOf(tmdbInfo.titles[i]) < 0) rawNames.push(tmdbInfo.titles[i]);
  }
  console.log("[bitsearch-115] loadResource titles:", JSON.stringify(rawNames), "S" + season + "E" + episode);
  if (rawNames.length === 0) return [];

  // 优先英文/ASCII 标题在 bitsearch 搜索
  var enTitle = "";
  for (var j = 0; j < rawNames.length; j++) {
    if (/^[A-Za-z0-9\s:.'’\-!&]+$/.test(rawNames[j])) {
      enTitle = rawNames[j];
      break;
    }
  }
  var searchBase = enTitle || rawNames[0];
  var queries = [];
  if (isTv && season > 0 && episode > 0) {
    queries.push(searchBase + " S" + pad2(season) + "E" + pad2(episode));
    queries.push(searchBase + " S" + pad2(season));
  } else {
    queries.push(tmdbInfo.year ? (searchBase + " " + tmdbInfo.year) : searchBase);
  }

  var searchLists = await Promise.all(queries.map(function (q) {
    return queryBitsearch(siteOrigin, q, "seeders", 1, Math.min(timeoutMs, 10000)).catch(function () { return []; });
  }));

  var seenHash = {};
  var candidates = [];
  for (var k = 0; k < searchLists.length; k++) {
    var arr = searchLists[k];
    for (var m = 0; m < arr.length; m++) {
      var it = arr[m];
      if (seenHash[it.infoHash]) continue;
      seenHash[it.infoHash] = true;
      if (!isVideoCategory(it.category)) continue;
      if (it.sizeBytes > 0 && it.sizeBytes < 80 * 1048576) continue;
      if (!matchesTitle(it.title, rawNames)) continue;
      if (isTv && !matchesEpisodeOrPack(it.title, season, episode)) continue;
      var sc = scoreTorrent(it, qualityPref, dvPolicy);
      if (sc <= -1000) continue;
      it._score = sc;
      candidates.push(it);
    }
  }

  if (candidates.length === 0) {
    if (params && params.verboseDebug === "on") {
      return [{ name: "[调试] Bitsearch 未找到匹配磁力: " + queries.join(" / "), description: "请尝试改用英文片名", url: "" }];
    }
    return [];
  }

  candidates.sort(function (a, b) { return b._score - a._score; });
  var topCandidates = candidates.slice(0, tier.budget);
  console.log("[bitsearch-115] candidates:", candidates.length, "trying top:", topCandidates.length);

  var settled = await Promise.all(topCandidates.map(function (cand) {
    return resolveMagnetVia115(cookie, auth, wpPathId, cand, season, episode, playMode, timeoutMs)
      .then(function (res) { return res ? { cand: cand, res: res } : null; })
      .catch(function () { return null; });
  }));

  var streams = [];
  var seenPc = {};
  for (var sIdx = 0; sIdx < settled.length; sIdx++) {
    var itemRes = settled[sIdx];
    if (!itemRes) continue;
    var f = itemRes.res.file;
    if (seenPc[f.pc]) continue;
    seenPc[f.pc] = true;

    var qLabel = detectQualityTag(f.n);
    if (qLabel === "其他") qLabel = detectQualityTag(itemRes.cand.title);
    var sizeStr = formatSize(f.s);
    var bitrateStr = estimateBitrateText(f.s, runtimeMin);
    var fpsStr = detectFps(f.n) || detectFps(itemRes.cand.title);
    var seedStr = itemRes.cand.seeders > 0 ? (itemRes.cand.seeders + "做种") : "";
    var desc = ["bitsearch · " + itemRes.res.playback.label, sizeStr, bitrateStr, fpsStr, seedStr].filter(Boolean).join(" · ");

    streams.push({
      name: "[" + qLabel + "] " + f.n,
      description: desc,
      url: itemRes.res.playback.url,
      playerType: playerEngine
    });
    if (streams.length >= tier.maxReturn) break;
  }

  if (streams.length === 0 && params && params.verboseDebug === "on") {
    return [{
      name: "[调试] 已提交 " + topCandidates.length + " 条磁力到 115 离线但尚未秒传完成",
      description: "片名: " + searchBase,
      url: ""
    }];
  }

  return streams;
}
