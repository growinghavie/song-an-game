// Lấy đúng nội dung theo bối cảnh nhân vật (có con hay chưa, nam hay nữ)

const hasKids = () => state.family === FAMILY.PARENT;
const currentMonthData = () => MONTHS[state.month - 1];

const choicesFor = (month) => (hasKids() && month.choices_da_co_con) || month.choices;
/** Mọi kịch bản biến cố có thể xảy ra trong tháng, phần tử đầu là kịch bản gốc */
function eventsFor(month) {
  return hasKids() && month.event_da_co_con
    ? [month.event_da_co_con, ...(month.events_da_co_con_extra || [])]
    : [month.event, ...(month.events_extra || [])];
}

/**
 * Biến cố của tháng này. Mỗi tháng game bốc sẵn một kịch bản lúc phát lương (startMonth).
 * Lựa chọn có bẫy (ví dụ vượt đèn đỏ) luôn dẫn tới kịch bản gốc, vì câu bẫy viết cho kịch bản đó.
 */
function eventFor(month) {
  const events = eventsFor(month);
  const m = state.thisMonth;
  // biến cố đi theo lựa chọn: leo thang thì té thang, ăn lẩu thì đau bụng
  if (m && m.month === month.month && m.choiceEvent) {
    const all = [month.event, ...(month.events_extra || []), month.event_da_co_con, ...(month.events_da_co_con_extra || [])].filter(Boolean);
    const linked = all.find((e) => e.id === m.choiceEvent.id);
    if (linked) return m.choiceEvent.text ? { ...linked, text: m.choiceEvent.text } : linked;
  }
  if (!m || m.month !== month.month || m.trap) return events[0];
  return events[m.eventIndex] || events[0];
}

/** Đổi "chồng/vợ", "mẹ/bố" theo giới tính người chơi */
function personalize(text) {
  const female = state.gender === GENDER.FEMALE;
  return text
    .replace(/chồng\/vợ/g, female ? "chồng" : "vợ")
    .replace(/mẹ\/bố/g, female ? "mẹ" : "bố");
}

/** Tên mặc định khi người chơi bỏ trống */
function defaultName() {
  if (state.gender === GENDER.FEMALE) return hasKids() ? "Hà" : "Lan";
  return hasKids() ? "Nam" : "Minh";
}
