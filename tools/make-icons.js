// Tạo src/js/ui/icons.js từ bộ icon Lucide (https://lucide.dev, giấy phép ISC).
// Chỉ lấy những icon game dùng, để không phải tải cả thư viện 350KB.
//
//   npm i lucide@0.469.0
//   node tools/make-icons.js

const fs = require("fs");
const path = require("path");
const { icons } = require("lucide/dist/umd/lucide.min.js");

const USED = [
  "Wallet", "Coins", "Briefcase", "HeartPulse", "HousePlus", "ShieldPlus", "ShieldCheck", "ArrowRight",
  "Hospital", "Building2", "Gem", "Trophy", "Sparkles", "CalendarDays", "ReceiptText", "PartyPopper",
  "Siren", "Baby", "Users", "Lightbulb", "PiggyBank", "Stethoscope", "MapPin", "Play", "RotateCcw",
  "Download", "Gamepad2", "HandCoins", "Clock", "TriangleAlert", "House", "Ban", "Banknote", "Moon",
  "X", "Eye", "Zap", "Heart", "Utensils", "Bike", "Plane", "Smile", "Navigation", "Check", "Flame", "Phone",
];

const toKebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])([0-9])/g, "$1-$2").toLowerCase();
const nodes = {};
for (const name of USED) {
  if (!icons[name]) throw new Error(`Không có icon ${name}`);
  const node = icons[name];
  nodes[toKebab(name)] = node[0] === "svg" ? node[2] : node; // bản UMD gói icon trong thẻ svg ngoài cùng
}

const out = `// File sinh tự động bởi tools/make-icons.js từ Lucide (https://lucide.dev, ISC License). Đừng sửa tay.
const ICON_NODES = ${JSON.stringify(nodes)};

/** Trả về chuỗi SVG của một icon Lucide, ví dụ icon("wallet") */
function icon(name, size = 18, className = "") {
  const node = ICON_NODES[name];
  if (!node) return "";
  const children = node.map(([tag, attrs]) =>
    "<" + tag + Object.entries(attrs).map(([k, v]) => " " + k + '="' + v + '"').join("") + "/>").join("");
  return '<svg class="icon ' + className + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + children + "</svg>";
}
`;
fs.writeFileSync(path.join(__dirname, "..", "src", "js", "ui", "icons.js"), out);
console.log("Đã tạo src/js/ui/icons.js với", Object.keys(nodes).length, "icon");
