/* 二次元换装小屋 TV版 v3.0
 * 全量同步 HTML 原版 SVG 数据：发型10 / 上衣12 / 裙子13 / 袜子7 / 鞋子9 / 配饰16
 * 纯 D-pad 焦点引擎（动态网格）+ 主色染色引擎 + 十六进制虚拟键盘 */

function $(id) { return document.getElementById(id); }

/* ========== 固定身体模板（原封不动） ========== */
var BODY_SVG = '<path class="skin" d="M128 118 Q150 128 172 118 L172 140 Q150 150 128 140 Z" fill="#e8c8bc"/>'
+ '<path d="M118 138 Q112 160 110 200 L110 260 Q110 270 120 272 L180 272 Q190 270 190 260 L190 200 Q188 160 182 138 Z" fill="url(#skinGrad)"/>'
+ '<path d="M110 150 Q96 180 94 230 Q93 250 100 260 L112 258 Q114 240 116 220 Q118 190 122 160 Z" fill="url(#skinGrad)"/>'
+ '<path d="M190 150 Q204 180 206 230 Q207 250 200 260 L188 258 Q186 240 184 220 Q182 190 178 160 Z" fill="url(#skinGrad)"/>'
+ '<ellipse cx="104" cy="262" rx="9" ry="11" fill="url(#skinGrad)"/>'
+ '<ellipse cx="196" cy="262" rx="9" ry="11" fill="url(#skinGrad)"/>'
+ '<path d="M122 270 Q118 340 116 420 Q115 460 120 480 L138 480 Q140 440 142 380 Q144 320 146 272 Z" fill="url(#skinGrad)"/>'
+ '<path d="M178 270 Q182 340 184 420 Q185 460 180 480 L162 480 Q160 440 158 380 Q156 320 154 272 Z" fill="url(#skinGrad)"/>'
+ '<ellipse cx="150" cy="85" rx="42" ry="48" fill="url(#skinGrad)"/>'
+ '<ellipse class="skin" cx="109" cy="88" rx="6" ry="9" fill="#f5d8cc"/>'
+ '<ellipse class="skin" cx="191" cy="88" rx="6" ry="9" fill="#f5d8cc"/>'
+ '<ellipse class="eye-white" cx="135" cy="90" rx="10" ry="12" fill="#ffffff"/>'
+ '<ellipse cx="135" cy="90" rx="8" ry="11" fill="#2a2a3a"/>'
+ '<ellipse class="eye-white" cx="165" cy="90" rx="10" ry="12" fill="#ffffff"/>'
+ '<ellipse cx="165" cy="90" rx="8" ry="11" fill="#2a2a3a"/>'
+ '<circle cx="137" cy="86" r="2.6" fill="#fff"/><circle cx="167" cy="86" r="2.6" fill="#fff"/>'
+ '<path d="M126 75 Q135 72 144 75" stroke="#5a4a4a" stroke-width="2" fill="none" stroke-linecap="round"/>'
+ '<path d="M156 75 Q165 72 174 75" stroke="#5a4a4a" stroke-width="2" fill="none" stroke-linecap="round"/>'
+ '<circle cx="150" cy="100" r="1.5" fill="#d8b8ac" opacity="0.6"/>'
+ '<path d="M144 110 Q150 115 156 110" stroke="#d88a8a" stroke-width="2" fill="none" stroke-linecap="round"/>'
+ '<ellipse cx="126" cy="102" rx="6" ry="3" fill="#f8b8b8" opacity="0.4"/>'
+ '<ellipse cx="174" cy="102" rx="6" ry="3" fill="#f8b8b8" opacity="0.4"/>';

/* ================= 发型（共10套） ================= */
var hairs=[
{id:1,name:'黑色长直发',svg:'<path d="M108 80 Q98 140 100 220 Q102 280 112 310 Q120 318 128 312 Q120 280 118 220 Q116 150 120 90 Z" fill="#1a1a2a"/>'
+'<path d="M192 80 Q202 140 200 220 Q198 280 188 310 Q180 318 172 312 Q180 280 182 220 Q184 150 180 90 Z" fill="#1a1a2a"/>'
+'<path d="M108 82 Q108 42 150 38 Q192 42 192 82 Q192 70 180 64 Q150 56 120 64 Q108 70 108 82 Z" fill="#222236"/>'
+'<path d="M108 82 Q110 72 120 68 Q135 62 150 62 Q165 62 180 68 Q190 72 192 82 Q185 80 178 84 Q165 78 150 78 Q135 78 122 84 Q115 80 108 82 Z" fill="#1a1a2a"/>'
+'<path d="M115 80 Q120 92 128 96 L124 82 Z" fill="#15151f"/><path d="M185 80 Q180 92 172 96 L176 82 Z" fill="#15151f"/>'
+'<path d="M140 78 Q142 94 148 98 L146 80 Z" fill="#15151f"/><path d="M160 78 Q158 94 152 98 L154 80 Z" fill="#15151f"/>'},
{id:2,name:'浅粉双马尾',svg:'<path d="M112 60 Q80 80 72 140 Q68 180 80 200 Q90 210 96 195 Q90 170 96 140 Q102 110 118 90 Z" fill="#ffc0d8"/>'
+'<path d="M188 60 Q220 80 228 140 Q232 180 220 200 Q210 210 204 195 Q210 170 204 140 Q198 110 182 90 Z" fill="#ffc0d8"/>'
+'<ellipse cx="115" cy="62" rx="8" ry="6" fill="#f0a8c4"/><ellipse cx="185" cy="62" rx="8" ry="6" fill="#f0a8c4"/>'
+'<path d="M108 80 Q108 44 150 40 Q192 44 192 80 Q188 68 175 62 Q150 56 125 62 Q112 68 108 80 Z" fill="#ffc8de"/>'
+'<path d="M110 78 Q120 66 135 64 Q130 76 128 88 Z" fill="#ffb8d2"/>'
+'<path d="M135 64 Q145 60 150 64 Q148 78 142 86 Z" fill="#ffc8de"/>'
+'<path d="M150 64 Q165 60 170 64 Q168 78 158 86 Z" fill="#ffb8d2"/>'
+'<path d="M170 64 Q182 68 190 78 Q180 84 172 88 Z" fill="#ffc8de"/>'
+'<path d="M110 82 Q106 100 108 115 Q112 108 114 95 Z" fill="#ffb8d2"/>'
+'<path d="M190 82 Q194 100 192 115 Q188 108 186 95 Z" fill="#ffb8d2"/>'},
{id:3,name:'银灰波波头',svg:'<path d="M106 80 Q102 110 108 135 Q114 148 122 148 Q118 135 116 120 Q114 100 118 82 Z" fill="#c8c8d4"/>'
+'<path d="M194 80 Q198 110 192 135 Q186 148 178 148 Q182 135 184 120 Q186 100 182 82 Z" fill="#c8c8d4"/>'
+'<path d="M108 80 Q108 44 150 40 Q192 44 192 80 Q192 120 180 140 Q165 150 150 150 Q135 150 120 140 Q108 120 108 80 Z" fill="#d0d0dc"/>'
+'<path d="M125 146 Q138 152 150 152 Q162 152 175 146 Q170 140 150 140 Q130 140 125 146 Z" fill="#b8b8c8"/>'
+'<path d="M112 78 Q120 66 135 64 Q130 78 126 86 Q118 84 112 78 Z" fill="#c0c0ce"/>'
+'<path d="M135 64 Q150 60 165 64 Q160 80 150 86 Q140 80 135 64 Z" fill="#c8c8d4"/>'
+'<path d="M165 64 Q180 66 188 78 Q182 84 174 86 Q170 78 165 64 Z" fill="#c0c0ce"/>'},
{id:4,name:'棕色长卷发',svg:'<path d="M112 78 Q96 120 100 170 Q104 210 96 250 Q92 280 104 300 Q112 310 118 300 Q112 280 116 250 Q120 220 116 180 Q112 140 120 100 Z" fill="#7a5238"/>'
+'<path d="M188 78 Q204 120 200 170 Q196 210 204 250 Q208 280 196 300 Q188 310 182 300 Q188 280 184 250 Q180 220 184 180 Q188 140 180 100 Z" fill="#7a5238"/>'
+'<path d="M108 80 Q108 44 150 40 Q192 44 192 80 Q188 70 175 66 Q150 72 125 66 Q112 70 108 80 Z" fill="#8a6040"/>'
+'<path d="M150 42 Q148 60 146 72" stroke="#6a4428" stroke-width="1.5" fill="none"/>'
+'<path d="M110 78 Q118 64 135 62 Q128 76 120 90 Q114 86 110 78 Z" fill="#7a5238"/>'
+'<path d="M190 78 Q182 64 165 62 Q172 76 180 90 Q186 86 190 78 Z" fill="#7a5238"/>'},
{id:5,name:'黑色低麻花辫',svg:'<path d="M108 80 Q108 44 150 40 Q192 44 192 80 Q188 70 175 66 Q150 60 125 66 Q112 70 108 80 Z" fill="#222236"/>'
+'<path d="M110 78 Q120 66 135 64 Q128 76 120 90 Q114 86 110 78 Z" fill="#1a1a2a"/>'
+'<path d="M148 66 Q160 60 175 64 Q186 70 190 80 Q182 84 172 82 Q160 76 148 72 Z" fill="#1a1a2a"/>'
+'<path d="M108 82 Q100 110 108 135 Q115 145 125 145 Q120 130 120 110 Q120 95 122 82 Z" fill="#1e1e30"/>'
+'<path d="M192 82 Q200 110 196 135 Q195 142 188 145 Q185 130 184 110 Q184 95 182 82 Z" fill="#1e1e30"/>'
+'<g transform="translate(178,148)">'
+'<ellipse cx="0" cy="10" rx="11" ry="9" fill="#1a1a2a"/><ellipse cx="-6" cy="22" rx="9" ry="8" fill="#252538"/>'
+'<ellipse cx="6" cy="34" rx="9" ry="8" fill="#1a1a2a"/><ellipse cx="-6" cy="46" rx="9" ry="8" fill="#252538"/>'
+'<ellipse cx="6" cy="58" rx="9" ry="8" fill="#1a1a2a"/><ellipse cx="-6" cy="70" rx="9" ry="8" fill="#252538"/>'
+'<ellipse cx="6" cy="82" rx="9" ry="8" fill="#1a1a2a"/><ellipse cx="-4" cy="94" rx="8" ry="7" fill="#252538"/>'
+'<path d="M-8 108 Q0 114 8 108 L6 116 Q0 120 -6 116 Z" fill="#8a2a3a"/></g>'},
{id:6,name:'浅金羊毛卷',svg:'<path d="M104 88 Q98 115 106 138 Q114 150 124 148 Q118 132 116 112 Q114 95 118 80 Z" fill="#e8d088"/>'
+'<path d="M196 88 Q202 115 194 138 Q186 150 176 148 Q182 132 184 112 Q186 95 182 80 Z" fill="#e8d088"/>'
+'<path d="M106 82 Q104 42 150 36 Q196 42 194 82 Q198 100 190 118 Q198 126 190 138 Q180 148 168 146 Q178 128 174 108 Q180 88 174 70 Q158 56 150 56 Q124 56 112 70 Q106 88 110 108 Q106 128 116 146 Q104 148 96 138 Q88 126 96 118 Q88 100 96 82 Z" fill="#f0d898"/>'
+'<g fill="#f0d898" stroke="#d8bc70" stroke-width="0.8">'
+'<circle cx="108" cy="66" r="9"/><circle cx="126" cy="48" r="10"/><circle cx="150" cy="40" r="10"/>'
+'<circle cx="174" cy="48" r="10"/><circle cx="192" cy="66" r="9"/><circle cx="100" cy="90" r="8"/>'
+'<circle cx="200" cy="90" r="8"/><circle cx="110" cy="138" r="7"/><circle cx="190" cy="138" r="7"/></g>'},
{id:7,name:'黑色高马尾',svg:'<path d="M152 42 Q172 64 178 130 Q184 190 176 250 Q172 276 166 286 Q172 264 170 220 Q166 150 158 88 Q154 64 150 48 Z" fill="#1a1a2a"/>'
+'<ellipse cx="152" cy="44" rx="9" ry="6" fill="#2a2a40"/>'
+'<path d="M108 82 Q108 44 150 38 Q192 44 192 82 Q188 70 175 64 Q150 58 125 64 Q112 70 108 82 Z" fill="#222236"/>'
+'<path d="M110 78 Q120 64 132 62 Q126 74 120 86 Q114 84 110 78 Z" fill="#1a1a2a"/>'
+'<path d="M132 62 Q142 58 150 64 Q146 76 140 84 Q134 78 130 70 Z" fill="#1e1e30"/>'
+'<path d="M150 64 Q160 58 170 62 Q166 74 160 84 Q154 78 150 70 Z" fill="#1a1a2a"/>'
+'<path d="M170 62 Q182 66 190 78 Q184 84 178 86 Q174 76 170 68 Z" fill="#1e1e30"/>'
+'<path d="M108 82 Q104 108 110 128 Q114 132 118 128 Q114 112 114 95 Z" fill="#1e1e30"/>'
+'<path d="M192 82 Q196 108 190 128 Q186 132 182 128 Q186 112 186 95 Z" fill="#1e1e30"/>'},
{id:8,name:'栗色半扎发',svg:'<path d="M110 82 Q102 130 106 190 Q110 240 118 270 Q124 276 128 270 Q122 240 120 200 Q118 150 122 100 Z" fill="#7a4a30"/>'
+'<path d="M190 82 Q198 130 194 190 Q190 240 182 270 Q176 276 172 270 Q178 240 180 200 Q182 150 178 100 Z" fill="#7a4a30"/>'
+'<path d="M108 82 Q108 44 150 40 Q192 44 192 82 Q188 70 175 66 Q150 60 125 66 Q112 70 108 82 Z" fill="#8a5a3c"/>'
+'<ellipse cx="150" cy="68" rx="10" ry="5" fill="#6a3e28"/>'
+'<path d="M146 72 Q142 90 146 100 Q150 90 154 100 Q158 90 154 72 Z" fill="#7a4a30"/>'
+'<path d="M112 78 Q122 64 138 62 Q130 76 124 90 Q116 86 112 78 Z" fill="#7a4a30"/>'
+'<path d="M138 62 Q150 58 162 64 Q156 78 148 86 Q142 78 138 70 Z" fill="#8a5a3c"/>'
+'<path d="M162 64 Q178 66 188 78 Q182 86 174 88 Q168 76 162 70 Z" fill="#7a4a30"/>'},
{id:9,name:'蓬松大波浪',svg:'<path d="M108 78 Q92 130 96 200 Q90 250 104 292 Q116 288 112 262 Q108 220 116 170 Q108 120 120 84 Z" fill="#c89060"/>'
+'<path d="M192 78 Q208 130 204 200 Q210 250 196 292 Q184 288 188 262 Q192 220 184 170 Q192 120 180 84 Z" fill="#c89060"/>'
+'<circle cx="100" cy="238" r="15" fill="#b88050"/><circle cx="104" cy="278" r="13" fill="#c89060"/>'
+'<circle cx="200" cy="238" r="15" fill="#b88050"/><circle cx="196" cy="278" r="13" fill="#c89060"/>'
+'<path d="M108 80 Q108 44 150 40 Q192 44 192 80 Q176 64 150 62 Q124 64 108 80 Z" fill="#d8a070"/>'
+'<path d="M112 78 Q130 62 150 62 Q170 62 188 78 Q172 88 150 86 Q128 88 112 78 Z" fill="#b88050"/>'},
{id:10,name:'婚纱盘发',svg:'<ellipse cx="150" cy="38" rx="22" ry="15" fill="#5a4030"/>'
+'<circle cx="150" cy="32" r="4" fill="#e8d8a0"/>'
+'<path d="M108 82 Q108 50 150 46 Q192 50 192 82 Q176 70 150 70 Q124 70 108 82 Z" fill="#6a4e38"/>'
+'<path d="M112 80 Q130 70 150 70 Q170 70 188 80 Q172 90 150 88 Q128 90 112 80 Z" fill="#5a4030"/>'
+'<path d="M108 84 Q104 110 112 132 Q120 120 118 96 Z" fill="#6a4e38"/>'
+'<path d="M192 84 Q196 110 188 132 Q180 120 182 96 Z" fill="#6a4e38"/>'}
];

/* ================= 上衣（共12套） ================= */
var tops=[
{id:1,name:'女仆短袖衬衣',svg:'<path d="M112 140 Q108 170 108 210 L108 262 Q108 272 118 274 L182 274 Q192 272 192 262 L192 210 Q192 170 188 140 Q175 148 150 150 Q125 148 112 140 Z" fill="#f8f8fa"/>'
+'<path d="M128 138 L150 158 L138 168 L118 150 Z" fill="#fff" stroke="#d8d8e0" stroke-width="1"/>'
+'<path d="M172 138 L150 158 L162 168 L182 150 Z" fill="#fff" stroke="#d8d8e0" stroke-width="1"/>'
+'<path d="M112 148 Q98 160 96 185 Q100 190 108 188 Q112 175 116 160 Z" fill="#f8f8fa"/>'
+'<path d="M94 188 Q97 196 102 192 Q105 198 110 194 Q113 198 116 192 L114 186 Q108 190 102 186 Q98 190 94 188 Z" fill="#fff" stroke="#d8d8e0" stroke-width="0.8"/>'
+'<path d="M188 148 Q202 160 204 185 Q200 190 192 188 Q188 175 184 160 Z" fill="#f8f8fa"/>'
+'<path d="M206 188 Q203 196 198 192 Q195 198 190 194 Q187 198 184 192 L186 186 Q192 190 198 186 Q202 190 206 188 Z" fill="#fff" stroke="#d8d8e0" stroke-width="0.8"/>'
+'<circle cx="150" cy="175" r="2" fill="#d8d8e0"/><circle cx="150" cy="195" r="2" fill="#d8d8e0"/>'
+'<circle cx="150" cy="215" r="2" fill="#d8d8e0"/><circle cx="150" cy="235" r="2" fill="#d8d8e0"/>'},
{id:2,name:'黑色露腰T恤',svg:'<path d="M114 142 Q110 165 110 200 L110 232 Q110 240 120 242 L180 242 Q190 240 190 232 L190 200 Q190 165 186 142 Q172 150 150 152 Q128 150 114 142 Z" fill="#1a1a22"/>'
+'<path d="M132 140 Q150 156 168 140 Q160 134 150 134 Q140 134 132 140 Z" fill="#0f0f16"/>'
+'<path d="M114 148 Q100 158 98 180 Q104 186 112 182 Q114 168 118 156 Z" fill="#1a1a22"/>'
+'<path d="M186 148 Q200 158 202 180 Q196 186 188 182 Q186 168 182 156 Z" fill="#1a1a22"/>'
+'<path d="M110 232 L190 232" stroke="#0a0a10" stroke-width="2"/>'},
{id:3,name:'米白针织毛衣',svg:'<path d="M108 140 Q102 165 102 210 L102 268 Q102 278 114 280 L186 280 Q198 278 198 268 L198 210 Q198 165 192 140 Q176 150 150 152 Q124 150 108 140 Z" fill="#f0e8d8"/>'
+'<path d="M130 138 Q150 156 170 138 Q162 130 150 130 Q138 130 130 138 Z" fill="#e4dcc8"/>'
+'<path d="M108 146 Q92 165 88 210 Q86 245 94 262 Q102 268 108 262 Q104 240 106 210 Q108 180 114 158 Z" fill="#f0e8d8"/>'
+'<rect x="88" y="258" width="20" height="10" rx="3" fill="#e4dcc8"/>'
+'<path d="M192 146 Q208 165 212 210 Q214 245 206 262 Q198 268 192 262 Q196 240 194 210 Q192 180 186 158 Z" fill="#f0e8d8"/>'
+'<rect x="192" y="258" width="20" height="10" rx="3" fill="#e4dcc8"/>'
+'<rect x="102" y="266" width="96" height="14" rx="3" fill="#e4dcc8"/>'
+'<g stroke="#e0d8c4" stroke-width="0.8" opacity="0.7">'
+'<line x1="112" y1="175" x2="188" y2="175"/><line x1="110" y1="195" x2="190" y2="195"/>'
+'<line x1="108" y1="215" x2="192" y2="215"/><line x1="108" y1="235" x2="192" y2="235"/>'
+'<line x1="110" y1="255" x2="190" y2="255"/></g>'},
{id:4,name:'哥特蕾丝短袖',svg:'<path d="M112 140 Q108 168 108 210 L108 268 Q108 276 118 278 L182 278 Q192 276 192 268 L192 210 Q192 168 188 140 Q174 150 150 152 Q126 150 112 140 Z" fill="#1a1420"/>'
+'<path d="M130 138 Q150 160 170 138 Q165 150 150 162 Q135 150 130 138 Z" fill="#0e0a14"/>'
+'<path d="M128 136 Q132 128 136 134 Q140 126 144 134 Q148 126 150 134 Q152 126 156 134 Q160 126 164 134 Q168 128 172 136" stroke="#3a2a44" stroke-width="1.5" fill="none"/>'
+'<path d="M112 148 Q98 158 96 182 Q102 190 112 186 Q114 170 118 156 Z" fill="#1a1420"/>'
+'<path d="M94 184 Q98 192 104 188 Q108 194 114 188 L112 182 Q106 186 100 182 Q96 186 94 184 Z" fill="#2a1e34"/>'
+'<path d="M188 148 Q202 158 204 182 Q198 190 188 186 Q186 170 182 156 Z" fill="#1a1420"/>'
+'<path d="M206 184 Q202 192 196 188 Q192 194 186 188 L188 182 Q194 186 200 182 Q204 186 206 184 Z" fill="#2a1e34"/>'
+'<path d="M108 270 Q112 278 118 274 Q122 280 128 274 Q132 280 138 274 Q142 280 146 274 Q150 280 154 274 Q158 280 162 274 Q166 280 172 274 Q176 280 182 274 Q188 278 192 270" stroke="#3a2a44" stroke-width="1.5" fill="none"/>'},
{id:5,name:'浅蓝水手服',svg:'<path d="M112 140 Q108 168 108 210 L108 268 Q108 276 118 278 L182 278 Q192 276 192 268 L192 210 Q192 168 188 140 Q174 150 150 152 Q126 150 112 140 Z" fill="#a8c8e8"/>'
+'<path d="M112 140 Q108 130 118 128 L182 128 Q192 130 188 140 L170 168 L150 158 L130 168 Z" fill="#3a5a8a"/>'
+'<path d="M150 158 L138 150 L138 166 Z" fill="#fff"/><path d="M150 158 L162 150 L162 166 Z" fill="#fff"/>'
+'<circle cx="150" cy="158" r="3" fill="#f0f0f4"/>'
+'<path d="M148 162 L144 180 L150 176 L152 180 L156 176 L152 162 Z" fill="#fff"/>'
+'<path d="M112 148 Q98 158 96 182 Q102 190 112 186 Q114 170 118 156 Z" fill="#a8c8e8"/>'
+'<path d="M188 148 Q202 158 204 182 Q198 190 188 186 Q186 170 182 156 Z" fill="#a8c8e8"/>'},
{id:6,name:'粉色泡泡袖衬衫',svg:'<path d="M118 142 Q114 170 116 210 L120 258 Q126 268 134 270 L166 270 Q174 268 180 258 L184 210 Q186 170 182 142 Q170 150 150 152 Q130 150 118 142 Z" fill="#f8b8d0"/>'
+'<path d="M128 140 Q135 152 150 156 Q165 152 172 140 Q165 132 150 132 Q135 132 128 140 Z" fill="#fff" stroke="#f0a0c0" stroke-width="0.8"/>'
+'<path d="M118 144 Q96 140 92 165 Q92 182 104 188 Q114 184 116 168 Q118 156 120 148 Z" fill="#f8b8d0"/>'
+'<path d="M182 144 Q204 140 208 165 Q208 182 196 188 Q186 184 184 168 Q182 156 180 148 Z" fill="#f8b8d0"/>'
+'<circle cx="150" cy="172" r="1.8" fill="#f0a0c0"/><circle cx="150" cy="192" r="1.8" fill="#f0a0c0"/>'
+'<circle cx="150" cy="212" r="1.8" fill="#f0a0c0"/><circle cx="150" cy="232" r="1.8" fill="#f0a0c0"/>'
+'<circle cx="150" cy="250" r="1.8" fill="#f0a0c0"/>'},
{id:7,name:'黑色吊带背心',svg:'<path d="M126 148 Q122 175 122 215 L124 258 Q126 266 134 268 L166 268 Q174 266 176 258 L178 215 Q178 175 174 148 Q164 154 150 155 Q136 154 126 148 Z" fill="#1a1a22"/>'
+'<path d="M128 148 L124 128" stroke="#1a1a22" stroke-width="5" stroke-linecap="round"/>'
+'<path d="M172 148 L176 128" stroke="#1a1a22" stroke-width="5" stroke-linecap="round"/>'
+'<path d="M124 258 L176 258" stroke="#0a0a10" stroke-width="1.5"/>'},
{id:8,name:'奶白针织开衫',svg:'<path d="M132 148 Q128 175 128 220 L130 272 L170 272 L172 220 Q172 175 168 148 Q160 154 150 155 Q140 154 132 148 Z" fill="#f4ece4"/>'
+'<path d="M112 142 Q106 170 106 220 L108 274 Q110 282 120 282 L134 282 L132 220 Q132 175 130 150 Z" fill="#f0e8d8"/>'
+'<path d="M188 142 Q194 170 194 220 L192 274 Q190 282 180 282 L166 282 L168 220 Q168 175 170 150 Z" fill="#f0e8d8"/>'
+'<path d="M112 146 Q94 168 90 215 Q88 252 96 268 Q104 272 110 266 Q106 240 108 210 Q110 180 116 158 Z" fill="#f0e8d8"/>'
+'<rect x="88" y="264" width="22" height="10" rx="3" fill="#e0d4c0"/>'
+'<path d="M188 146 Q206 168 210 215 Q212 252 204 268 Q196 272 190 266 Q194 240 192 210 Q190 180 184 158 Z" fill="#f0e8d8"/>'
+'<rect x="190" y="264" width="22" height="10" rx="3" fill="#e0d4c0"/>'
+'<path d="M130 150 L150 182 L170 150" stroke="#d8ccb4" stroke-width="1.2" fill="none"/>'
+'<circle cx="139" cy="195" r="2.2" fill="#d8ccb4"/><circle cx="143" cy="225" r="2.2" fill="#d8ccb4"/>'
+'<circle cx="147" cy="255" r="2.2" fill="#d8ccb4"/>'},
{id:9,name:'藏青JK衬衫',svg:'<path d="M114 140 Q110 168 110 210 L110 268 Q110 276 120 278 L180 278 Q190 276 190 268 L190 210 Q190 168 186 140 Q174 148 150 150 Q126 148 114 140 Z" fill="#2c3e60"/>'
+'<path d="M126 136 L150 160 L142 168 L118 148 Z" fill="#3a4e72" stroke="#1e2e48" stroke-width="1"/>'
+'<path d="M174 136 L150 160 L158 168 L182 148 Z" fill="#3a4e72" stroke="#1e2e48" stroke-width="1"/>'
+'<path d="M114 148 Q100 158 98 182 Q104 190 112 186 Q114 170 118 156 Z" fill="#2c3e60"/>'
+'<path d="M186 148 Q200 158 202 182 Q196 190 188 186 Q186 170 182 156 Z" fill="#2c3e60"/>'
+'<circle cx="150" cy="175" r="2" fill="#1e2e48"/><circle cx="150" cy="195" r="2" fill="#1e2e48"/>'
+'<circle cx="150" cy="215" r="2" fill="#1e2e48"/><circle cx="150" cy="235" r="2" fill="#1e2e48"/>'
+'<circle cx="150" cy="255" r="2" fill="#1e2e48"/>'},
{id:10,name:'红色连帽卫衣',svg:'<path d="M118 130 Q110 150 116 172 Q124 162 130 150 Q140 158 150 160 Q160 158 170 150 Q176 162 184 172 Q190 150 182 130 Q170 116 150 114 Q130 116 118 130 Z" fill="#c83838"/>'
+'<path d="M110 142 Q104 170 106 215 L108 248 Q110 256 120 258 L180 258 Q190 256 192 248 L194 215 Q196 170 190 142 Q176 152 150 154 Q124 152 110 142 Z" fill="#d84040"/>'
+'<path d="M110 148 Q94 170 92 215 Q92 246 100 256 Q108 258 112 252 Q108 230 110 200 Q112 175 116 158 Z" fill="#d84040"/>'
+'<rect x="90" y="250" width="24" height="10" rx="3" fill="#b83030"/>'
+'<path d="M190 148 Q206 170 208 215 Q208 246 200 256 Q192 258 188 252 Q192 230 190 200 Q188 175 184 158 Z" fill="#d84040"/>'
+'<rect x="186" y="250" width="24" height="10" rx="3" fill="#b83030"/>'
+'<path d="M126 210 Q124 240 132 254 L168 254 Q176 240 174 210 Q160 218 150 218 Q140 218 126 210 Z" fill="#c83838"/>'
+'<rect x="108" y="246" width="84" height="12" rx="2" fill="#b83030"/>'},
{id:11,name:'工装外套',svg:'<path d="M110 140 Q106 180 108 262 L192 262 Q194 180 190 140 Q172 150 150 152 Q128 150 110 140 Z" fill="#8a7a4a"/>'
+'<path d="M126 136 L150 158 L142 168 L116 150 Z" fill="#7a6a40"/>'
+'<path d="M174 136 L150 158 L158 168 L184 150 Z" fill="#7a6a40"/>'
+'<path d="M110 150 Q92 168 90 216 Q94 242 108 248 L114 200 Z" fill="#8a7a4a"/>'
+'<path d="M190 150 Q208 168 210 216 Q206 242 192 248 L186 200 Z" fill="#8a7a4a"/>'
+'<rect x="118" y="178" width="28" height="24" rx="2" fill="#6a5e38"/>'
+'<rect x="154" y="178" width="28" height="24" rx="2" fill="#6a5e38"/>'
+'<path d="M150 158 L150 262" stroke="#5a4e2e" stroke-width="2"/>'
+'<rect x="108" y="256" width="84" height="10" fill="#6a5e38"/>'},
{id:12,name:'不对称舞台服',svg:'<path d="M118 142 Q112 180 114 256 L186 256 Q188 180 182 142 Q166 150 150 150 Q134 150 118 142 Z" fill="#2a2a44"/>'
+'<path d="M150 150 L186 142 Q188 180 186 256 L150 256 Z" fill="#d0407a"/>'
+'<path d="M118 150 Q100 160 98 186 L114 188 Z" fill="#1a1a30"/>'
+'<path d="M182 150 Q200 160 202 186 L186 188 Z" fill="#d0407a"/>'
+'<circle cx="150" cy="178" r="4" fill="#f0e0a0"/>'}
];

/* ================= 裙子（共13套） ================= */
var skirts=[
{id:1,name:'女仆百褶长裙',svg:'<rect x="112" y="268" width="76" height="10" fill="#1a1a22"/>'
+'<path d="M112 276 L100 430 Q100 436 108 436 L192 436 Q200 436 200 430 L188 276 Z" fill="#22222e"/>'
+'<g stroke="#15151e" stroke-width="1.2" opacity="0.8">'
+'<line x1="120" y1="278" x2="112" y2="432"/><line x1="132" y1="278" x2="128" y2="432"/>'
+'<line x1="144" y1="278" x2="144" y2="432"/><line x1="156" y1="278" x2="156" y2="432"/>'
+'<line x1="168" y1="278" x2="172" y2="432"/><line x1="180" y1="278" x2="188" y2="432"/></g>'
+'<path d="M100 430 Q100 436 108 436 L192 436 Q200 436 200 430 L198 442 Q190 448 180 444 Q170 448 160 444 Q150 448 140 444 Q130 448 120 444 Q110 448 102 442 Z" fill="#f4f4f8"/>'
+'<path d="M128 280 L122 428 L178 428 L172 280 Z" fill="#f8f8fa" opacity="0.95"/>'
+'<path d="M122 428 L178 428 L176 436 L124 436 Z" fill="#ececf4"/>'},
{id:2,name:'粉色短百褶裙',svg:'<rect x="114" y="266" width="72" height="8" fill="#e888a8"/>'
+'<path d="M114 272 L104 340 Q104 346 112 346 L188 346 Q196 346 196 340 L186 272 Z" fill="#f8a8c0"/>'
+'<g stroke="#e088a0" stroke-width="1.2" opacity="0.8">'
+'<line x1="122" y1="274" x2="116" y2="344"/><line x1="134" y1="274" x2="130" y2="344"/>'
+'<line x1="146" y1="274" x2="146" y2="344"/><line x1="158" y1="274" x2="158" y2="344"/>'
+'<line x1="170" y1="274" x2="174" y2="344"/><line x1="182" y1="274" x2="188" y2="344"/></g>'},
{id:3,name:'深蓝垂坠长裙',svg:'<rect x="112" y="266" width="76" height="9" fill="#2a3a5e"/>'
+'<path d="M112 274 L104 470 Q104 476 112 476 L188 476 Q196 476 196 470 L188 274 Z" fill="#3a4a72"/>'
+'<g stroke="#2e3e62" stroke-width="1.3" opacity="0.7">'
+'<path d="M122 278 Q118 350 116 470" fill="none"/><path d="M150 278 Q150 360 150 470" fill="none"/>'
+'<path d="M178 278 Q182 350 184 470" fill="none"/></g>'},
{id:4,name:'哥特大摆裙',svg:'<rect x="112" y="266" width="76" height="9" fill="#0e0a14"/>'
+'<path d="M112 274 L86 430 Q86 440 98 440 L202 440 Q214 440 214 430 L188 274 Z" fill="#1a1420"/>'
+'<path d="M96 358 L204 358 L206 372 Q198 378 190 372 Q182 378 174 372 Q166 378 158 372 Q150 378 142 372 Q134 378 126 372 Q118 378 110 372 Q102 378 94 372 Z" fill="#2a1e34"/>'
+'<path d="M86 430 L214 430 L216 444 Q208 452 198 446 Q188 452 178 446 Q168 452 158 446 Q148 452 138 446 Q128 452 118 446 Q108 452 98 446 Q88 452 84 444 Z" fill="#2a1e34"/>'},
{id:5,name:'浅杏色连衣裙',svg:'<path d="M114 140 Q110 165 112 210 L116 260 Q120 272 130 274 L170 274 Q180 272 184 260 L188 210 Q190 165 186 140 Q172 148 150 150 Q128 148 114 140 Z" fill="#f0e0c8"/>'
+'<path d="M132 138 Q150 154 168 138 Q160 132 150 132 Q140 132 132 138 Z" fill="#e8d4b8"/>'
+'<path d="M114 148 Q100 158 98 180 Q104 186 112 182 Q114 168 118 156 Z" fill="#f0e0c8"/>'
+'<path d="M186 148 Q200 158 202 180 Q196 186 188 182 Q186 168 182 156 Z" fill="#f0e0c8"/>'
+'<path d="M118 272 L102 400 Q102 408 112 408 L188 408 Q198 408 198 400 L182 272 Z" fill="#f0e0c8"/>'
+'<path d="M116 262 Q130 270 150 270 Q170 270 184 262 L184 266 Q170 274 150 274 Q130 274 116 266 Z" fill="#d8b890"/>'},
{id:6,name:'深灰JK百褶裙',svg:'<rect x="114" y="266" width="72" height="8" fill="#3a3e48"/>'
+'<path d="M114 272 L104 345 Q104 351 112 351 L188 351 Q196 351 196 345 L186 272 Z" fill="#4a4e58"/>'
+'<g stroke="#2e323c" stroke-width="1.5">'
+'<line x1="122" y1="274" x2="116" y2="349"/><line x1="134" y1="274" x2="130" y2="349"/>'
+'<line x1="146" y1="274" x2="146" y2="349"/><line x1="158" y1="274" x2="158" y2="349"/>'
+'<line x1="170" y1="274" x2="174" y2="349"/><line x1="182" y1="274" x2="188" y2="349"/></g>'},
{id:7,name:'白色蕾丝中裙',svg:'<rect x="114" y="266" width="72" height="8" fill="#f0f0f4"/>'
+'<path d="M114 272 L102 400 Q102 408 112 408 L188 408 Q198 408 198 400 L186 272 Z" fill="#f8f8fa"/>'
+'<path d="M104 358 L196 358 L198 370 Q192 376 186 370 Q180 376 174 370 Q168 376 162 370 Q156 376 150 370 Q144 376 138 370 Q132 376 126 370 Q120 376 114 370 Q108 376 102 370 Z" fill="#fff" stroke="#e0e0e8" stroke-width="0.6"/>'
+'<path d="M102 400 L198 400 L200 414 Q194 420 188 414 Q182 420 176 414 Q170 420 164 414 Q158 420 152 414 Q146 420 140 414 Q134 420 128 414 Q122 420 116 414 Q110 420 104 414 Q98 420 100 414 Z" fill="#fff" stroke="#e0e0e8" stroke-width="0.6"/>'},
{id:8,name:'黑色包臀短裙',svg:'<rect x="116" y="266" width="68" height="8" fill="#0a0a10"/>'
+'<path d="M116 272 L112 328 Q112 336 120 338 L180 338 Q188 336 188 328 L184 272 Z" fill="#1a1a22"/>'
+'<path d="M112 328 L188 328" stroke="#0a0a10" stroke-width="1.5"/>'},
{id:9,name:'淡蓝碎花吊带裙',svg:'<path d="M132 148 L128 128" stroke="#a8d0e8" stroke-width="4" stroke-linecap="round"/>'
+'<path d="M168 148 L172 128" stroke="#a8d0e8" stroke-width="4" stroke-linecap="round"/>'
+'<path d="M128 148 Q124 175 126 210 L130 260 Q136 270 144 272 L156 272 Q164 270 170 260 L174 210 Q176 175 172 148 Q162 156 150 157 Q138 156 128 148 Z" fill="#b8dcf0"/>'
+'<path d="M128 268 L112 380 Q112 388 122 388 L178 388 Q188 388 188 380 L172 268 Z" fill="#b8dcf0"/>'
+'<g fill="#f8a8c0">'
+'<circle cx="138" cy="190" r="2"/><circle cx="158" cy="200" r="2"/><circle cx="148" cy="220" r="2"/>'
+'<circle cx="140" cy="240" r="2"/><circle cx="162" cy="245" r="2"/><circle cx="128" cy="300" r="2"/>'
+'<circle cx="145" cy="310" r="2"/><circle cx="165" cy="320" r="2"/><circle cx="135" cy="340" r="2"/>'
+'<circle cx="155" cy="350" r="2"/><circle cx="175" cy="360" r="2"/><circle cx="125" cy="365" r="2"/></g>'},
{id:10,name:'卡其背带短裙',svg:'<path d="M128 148 L124 200 L128 268" stroke="#b8a070" stroke-width="6" fill="none" stroke-linecap="round"/>'
+'<path d="M172 148 L176 200 L172 268" stroke="#b8a070" stroke-width="6" fill="none" stroke-linecap="round"/>'
+'<circle cx="126" cy="180" r="2.5" fill="#8a7850"/><circle cx="174" cy="180" r="2.5" fill="#8a7850"/>'
+'<path d="M118 268 L110 340 Q110 348 120 348 L180 348 Q190 348 190 340 L182 268 Z" fill="#c4ac78"/>'
+'<path d="M128 200 L124 268 L176 268 L172 200 Q160 208 150 208 Q140 208 128 200 Z" fill="#c4ac78"/>'
+'<rect x="118" y="266" width="64" height="8" fill="#a89060"/>'},
{id:11,name:'旗袍',svg:'<path d="M128 130 Q150 142 172 130 L178 152 Q186 185 182 262 L118 262 Q114 185 122 152 Z" fill="#a82038"/>'
+'<path d="M124 150 Q104 156 100 180 Q108 186 118 182 Q120 166 126 156 Z" fill="#a82038"/>'
+'<path d="M176 150 Q196 156 200 180 Q192 186 182 182 Q180 166 174 156 Z" fill="#a82038"/>'
+'<path d="M118 262 L106 432 L150 432 L150 268 Z" fill="#a82038"/>'
+'<path d="M150 268 L182 262 L190 332 L150 332 Z" fill="#b02840"/>'
+'<path d="M128 130 Q150 142 172 130" fill="none" stroke="#e8c860" stroke-width="2"/>'
+'<path d="M172 134 Q150 182 120 252" fill="none" stroke="#e8c860" stroke-width="2"/>'
+'<path d="M150 332 L150 268" stroke="#e8c860" stroke-width="1.5"/>'
+'<circle cx="146" cy="172" r="3" fill="#e8c860"/><circle cx="139" cy="200" r="3" fill="#e8c860"/>'
+'<circle cx="132" cy="228" r="3" fill="#e8c860"/>'},
{id:12,name:'婚纱',svg:'<path d="M130 138 Q150 152 170 138 Q180 170 178 252 L122 252 Q120 170 130 138 Z" fill="#fafaff"/>'
+'<path d="M122 250 L84 452 Q112 462 150 462 Q188 462 216 452 L178 250 Z" fill="#f6f6fc"/>'
+'<path d="M84 452 Q112 464 150 464 Q188 464 216 452 L214 468 Q188 478 150 474 Q112 478 86 468 Z" fill="#ece8f4"/>'
+'<path d="M118 310 Q150 318 182 310" stroke="#e0d8ec" stroke-width="2" fill="none"/>'
+'<circle cx="150" cy="120" r="4" fill="#e8e0f0"/>'},
{id:13,name:'蓬松大摆裙',svg:'<rect x="112" y="266" width="76" height="9" rx="2" fill="#7a5a9a"/>'
+'<path d="M112 272 Q84 332 78 422 Q112 434 150 434 Q188 434 222 422 Q216 332 188 272 Z" fill="#9a7aba"/>'
+'<path d="M112 272 Q100 340 94 420 M150 274 L150 432 M188 272 Q200 340 206 420" stroke="#8a6aaa" stroke-width="1.5" fill="none"/>'}
];

/* 连身款（覆盖上半身）：穿着时强制隐藏上衣图层，避免上衣盖住裙身造成穿模
 * 5=浅杏色连衣裙 9=淡蓝碎花吊带裙 10=卡其背带短裙 11=旗袍 12=婚纱 */
var FULL_BODY_SKIRTS = { 5: 1, 9: 1, 10: 1, 11: 1, 12: 1 };

/* ================= 袜子（共7套） ================= */
var socks=[
{id:1,name:'白色过膝丝袜',svg:'<path d="M120 300 Q116 360 115 420 Q114 460 118 472 L138 472 Q140 440 142 380 Q144 330 144 300 Z" fill="#f4f4f8" opacity="0.92"/>'
+'<path d="M180 300 Q184 360 185 420 Q186 460 182 472 L162 472 Q160 440 158 380 Q156 330 156 300 Z" fill="#f4f4f8" opacity="0.92"/>'
+'<path d="M120 300 Q132 306 144 300" stroke="#e0e0e8" stroke-width="2" fill="none"/>'
+'<path d="M156 300 Q168 306 180 300" stroke="#e0e0e8" stroke-width="2" fill="none"/>'},
{id:2,name:'黑色过膝长袜',svg:'<path d="M120 300 Q116 360 115 420 Q114 460 118 472 L138 472 Q140 440 142 380 Q144 330 144 300 Z" fill="#1a1a22"/>'
+'<path d="M180 300 Q184 360 185 420 Q186 460 182 472 L162 472 Q160 440 158 380 Q156 330 156 300 Z" fill="#1a1a22"/>'
+'<path d="M120 300 Q132 306 144 300" stroke="#2e2e40" stroke-width="2" fill="none"/>'
+'<path d="M156 300 Q168 306 180 300" stroke="#2e2e40" stroke-width="2" fill="none"/>'},
{id:3,name:'白色短棉袜',svg:'<path d="M116 448 Q114 460 116 474 L140 474 Q140 460 138 448 Z" fill="#f4f4f8"/>'
+'<path d="M184 448 Q186 460 184 474 L160 474 Q160 460 162 448 Z" fill="#f4f4f8"/>'},
{id:4,name:'黑色蕾丝中筒袜',svg:'<path d="M118 380 Q115 420 116 460 Q117 472 120 474 L138 474 Q140 440 142 380 Z" fill="#1a1a22"/>'
+'<path d="M182 380 Q185 420 184 460 Q183 472 180 474 L162 474 Q160 440 158 380 Z" fill="#1a1a22"/>'
+'<path d="M118 380 Q124 372 130 378 Q136 370 142 378" stroke="#3a2a44" stroke-width="1.5" fill="none"/>'
+'<path d="M158 378 Q164 370 170 378 Q176 372 182 380" stroke="#3a2a44" stroke-width="1.5" fill="none"/>'},
{id:5,name:'浅灰堆堆袜',svg:'<path d="M116 418 Q113 438 115 458 Q117 472 124 476 L140 476 Q142 460 140 438 Q138 424 134 418 Z" fill="#c8c8d0"/>'
+'<path d="M115 432 Q128 438 140 432" stroke="#b0b0bc" stroke-width="1.3" fill="none"/>'
+'<path d="M184 418 Q187 438 185 458 Q183 472 176 476 L160 476 Q158 460 160 438 Q162 424 166 418 Z" fill="#c8c8d0"/>'
+'<path d="M185 446 Q172 452 160 446" stroke="#b0b0bc" stroke-width="1.3" fill="none"/>'},
{id:6,name:'白色蕾丝过膝袜',svg:'<path d="M120 300 Q116 360 115 420 Q114 460 118 472 L138 472 Q140 440 142 380 Q144 330 144 300 Z" fill="#f4f4f8"/>'
+'<path d="M180 300 Q184 360 185 420 Q186 460 182 472 L162 472 Q160 440 158 380 Q156 330 156 300 Z" fill="#f4f4f8"/>'
+'<path d="M120 296 Q126 286 132 294 Q138 286 144 294 L144 302 Q132 310 120 302 Z" fill="#fff" stroke="#d8d8e0" stroke-width="0.8"/>'
+'<path d="M156 294 Q162 286 168 294 Q174 286 180 296 L180 302 Q168 310 156 302 Z" fill="#fff" stroke="#d8d8e0" stroke-width="0.8"/>'},
{id:7,name:'黑色条纹中筒袜',svg:'<path d="M118 380 Q115 420 116 460 Q117 472 120 474 L138 474 Q140 440 142 380 Z" fill="#1a1a22"/>'
+'<path d="M182 380 Q185 420 184 460 Q183 472 180 474 L162 474 Q160 440 158 380 Z" fill="#1a1a22"/>'
+'<rect x="116" y="400" width="26" height="4" fill="#f0f0f4"/><rect x="116" y="410" width="26" height="4" fill="#f0f0f4"/>'
+'<rect x="158" y="400" width="26" height="4" fill="#f0f0f4"/><rect x="158" y="410" width="26" height="4" fill="#f0f0f4"/>'}
];

/* ================= 鞋子（共9套） ================= */
var shoes=[
{id:1,name:'女仆小皮鞋',svg:'<path d="M112 470 Q108 478 108 488 Q108 496 116 498 L140 498 Q146 498 146 490 L144 472 Z" fill="#14141c"/>'
+'<path d="M188 470 Q192 478 192 488 Q192 496 184 498 L160 498 Q154 498 154 490 L156 472 Z" fill="#14141c"/>'
+'<path d="M138 496 L142 506 L148 506 L146 496 Z" fill="#0a0a10"/>'
+'<path d="M162 496 L158 506 L152 506 L154 496 Z" fill="#0a0a10"/>'},
{id:2,name:'白色乐福鞋',svg:'<path d="M112 470 Q108 478 108 488 Q108 496 116 498 L140 498 Q146 498 146 490 L144 472 Z" fill="#f0f0f4"/>'
+'<rect x="122" y="476" width="18" height="5" rx="2" fill="#d8d8e0"/>'
+'<path d="M188 470 Q192 478 192 488 Q192 496 184 498 L160 498 Q154 498 154 490 L156 472 Z" fill="#f0f0f4"/>'
+'<rect x="160" y="476" width="18" height="5" rx="2" fill="#d8d8e0"/>'},
{id:3,name:'高跟短靴',svg:'<path d="M116 448 L114 478 Q108 486 108 496 Q108 502 116 502 L138 502 Q144 502 144 494 L142 472 L140 448 Z" fill="#1a1a22"/>'
+'<path d="M138 500 L136 514 L144 514 L144 500 Z" fill="#0a0a10"/>'
+'<path d="M184 448 L186 478 Q192 486 192 496 Q192 502 184 502 L162 502 Q156 502 156 494 L158 472 L160 448 Z" fill="#1a1a22"/>'
+'<path d="M162 500 L164 514 L156 514 L156 500 Z" fill="#0a0a10"/>'},
{id:4,name:'米色软底单鞋',svg:'<path d="M112 472 Q108 480 108 490 Q108 498 116 500 L140 500 Q146 500 146 492 L144 474 Z" fill="#e8d8c0"/>'
+'<path d="M188 472 Q192 480 192 490 Q192 498 184 500 L160 500 Q154 500 154 492 L156 474 Z" fill="#e8d8c0"/>'},
{id:5,name:'棕色马丁靴',svg:'<path d="M114 446 L110 480 Q106 488 108 498 Q110 506 120 506 L140 506 Q146 506 146 496 L144 468 L142 446 Z" fill="#6a4828"/>'
+'<path d="M108 500 L146 500 L146 508 L110 508 Z" fill="#2a1a0a"/>'
+'<path d="M186 446 L190 480 Q194 488 192 498 Q190 506 180 506 L160 506 Q154 506 154 496 L156 468 L158 446 Z" fill="#6a4828"/>'
+'<path d="M192 500 L154 500 L154 508 L190 508 Z" fill="#2a1a0a"/>'},
{id:6,name:'白色帆布鞋',svg:'<path d="M112 474 Q108 482 108 492 Q108 500 116 502 L140 502 Q146 502 146 494 L144 476 Z" fill="#f4f4f8"/>'
+'<path d="M108 498 L146 498 L146 504 L110 504 Z" fill="#e0e0e8"/>'
+'<path d="M188 474 Q192 482 192 492 Q192 500 184 502 L160 502 Q154 502 154 494 L156 476 Z" fill="#f4f4f8"/>'
+'<path d="M192 498 L154 498 L154 504 L190 504 Z" fill="#e0e0e8"/>'},
{id:7,name:'粉色圆头皮鞋',svg:'<path d="M112 472 Q108 480 108 490 Q108 498 116 500 L140 500 Q146 500 146 492 L144 474 Z" fill="#e878a8"/>'
+'<path d="M120 476 Q130 472 140 476" stroke="#c85888" stroke-width="3" fill="none" stroke-linecap="round"/>'
+'<path d="M188 472 Q192 480 192 490 Q192 498 184 500 L160 500 Q154 500 154 492 L156 474 Z" fill="#e878a8"/>'
+'<path d="M180 476 Q170 472 160 476" stroke="#c85888" stroke-width="3" fill="none" stroke-linecap="round"/>'},
{id:8,name:'沙滩拖鞋',svg:'<path d="M112 486 Q108 494 112 500 L140 500 Q146 500 146 492 L144 484 Z" fill="#e0a060"/>'
+'<path d="M120 484 Q128 472 136 484" stroke="#c88848" stroke-width="3" fill="none" stroke-linecap="round"/>'
+'<path d="M188 486 Q192 494 188 500 L160 500 Q154 500 154 492 L156 484 Z" fill="#e0a060"/>'
+'<path d="M180 484 Q172 472 164 484" stroke="#c88848" stroke-width="3" fill="none" stroke-linecap="round"/>'},
{id:9,name:'洞洞鞋',svg:'<path d="M108 480 Q106 496 114 502 L142 502 Q148 502 148 490 L146 478 Z" fill="#7ac8e0"/>'
+'<circle cx="120" cy="488" r="2" fill="#5aa8c0"/><circle cx="130" cy="486" r="2" fill="#5aa8c0"/><circle cx="138" cy="490" r="2" fill="#5aa8c0"/>'
+'<path d="M192 480 Q194 496 186 502 L158 502 Q152 502 152 490 L154 478 Z" fill="#7ac8e0"/>'
+'<circle cx="180" cy="488" r="2" fill="#5aa8c0"/><circle cx="170" cy="486" r="2" fill="#5aa8c0"/><circle cx="162" cy="490" r="2" fill="#5aa8c0"/>'}
];

/* ================= 配饰（共16件，可卸下） ================= */
var accessories=[
{id:1,name:'白色蝴蝶结',svg:'<g transform="translate(118,52)">'
+'<path d="M0 0 Q-16 -10 -18 4 Q-16 16 0 8 Z" fill="#fff" stroke="#e0e0e8" stroke-width="1"/>'
+'<path d="M0 0 Q16 -10 18 4 Q16 16 0 8 Z" fill="#f8f8fa" stroke="#e0e0e8" stroke-width="1"/>'
+'<rect x="-4" y="-4" width="8" height="12" rx="2" fill="#f0f0f4"/>'
+'<path d="M-3 8 L-8 22 L-2 20 L0 12 Z" fill="#fff"/><path d="M3 8 L8 22 L2 20 L0 12 Z" fill="#f8f8fa"/></g>'},
{id:2,name:'黑色细颈链',svg:'<path d="M128 134 Q150 144 172 134" stroke="#1a1a22" stroke-width="2.5" fill="none"/>'
+'<circle cx="150" cy="142" r="3" fill="#2a2a3a" stroke="#4a4a5a" stroke-width="0.8"/>'},
{id:3,name:'粉色花朵发夹',svg:'<g transform="translate(182,72)">'
+'<ellipse cx="0" cy="-8" rx="5" ry="7" fill="#ffb0c8"/>'
+'<ellipse cx="8" cy="-2" rx="5" ry="7" fill="#ffb0c8" transform="rotate(72 8 -2)"/>'
+'<ellipse cx="5" cy="8" rx="5" ry="7" fill="#ffb0c8" transform="rotate(144 5 8)"/>'
+'<ellipse cx="-5" cy="8" rx="5" ry="7" fill="#ffb0c8" transform="rotate(216 -5 8)"/>'
+'<ellipse cx="-8" cy="-2" rx="5" ry="7" fill="#ffb0c8" transform="rotate(288 -8 -2)"/>'
+'<circle cx="0" cy="0" r="3.5" fill="#ffe08a"/></g>'},
{id:4,name:'珍珠项链',svg:'<g fill="#f8f4e8" stroke="#d8d0bc" stroke-width="0.5">'
+'<circle cx="128" cy="142" r="2.8"/><circle cx="134" cy="147" r="2.8"/><circle cx="141" cy="152" r="2.8"/>'
+'<circle cx="150" cy="154" r="3.2"/><circle cx="159" cy="152" r="2.8"/><circle cx="166" cy="147" r="2.8"/>'
+'<circle cx="172" cy="142" r="2.8"/></g>'},
{id:5,name:'黑色贝雷帽',svg:'<g transform="translate(150,44)">'
+'<ellipse cx="0" cy="0" rx="46" ry="22" fill="#1a1a24"/>'
+'<path d="M-44 -2 Q-30 -22 0 -20 Q30 -22 44 -2 Q30 -10 0 -10 Q-30 -10 -44 -2 Z" fill="#22222e"/>'
+'<ellipse cx="0" cy="2" rx="46" ry="8" fill="#12121a"/>'
+'<circle cx="-4" cy="-18" r="3" fill="#2a2a38"/></g>'},
{id:6,name:'银色星星发夹',svg:'<g transform="translate(186,64)">'
+'<path d="M0 -10 L3 -3 L10 -3 L4 2 L6 10 L0 5 L-6 10 L-4 2 L-10 -3 L-3 -3 Z" fill="#d8dce8" stroke="#a8aeb8" stroke-width="0.8"/></g>'},
{id:7,name:'黑色choker',svg:'<path d="M124 128 Q150 142 176 128" stroke="#0a0a10" stroke-width="5" fill="none" stroke-linecap="round"/>'
+'<circle cx="150" cy="139" r="2.5" fill="#1a1a22" stroke="#3a3a48" stroke-width="0.6"/>'},
{id:8,name:'米白针织围巾',svg:'<path d="M122 126 Q110 138 116 152 Q124 160 134 158 Q126 150 128 140 Q140 148 150 148 Q160 148 172 140 Q174 150 166 158 Q176 160 184 152 Q190 138 178 126 Q165 136 150 136 Q135 136 122 126 Z" fill="#f0e8d8"/>'
+'<g stroke="#e0d4bc" stroke-width="0.7" opacity="0.7">'
+'<path d="M124 132 Q140 142 150 142 Q160 142 176 132" fill="none"/>'
+'<path d="M122 140 Q140 150 150 150 Q160 150 178 140" fill="none"/></g>'},
{id:9,name:'斜挎包',svg:'<path d="M118 142 Q150 205 188 256" stroke="#6a4a2a" stroke-width="3.5" fill="none"/>'
+'<rect x="176" y="252" width="36" height="28" rx="5" fill="#8a6a3a"/>'
+'<rect x="180" y="257" width="28" height="7" rx="2" fill="#6a4a2a"/>'
+'<circle cx="202" cy="271" r="2.2" fill="#d8c070"/>'},
{id:10,name:'双手手提包',svg:'<rect x="126" y="292" width="48" height="46" rx="6" fill="#a04a7a"/>'
+'<rect x="126" y="292" width="48" height="12" rx="6" fill="#8a3e68"/>'
+'<path d="M134 294 Q134 276 150 274" stroke="#5a2a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
+'<path d="M166 294 Q166 276 150 274" stroke="#5a2a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
+'<path d="M112 262 Q124 266 134 278" stroke="#5a2a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
+'<path d="M188 262 Q176 266 166 278" stroke="#5a2a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
+'<ellipse cx="106" cy="263" rx="8" ry="9" fill="#f5d8cc"/>'
+'<ellipse cx="194" cy="263" rx="8" ry="9" fill="#f5d8cc"/>'
+'<rect x="142" y="312" width="16" height="12" rx="2" fill="#e0a8c8"/>'},
{id:11,name:'兔耳朵',svg:'<defs>'
+'<linearGradient id="rbOut" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#eee6ec"/></linearGradient>'
+'<linearGradient id="rbIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd8e8"/><stop offset="100%" stop-color="#ffb8d0"/></linearGradient></defs>'
+'<g transform="rotate(-12 118 58)"><ellipse cx="118" cy="52" rx="11" ry="40" fill="url(#rbOut)" stroke="#e0d4dc"/><ellipse cx="118" cy="56" rx="5.5" ry="29" fill="url(#rbIn)"/></g>'
+'<g transform="rotate(12 182 58)"><ellipse cx="182" cy="52" rx="11" ry="40" fill="url(#rbOut)" stroke="#e0d4dc"/><ellipse cx="182" cy="56" rx="5.5" ry="29" fill="url(#rbIn)"/></g>'},
{id:12,name:'猫耳朵',svg:'<defs>'
+'<linearGradient id="ctOut" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#565662"/><stop offset="100%" stop-color="#2e2e38"/></linearGradient>'
+'<linearGradient id="ctIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f060a0"/><stop offset="100%" stop-color="#c03070"/></linearGradient></defs>'
+'<path d="M104 66 L118 22 L138 58 Z" fill="url(#ctOut)"/><path d="M112 60 L119 34 L131 56 Z" fill="url(#ctIn)"/>'
+'<path d="M196 66 L182 22 L162 58 Z" fill="url(#ctOut)"/><path d="M188 60 L181 34 L169 56 Z" fill="url(#ctIn)"/>'},
{id:13,name:'狗耳朵',svg:'<defs>'
+'<linearGradient id="dgOut" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#26262e"/><stop offset="100%" stop-color="#0a0a12"/></linearGradient>'
+'<linearGradient id="dgIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffdce2"/><stop offset="100%" stop-color="#ffbcc8"/></linearGradient></defs>'
+'<path d="M106 62 Q86 86 92 128 Q96 146 112 146 Q120 130 120 104 Q120 80 116 62 Z" fill="url(#dgOut)"/>'
+'<path d="M106 78 Q94 98 98 124 Q100 134 109 134 Q114 120 114 100 Q114 86 112 76 Z" fill="url(#dgIn)"/>'
+'<path d="M194 62 Q214 86 208 128 Q204 146 188 146 Q180 130 180 104 Q180 80 184 62 Z" fill="url(#dgOut)"/>'
+'<path d="M194 78 Q206 98 202 124 Q200 134 191 134 Q186 120 186 100 Q186 86 188 76 Z" fill="url(#dgIn)"/>'},
{id:14,name:'海盗眼罩',svg:'<path d="M106 86 Q150 78 194 86" stroke="#1a1a22" stroke-width="3" fill="none"/>'
+'<ellipse cx="135" cy="91" rx="13" ry="15" fill="#0c0c14" stroke="#2a2a38" stroke-width="1.5"/>'
+'<circle cx="131" cy="86" r="2.5" fill="#3a3a4a" opacity="0.7"/>'},
{id:15,name:'睡眠眼罩',svg:'<path d="M104 84 Q104 106 124 108 L176 108 Q196 106 196 84 Q176 74 150 74 Q124 74 104 84 Z" fill="#2a2438"/>'
+'<path d="M104 86 Q96 88 90 92 M196 86 Q204 88 210 92" stroke="#1a1a22" stroke-width="3" fill="none"/>'},
{id:16,name:'细框眼镜',svg:'<circle cx="135" cy="91" r="13" fill="rgba(255,255,255,0.06)" stroke="#14141c" stroke-width="2"/>'
+'<circle cx="165" cy="91" r="13" fill="rgba(255,255,255,0.06)" stroke="#14141c" stroke-width="2"/>'
+'<path d="M148 91 L152 91 M122 88 Q112 86 106 90 M178 88 Q188 86 194 90" stroke="#14141c" stroke-width="2" fill="none"/>'}
];

/* ========== 分类配置 ========== */
var CATS = [
  { key: 'hair',  label: '发型', data: hairs,       layer: 'L-hair'  },
  { key: 'top',   label: '上衣', data: tops,        layer: 'L-top'   },
  { key: 'skirt', label: '裙子', data: skirts,      layer: 'L-skirt' },
  { key: 'socks', label: '袜子', data: socks,       layer: 'L-socks' },
  { key: 'shoes', label: '鞋子', data: shoes,       layer: 'L-shoes' },
  { key: 'acc',   label: '配饰', data: accessories, layer: 'L-acc', removable: true }
];

var PRESETS = ['#f0a8c4', '#e64545', '#3380ff', '#33cc66', '#ffcc1a', '#8a5ae6', '#ffffff', '#1a1a2a'];

/* 状态：各分类当前穿着的下标；acc=-1 表示未佩戴 */
var state = { cat: 0, sel: { hair: 0, top: 0, skirt: 0, socks: 0, shoes: 0, acc: -1 } };
/* 染色记录：'分类:部件id' -> hex，切换款式后切回仍保留 */
var tints = {};

/* ========== 防抖自动保存（localStorage） ========== */
var SAVE_KEY = 'dressup_tv_v1';
var saveTimer = null;

function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(saveState, 400);
}
function saveState() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ sel: state.sel, tints: tints }));
  } catch (e) { /* 隐私模式等异常静默忽略 */ }
}
function loadState() {
  try {
    var raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    var d = JSON.parse(raw);
    if (d && d.sel) {
      for (var k in state.sel) if (typeof d.sel[k] === 'number') state.sel[k] = d.sel[k];
    }
    if (d && d.tints) tints = d.tints;
  } catch (e) { /* 数据损坏则忽略，用默认值 */ }
}

/* ========== DOM ========== */
var stage = $('stage');
var tabsEl = $('tabs'), stylesEl = $('styles'), paletteEl = $('palette');
var gearEl = $('gearBtn');
gearEl.onclick = function () { openSettings(); };
var palTarget = $('palTarget');
var modal = $('modal'), hexInput = $('hexInput'), keysEl = $('keys'), actionsEl = $('actions'),
    errEl = $('err'), previewSwatch = $('previewSwatch'), hexRow = $('hexRow');

/* ========== 舞台缩放 ========== */
function fitStage() {
  var s = Math.min((window.innerWidth || 1920) / 1920, (window.innerHeight || 1080) / 1080);
  stage.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
}
window.addEventListener('resize', fitStage);
fitStage();

/* ========== 染色引擎（保留明暗层次的主色替换） ========== */
function hexToHsl(hex) {
  if (typeof hex !== 'string' || hex[0] !== '#' || hex.length < 4) return [0, 0, 0];
  var n = parseInt(hex.slice(1), 16);
  if (isNaN(n)) return [0, 0, 0];
  var r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2;
  if (mx !== mn) {
    var d = mx - mn;
    s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
    if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}
function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
  var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r, g, b;
  if (h < 60) { r = c; g = x; b = 0; } else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; } else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; } else { r = c; g = 0; b = x; }
  function t(v) { return ('0' + Math.round((v + m) * 255).toString(16)).slice(-2); }
  return '#' + t(r) + t(g) + t(b);
}
/* 对某图层做整体染色：色相/饱和度对齐目标色，保留各元素相对明暗 */
function tintLayer(layerG, hex) {
  var tgt = hexToHsl(hex), items = [], mean = 0;
  var all = layerG.querySelectorAll('*');
  for (var i = 0; i < all.length; i++) {
    var el = all[i];
    for (var a = 0; a < 2; a++) {
      var attr = a ? 'stroke' : 'fill';
      var v = el.getAttribute(attr);
      if (v && v[0] === '#') {
        var l = hexToHsl(v)[2];
        items.push({ el: el, attr: attr, l: l });
        mean += l;
      }
    }
  }
  if (!items.length) return;
  mean /= items.length;
  for (var j = 0; j < items.length; j++) {
    var o = items[j];
    var nl = Math.max(.04, Math.min(.96, tgt[2] + (o.l - mean) * .9));
    o.el.setAttribute(o.attr, hslToHex(tgt[0], tgt[1], nl));
  }
}

/* ========== 渲染人物 ========== */
function renderChar() {
  $('L-body').innerHTML = BODY_SVG;
  // 穿着连身款裙子时隐藏上衣图层（上衣图层顺序在裙子之上，不隐藏会盖住裙身）
  var si = state.sel.skirt;
  var hideTop = si >= 0 && FULL_BODY_SKIRTS[skirts[si].id];
  for (var i = 0; i < CATS.length; i++) {
    var cat = CATS[i], idx = state.sel[cat.key], g = $(cat.layer);
    if (cat.key === 'top' && hideTop) { g.innerHTML = ''; continue; }
    if (idx == null || idx < 0) { g.innerHTML = ''; continue; }
    var item = cat.data[idx];
    g.innerHTML = item.svg;
    var t = tints[cat.key + ':' + item.id];
    if (t) tintLayer(g, t);
  }
}

/* ========== 缩略图人台 ========== */
function thumbBase() {
  return '<ellipse cx="150" cy="85" rx="42" ry="48" fill="#fde8e0" opacity="0.85"/>'
    + '<ellipse cx="135" cy="90" rx="7" ry="9" fill="#2a2a3a"/><ellipse cx="165" cy="90" rx="7" ry="9" fill="#2a2a3a"/>'
    + '<path d="M118 138 Q112 160 110 200 L110 260 Q110 270 120 272 L180 272 Q190 270 190 260 L190 200 Q188 160 182 138 Z" fill="#fde8e0" opacity="0.7"/>'
    + '<path d="M122 270 Q118 340 116 420 Q115 460 120 480 L138 480 Q140 440 142 380 Q144 320 146 272 Z" fill="#fde8e0" opacity="0.6"/>'
    + '<path d="M178 270 Q182 340 184 420 Q185 460 180 480 L162 480 Q160 440 158 380 Q156 320 154 272 Z" fill="#fde8e0" opacity="0.6"/>';
}

/* ========== 构建 Tab / 款式 / 调色板 ========== */
var tabEls = [], styleEls = [], palEls = [];

function buildTabs() {
  tabsEl.innerHTML = ''; tabEls = [];
  CATS.forEach(function (cat, i) {
    var b = document.createElement('div');
    b.className = 'tab' + (i === state.cat ? ' active' : '');
    b.textContent = I18N.t('cat.' + cat.key);
    b.onclick = function () { selectCat(i); };
    tabsEl.appendChild(b);
    tabEls.push(b);
  });
}

function buildStyles() {
  stylesEl.innerHTML = ''; styleEls = [];
  stylesEl.scrollTop = 0;
  var cat = CATS[state.cat];

  // 可卸下分类（配饰）：首格为“无”
  if (cat.removable) {
    var none = document.createElement('div');
    none.className = 'thumb none' + (state.sel[cat.key] < 0 ? ' selected' : '');
    none.textContent = I18N.t('thumb.noneOf', { cat: I18N.t('cat.' + cat.key) });
    none.onclick = function () { selectStyle(-1); };
    stylesEl.appendChild(none);
    styleEls.push(none);
  }

  cat.data.forEach(function (item, i) {
    var d = document.createElement('div');
    d.className = 'thumb' + (state.sel[cat.key] === i ? ' selected' : '');
    d.innerHTML = '<svg viewBox="0 0 300 520" xmlns="http://www.w3.org/2000/svg">'
      + '<rect width="300" height="520" fill="#1e2a4a"/>' + thumbBase() + item.svg + '</svg>'
      + '<div class="tname">' + I18N.itemName(cat.key, item) + '</div>';
    d.onclick = function () { selectStyle(i); };
    stylesEl.appendChild(d);
    styleEls.push(d);
  });
}

function buildPalette() {
  paletteEl.innerHTML = ''; palEls = [];
  PRESETS.forEach(function (c) {
    var d = document.createElement('div');
    d.className = 'swatch';
    d.style.background = c;
    d.onclick = function () { applyPreset(c); };
    paletteEl.appendChild(d);
    palEls.push(d);
  });
  var custom = document.createElement('div');
  custom.className = 'btn-custom';
  custom.textContent = I18N.t('palette.custom');
  custom.onclick = openModal;
  paletteEl.appendChild(custom);
  palEls.push(custom);

  var reset = document.createElement('div');
  reset.className = 'btn-custom';
  reset.textContent = I18N.t('palette.reset');
  reset.onclick = resetColors;
  paletteEl.appendChild(reset);
  palEls.push(reset);

  var rand = document.createElement('div');
  rand.className = 'btn-custom';
  rand.textContent = I18N.t('palette.random');
  rand.onclick = randomOutfit;
  paletteEl.appendChild(rand);
  palEls.push(rand);
}

/* 随机搭配：每个分类随机抽一件（配饰有概率不戴），并清空上一套的染色 */
function randomOutfit() {
  CATS.forEach(function (cat) {
    var n = cat.data.length;
    state.sel[cat.key] = (cat.removable && Math.random() < 0.3) ? -1 : Math.floor(Math.random() * n);
  });
  tints = {};
  renderChar();
  scheduleSave();
  buildStyles();
  buildMainNav();
  setFocus(palEls[palEls.length - 1]);
}

/* 重置：清空全部染色，恢复所有服饰默认配色 */
function resetColors() {
  tints = {};
  renderChar();
  scheduleSave();
}

/* ========== 选择逻辑 ========== */
function curCat() { return CATS[state.cat]; }

function selectCat(i) {
  state.cat = i;
  buildTabs();
  buildStyles();
  palTarget.textContent = I18N.t('cat.' + CATS[i].key);
  buildMainNav();
  setFocus(tabEls[i]);
}

function selectStyle(i) {
  var cat = curCat();
  // 可卸下分类：点当前穿着的同款 = 卸下
  if (cat.removable && state.sel[cat.key] === i) i = -1;
  state.sel[cat.key] = i;
  renderChar();
  scheduleSave();
  buildStyles();
  buildMainNav();
  // 焦点停留在原款式格上
  var focusIdx = cat.removable ? (i + 1) : i;
  setFocus(styleEls[Math.max(0, focusIdx)]);
}

function applyPreset(c) {
  var cat = curCat(), idx = state.sel[cat.key];
  if (idx == null || idx < 0) return;
  tints[cat.key + ':' + cat.data[idx].id] = c;
  renderChar();
  scheduleSave();
}

/* ========== 焦点引擎（动态 4 列网格） ========== */
var navMap = new Map();
var curEl = null;
var COLS = 4;

function link(el, l, r, u, d) { navMap.set(el, { l: l, r: r, u: u, d: d }); }

function setFocus(el) {
  if (curEl) curEl.classList.remove('focused');
  curEl = el;
  if (el) {
    el.classList.add('focused');
    if (el.parentNode === stylesEl) ensureVisible(el);
  }
}

/* 款式网格滚动跟随焦点 */
function ensureVisible(el) {
  var c = stylesEl;
  var top = el.offsetTop, bottom = top + el.offsetHeight;
  if (top < c.scrollTop + 8) c.scrollTop = top - 16;
  else if (bottom > c.scrollTop + c.clientHeight - 8) c.scrollTop = bottom - c.clientHeight + 16;
}

function move(dir) {
  if (!curEl) return;
  var n = navMap.get(curEl);
  if (!n) return;
  var t = n[dir];
  if (t) setFocus(t);
}

function buildMainNav() {
  navMap.clear();
  var T = tabEls.length, S = styleEls.length, P = palEls.length, i, j, k;

  // Tab 行：左右循环，下 -> 网格对应列
  for (i = 0; i < T; i++) {
    var col = Math.round(i / (T - 1) * (COLS - 1));
    link(tabEls[i], tabEls[(i + T - 1) % T], tabEls[(i + 1) % T], null,
      styleEls[Math.min(col, S - 1)]);
  }
  // 款式网格
  // 右上角格（第 0 行最后一列）的「上」「右」改为跃迁到设置齿轮；齿轮的「左」「下」「上」回退到该格
  var topRight = styleEls[Math.min(COLS - 1, S - 1)];
  var hasGear = !!(gearEl && topRight);
  for (j = 0; j < S; j++) {
    var row = Math.floor(j / COLS), c = j % COLS;
    var isTopRight = hasGear && row === 0 && c === COLS - 1;
    link(styleEls[j],
      c > 0 ? styleEls[j - 1] : styleEls[j],
      isTopRight ? gearEl : ((c < COLS - 1 && j + 1 < S) ? styleEls[j + 1] : styleEls[j]),
      isTopRight ? gearEl : (row > 0 ? styleEls[j - COLS] : tabEls[Math.round(c / (COLS - 1) * (T - 1))]),
      j + COLS < S ? styleEls[j + COLS] : palEls[Math.round(c / (COLS - 1) * (P - 1))]);
  }
  // 齿轮自身：左/上/下 -> 网格右上角；右 -> 死区（屏幕最右侧，无相邻控件）
  if (hasGear) link(gearEl, topRight, null, topRight, topRight);
  // 颜色行：左右循环，上 -> 网格末行对应列
  var rows = Math.ceil(S / COLS);
  for (k = 0; k < P; k++) {
    var gc = Math.round(k / (P - 1) * (COLS - 1));
    link(palEls[k], palEls[(k + P - 1) % P], palEls[(k + 1) % P],
      styleEls[Math.min((rows - 1) * COLS + gc, S - 1)], null);
  }
}

/* ========== 自定义颜色弹窗 ========== */
var inputEl = hexRow, keyEls = [], actEls = [];
var KEY_CHARS = ['#','0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'];

function buildModal() {
  keysEl.innerHTML = ''; keyEls = [];
  KEY_CHARS.forEach(function (ch) {
    var b = document.createElement('div');
    b.className = 'mbtn';
    b.textContent = ch;
    b.onclick = function () { pressChar(ch); };
    keysEl.appendChild(b);
    keyEls.push(b);
  });
  actionsEl.innerHTML = ''; actEls = [];
  [[I18N.t('modal.backspace'), backspace],
   [I18N.t('modal.apply'), applyColor],
   [I18N.t('modal.close'), closeModal]].forEach(function (p) {
    var b = document.createElement('div');
    b.className = 'mbtn';
    b.textContent = p[0];
    b.onclick = p[1];
    actionsEl.appendChild(b);
    actEls.push(b);
  });
}

function buildModalNav() {
  navMap.clear();
  link(inputEl, null, null, null, keyEls[0]);
  var K = keyEls.length, MC = 5;
  for (var i = 0; i < K; i++) {
    var row = Math.floor(i / MC), col = i % MC;
    link(keyEls[i],
      col > 0 ? keyEls[i - 1] : keyEls[i],
      (col < MC - 1 && i + 1 < K) ? keyEls[i + 1] : keyEls[i],
      row > 0 ? keyEls[i - MC] : inputEl,
      (i + MC < K) ? keyEls[i + MC] : actEls[Math.min(col, actEls.length - 1)]);
  }
  for (var a = 0; a < actEls.length; a++) {
    link(actEls[a],
      actEls[Math.max(0, a - 1)],
      actEls[Math.min(actEls.length - 1, a + 1)],
      keyEls[Math.min(15 + a, K - 1)],
      null);
  }
}

function openModal() {
  hexInput.value = '';
  errEl.textContent = '';
  updatePreview();
  modal.classList.remove('hidden');
  buildModalNav();
  setFocus(inputEl);
}

function closeModal() {
  modal.classList.add('hidden');
  // 交还焦点：取消输入框原生聚焦并退出系统键盘输入态，焦点落回虚拟键盘区
  hexInput.blur();
  setInputMode(false);
  buildMainNav();
  setFocus(palEls[palEls.length - 1]);
}

function pressChar(ch) {
  var v = hexInput.value.toUpperCase();
  if (v.length >= 7) return;
  hexInput.value = v + ch;
  updatePreview();
}

function backspace() {
  hexInput.value = hexInput.value.slice(0, -1);
  updatePreview();
}

function cleanHex() {
  return hexInput.value.trim().toUpperCase().replace(/^#/, '');
}

function updatePreview() {
  var v = cleanHex();
  previewSwatch.style.background = /^[0-9A-F]{6}$/.test(v) ? '#' + v : '#000';
}

function applyColor() {
  var cat = curCat(), idx = state.sel[cat.key];
  if (idx == null || idx < 0) {
    errEl.style.color = '#ff6b6b';
    errEl.textContent = I18N.t('err.noPart');
    return;
  }
  var v = cleanHex();
  if (!/^[0-9A-F]{6}$/.test(v)) {
    errEl.style.color = '#ff6b6b';
    errEl.textContent = I18N.t('err.badFormat');
    return;
  }
  tints[cat.key + ':' + cat.data[idx].id] = '#' + v;
  renderChar();
  scheduleSave();
  errEl.style.color = '#7bd88f';
  errEl.textContent = I18N.t('err.applied', {
    cat: I18N.t('cat.' + cat.key),
    name: I18N.itemName(cat.key, cat.data[idx]),
    hex: v
  });
}

/* ========== 系统软键盘桥接（已恢复：点击/聚焦输入框弹出系统软键盘输入） ========== */
function setInputMode(on) {
  if (window.AndroidNative && window.AndroidNative.setInputMode) {
    try { window.AndroidNative.setInputMode(on); } catch (e) {}
  }
}
// 聚焦输入框（点击/确认键触发原生 focus）→ 打开系统软键盘输入态
// 同时清理所有残留高亮：WebView 会给聚焦的 input 画一圈系统主题色（小米为橙色）焦点框，
// 这里清除除 #hexRow 之外的一切 .focused，并把焦点重新钉回输入框行（紫色），避免出现"幽灵橙框"
hexInput.addEventListener('focus', function () {
  var stray = document.querySelectorAll('.focused');
  for (var i = 0; i < stray.length; i++) {
    if (stray[i] !== inputEl) stray[i].classList.remove('focused');
  }
  setFocus(inputEl);
  setInputMode(true);
});
// 失焦（点虚拟键盘 / 关闭弹窗 / 键盘收起）→ 退出软键盘输入态，焦点交还虚拟键盘区
hexInput.addEventListener('blur', function () {
  setInputMode(false);
  if (curEl === inputEl) setFocus(keyEls[0]);
});
hexInput.addEventListener('input', updatePreview);

/* ========== 按键分发 ========== */
/* 方向键：仅驱动自建焦点引擎；若输入框处于系统软键盘输入态，放行给 IME
 * 确认键：焦点在输入框行时，请求原生 focus → 唤起系统软键盘打字 */
document.addEventListener('keydown', function (e) {
  var k = e.key;

  if (k === 'ArrowUp' || k === 'ArrowDown' || k === 'ArrowLeft' || k === 'ArrowRight') {
    if (window.AndroidNative && document.activeElement === hexInput) return; // 软键盘打开时交给 IME
    move({ ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[k]);
    e.preventDefault();
    return;
  }

  if (k === 'Enter' || k === ' ') {
    if (curEl === inputEl) {
      // 确认键聚焦输入框行：唤起系统软键盘（焦点保留在输入框，不下跳到 # 键）
      try { hexInput.focus(); } catch (err) {}
      e.preventDefault();
      return;
    }
    if (curEl && curEl.click) curEl.click();
    e.preventDefault();
  }
});

/* ========== 退出确认弹窗（遥控器返回键/ESC 触发，默认焦点在「取消」） ========== */
var exitModal = $('exitModal'),
    exitCancel = $('exitCancel'),
    exitOk = $('exitOk');
var exitFrom = null;

/* 弹窗导航映射：必须在弹窗打开时重建！
 * 根因：buildMainNav()/buildModalNav() 都会 navMap.clear()，
 * 顶层静态 link 在初始化时即被清空 → 方向键拿不到映射 → 焦点死锁在「取消」。
 * 修复：弹窗激活时 buildExitNav() 重建映射，四方向全部互相指向，←→↑↓ 均可切换，
 * 且 navMap 中只剩这两个按钮，背景按键监听自然被阻断（拿不到映射不响应）。 */
function buildExitNav() {
  navMap.clear();
  link(exitCancel, exitOk, exitOk, exitOk, exitOk);
  link(exitOk, exitCancel, exitCancel, exitCancel, exitCancel);
}

exitCancel.onclick = function () {
  exitModal.classList.add('hidden');
  exitCancel.classList.remove('focused');
  // 从设置弹窗的「退出软件」进来时，取消后必须回到设置弹窗的隔离导航，不能泄到背景
  if (!settingsModal.classList.contains('hidden')) {
    buildSettingsNav();
    setFocus(exitFrom || actionEls[actionEls.length - 1] || settingsClose);
  } else {
    buildMainNav(); // 恢复主界面导航映射
    setFocus(exitFrom || tabEls[0]); // 交还焦点：回到打开前的主界面焦点
  }
};
exitOk.onclick = function () {
  try {
    if (window.AndroidNative && window.AndroidNative.requestExit) {
      window.AndroidNative.requestExit();
      return;
    }
  } catch (e) {}
  saveState();
  if (window.close) { try { window.close(); } catch (e2) {} }
};

/* ========== 设置弹窗（语言设置 + 其他设置 + 关于） ========== */
var settingsModal = $('settingsModal'),
    langList = $('langList'),
    actionList = $('actionList'),
    settingsClose = $('settingsClose');
var settingsFrom = null, langEls = [], actionEls = [];
var LANG_MODES = [['auto', 'lang.auto'], ['zh', 'lang.zh'], ['en', 'lang.en']];

function modeIndex(m) {
  for (var i = 0; i < LANG_MODES.length; i++) if (LANG_MODES[i][0] === m) return i;
  return 0;
}

function buildLangList() {
  langList.innerHTML = ''; langEls = [];
  var cur = I18N.mode();
  LANG_MODES.forEach(function (m) {
    var b = document.createElement('div');
    b.className = 'mbtn' + (cur === m[0] ? ' selected' : '');
    b.textContent = I18N.t(m[1]);
    b.onclick = function () { I18N.setMode(m[0]); }; // 持久化 + 广播重建
    langList.appendChild(b);
    langEls.push(b);
  });
}

/* 其他设置按钮：重置穿搭 / 操作说明 / 退出软件 */
function buildActionList() {
  actionList.innerHTML = ''; actionEls = [];
  [[I18N.t('settings.resetOutfit'), resetOutfit],
   [I18N.t('settings.help'), openHelp],
   [I18N.t('settings.exit'), openExitModal]].forEach(function (p) {
    var b = document.createElement('div');
    b.className = 'mbtn';
    b.textContent = p[0];
    b.onclick = p[1];
    actionList.appendChild(b);
    actionEls.push(b);
  });
}

/* 重置穿搭：全部回到初始造型（默认第一件，配饰不佩戴），并清空染色 */
function resetOutfit() {
  state.sel = { hair: 0, top: 0, skirt: 0, socks: 0, shoes: 0, acc: -1 };
  tints = {};
  renderChar();
  scheduleSave();
  buildStyles();
  // 设置弹窗打开期间不重建主界面导航，避免弹窗焦点隔离被破坏
  setFocus(actionEls[0]);
}

function buildSettingsNav() {
  navMap.clear();
  var n = langEls.length, m = actionEls.length;
  for (var i = 0; i < n; i++) {
    link(langEls[i], langEls[(i + n - 1) % n], langEls[(i + 1) % n], null,
      actionEls[Math.min(i, m - 1)]);
  }
  for (var j = 0; j < m; j++) {
    link(actionEls[j], actionEls[(j + m - 1) % m], actionEls[(j + 1) % m],
      langEls[Math.min(j, n - 1)], settingsClose);
  }
  link(settingsClose, null, null, actionEls[1] || actionEls[0], actionEls[1] || actionEls[0]);
}

function openSettings() {
  settingsFrom = curEl;
  if (curEl) curEl.classList.remove('focused');
  curEl = null;
  buildLangList();
  buildActionList();
  settingsModal.classList.remove('hidden');
  buildSettingsNav();
  setFocus(langEls[modeIndex(I18N.mode())]);
}

function closeSettings() {
  settingsModal.classList.add('hidden');
  buildMainNav();
  setFocus(settingsFrom || palEls[0]);
  settingsFrom = null;
}

settingsClose.onclick = closeSettings;

/* ========== 操作说明小提示框（叠在设置弹窗之上，单按钮焦点） ========== */
var helpModal = $('helpModal'),
    helpClose = $('helpClose');
var helpFrom = null;

function openHelp() {
  helpFrom = curEl || null;
  if (curEl) curEl.classList.remove('focused');
  curEl = null;
  helpModal.classList.remove('hidden');
  navMap.clear();
  link(helpClose, helpClose, helpClose, helpClose, helpClose);
  setFocus(helpClose);
}

function closeHelp() {
  helpModal.classList.add('hidden');
  helpClose.classList.remove('focused');
  if (!settingsModal.classList.contains('hidden')) {
    buildSettingsNav();            // 回到设置弹窗的导航映射
    setFocus(helpFrom || langEls[0]);
  } else {
    buildMainNav();
    setFocus(helpFrom || tabEls[0]);
  }
  helpFrom = null;
}

helpClose.onclick = closeHelp;

/* 语言变更后全量重建动态 DOM（tabs / 款式名 / 调色板 / 弹窗按钮 / 静态标记） */
function applyLanguage() {
  document.title = I18N.t('app.title');
  I18N.applyStatic();
  buildTabs();
  buildStyles();
  buildPalette();
  buildModal();
  palTarget.textContent = I18N.t('cat.' + curCat().key);
  if (!settingsModal.classList.contains('hidden')) {
    buildLangList();
    buildActionList();
    buildSettingsNav();
    setFocus(langEls[modeIndex(I18N.mode())]);
  } else {
    buildMainNav();
    setFocus(tabEls[state.cat] || tabEls[0]);
  }
}

/* 供原生 Activity 在拦截 BACK/ESC 键时调用：逐层关闭弹窗，最外层才弹退出确认 */
window.showExitConfirm = function () {
  // 已弹出时再按返回 = 「取消」（关闭弹窗，防误触优先，绝不直接退出）
  if (!exitModal.classList.contains('hidden')) { exitCancel.onclick(); return; }
  // 操作说明弹窗在最上层，返回键优先关闭它
  if (!helpModal.classList.contains('hidden')) { closeHelp(); return; }
  // 若设置弹窗正开着，返回键优先关闭它（逐层退出）
  if (!settingsModal.classList.contains('hidden')) { closeSettings(); return; }
  // 若自定义颜色弹窗正开着，返回键优先关闭它（逐层退出）
  if (!modal.classList.contains('hidden')) { closeModal(); return; }
  openExitModal();
};

/* 直接弹出退出确认框（设置弹窗「退出软件」按钮用，跳过逐层关闭逻辑） */
function openExitModal() {
  exitFrom = curEl; // 保存当前焦点，取消时交还
  if (curEl) curEl.classList.remove('focused');
  curEl = null;
  exitModal.classList.remove('hidden');
  buildExitNav();       // 重建两按钮导航，方向键方可切换
  setFocus(exitCancel); // 默认焦点在「取消」
}

/* ========== 初始化 ========== */
loadState();
I18N.init();                  // 优先 localStorage 偏好，无记录则按 navigator.language 自动检测
I18N.onChange(applyLanguage); // 语言切换后全量重建界面
applyLanguage();              // 首屏按当前语言构建全部动态 DOM 与焦点导航
renderChar();
setFocus(tabEls[state.cat] || tabEls[0]);

console.log('[DressUpTV] 初始化完成，当前语言 = ' + I18N.lang() + '（模式 ' + I18N.mode() + '）');
