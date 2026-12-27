/* SVG drawing for bottles, baby bottles, duckbill cups, and straws. */
(function (global) {
  const C = global.DrinkCatalog;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  }

  function patternMarkup(pattern, uid) {
    const bg = pattern.bg;
    const fg = pattern.fg;
    const id = uid;
    switch (pattern.kind) {
      case "solid":
        return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${bg}"/></pattern>`;
      case "dots":
        return `<pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${bg}"/><circle cx="11" cy="11" r="4.2" fill="${fg}"/></pattern>`;
      case "stripes":
        return `<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${bg}"/><rect y="0" width="16" height="7" fill="${fg}" opacity="0.85"/></pattern>`;
      case "diagonal":
        return `<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${bg}"/><path d="M-4 16 L16 -4 M0 20 L20 0 M8 20 L20 8" stroke="${fg}" stroke-width="4" /></pattern>`;
      case "waves":
        return `<pattern id="${id}" width="28" height="16" patternUnits="userSpaceOnUse"><rect width="28" height="16" fill="${bg}"/><path d="M0 8 Q7 2 14 8 T28 8" fill="none" stroke="${fg}" stroke-width="2.4"/></pattern>`;
      case "stars":
        return `<pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${bg}"/><path d="M13 4.5 l1.7 4.4 4.7.2-3.7 2.9 1.3 4.5L13 14.2 8.9 16.5l1.3-4.5-3.7-2.9 4.7-.2z" fill="${fg}"/></pattern>`;
      case "hearts":
        return `<pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="${bg}"/><path d="M12 18 C6 13.5 5 9.5 8.2 7.6 10 6.6 12 8 12 8s2-1.4 3.8-.4C19 9.5 18 13.5 12 18z" fill="${fg}"/></pattern>`;
      case "clouds":
        return `<pattern id="${id}" width="36" height="24" patternUnits="userSpaceOnUse"><rect width="36" height="24" fill="${bg}"/><ellipse cx="14" cy="14" rx="9" ry="5.5" fill="${fg}"/><ellipse cx="22" cy="13" rx="7" ry="5" fill="${fg}"/><ellipse cx="18" cy="11" rx="6" ry="4.5" fill="${fg}"/></pattern>`;
      case "lemon":
        return `<pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${bg}"/><ellipse cx="14" cy="15" rx="7" ry="9" fill="${fg}" transform="rotate(-20 14 15)"/><ellipse cx="12" cy="12" rx="2" ry="3" fill="#fff6c8" opacity="0.7" transform="rotate(-20 12 12)"/></pattern>`;
      case "check":
        return `<pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="${bg}"/><rect width="9" height="9" fill="${fg}" opacity="0.55"/><rect x="9" y="9" width="9" height="9" fill="${fg}" opacity="0.55"/></pattern>`;
      case "ombre":
        return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pattern.fg}"/><stop offset="0.55" stop-color="${pattern.bg}"/><stop offset="1" stop-color="#f3c7b4"/></linearGradient>`;
      case "leaves":
        return `<pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${bg}"/><path d="M8 18 C8 10 16 6 20 8 C16 12 14 18 8 18z" fill="${fg}"/><path d="M8 18 C12 14 16 12 20 8" fill="none" stroke="${pattern.ink}" stroke-width="0.8" opacity="0.45"/></pattern>`;
      case "bubbles":
        return `<pattern id="${id}" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="${bg}"/><circle cx="9" cy="10" r="5" fill="none" stroke="${fg}" stroke-width="1.6"/><circle cx="21" cy="20" r="3.4" fill="none" stroke="${fg}" stroke-width="1.4"/><circle cx="22" cy="8" r="2.2" fill="${fg}" opacity="0.45"/></pattern>`;
      case "confetti":
        return `<pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${bg}"/><circle cx="7" cy="8" r="2.2" fill="#ef8b6a"/><circle cx="20" cy="7" r="1.8" fill="#6aa8c8"/><circle cx="14" cy="18" r="2.4" fill="#e0b14a"/><rect x="22" y="16" width="4" height="4" rx="1" fill="#8b6bc4" transform="rotate(20 24 18)"/><circle cx="6" cy="22" r="1.6" fill="#5aa392"/></pattern>`;
      case "rainbow":
        return `<pattern id="${id}" width="18" height="42" patternUnits="userSpaceOnUse"><rect width="18" height="42" fill="${bg}"/><rect y="0" width="18" height="6" fill="#f0a0a0"/><rect y="6" width="18" height="6" fill="#f0c48a"/><rect y="12" width="18" height="6" fill="#f0e08a"/><rect y="18" width="18" height="6" fill="#a8d8a0"/><rect y="24" width="18" height="6" fill="#8eb8e4"/><rect y="30" width="18" height="6" fill="#c3a8ea"/><rect y="36" width="18" height="6" fill="#f0a0c8"/></pattern>`;
      case "floral":
        return `<pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${bg}"/><circle cx="14" cy="14" r="3" fill="#f0d27a"/><circle cx="14" cy="8.5" r="3.1" fill="${fg}"/><circle cx="19.2" cy="12.2" r="3.1" fill="${fg}"/><circle cx="17.2" cy="18.2" r="3.1" fill="${fg}"/><circle cx="10.8" cy="18.2" r="3.1" fill="${fg}"/><circle cx="8.8" cy="12.2" r="3.1" fill="${fg}"/></pattern>`;
      case "triangles":
        return `<pattern id="${id}" width="20" height="18" patternUnits="userSpaceOnUse"><rect width="20" height="18" fill="${bg}"/><path d="M10 3 L17 15 L3 15 Z" fill="${fg}" opacity="0.8"/></pattern>`;
      case "terrazzo":
        return `<pattern id="${id}" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="${bg}"/><path d="M6 8 l6 2 -2 5 -6-1z" fill="#c9846a"/><path d="M20 6 l5 3 -3 4 -4-2z" fill="#7aa7a0"/><path d="M14 20 l7 1 -1 5 -6-1z" fill="#d4b06a"/><circle cx="26" cy="24" r="2.4" fill="#8b6bc4"/><circle cx="8" cy="24" r="1.8" fill="#5aa392"/></pattern>`;
      default:
        return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${bg}"/></pattern>`;
    }
  }

  function fillRef(pattern, uid) {
    return pattern.kind === "ombre" ? `url(#${uid})` : `url(#${uid})`;
  }

  function strawPoints(shapeId, cx, yTop, yBot) {
    const pts = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = yTop + (yBot - yTop) * t;
      let x = cx;
      if (shapeId === "bent") {
        if (t < 0.18) x = cx;
        else if (t < 0.32) x = cx + ((t - 0.18) / 0.14) * 22;
        else x = cx + 22;
      } else if (shapeId === "spiral") {
        x = cx + Math.sin(t * Math.PI * 6) * 10;
      } else if (shapeId === "zigzag") {
        const seg = Math.floor(t * 8);
        const local = t * 8 - seg;
        const dir = seg % 2 === 0 ? 1 : -1;
        x = cx + dir * (local < 0.5 ? local * 28 : (1 - local) * 28);
      } else if (shapeId === "wave") {
        x = cx + Math.sin(t * Math.PI * 3.2) * 14;
      } else if (shapeId === "heart") {
        if (t < 0.22) {
          const u = t / 0.22;
          const a = u * Math.PI * 2;
          x = cx + Math.sin(a) * 16 * (1 - Math.abs(u - 0.5));
        }
      } else if (shapeId === "loop") {
        if (t > 0.08 && t < 0.28) {
          const u = (t - 0.08) / 0.2;
          x = cx + Math.sin(u * Math.PI * 2) * 16;
        }
      } else if (shapeId === "accordion") {
        x = cx + Math.sin(t * Math.PI * 8) * 7;
      }
      pts.push([x, y]);
    }
    if (shapeId === "heart") {
      const heart = [];
      const top = yTop;
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(a), 3);
        const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
        heart.push([cx + hx, top - 8 + hy * 0.85]);
      }
      const rest = pts.filter((p) => p[1] >= yTop + 18);
      return heart.concat([[cx, yTop + 18]], rest);
    }
    return pts;
  }

  function pathFromPoints(pts) {
    if (!pts.length) return "";
    return pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  }

  function strawDecorations(pts, pattern, width) {
    if (!pts.length) return "";
    const bits = [];
    const step = Math.max(3, Math.round(pts.length / 14));
    for (let i = 2; i < pts.length - 2; i += step) {
      const [x, y] = pts[i];
      if (pattern.kind === "dots") {
        bits.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(1.6, width * 0.18)}" fill="${pattern.accent}"/>`);
      } else if (pattern.kind === "hearts") {
        bits.push(`<path d="M${x} ${y + 2.2} C${x - 3.2} ${y - 0.4} ${x - 2.2} ${y - 3} ${x} ${y - 1.4} C${x + 2.2} ${y - 3} ${x + 3.2} ${y - 0.4} ${x} ${y + 2.2}z" fill="${pattern.accent}"/>`);
      } else if (pattern.kind === "stars") {
        bits.push(`<path d="M${x} ${y - 3} l0.9 2.2 2.3.1-1.8 1.4.7 2.2L${x} ${y + 1.4} ${x - 2.1} ${y + 2.9}l.7-2.2-1.8-1.4 2.3-.1z" fill="${pattern.accent}"/>`);
      } else if (pattern.kind === "sparkle") {
        bits.push(`<path d="M${x} ${y - 3} L${x + 0.8} ${y - 0.8} L${x + 3} ${y} L${x + 0.8} ${y + 0.8} L${x} ${y + 3} L${x - 0.8} ${y + 0.8} L${x - 3} ${y} L${x - 0.8} ${y - 0.8} Z" fill="${pattern.accent}"/>`);
      }
    }
    return bits.join("");
  }

  function strawStroke(pattern, uid) {
    if (pattern.kind === "rainbow" || pattern.kind === "gradient") return `url(#${uid}-straw)`;
    return pattern.color;
  }

  function strawDefs(pattern, uid) {
    if (pattern.kind === "rainbow") {
      return `<linearGradient id="${uid}-straw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a0a0"/><stop offset="0.2" stop-color="#f0c48a"/><stop offset="0.4" stop-color="#f0e08a"/><stop offset="0.6" stop-color="#8ec9a0"/><stop offset="0.8" stop-color="#8eb8e4"/><stop offset="1" stop-color="#c3a8ea"/></linearGradient>`;
    }
    if (pattern.kind === "gradient") {
      return `<linearGradient id="${uid}-straw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pattern.color}"/><stop offset="1" stop-color="${pattern.accent}"/></linearGradient>`;
    }
    return "";
  }

  function handlesMarkup(shape, pattern) {
    if (shape.handles === "bottle") {
      return `
        <path d="M132 190 C96 196 92 250 126 268" fill="none" stroke="${pattern.ink}" stroke-width="10" stroke-linecap="round" opacity="0.9"/>
        <path d="M228 190 C264 196 268 250 234 268" fill="none" stroke="${pattern.ink}" stroke-width="10" stroke-linecap="round" opacity="0.9"/>
        <path d="M132 190 C104 196 100 246 126 262" fill="none" stroke="${pattern.bg}" stroke-width="5" stroke-linecap="round"/>
        <path d="M228 190 C256 196 260 246 234 262" fill="none" stroke="${pattern.bg}" stroke-width="5" stroke-linecap="round"/>`;
    }
    if (shape.handles === "sippy") {
      return `
        <path d="M124 210 C78 214 74 286 122 300" fill="none" stroke="${pattern.ink}" stroke-width="12" stroke-linecap="round"/>
        <path d="M236 210 C282 214 286 286 238 300" fill="none" stroke="${pattern.ink}" stroke-width="12" stroke-linecap="round"/>
        <path d="M124 210 C88 214 86 280 122 294" fill="none" stroke="${pattern.bg}" stroke-width="6" stroke-linecap="round"/>
        <path d="M236 210 C272 214 274 280 238 294" fill="none" stroke="${pattern.bg}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return "";
  }

  function earsMarkup(shape, pattern) {
    if (!shape.ears) return "";
    return `
      <ellipse cx="132" cy="128" rx="22" ry="20" fill="${pattern.bg}" stroke="${pattern.ink}" stroke-width="3"/>
      <ellipse cx="228" cy="128" rx="22" ry="20" fill="${pattern.bg}" stroke="${pattern.ink}" stroke-width="3"/>
      <ellipse cx="132" cy="130" rx="11" ry="10" fill="${pattern.fg}" opacity="0.7"/>
      <ellipse cx="228" cy="130" rx="11" ry="10" fill="${pattern.fg}" opacity="0.7"/>`;
  }

  function lidMarkup(shape, pattern) {
    const cx = shape.mouthX || shape.cx;
    const y = shape.mouthY;
    const w = shape.mouthW;
    const left = cx - w / 2;
    if (shape.lid === "sport") {
      return `
        <rect x="${left - 4}" y="${y - 22}" width="${w + 8}" height="28" rx="10" fill="#f7f4ee" stroke="${pattern.ink}" stroke-width="2.4"/>
        <rect x="${left + 6}" y="${y - 16}" width="${w - 12}" height="8" rx="4" fill="${pattern.fg}" opacity="0.55"/>
        <circle cx="${cx}" cy="${y - 8}" r="6.5" fill="#d9e4e2" stroke="${pattern.ink}" stroke-width="1.6"/>`;
    }
    if (shape.lid === "mason") {
      return `
        <rect x="${left - 6}" y="${y - 18}" width="${w + 12}" height="26" rx="6" fill="#e7eef2" stroke="${pattern.ink}" stroke-width="2.4"/>
        <path d="M${left - 2} ${y - 10} H${left + w + 2} M${left - 2} ${y - 2} H${left + w + 2}" stroke="${pattern.ink}" stroke-width="1.4" opacity="0.45"/>
        <circle cx="${cx}" cy="${y - 6}" r="7" fill="#d5e0e4" stroke="${pattern.ink}" stroke-width="1.6"/>`;
    }
    if (shape.lid === "dome") {
      return `
        <path d="M${left - 8} ${y + 4} C${left - 8} ${y - 28} ${cx - 40} ${y - 46} ${cx} ${y - 46} C${cx + 40} ${y - 46} ${left + w + 8} ${y - 28} ${left + w + 8} ${y + 4} Z" fill="#f4fbff" fill-opacity="0.72" stroke="${pattern.ink}" stroke-width="2.2"/>
        <ellipse cx="${cx}" cy="${y + 2}" rx="${w / 2 + 6}" ry="8" fill="#eef6f4" stroke="${pattern.ink}" stroke-width="2"/>
        <circle cx="${cx}" cy="${y - 18}" r="7" fill="#d9e4e2" stroke="${pattern.ink}" stroke-width="1.5"/>`;
    }
    if (shape.lid === "baby") {
      const tilt = shape.nippleTilt || 0;
      return `
        <g transform="rotate(${tilt} ${cx} ${y})">
          <rect x="${cx - w / 2 - 6}" y="${y - 8}" width="${w + 12}" height="22" rx="8" fill="#f3efe8" stroke="${pattern.ink}" stroke-width="2.3"/>
          <rect x="${cx - w / 2}" y="${y - 2}" width="${w}" height="6" rx="3" fill="${pattern.fg}" opacity="0.45"/>
          <g id="nipple">
            <path d="M${cx - 18} ${y - 4} C${cx - 20} ${y - 22} ${cx - 16} ${y - 40} ${cx - 8} ${y - 52} C${cx - 4} ${y - 60} ${cx + 4} ${y - 60} ${cx + 8} ${y - 52} C${cx + 16} ${y - 40} ${cx + 20} ${y - 22} ${cx + 18} ${y - 4} Z" fill="#f3cbb8" stroke="#c17d68" stroke-width="2"/>
            <ellipse cx="${cx}" cy="${y - 58}" rx="7" ry="5.5" fill="#ebb9a6" stroke="#c17d68" stroke-width="1.4"/>
            <circle cx="${cx}" cy="${y - 59}" r="1.5" fill="#a86b58"/>
            <path id="nipple-flow" d="M${cx} ${y - 6} L${cx} ${y - 52}" stroke="#9fd4ea" stroke-width="3.4" stroke-linecap="round" opacity="0"/>
            <ellipse cx="${cx - 6}" cy="${y - 34}" rx="3.2" ry="9" fill="#fff" opacity="0.38"/>
          </g>
        </g>`;
    }
    if (shape.lid === "duckbill") {
      return `
        <path d="M${cx - w / 2 - 10} ${y + 10} L${cx - w / 2 - 10} ${y - 6} Q${cx - w / 2 - 10} ${y - 18} ${cx - w / 2 + 4} ${y - 18} L${cx + w / 2 - 4} ${y - 18} Q${cx + w / 2 + 10} ${y - 18} ${cx + w / 2 + 10} ${y - 6} L${cx + w / 2 + 10} ${y + 10} Z" fill="#f4f1ea" stroke="${pattern.ink}" stroke-width="2.3"/>
        <rect x="${cx - w / 2 - 4}" y="${y - 8}" width="${w + 8}" height="7" rx="3" fill="${pattern.fg}" opacity="0.35"/>
        <g id="duckbill">
          <path id="bill-back" d="M${cx - 22} ${y - 16} C${cx - 28} ${y - 24} ${cx - 26} ${y - 36} ${cx - 10} ${y - 40} L${cx + 18} ${y - 38} C${cx + 34} ${y - 36} ${cx + 36} ${y - 24} ${cx + 24} ${y - 16} Z" fill="#efc39a" stroke="#b07d52" stroke-width="2"/>
          <path id="bill-front" d="M${cx - 16} ${y - 18} C${cx - 18} ${y - 26} ${cx - 8} ${y - 32} ${cx + 8} ${y - 32} C${cx + 24} ${y - 32} ${cx + 28} ${y - 24} ${cx + 18} ${y - 18} Z" fill="#f6d7b4"/>
          <path d="M${cx - 14} ${y - 24} Q${cx + 4} ${y - 28} ${cx + 22} ${y - 23}" fill="none" stroke="#b07d52" stroke-width="1.6" stroke-linecap="round"/>
          <path id="spout-flow" d="M${cx - 2} ${y - 16} Q${cx + 6} ${y - 26} ${cx + 16} ${y - 24}" stroke="#8fd0ea" stroke-width="3.6" stroke-linecap="round" fill="none" opacity="0"/>
          <ellipse cx="${cx + 20}" cy="${y - 24}" rx="6.5" ry="3.4" fill="#e2b48a" stroke="#b07d52" stroke-width="1.2"/>
        </g>`;
    }
    return "";
  }

  function marksMarkup(shape) {
    if (!shape.marks) return "";
    const cx = shape.cx;
    const top = shape.liquidTop + 22;
    const bot = shape.liquidBottom - 28;
    const lines = [];
    for (let i = 0; i < 5; i++) {
      const y = top + ((bot - top) * i) / 4;
      const long = i % 2 === 0;
      lines.push(`<path d="M${cx + 22} ${y.toFixed(1)} H${cx + (long ? 40 : 34)}" stroke="#3d6d7a" stroke-width="1.7" opacity="0.55"/>`);
    }
    return `<g>${lines.join("")}</g>`;
  }

  function buildScene(state) {
    const shape = C.findShape(state.shapeId);
    const pattern = C.findPattern(state.patternId);
    const strawShape = C.findStrawShape(state.strawShapeId);
    const strawPattern = C.findStrawPattern(state.strawPatternId);
    const uid = "p" + pattern.id;
    const cx = shape.cx;
    const yTop = shape.family === "bottle" ? (shape.lid === "dome" ? shape.mouthY - 28 : shape.mouthY - 36) : shape.mouthY;
    const yBot = shape.strawBottom || shape.liquidBottom - 8;
    const pts = shape.family === "bottle" ? strawPoints(strawShape.id, cx, yTop, yBot) : [];
    const strawD = pathFromPoints(pts);
    const width = strawShape.width;

    const defs = `
      ${patternMarkup(pattern, uid)}
      ${strawDefs(strawPattern, uid)}
      <clipPath id="clip-body"><path d="${shape.inner}"/></clipPath>
      <linearGradient id="liquid-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c5eef8" stop-opacity="0.98"/>
        <stop offset="0.1" stop-color="#7ecce8"/>
        <stop offset="1" stop-color="#4eafd2"/>
      </linearGradient>
      <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="0.18" stop-color="#ffffff" stop-opacity="0.38"/>
        <stop offset="0.32" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#6d7c78" flood-opacity="0.18"/>
      </filter>
    `;

    const strawInside = shape.family === "bottle"
      ? `<g clip-path="url(#clip-body)" opacity="0.92">
          <path d="${strawD}" fill="none" stroke="${strawStroke(strawPattern, uid)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>
          <path id="straw-water-in" d="${strawD}" fill="none" stroke="#8fd4ee" stroke-width="${Math.max(3, width - 5)}" stroke-linecap="round" stroke-dasharray="0 999" opacity="0.95"/>
        </g>`
      : "";

    const strawOutside = shape.family === "bottle"
      ? `<g id="straw-out">
          <path d="${strawD}" fill="none" stroke="${strawPattern.accent}" stroke-width="${width + 3.2}" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>
          <path d="${strawD}" fill="none" stroke="${strawStroke(strawPattern, uid)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${strawPattern.kind === "stripe" || strawPattern.kind === "candy" || strawPattern.kind === "check" ? `stroke-dasharray="${strawPattern.kind === "candy" ? "10 8" : "7 6"}"` : ""}/>
          ${strawPattern.kind === "stripe" || strawPattern.kind === "candy" || strawPattern.kind === "check" ? `<path d="${strawD}" fill="none" stroke="${strawPattern.accent}" stroke-width="${width}" stroke-linecap="butt" stroke-dasharray="${strawPattern.kind === "candy" ? "10 8" : "7 6"}" stroke-dashoffset="${strawPattern.kind === "candy" ? "10" : "7"}"/>` : ""}
          ${strawDecorations(pts, strawPattern, width)}
          <path id="straw-water" d="${strawD}" fill="none" stroke="#9adcf2" stroke-width="${Math.max(3, width - 5)}" stroke-linecap="round" opacity="0"/>
          <path d="${strawD}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
        </g>`
      : "";

    const world = `
      <ellipse cx="180" cy="468" rx="92" ry="14" fill="#8aa39c" opacity="0.16"/>
      <g id="vessel" filter="url(#soft)">
        ${earsMarkup(shape, pattern)}
        ${handlesMarkup(shape, pattern)}
        <path d="${shape.outline}" fill="${fillRef(pattern, uid)}" stroke="${pattern.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <g clip-path="url(#clip-body)">
          <path id="liquid" d="" fill="url(#liquid-grad)" opacity="0.86"/>
          <path id="surface" d="" fill="none" stroke="#f4fcff" stroke-width="3.2" opacity="0.95"/>
          <g id="bubbles"></g>
        </g>
        ${strawInside}
        ${marksMarkup(shape)}
        <path d="${shape.outline}" fill="url(#shine)"/>
        <path d="${shape.outline}" fill="none" stroke="${pattern.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        ${lidMarkup(shape, pattern)}
        ${strawOutside}
      </g>
    `;

    return { defs, world, shape, pattern, strawShape, strawPattern, strawD, strawPts: pts, strawWidth: width };
  }

  function thumbShape(shape, pattern) {
    const uid = "t" + shape.id + pattern.id;
    return `<svg viewBox="60 70 240 400" aria-hidden="true">
      <defs>${patternMarkup(pattern, uid)}</defs>
      ${shape.ears ? earsMarkup(shape, pattern) : ""}
      <path d="${shape.outline}" fill="${fillRef(pattern, uid)}" stroke="${pattern.ink}" stroke-width="6"/>
      ${shape.family === "baby" ? `<path d="M${(shape.mouthX || 180) - 16} ${shape.mouthY - 2} C${(shape.mouthX || 180) - 16} ${shape.mouthY - 28} ${(shape.mouthX || 180) - 8} ${shape.mouthY - 50} ${shape.mouthX || 180} ${shape.mouthY - 56} C${(shape.mouthX || 180) + 8} ${shape.mouthY - 50} ${(shape.mouthX || 180) + 16} ${shape.mouthY - 28} ${(shape.mouthX || 180) + 16} ${shape.mouthY - 2} Z" fill="#f3cbb8" stroke="#c17d68" stroke-width="4"/>` : ""}
      ${shape.family === "duckbill" ? `<path d="M158 ${shape.mouthY - 10} C154 ${shape.mouthY - 28} 168 ${shape.mouthY - 38} 188 ${shape.mouthY - 36} C214 ${shape.mouthY - 34} 220 ${shape.mouthY - 18} 204 ${shape.mouthY - 8} Z" fill="#efc39a" stroke="#b07d52" stroke-width="4"/>` : ""}
    </svg>`;
  }

  function thumbPattern(pattern) {
    const uid = "tp" + pattern.id;
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><defs>${patternMarkup(pattern, uid)}</defs><rect x="2" y="2" width="44" height="44" rx="12" fill="${fillRef(pattern, uid)}" stroke="${pattern.ink}" stroke-width="2"/></svg>`;
  }

  function thumbStraw(shape, pattern) {
    const pts = strawPoints(shape.id, 24, 10, 56);
    const d = pathFromPoints(pts);
    const uid = "ts" + shape.id + pattern.id;
    const width = Math.max(7, shape.width * 0.7);
    return `<svg viewBox="0 0 48 64" aria-hidden="true"><defs>${strawDefs(pattern, uid)}</defs>
      <rect x="1" y="1" width="46" height="62" rx="12" fill="#e7f3f1"/>
      <path d="${d}" fill="none" stroke="#3d5c58" stroke-width="${width + 2.4}" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>
      <path d="${d}" fill="none" stroke="${strawStroke(pattern, uid)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${pattern.kind === "candy" || pattern.kind === "stripe" || pattern.kind === "check" ? 'stroke-dasharray="6 4"' : ""}/>
      ${pattern.kind === "candy" || pattern.kind === "stripe" || pattern.kind === "check" ? `<path d="${d}" fill="none" stroke="${pattern.accent}" stroke-width="${width}" stroke-dasharray="6 4" stroke-dashoffset="6"/>` : ""}
    </svg>`;
  }

  global.DrinkDraw = {
    esc,
    buildScene,
    thumbShape,
    thumbPattern,
    thumbStraw,
    strawPoints,
    pathFromPoints,
  };
})(window);
