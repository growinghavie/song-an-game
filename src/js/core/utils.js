// Tiện ích nhỏ dùng ở mọi nơi

/** Thiết bị cảm ứng (điện thoại, máy tính bảng) */
const isTouchDevice = () => matchMedia("(pointer: coarse)").matches;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

/** Chuyển giá trị thành chữ an toàn để ghép vào HTML */
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** 1600000 -> "1.600.000đ" */
const formatVnd = (amount) =>
  (amount < 0 ? "-" : "") + Math.round(Math.abs(amount)).toLocaleString("vi-VN") + "đ";

const randomBetween = (min, max) => min + Math.random() * (max - min);
const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

/** Chỉ số luôn nằm trong 0..100 */
const clampStat = (value) => Math.max(0, Math.min(100, value));

/** "Song An trả {song_an}" + {song_an: "1đ"} -> "Song An trả 1đ" */
const fillTemplate = (template, values) =>
  template.replace(/\{(\w+)\}/g, (_, key) => (values[key] != null ? values[key] : ""));

const sumBy = (list, pick) => list.reduce((total, item) => total + pick(item), 0);
