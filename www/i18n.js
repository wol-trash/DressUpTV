/* ==========================================================================
 * 多语言模块（i18n）— 二次元换装小屋 TV版
 * --------------------------------------------------------------------------
 * 本工程是 Capacitor(WebView) 应用，与 Unity 概念的等价映射：
 *   Application.systemLanguage  ->  navigator.language
 *   PlayerPrefs                 ->  localStorage
 *   TextMeshPro 文本            ->  DOM 文本（静态用 data-i18n，动态用 I18N.t()）
 * --------------------------------------------------------------------------
 * 语言解析优先级：localStorage 偏好（auto/zh/en）> 系统语言 > 中文兜底
 * 用法：
 *   I18N.init()                初始化并返回当前语言
 *   I18N.t('key', {name:'xx'}) 取词条，支持 {var} 占位
 *   I18N.itemName(cat, item)   取服装部件名（按 分类+id 查字典）
 *   I18N.applyStatic()         刷新带 data-i18n / data-i18n-html 的 DOM
 *   I18N.setMode('auto'|'zh'|'en') 手动切换并持久化
 *   I18N.onChange(fn)          语言变更后回调（用于重建动态 DOM）
 * ========================================================================== */
(function (global) {
  'use strict';

  var STORE_KEY = 'dressup_tv_lang'; /* 等价 PlayerPrefs 的持久化键 */
  var FALLBACK = 'zh';
  var MODES = ['auto', 'zh', 'en'];

  /* ---------------- 词条字典 ---------------- */
  var DICT = {
    zh: {
      'app.title': '二次元换装小屋 TV版',
      'preview.title': '✦ 二次元换装小屋 ✦',
      'label.category': '分类',
      'label.style': '款式',
      'label.styleHint': '（方向键移动 · 确认键穿上）',
      'label.styleHintAcc': '（确认键叠加 · 再按一次摘下 · 可同时戴多件）',
      'label.color': '颜色 · 当前分类：',
      'palette.custom': '自定义颜色',
      'palette.reset': '重置颜色',
      'palette.random': '随机搭配',
      'palette.settings': '设置',
      'gear.label': '设置',
      'modal.title': '自定义颜色',
      'modal.backspace': '退格',
      'modal.apply': '应用',
      'modal.close': '关闭',
      'thumb.noneOf': '无{cat}',
      'thumb.clearAcc': '清空配饰',
      'err.noPart': '当前分类未穿戴任何部件',
      'err.badFormat': '格式错误：需 6 位十六进制（0-9 / A-F）',
      'err.applied': '已应用到「{cat}·{name}」：#{hex}',
      'err.appliedMany': '已应用到 {n} 件配饰：#{hex}',
      'exit.title': '确认退出',
      'exit.text': '确定要退出「二次元换装小屋 TV版」吗？<br>当前造型与颜色会自动保存，下次打开即恢复。',
      'exit.cancel': '取消',
      'exit.ok': '确认退出',
      'settings.title': '设置',
      'settings.language': '语言设置',
      'settings.other': '其他设置',
      'settings.resetOutfit': '重置穿搭',
      'settings.help': '操作说明',
      'settings.exit': '退出软件',
      'settings.close': '关闭',
      'settings.about': '关于',
      'settings.version': '版本',
      'settings.qq': 'QQ 群',
      'settings.qqValue': '1125893496',
      'help.title': '操作说明',
      'help.text': '方向键移动焦点，OK键确认，返回键取消/返回',
      'help.close': '知道了',
      'lang.auto': '自动跟随系统',
      'lang.zh': '简体中文',
      'lang.en': 'English',
      'cat.hair': '发型',
      'cat.top': '上衣',
      'cat.skirt': '裙子',
      'cat.socks': '袜子',
      'cat.shoes': '鞋子',
      'cat.acc': '配饰',

      /* 发型 */
      'item.hair.1': '黑色长直发',
      'item.hair.2': '浅粉双马尾',
      'item.hair.3': '银灰波波头',
      'item.hair.4': '棕色长卷发',
      'item.hair.5': '黑色低麻花辫',
      'item.hair.6': '浅金羊毛卷',
      'item.hair.7': '黑色高马尾',
      'item.hair.8': '栗色半扎发',
      'item.hair.9': '蓬松大波浪',
      'item.hair.10': '婚纱盘发',
      'item.hair.11': '天蓝双丸子头',
      'item.hair.12': '亚麻色齐肩短发',
      'item.hair.13': '紫灰公主切',
      'item.hair.14': '橙棕双麻花辫',
      /* 上衣 */
      'item.top.1': '女仆短袖衬衣',
      'item.top.2': '黑色露腰T恤',
      'item.top.3': '米白针织毛衣',
      'item.top.4': '哥特蕾丝短袖',
      'item.top.5': '浅蓝水手服',
      'item.top.6': '粉色泡泡袖衬衫',
      'item.top.7': '黑色吊带背心',
      'item.top.8': '奶白针织开衫',
      'item.top.9': '藏青JK衬衫',
      'item.top.10': '红色连帽卫衣',
      'item.top.11': '工装外套',
      'item.top.12': '不对称舞台服',
      'item.top.13': '白色荷叶边衬衫',
      'item.top.14': '紫罗兰针织背心',
      'item.top.15': '黑色机车夹克',
      'item.top.16': '酒红丝绒方领',
      'item.top.17': '薄荷绿针织Polo',
      'item.top.18': '亮黄羽绒马甲',
      'item.top.19': '黑白条纹长袖T',
      /* 裙子 */
      'item.skirt.1': '女仆百褶长裙',
      'item.skirt.2': '粉色短百褶裙',
      'item.skirt.3': '深蓝垂坠长裙',
      'item.skirt.4': '哥特大摆裙',
      'item.skirt.5': '浅杏色连衣裙',
      'item.skirt.6': '深灰JK百褶裙',
      'item.skirt.7': '白色蕾丝中裙',
      'item.skirt.8': '黑色包臀短裙',
      'item.skirt.9': '淡蓝碎花吊带裙',
      'item.skirt.10': '卡其背带短裙',
      'item.skirt.11': '旗袍',
      'item.skirt.12': '婚纱',
      'item.skirt.13': '蓬松大摆裙',
      'item.skirt.14': '牛仔A字短裙',
      'item.skirt.15': '粉色蓬蓬纱裙',
      'item.skirt.16': '格纹百褶长裙',
      'item.skirt.17': '黑色皮质A字短裙',
      'item.skirt.18': '白色网球百褶裙',
      'item.skirt.19': '鹅黄渐变长裙',
      'item.skirt.20': '粉色蛋糕裙',
      /* 袜子 */
      'item.socks.1': '白色过膝丝袜',
      'item.socks.2': '黑色过膝长袜',
      'item.socks.3': '白色短棉袜',
      'item.socks.4': '黑色蕾丝中筒袜',
      'item.socks.5': '浅灰堆堆袜',
      'item.socks.6': '白色蕾丝过膝袜',
      'item.socks.7': '黑色条纹中筒袜',
      'item.socks.8': '粉色过膝袜',
      'item.socks.9': '酒红过膝长袜',
      'item.socks.10': '黑色蕾丝吊带袜',
      /* 鞋子 */
      'item.shoes.1': '女仆小皮鞋',
      'item.shoes.2': '白色乐福鞋',
      'item.shoes.3': '高跟短靴',
      'item.shoes.4': '米色软底单鞋',
      'item.shoes.5': '棕色马丁靴',
      'item.shoes.6': '白色帆布鞋',
      'item.shoes.7': '粉色圆头皮鞋',
      'item.shoes.8': '沙滩拖鞋',
      'item.shoes.9': '洞洞鞋',
      'item.shoes.10': '白色长筒靴',
      'item.shoes.11': '金色高跟鞋',
      'item.shoes.12': '黑色牛津鞋',
      'item.shoes.13': '棕色雪地靴',
      /* 配饰 */
      'item.acc.1': '白色蝴蝶结',
      'item.acc.2': '黑色细颈链',
      'item.acc.3': '粉色花朵发夹',
      'item.acc.4': '珍珠项链',
      'item.acc.5': '黑色贝雷帽',
      'item.acc.6': '银色星星发夹',
      'item.acc.7': '黑色choker',
      'item.acc.8': '米白针织围巾',
      'item.acc.9': '斜挎包',
      'item.acc.10': '双手手提包',
      'item.acc.11': '兔耳朵',
      'item.acc.12': '猫耳朵',
      'item.acc.13': '狗耳朵',
      'item.acc.14': '海盗眼罩',
      'item.acc.15': '睡眠眼罩',
      'item.acc.16': '细框眼镜',
      'item.acc.17': '金色小皇冠',
      'item.acc.18': '花环头饰',
      'item.acc.19': '珍珠发箍',
      'item.acc.20': '黑色礼帽'
    },

    en: {
      'app.title': 'Anime Dress-Up Room TV',
      'preview.title': '✦ Anime Dress-Up Room ✦',
      'label.category': 'Category',
      'label.style': 'Style',
      'label.styleHint': '(D-pad to move · OK to wear)',
      'label.styleHintAcc': '(OK to add / remove · stack several)',
      'label.color': 'Color · Current: ',
      'palette.custom': 'Custom Color',
      'palette.reset': 'Reset Colors',
      'palette.random': 'Random Mix',
      'palette.settings': 'Settings',
      'gear.label': 'Settings',
      'modal.title': 'Custom Color',
      'modal.backspace': 'Backspace',
      'modal.apply': 'Apply',
      'modal.close': 'Close',
      'thumb.noneOf': 'No {cat}',
      'thumb.clearAcc': 'Clear All',
      'err.noPart': 'Nothing is worn in this category',
      'err.badFormat': 'Invalid format: 6 hex digits (0-9 / A-F)',
      'err.applied': 'Applied to "{cat} · {name}": #{hex}',
      'err.appliedMany': 'Applied to {n} accessories: #{hex}',
      'exit.title': 'Exit',
      'exit.text': 'Quit "Anime Dress-Up Room TV"?<br>Your outfit and colors are saved automatically and restored on next launch.',
      'exit.cancel': 'Cancel',
      'exit.ok': 'Quit',
      'settings.title': 'Settings',
      'settings.language': 'Language',
      'settings.other': 'More Settings',
      'settings.resetOutfit': 'Reset Outfit',
      'settings.help': 'Controls',
      'settings.exit': 'Quit App',
      'settings.close': 'Close',
      'settings.about': 'About',
      'settings.version': 'Version',
      'settings.qq': 'QQ Group',
      'settings.qqValue': '1125893496',
      'help.title': 'Controls',
      'help.text': 'D-pad to move focus, OK to confirm, Back to cancel/return',
      'help.close': 'Got it',
      'lang.auto': 'Follow System',
      'lang.zh': '简体中文',
      'lang.en': 'English',
      'cat.hair': 'Hair',
      'cat.top': 'Tops',
      'cat.skirt': 'Skirts',
      'cat.socks': 'Socks',
      'cat.shoes': 'Shoes',
      'cat.acc': 'Accessories',

      /* Hair */
      'item.hair.1': 'Black Long Straight',
      'item.hair.2': 'Pink Twin Tails',
      'item.hair.3': 'Silver Bob',
      'item.hair.4': 'Brown Long Curls',
      'item.hair.5': 'Black Low Braid',
      'item.hair.6': 'Pale Blonde Curls',
      'item.hair.7': 'Black High Ponytail',
      'item.hair.8': 'Chestnut Half-Up',
      'item.hair.9': 'Voluminous Waves',
      'item.hair.10': 'Bridal Updo',
      'item.hair.11': 'Sky Blue Twin Buns',
      'item.hair.12': 'Flax Shoulder Bob',
      'item.hair.13': 'Lavender Hime Cut',
      'item.hair.14': 'Ginger Twin Braids',
      /* Tops */
      'item.top.1': 'Maid Blouse',
      'item.top.2': 'Black Crop Tee',
      'item.top.3': 'Cream Knit Sweater',
      'item.top.4': 'Gothic Lace Top',
      'item.top.5': 'Light Blue Sailor Top',
      'item.top.6': 'Pink Puff Blouse',
      'item.top.7': 'Black Camisole',
      'item.top.8': 'Milky Knit Cardigan',
      'item.top.9': 'Navy JK Shirt',
      'item.top.10': 'Red Hoodie',
      'item.top.11': 'Utility Jacket',
      'item.top.12': 'Asymmetric Stage Top',
      'item.top.13': 'White Ruffle Blouse',
      'item.top.14': 'Violet Knit Vest',
      'item.top.15': 'Black Biker Jacket',
      'item.top.16': 'Wine Velvet Square Top',
      'item.top.17': 'Mint Knit Polo',
      'item.top.18': 'Yellow Puffer Vest',
      'item.top.19': 'Striped Long-Sleeve',
      /* Skirts */
      'item.skirt.1': 'Maid Long Pleated',
      'item.skirt.2': 'Pink Pleated Mini',
      'item.skirt.3': 'Deep Blue Drape',
      'item.skirt.4': 'Gothic Full Skirt',
      'item.skirt.5': 'Apricot Dress',
      'item.skirt.6': 'Charcoal JK Pleated',
      'item.skirt.7': 'White Lace Midi',
      'item.skirt.8': 'Black Bodycon Mini',
      'item.skirt.9': 'Blue Floral Slip',
      'item.skirt.10': 'Khaki Overall Skirt',
      'item.skirt.11': 'Qipao',
      'item.skirt.12': 'Wedding Gown',
      'item.skirt.13': 'Fluffy Full Skirt',
      'item.skirt.14': 'Denim A-Line Mini',
      'item.skirt.15': 'Pink Tulle Skirt',
      'item.skirt.16': 'Plaid Pleated Long',
      'item.skirt.17': 'Black Leather Mini',
      'item.skirt.18': 'White Tennis Pleats',
      'item.skirt.19': 'Butter Ombre Gown',
      'item.skirt.20': 'Pink Tiered Skirt',
      /* Socks */
      'item.socks.1': 'White Over-Knee Sheer',
      'item.socks.2': 'Black Over-Knee',
      'item.socks.3': 'White Ankle Socks',
      'item.socks.4': 'Black Lace Knee Socks',
      'item.socks.5': 'Gray Slouch Socks',
      'item.socks.6': 'White Lace Over-Knee',
      'item.socks.7': 'Black Striped Knee Socks',
      'item.socks.8': 'Pink Over-Knee',
      'item.socks.9': 'Wine Over-Knee',
      'item.socks.10': 'Black Lace Garter Socks',
      /* Shoes */
      'item.shoes.1': 'Maid Leather Shoes',
      'item.shoes.2': 'White Loafers',
      'item.shoes.3': 'Heeled Ankle Boots',
      'item.shoes.4': 'Beige Flats',
      'item.shoes.5': 'Brown Combat Boots',
      'item.shoes.6': 'White Sneakers',
      'item.shoes.7': 'Pink Round Pumps',
      'item.shoes.8': 'Beach Sandals',
      'item.shoes.9': 'Clogs',
      'item.shoes.10': 'White Tall Boots',
      'item.shoes.11': 'Gold Heels',
      'item.shoes.12': 'Black Oxfords',
      'item.shoes.13': 'Brown Snow Boots',
      /* Accessories */
      'item.acc.1': 'White Bow',
      'item.acc.2': 'Black Choker Chain',
      'item.acc.3': 'Pink Flower Clip',
      'item.acc.4': 'Pearl Necklace',
      'item.acc.5': 'Black Beret',
      'item.acc.6': 'Silver Star Clip',
      'item.acc.7': 'Black Choker',
      'item.acc.8': 'Cream Knit Scarf',
      'item.acc.9': 'Crossbody Bag',
      'item.acc.10': 'Handbag',
      'item.acc.11': 'Bunny Ears',
      'item.acc.12': 'Cat Ears',
      'item.acc.13': 'Dog Ears',
      'item.acc.14': 'Pirate Eyepatch',
      'item.acc.15': 'Sleep Mask',
      'item.acc.16': 'Thin Glasses',
      'item.acc.17': 'Gold Crown',
      'item.acc.18': 'Flower Crown',
      'item.acc.19': 'Pearl Headband',
      'item.acc.20': 'Black Top Hat'
    }
  };

  /* ---------------- 内部状态 ---------------- */
  var mode = 'auto';
  var lang = FALLBACK;
  var listeners = [];

  function validMode(m) { return MODES.indexOf(m) !== -1; }

  /* 系统语言检测（等价 Application.systemLanguage） */
  function detectSystem() {
    var l = global.navigator.language || global.navigator.userLanguage || 'zh';
    return /^zh/i.test(l) ? 'zh' : 'en';
  }

  /* 读取偏好（等价 PlayerPrefs.GetString） */
  function readMode() {
    try {
      var v = global.localStorage.getItem(STORE_KEY);
      if (validMode(v)) return v;
    } catch (e) { /* 隐私模式等异常，忽略 */ }
    return 'auto';
  }

  /* 写入偏好（等价 PlayerPrefs.SetString + Save） */
  function writeMode(m) {
    try { global.localStorage.setItem(STORE_KEY, m); } catch (e) {}
  }

  function resolve() {
    lang = (mode === 'zh' || mode === 'en') ? mode : detectSystem();
  }

  function syncHtmlLang() {
    try {
      global.document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
      global.document.body.className = 'lang-' + lang;
    } catch (e) {}
  }

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](lang); } catch (e) {}
    }
  }

  /* ---------------- 对外 API ---------------- */
  var I18N = {
    /* 初始化：localStorage 优先，无记录则自动检测系统语言 */
    init: function () {
      mode = readMode();
      resolve();
      syncHtmlLang();
      return lang;
    },

    lang: function () { return lang; },
    mode: function () { return mode; },

    /* 取词条，支持 {var} 占位替换；缺词回退中文，再缺回退 key 本身 */
    t: function (key, vars) {
      var d = DICT[lang] || DICT[FALLBACK];
      var s = d[key];
      if (s == null) s = DICT[FALLBACK][key];
      if (s == null) s = key;
      if (vars) {
        s = s.replace(/\{(\w+)\}/g, function (m, k) {
          return vars[k] != null ? vars[k] : m;
        });
      }
      return s;
    },

    /* 服装部件名：按 分类+id 查字典，缺词回退原始 name 字段 */
    itemName: function (catKey, item) {
      var d = DICT[lang] || DICT[FALLBACK];
      var k = 'item.' + catKey + '.' + (item && item.id);
      if (d[k] != null) return d[k];
      return (item && item.name) || '';
    },

    /* 刷新静态标记文本 */
    applyStatic: function () {
      var nodes = global.document.querySelectorAll('[data-i18n]');
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].textContent = I18N.t(nodes[i].getAttribute('data-i18n'));
      }
      var htmls = global.document.querySelectorAll('[data-i18n-html]');
      for (var j = 0; j < htmls.length; j++) {
        htmls[j].innerHTML = I18N.t(htmls[j].getAttribute('data-i18n-html'));
      }
    },

    /* 手动切换语言模式：auto / zh / en，立即持久化并广播 */
    setMode: function (m) {
      if (!validMode(m)) return lang;
      mode = m;
      writeMode(m);
      resolve();
      syncHtmlLang();
      notify();
      return lang;
    },

    onChange: function (fn) {
      if (typeof fn === 'function') listeners.push(fn);
    }
  };

  global.I18N = I18N;
})(window);
