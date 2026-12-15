// Lấy đúng nội dung theo bối cảnh nhân vật (có con hay chưa, nam hay nữ)

const hasKids = () => state.family === FAMILY.PARENT;
const currentMonthData = () => MONTHS[state.month - 1];

const choicesFor = (month) => (hasKids() && month.choices_da_co_con) || month.choices;
const eventFor = (month) => (hasKids() && month.event_da_co_con) || month.event;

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
