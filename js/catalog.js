/* Shape, pattern, and straw catalogs for 慢慢喝. */
(function (global) {
  const CX = 180;

  function bottle(partial) {
    return Object.assign(
      {
        family: "bottle",
        cx: CX,
        lid: "sport",
        drink: "straw",
      },
      partial
    );
  }

  function baby(partial) {
    return Object.assign(
      {
        family: "baby",
        cx: CX,
        lid: "baby",
        drink: "nipple",
      },
      partial
    );
  }

  function duck(partial) {
    return Object.assign(
      {
        family: "duckbill",
        cx: CX,
        lid: "duckbill",
        drink: "spout",
      },
      partial
    );
  }

  const BOTTLE_SHAPES = [
    bottle({
      id: "cylinder",
      name: "直筒水壺",
      outline:
        "M126 136 C126 116 142 104 160 104 L200 104 C218 104 234 116 234 136 L234 406 C234 430 214 444 180 444 C146 444 126 430 126 406 Z",
      inner:
        "M136 144 C136 128 148 118 162 118 L198 118 C212 118 224 128 224 144 L224 402 C224 420 208 432 180 432 C152 432 136 420 136 402 Z",
      liquidTop: 128,
      liquidBottom: 426,
      strawBottom: 418,
      mouthY: 104,
      mouthW: 78,
    }),
    bottle({
      id: "mason",
      name: "寬口玻璃罐",
      lid: "mason",
      outline:
        "M112 168 L112 150 C112 136 124 128 140 128 L220 128 C236 128 248 136 248 150 L248 168 L252 184 L252 404 C252 430 230 444 180 444 C130 444 108 430 108 404 L108 184 Z",
      inner:
        "M122 176 L122 156 C122 146 130 140 142 140 L218 140 C230 140 238 146 238 156 L238 176 L242 188 L242 400 C242 420 224 432 180 432 C136 432 118 420 118 400 L118 188 Z",
      liquidTop: 156,
      liquidBottom: 426,
      strawBottom: 416,
      mouthY: 128,
      mouthW: 112,
    }),
    bottle({
      id: "hourglass",
      name: "收腰瓶",
      outline:
        "M128 132 C128 114 144 104 180 104 C216 104 232 114 232 132 L228 196 C214 214 206 236 206 268 C206 300 216 322 230 342 L236 406 C236 430 214 444 180 444 C146 444 124 430 124 406 L130 342 C144 322 154 300 154 268 C154 236 146 214 132 196 Z",
      inner:
        "M138 140 C138 126 150 118 180 118 C210 118 222 126 222 140 L218 198 C206 214 200 236 200 268 C200 298 208 318 220 336 L226 402 C226 420 208 432 180 432 C152 432 134 420 134 402 L140 336 C152 318 160 298 160 268 C160 236 154 214 142 198 Z",
      liquidTop: 128,
      liquidBottom: 426,
      strawBottom: 418,
      mouthY: 104,
      mouthW: 76,
    }),
    bottle({
      id: "square",
      name: "方瓶",
      outline:
        "M118 140 C118 118 132 108 152 108 L208 108 C228 108 242 118 242 140 L242 412 C242 430 228 442 208 442 L152 442 C132 442 118 430 118 412 Z",
      inner:
        "M128 148 C128 130 138 122 154 122 L206 122 C222 122 232 130 232 148 L232 408 C232 422 222 430 206 430 L154 430 C138 430 128 422 128 408 Z",
      liquidTop: 132,
      liquidBottom: 424,
      strawBottom: 416,
      mouthY: 108,
      mouthW: 80,
    }),
    bottle({
      id: "taper",
      name: "錐形瓶",
      outline:
        "M142 132 C142 114 154 104 180 104 C206 104 218 114 218 132 L246 406 C248 430 226 444 180 444 C134 444 112 430 114 406 Z",
      inner:
        "M150 140 C150 126 160 118 180 118 C200 118 210 126 210 140 L236 402 C237 420 220 432 180 432 C140 432 123 420 124 402 Z",
      liquidTop: 128,
      liquidBottom: 426,
      strawBottom: 416,
      mouthY: 104,
      mouthW: 70,
    }),
    bottle({
      id: "gourd",
      name: "葫蘆瓶",
      outline:
        "M150 128 C150 112 162 102 180 102 C198 102 210 112 210 128 L208 168 C232 180 248 206 248 236 C248 262 236 282 220 294 C244 310 258 338 258 368 C258 412 226 444 180 444 C134 444 102 412 102 368 C102 338 116 310 140 294 C124 282 112 262 112 236 C112 206 128 180 152 168 Z",
      inner:
        "M158 136 C158 124 166 116 180 116 C194 116 202 124 202 136 L200 172 C220 182 236 204 236 234 C236 256 226 274 212 286 C234 300 246 326 246 366 C246 404 218 432 180 432 C142 432 114 404 114 366 C114 326 126 300 148 286 C134 274 124 256 124 234 C124 204 140 182 160 172 Z",
      liquidTop: 128,
      liquidBottom: 426,
      strawBottom: 418,
      mouthY: 102,
      mouthW: 64,
    }),
    bottle({
      id: "slim",
      name: "細長杯",
      outline:
        "M146 128 C146 112 156 104 180 104 C204 104 214 112 214 128 L210 414 C210 432 198 444 180 444 C162 444 150 432 150 414 Z",
      inner:
        "M154 136 C154 124 162 118 180 118 C198 118 206 124 206 136 L202 410 C202 424 194 432 180 432 C166 432 158 424 158 410 Z",
      liquidTop: 126,
      liquidBottom: 426,
      strawBottom: 418,
      mouthY: 104,
      mouthW: 62,
    }),
    bottle({
      id: "hex",
      name: "六角瓶",
      outline:
        "M150 108 L210 108 L246 148 L246 400 L210 440 L150 440 L114 400 L114 148 Z",
      inner:
        "M154 120 L206 120 L234 154 L234 394 L206 428 L154 428 L126 394 L126 154 Z",
      liquidTop: 132,
      liquidBottom: 422,
      strawBottom: 414,
      mouthY: 108,
      mouthW: 64,
    }),
    bottle({
      id: "pear",
      name: "梨形瓶",
      outline:
        "M156 126 C156 110 166 102 180 102 C194 102 204 110 204 126 L202 168 C236 186 258 230 258 286 C258 372 226 444 180 444 C134 444 102 372 102 286 C102 230 124 186 158 168 Z",
      inner:
        "M164 134 C164 122 170 116 180 116 C190 116 196 122 196 134 L194 174 C224 190 246 230 246 284 C246 364 218 432 180 432 C142 432 114 364 114 284 C114 230 136 190 166 174 Z",
      liquidTop: 128,
      liquidBottom: 426,
      strawBottom: 418,
      mouthY: 102,
      mouthW: 56,
    }),
    bottle({
      id: "canteen",
      name: "扁圓壺",
      outline:
        "M156 124 C156 110 166 102 180 102 C194 102 204 110 204 124 L204 156 C250 168 286 214 286 286 C286 372 242 444 180 444 C118 444 74 372 74 286 C74 214 110 168 156 156 Z",
      inner:
        "M164 132 C164 122 170 116 180 116 C190 116 196 122 196 132 L196 164 C238 176 274 218 274 286 C274 364 234 432 180 432 C126 432 86 364 86 286 C86 218 122 176 164 164 Z",
      liquidTop: 148,
      liquidBottom: 426,
      strawBottom: 416,
      mouthY: 102,
      mouthW: 52,
    }),
    bottle({
      id: "boba",
      name: "珍奶杯",
      lid: "dome",
      outline:
        "M108 168 L124 414 C126 432 146 444 180 444 C214 444 234 432 236 414 L252 168 C254 154 236 146 180 146 C124 146 106 154 108 168 Z",
      inner:
        "M120 176 L134 408 C136 422 152 432 180 432 C208 432 224 422 226 408 L240 176 C241 166 226 160 180 160 C134 160 119 166 120 176 Z",
      liquidTop: 164,
      liquidBottom: 426,
      strawBottom: 418,
      mouthY: 146,
      mouthW: 140,
    }),
    bottle({
      id: "handled",
      name: "雙耳瓶",
      outline:
        "M132 136 C132 116 146 106 180 106 C214 106 228 116 228 136 L228 408 C228 430 210 444 180 444 C150 444 132 430 132 408 Z",
      inner:
        "M142 144 C142 128 152 120 180 120 C208 120 218 128 218 144 L218 404 C218 420 204 432 180 432 C156 432 142 420 142 404 Z",
      liquidTop: 130,
      liquidBottom: 426,
      strawBottom: 418,
      mouthY: 106,
      mouthW: 74,
      handles: "bottle",
    }),
  ];

  const BABY_SHAPES = [
    baby({
      id: "baby-classic",
      name: "標準奶瓶",
      outline:
        "M128 168 C128 150 142 140 180 140 C218 140 232 150 232 168 L232 408 C232 430 214 444 180 444 C146 444 128 430 128 408 Z",
      inner:
        "M138 176 C138 162 148 154 180 154 C212 154 222 162 222 176 L222 404 C222 420 208 432 180 432 C152 432 138 420 138 404 Z",
      liquidTop: 162,
      liquidBottom: 426,
      mouthY: 140,
      mouthW: 86,
      marks: true,
    }),
    baby({
      id: "baby-wide",
      name: "寬口奶瓶",
      outline:
        "M108 176 C108 154 128 142 180 142 C232 142 252 154 252 176 L248 406 C246 430 222 444 180 444 C138 444 114 430 112 406 Z",
      inner:
        "M120 184 C120 166 136 156 180 156 C224 156 240 166 240 184 L236 402 C235 420 216 432 180 432 C144 432 125 420 124 402 Z",
      liquidTop: 168,
      liquidBottom: 426,
      mouthY: 142,
      mouthW: 118,
      marks: true,
    }),
    baby({
      id: "baby-angled",
      name: "防脹氣彎瓶",
      outline:
        "M128 206 C128 178 142 162 164 156 L196 146 C220 140 238 152 240 174 L234 408 C232 430 214 444 180 444 C146 444 128 430 128 408 Z",
      inner:
        "M138 210 C138 186 148 172 168 166 L198 158 C216 154 228 164 230 180 L224 404 C223 420 208 432 180 432 C152 432 138 420 138 404 Z",
      liquidTop: 176,
      liquidBottom: 426,
      mouthX: 198,
      mouthY: 148,
      mouthW: 78,
      nippleTilt: 18,
      marks: true,
    }),
    baby({
      id: "baby-curve",
      name: "弧形奶瓶",
      outline:
        "M146 168 C128 176 118 210 122 268 C126 330 142 392 156 418 C164 434 196 444 214 430 C236 412 246 360 242 300 C238 236 230 188 214 168 C204 154 164 154 146 168 Z",
      inner:
        "M154 178 C140 186 132 214 136 266 C140 322 152 380 164 406 C170 420 196 428 210 416 C228 402 236 356 232 302 C228 244 222 198 208 180 C200 170 168 168 154 178 Z",
      liquidTop: 172,
      liquidBottom: 420,
      mouthY: 160,
      mouthW: 72,
      marks: true,
    }),
    baby({
      id: "baby-glass",
      name: "玻璃奶瓶",
      outline:
        "M136 168 C136 150 150 140 180 140 C210 140 224 150 224 168 L220 214 C206 230 202 250 202 274 C202 298 208 318 222 336 L228 408 C228 430 210 444 180 444 C150 444 132 430 132 408 L138 336 C152 318 158 298 158 274 C158 250 154 230 140 214 Z",
      inner:
        "M146 176 C146 162 156 154 180 154 C204 154 214 162 214 176 L210 218 C198 232 196 250 196 274 C196 296 200 314 212 330 L218 404 C218 420 204 432 180 432 C156 432 142 420 142 404 L148 330 C160 314 164 296 164 274 C164 250 162 232 150 218 Z",
      liquidTop: 162,
      liquidBottom: 426,
      mouthY: 140,
      mouthW: 78,
      marks: true,
    }),
    baby({
      id: "baby-mini",
      name: "迷你奶瓶",
      outline:
        "M140 214 C140 198 154 188 180 188 C206 188 220 198 220 214 L220 400 C220 424 204 438 180 438 C156 438 140 424 140 400 Z",
      inner:
        "M150 222 C150 210 160 202 180 202 C200 202 210 210 210 222 L210 396 C210 414 198 426 180 426 C162 426 150 414 150 396 Z",
      liquidTop: 208,
      liquidBottom: 420,
      mouthY: 188,
      mouthW: 70,
      marks: true,
    }),
    baby({
      id: "baby-round",
      name: "圓肚奶瓶",
      outline:
        "M150 168 C150 150 162 140 180 140 C198 140 210 150 210 168 L208 196 C244 214 262 252 262 300 C262 372 228 444 180 444 C132 444 98 372 98 300 C98 252 116 214 152 196 Z",
      inner:
        "M158 176 C158 162 166 154 180 154 C194 154 202 162 202 176 L200 202 C230 218 250 252 250 300 C250 364 220 432 180 432 C140 432 110 364 110 300 C110 252 130 218 160 202 Z",
      liquidTop: 176,
      liquidBottom: 426,
      mouthY: 140,
      mouthW: 68,
      marks: true,
    }),
    baby({
      id: "baby-drop",
      name: "水滴奶瓶",
      outline:
        "M156 164 C156 148 166 138 180 138 C194 138 204 148 204 164 L202 196 C236 220 258 268 258 322 C258 392 226 444 180 444 C134 444 102 392 102 322 C102 268 124 220 158 196 Z",
      inner:
        "M164 172 C164 160 170 152 180 152 C190 152 196 160 196 172 L194 202 C224 224 246 268 246 320 C246 384 218 432 180 432 C142 432 114 384 114 320 C114 268 136 224 166 202 Z",
      liquidTop: 176,
      liquidBottom: 426,
      mouthY: 138,
      mouthW: 58,
      marks: true,
    }),
  ];

  const DUCK_SHAPES = [
    duck({
      id: "duck-handles",
      name: "雙耳學習杯",
      outline:
        "M124 176 C124 158 140 148 180 148 C220 148 236 158 236 176 L236 406 C236 430 216 444 180 444 C144 444 124 430 124 406 Z",
      inner:
        "M134 184 C134 170 146 162 180 162 C214 162 226 170 226 184 L226 402 C226 420 210 432 180 432 C150 432 134 420 134 402 Z",
      liquidTop: 168,
      liquidBottom: 426,
      mouthY: 148,
      mouthW: 96,
      handles: "sippy",
    }),
    duck({
      id: "duck-tall",
      name: "高身鴨嘴杯",
      outline:
        "M136 168 C136 150 150 140 180 140 C210 140 224 150 224 168 L220 414 C220 432 204 444 180 444 C156 444 140 432 140 414 Z",
      inner:
        "M146 176 C146 162 156 154 180 154 C204 154 214 162 214 176 L210 410 C210 424 198 432 180 432 C162 432 150 424 150 410 Z",
      liquidTop: 160,
      liquidBottom: 426,
      mouthY: 140,
      mouthW: 80,
    }),
    duck({
      id: "duck-chubby",
      name: "圓滾鴨嘴杯",
      outline:
        "M118 188 C118 164 140 150 180 150 C220 150 242 164 242 188 C262 214 270 250 270 292 C270 372 232 444 180 444 C128 444 90 372 90 292 C90 250 98 214 118 188 Z",
      inner:
        "M128 196 C128 176 146 164 180 164 C214 164 232 176 232 196 C250 218 258 252 258 292 C258 364 224 432 180 432 C136 432 102 364 102 292 C102 252 110 218 128 196 Z",
      liquidTop: 176,
      liquidBottom: 426,
      mouthY: 150,
      mouthW: 100,
    }),
    duck({
      id: "duck-square",
      name: "方身學習杯",
      outline:
        "M116 176 C116 156 132 146 152 146 L208 146 C228 146 244 156 244 176 L244 412 C244 430 230 442 210 442 L150 442 C130 442 116 430 116 412 Z",
      inner:
        "M126 184 C126 168 138 160 154 160 L206 160 C222 160 234 168 234 184 L234 408 C234 422 224 430 208 430 L152 430 C136 430 126 422 126 408 Z",
      liquidTop: 168,
      liquidBottom: 424,
      mouthY: 146,
      mouthW: 100,
    }),
    duck({
      id: "duck-waist",
      name: "收腰鴨嘴杯",
      outline:
        "M126 176 C126 156 142 146 180 146 C218 146 234 156 234 176 L228 230 C214 246 208 266 208 292 C208 318 216 338 230 356 L236 406 C236 430 214 444 180 444 C146 444 124 430 124 406 L130 356 C144 338 152 318 152 292 C152 266 146 246 132 230 Z",
      inner:
        "M136 184 C136 168 148 160 180 160 C212 160 224 168 224 184 L218 234 C206 248 202 266 202 292 C202 316 208 334 220 350 L226 402 C226 420 208 432 180 432 C152 432 134 420 134 402 L140 350 C152 334 158 316 158 292 C158 266 154 248 142 234 Z",
      liquidTop: 168,
      liquidBottom: 426,
      mouthY: 146,
      mouthW: 92,
    }),
    duck({
      id: "duck-low",
      name: "矮胖鴨嘴杯",
      outline:
        "M104 230 C104 206 128 192 180 192 C232 192 256 206 256 230 L252 400 C250 426 224 444 180 444 C136 444 110 426 108 400 Z",
      inner:
        "M116 238 C116 218 136 206 180 206 C224 206 244 218 244 238 L240 396 C239 416 218 432 180 432 C142 432 121 416 120 396 Z",
      liquidTop: 216,
      liquidBottom: 426,
      mouthY: 192,
      mouthW: 124,
    }),
    duck({
      id: "duck-slim",
      name: "細長隨行杯",
      outline:
        "M148 172 C148 154 158 144 180 144 C202 144 212 154 212 172 L208 414 C208 432 196 444 180 444 C164 444 152 432 152 414 Z",
      inner:
        "M156 180 C156 166 164 158 180 158 C196 158 204 166 204 180 L200 410 C200 424 192 432 180 432 C168 432 160 424 160 410 Z",
      liquidTop: 164,
      liquidBottom: 426,
      mouthY: 144,
      mouthW: 60,
    }),
    duck({
      id: "duck-bear",
      name: "熊耳學習杯",
      outline:
        "M122 184 C122 164 140 152 180 152 C220 152 238 164 238 184 L238 406 C238 430 216 444 180 444 C144 444 122 430 122 406 Z",
      inner:
        "M132 192 C132 176 146 166 180 166 C214 166 228 176 228 192 L228 402 C228 420 210 432 180 432 C150 432 132 420 132 402 Z",
      liquidTop: 174,
      liquidBottom: 426,
      mouthY: 152,
      mouthW: 96,
      ears: true,
    }),
  ];

  const PATTERNS = [
    { id: "mint", name: "薄荷素色", kind: "solid", bg: "#b7e4d8", fg: "#5aa392", ink: "#2f6f64", liquid: "#7ecfc0" },
    { id: "peach", name: "蜜桃素色", kind: "solid", bg: "#f6cfc0", fg: "#d98972", ink: "#8a4d3c", liquid: "#f0b39a" },
    { id: "sky", name: "晴空素色", kind: "solid", bg: "#8eadd4", fg: "#4d74a8", ink: "#2c4a70", liquid: "#8eb8e4" },
    { id: "dots", name: "圓點", kind: "dots", bg: "#f7e7b8", fg: "#e09a3e", ink: "#8a5a22", liquid: "#f0d27a" },
    { id: "stripes", name: "橫條紋", kind: "stripes", bg: "#f4d6e4", fg: "#d57aa3", ink: "#7a3d5c", liquid: "#e7a8c4" },
    { id: "diagonal", name: "斜紋", kind: "diagonal", bg: "#d9efe8", fg: "#4f9d8c", ink: "#2d655b", liquid: "#7ec9b8" },
    { id: "waves", name: "波浪", kind: "waves", bg: "#d7e8fb", fg: "#5b8ec8", ink: "#2f5278", liquid: "#86b4e0" },
    { id: "stars", name: "星星", kind: "stars", bg: "#efe4fb", fg: "#8b6bc4", ink: "#4e3a78", liquid: "#c3a8ea" },
    { id: "hearts", name: "愛心", kind: "hearts", bg: "#fde4ea", fg: "#e06b86", ink: "#8a3450", liquid: "#f0a0b4" },
    { id: "clouds", name: "雲朵", kind: "clouds", bg: "#e7f3fb", fg: "#ffffff", ink: "#4d6d86", liquid: "#b7d7ef" },
    { id: "lemon", name: "檸檬", kind: "lemon", bg: "#fff3c4", fg: "#f0c43a", ink: "#8a6a12", liquid: "#f6e27a" },
    { id: "check", name: "格子", kind: "check", bg: "#f3efe6", fg: "#7aa7a0", ink: "#3d5c58", liquid: "#9ec9c2" },
    { id: "ombre", name: "漸層", kind: "ombre", bg: "#f7d7c8", fg: "#8ec9c0", ink: "#4d6a66", liquid: "#c9b7d8" },
    { id: "leaves", name: "葉子", kind: "leaves", bg: "#e5f2d8", fg: "#6aa15a", ink: "#3b5c32", liquid: "#b7d89a" },
    { id: "bubbles", name: "泡泡花紋", kind: "bubbles", bg: "#e4f4fb", fg: "#7eb7d4", ink: "#3a6478", liquid: "#9fd0e6" },
    { id: "confetti", name: "彩點", kind: "confetti", bg: "#fff6ea", fg: "#ef8b6a", ink: "#6a4a3a", liquid: "#f0c9a0" },
    { id: "rainbow", name: "彩虹", kind: "rainbow", bg: "#fff8f0", fg: "#ef8b8b", ink: "#5a4a4a", liquid: "#f0c4c4" },
    { id: "floral", name: "小花", kind: "floral", bg: "#f8efe4", fg: "#d9899a", ink: "#6a4450", liquid: "#e8c4b0" },
    { id: "triangles", name: "三角", kind: "triangles", bg: "#e8f0ea", fg: "#5f8f86", ink: "#345650", liquid: "#9ec4b8" },
    { id: "terrazzo", name: "水磨石", kind: "terrazzo", bg: "#f4efe8", fg: "#c9846a", ink: "#5c4a42", liquid: "#d7c2b0" },
  ];

  const STRAW_SHAPES = [
    { id: "straight", name: "直吸管", width: 11 },
    { id: "bent", name: "彎吸管", width: 11 },
    { id: "spiral", name: "螺旋吸管", width: 10 },
    { id: "heart", name: "愛心吸管", width: 10 },
    { id: "zigzag", name: "鋸齒吸管", width: 10 },
    { id: "boba", name: "粗吸管", width: 18 },
    { id: "wave", name: "波浪吸管", width: 11 },
    { id: "loop", name: "圈圈吸管", width: 10 },
    { id: "accordion", name: "伸縮吸管", width: 12 },
  ];

  const STRAW_PATTERNS = [
    { id: "plain-coral", name: "珊瑚素色", kind: "solid", color: "#ef8b7a", accent: "#c45d4e" },
    { id: "plain-mint", name: "薄荷素色", kind: "solid", color: "#5fbfae", accent: "#2f7d70" },
    { id: "plain-lilac", name: "丁香素色", kind: "solid", color: "#b39ad6", accent: "#6d5694" },
    { id: "stripe", name: "條紋", kind: "stripe", color: "#f4f0ea", accent: "#e06b86" },
    { id: "dots", name: "圓點", kind: "dots", color: "#ffe08a", accent: "#e09a3e" },
    { id: "candy", name: "拐杖糖", kind: "candy", color: "#fff7f4", accent: "#e25555" },
    { id: "rainbow", name: "彩虹", kind: "rainbow", color: "#f4a3a3", accent: "#6aa8e0" },
    { id: "sparkle", name: "亮粉", kind: "sparkle", color: "#f3d27a", accent: "#fff6d0" },
    { id: "hearts", name: "愛心", kind: "hearts", color: "#f7c1ce", accent: "#e06b86" },
    { id: "stars", name: "星星", kind: "stars", color: "#c9b6ef", accent: "#fff4c8" },
    { id: "gradient", name: "漸層", kind: "gradient", color: "#7ecfc0", accent: "#f0b39a" },
    { id: "check", name: "格紋", kind: "check", color: "#f4efe6", accent: "#5f8f86" },
  ];

  const FAMILIES = [
    { id: "bottle", name: "水壺", hint: "長按用吸管喝水" },
    { id: "baby", name: "奶瓶", hint: "長按喝奶瓶" },
    { id: "duckbill", name: "鴨嘴杯", hint: "長按喝學習杯" },
  ];

  function shapesFor(family) {
    if (family === "baby") return BABY_SHAPES;
    if (family === "duckbill") return DUCK_SHAPES;
    return BOTTLE_SHAPES;
  }

  function findShape(id) {
    return (
      BOTTLE_SHAPES.find((s) => s.id === id) ||
      BABY_SHAPES.find((s) => s.id === id) ||
      DUCK_SHAPES.find((s) => s.id === id) ||
      BOTTLE_SHAPES[0]
    );
  }

  function findPattern(id) {
    return PATTERNS.find((p) => p.id === id) || PATTERNS[0];
  }

  function findStrawShape(id) {
    return STRAW_SHAPES.find((s) => s.id === id) || STRAW_SHAPES[0];
  }

  function findStrawPattern(id) {
    return STRAW_PATTERNS.find((s) => s.id === id) || STRAW_PATTERNS[0];
  }

  global.DrinkCatalog = {
    CX,
    BOTTLE_SHAPES,
    BABY_SHAPES,
    DUCK_SHAPES,
    PATTERNS,
    STRAW_SHAPES,
    STRAW_PATTERNS,
    FAMILIES,
    shapesFor,
    findShape,
    findPattern,
    findStrawShape,
    findStrawPattern,
  };
})(window);
